"use client";
import Link from "next/link";
import fixWebmDuration from "fix-webm-duration";
import { useEffect, useRef, useState } from "react";
import {
  AudioLines,
  Check,
  CloudOff,
  GitCompareArrows,
  Mic,
  Square,
  Trash2,
} from "lucide-react";
import {
  addRecording,
  deleteRecording,
  editRecording,
  listRecords,
  readDraft,
  writeDraft,
  type Recording,
} from "../lib/recordings";
import { findActivity } from "../content/speaking";
const privacy =
  "Available in this browser on this device. Clearing site data removes recordings. Account filtering does not encrypt files against someone with access to this browser profile.";
export function LocalNotice() {
  return (
    <p className="local-notice">
      <CloudOff size={17} />
      <span>{privacy}</span>
    </p>
  );
}
const duration = (seconds: number) =>
  Math.floor(seconds / 60) +
  ":" +
  String(Math.floor(seconds % 60)).padStart(2, "0");
function Audio({ value }: { value: Recording }) {
  const element = useRef<HTMLAudioElement>(null);
  useEffect(() => {
    const node = element.current;
    if (!node) return;
    const url = URL.createObjectURL(value.blob);
    node.src = url;
    return () => {
      node.pause();
      node.removeAttribute("src");
      node.load();
      URL.revokeObjectURL(url);
    };
  }, [value.blob]);
  return (
    <audio
      ref={element}
      controls
      preload="metadata"
      aria-label={"Play attempt " + value.number}
    />
  );
}
function Compare({ records }: { records: Recording[] }) {
  const [left, setLeft] = useState(records[1]?.id ?? "");
  const [right, setRight] = useState(records[0]?.id ?? "");
  const first = records.find((r) => r.id === left) ?? records[1],
    second = records.find((r) => r.id === right) ?? records[0];
  if (!first || !second) return null;
  return (
    <div className="compare">
      <h3>
        <GitCompareArrows size={18} /> Compare attempts
      </h3>
      <div className="grid two">
        {[first, second].map((r, i) => (
          <div key={i}>
            <label>
              Attempt {i ? "B" : "A"}
              <select
                value={r.id}
                onChange={(e) =>
                  i ? setRight(e.target.value) : setLeft(e.target.value)
                }
              >
                {records.map((item) => (
                  <option key={item.id} value={item.id}>
                    Attempt {item.number} · {duration(item.duration)}
                  </option>
                ))}
              </select>
            </label>
            <Audio value={r} />
            {r.goal && <p className="muted">{r.goal}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
function Feedback({
  value,
  checks,
  onSave,
  hint,
}: {
  value: Recording;
  checks: string[];
  onSave: (record: Recording) => Promise<void>;
  hint: string;
}) {
  const [text, setText] = useState(value.transcript),
    [goal, setGoal] = useState(value.goal),
    [checked, setChecked] = useState(value.checks),
    [saved, setSaved] = useState(false);
  const words = text.match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu) ?? [];
  const repeated = words.flatMap((word, i) =>
    words[i + 1]?.toLowerCase() === word.toLowerCase()
      ? [word + " " + words[i + 1]]
      : [],
  );
  return (
    <details className="feedback">
      <summary>Listen and reflect</summary>
      <div className="checks">
        {checks.map((check, i) => (
          <label key={check}>
            <input
              type="checkbox"
              checked={Boolean(checked[i])}
              onChange={(e) => {
                const next = [...checked];
                next[i] = e.target.checked;
                setChecked(next);
                setSaved(false);
              }}
            />
            {check}
          </label>
        ))}
      </div>
      <label>
        Optional transcript
        <textarea
          value={text}
          maxLength={10000}
          onChange={(e) => {
            setText(e.target.value);
            setSaved(false);
          }}
          placeholder="Type what you said after listening."
        />
      </label>
      {words.length > 0 && (
        <p className="muted">
          {value.duration >= 1
            ? "Estimated pace from your transcript · " +
              Math.round((words.length * 60) / value.duration) +
              " words/min. "
            : ""}
          {repeated.length
            ? "Adjacent repetition in your transcript: " +
              [...new Set(repeated)]
                .slice(0, 8)
                .map((p) => "“" + p + "”")
                .join(", ") +
              "."
            : ""}
        </p>
      )}
      <label>
        One improvement for your next attempt
        <input
          value={goal}
          onChange={(e) => {
            setGoal(e.target.value);
            setSaved(false);
          }}
          maxLength={250}
          placeholder={hint}
        />
      </label>
      <button
        className="outline-btn"
        onClick={async () => {
          try {
            await onSave({ ...value, goal, transcript: text, checks: checked });
            setSaved(true);
          } catch {
            setSaved(false);
          }
        }}
      >
        {saved ? (
          <>
            <Check size={16} /> Saved
          </>
        ) : (
          "Save local feedback"
        )}
      </button>
    </details>
  );
}
export function Studio({
  user,
  activity,
  seconds,
  checks,
  hint,
  writing,
}: {
  user: string;
  activity: string;
  seconds: number;
  checks: string[];
  hint: string;
  writing?: string;
}) {
  const [records, setRecords] = useState<Recording[]>([]),
    [recording, setRecording] = useState(false),
    [pending, setPending] = useState(false),
    [elapsed, setElapsed] = useState(0),
    [error, setError] = useState(""),
    [draft, setDraft] = useState(""),
    [written, setWritten] = useState("");
  const media = useRef<MediaRecorder | null>(null),
    stream = useRef<MediaStream | null>(null),
    alive = useRef(false),
    started = useRef(0),
    wanted = useRef(false);
  useEffect(() => {
    alive.current = true;
    listRecords(user)
      .then((rows) => {
        if (alive.current)
          setRecords(rows.filter((r) => r.activity === activity));
      })
      .catch(() => {
        if (alive.current)
          setError("This browser could not open recording storage.");
      });
    readDraft(user, activity)
      .then((text) => {
        if (alive.current) setDraft(text);
      })
      .catch(() => {});
    return () => {
      alive.current = false;
      wanted.current = false;
      const current = media.current;
      if (current && current.state !== "inactive") current.stop();
      stream.current?.getTracks().forEach((t) => t.stop());
      media.current = null;
      stream.current = null;
    };
  }, [user, activity]);
  useEffect(() => {
    if (!recording) return;
    const timeout = window.setInterval(
      () => setElapsed((performance.now() - started.current) / 1000),
      250,
    );
    return () => clearInterval(timeout);
  }, [recording]);
  async function start() {
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
      setError(
        "Microphone recording requires HTTPS or localhost and a supported browser. Use written practice below.",
      );
      return;
    }
    if (media.current || pending) return;
    setPending(true);
    setError("");
    let acquired: MediaStream | undefined;
    try {
      acquired = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!alive.current) {
        acquired.getTracks().forEach((t) => t.stop());
        return;
      }
      const type = [
        "audio/webm;codecs=opus",
        "audio/mp4",
        "audio/ogg;codecs=opus",
        "audio/webm",
      ].find((t) => MediaRecorder.isTypeSupported(t));
      const capture = type
        ? new MediaRecorder(acquired, { mimeType: type })
        : new MediaRecorder(acquired);
      const chunks: Blob[] = [];
      capture.ondataavailable = (e) => {
        if (e.data.size) chunks.push(e.data);
      };
      capture.onerror = () => {
        wanted.current = false;
        if (media.current === capture) {
          media.current = null;
          stream.current = null;
        }
        acquired?.getTracks().forEach((t) => t.stop());
        if (alive.current) {
          setError(
            "Recording stopped unexpectedly. Try again or use written practice.",
          );
          setRecording(false);
          setPending(false);
        }
      };
      capture.onstop = async () => {
        acquired?.getTracks().forEach((t) => t.stop());
        if (media.current === capture) {
          media.current = null;
          stream.current = null;
        }
        if (!alive.current) return;
        setRecording(false);
        if (!wanted.current) {
          setPending(false);
          return;
        }
        wanted.current = false;
        const total = (performance.now() - started.current) / 1000,
          mime = capture.mimeType || chunks[0]?.type || "audio/webm";
        if (!chunks.length) {
          setError("No audio was captured. Try recording again.");
          setPending(false);
          return;
        }
        try {
          const raw = new Blob(chunks, { type: mime });
          const blob = mime.startsWith("audio/webm")
            ? await fixWebmDuration(raw, total * 1000, { logger: false })
            : raw;
          await addRecording({
            id: crypto.randomUUID(),
            userId: user,
            activity,
            blob,
            mime,
            duration: total,
            created: new Date().toISOString(),
            transcript: "",
            goal: "",
            checks: [],
          });
          const rows = await listRecords(user);
          if (alive.current)
            setRecords(rows.filter((r) => r.activity === activity));
        } catch {
          if (alive.current)
            setError(
              "The browser could not save this recording. Check available site storage or use written practice.",
            );
        } finally {
          if (alive.current) setPending(false);
        }
      };
      stream.current = acquired;
      media.current = capture;
      started.current = performance.now();
      wanted.current = true;
      capture.start();
      setElapsed(0);
      setRecording(true);
      setPending(false);
    } catch (e) {
      acquired?.getTracks().forEach((t) => t.stop());
      stream.current = null;
      media.current = null;
      wanted.current = false;
      if (alive.current) {
        const name = (e as Error).name;
        setError(
          name === "NotAllowedError"
            ? "Microphone permission was denied. Allow access in browser settings or use written practice."
            : name === "NotFoundError"
              ? "No microphone was found. Connect one or use written practice."
              : "The microphone could not start. Try again or use written practice.",
        );
        setPending(false);
      }
    }
  }
  function stop() {
    if (media.current?.state === "recording") {
      setPending(true);
      media.current.stop();
      stream.current?.getTracks().forEach((t) => t.stop());
    }
  }
  async function remove(r: Recording) {
    try {
      await deleteRecording(user, r);
      setRecords((items) => items.filter((x) => x.id !== r.id));
    } catch {
      setError("The recording could not be deleted. Try again.");
    }
  }
  const latestGoal = records.find((r) => r.goal)?.goal;
  return (
    <section className="studio panel">
      <div className="studio-top">
        <span className="tile-icon teal">
          <AudioLines size={23} />
        </span>
        <div>
          <h2>Voice studio</h2>
          <p className="muted">
            Record, listen, choose one improvement, and try again.
          </p>
        </div>
      </div>
      {latestGoal && (
        <p className="note">Your improvement goal · {latestGoal}</p>
      )}
      <div className={"record-zone" + (recording ? " active" : "")}>
        <div className="timer" aria-label={"Elapsed " + duration(elapsed)}>
          {duration(elapsed)}
        </div>
        <span className="muted" role="status">
          {recording
            ? "● Recording"
            : pending
              ? "Preparing…"
              : "Suggested time · " + duration(seconds)}
        </span>
        <div>
          {recording ? (
            <button className="stop-btn" onClick={stop}>
              <Square size={17} fill="currentColor" /> Stop recording
            </button>
          ) : (
            <button className="primary" disabled={pending} onClick={start}>
              <Mic size={18} />
              {records.length ? "Record another attempt" : "Start recording"}
            </button>
          )}
        </div>
      </div>
      {error && (
        <p role="alert" className="error note">
          {error}
        </p>
      )}
      {records.length > 0 && (
        <div className="record-list">
          {records.map((r) => (
            <div className="record-item" key={r.id}>
              <div className="row-between">
                <h3>
                  Attempt {r.number}{" "}
                  <span className="muted">· {duration(r.duration)}</span>
                </h3>
                <button
                  className="icon-btn"
                  title="Delete recording"
                  aria-label={"Delete attempt " + r.number}
                  onClick={() => void remove(r)}
                >
                  <Trash2 size={17} />
                </button>
              </div>
              <Audio value={r} />
              <Feedback
                value={r}
                checks={checks}
                hint={hint}
                onSave={async (updated) => {
                  try {
                    await editRecording(user, updated);
                    setRecords((items) =>
                      items.map((x) => (x.id === updated.id ? updated : x)),
                    );
                  } catch {
                    setError("Feedback could not be saved.");
                    throw new Error("Could not save feedback");
                  }
                }}
              />
            </div>
          ))}
        </div>
      )}
      {records.length > 1 && <Compare records={records} />}
      <details className="written">
        <summary>
          {writing
            ? "Writing task and written practice"
            : "Practise without a microphone"}
        </summary>
        {writing && <p>{writing}</p>}
        <label>
          Your local draft
          <textarea
            value={draft}
            maxLength={12000}
            placeholder="Write or plan your answer here."
            onChange={(e) => {
              setDraft(e.target.value);
              setWritten("");
            }}
          />
        </label>
        <ul>
          {checks.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        <button
          className="outline-btn"
          onClick={() =>
            writeDraft(user, activity, draft)
              .then(() => setWritten("Draft saved in this browser."))
              .catch(() => setWritten("Could not save this draft."))
          }
        >
          Save local draft
        </button>
        {written && (
          <p role="status" className="muted">
            {written}
          </p>
        )}
      </details>
      <LocalNotice />
    </section>
  );
}
export function Recordings({ user }: { user: string }) {
  const [rows, setRows] = useState<Recording[] | null>(null),
    [error, setError] = useState("");
  useEffect(() => {
    let live = true;
    listRecords(user)
      .then((values) => {
        if (live) setRows(values);
      })
      .catch(() => {
        if (live) {
          setError("Could not open recording storage.");
          setRows([]);
        }
      });
    return () => {
      live = false;
    };
  }, [user]);
  const byActivity = Map.groupBy(rows ?? [], (r) => r.activity);
  return (
    <>
      <LocalNotice />
      {error && (
        <p className="error note" role="alert">
          {error}
        </p>
      )}
      {rows === null ? (
        <p>Loading recordings…</p>
      ) : rows.length === 0 ? (
        <div className="panel empty">
          <Mic size={28} />
          <h2>No recordings in this browser</h2>
          <p>Record your first attempt in a speaking activity.</p>
          <Link className="primary" href="/learn/speaking">
            Browse speaking practice
          </Link>
        </div>
      ) : (
        [...byActivity].map(([id, records]) => (
          <section className="panel" key={id}>
            <h2>
              {findActivity(id)?.title ??
                (id.startsWith("gd-")
                  ? "GD rehearsal · " + id.slice(3)
                  : "Practice · " + id)}
            </h2>
            {records.map((r) => (
              <div className="record-item" key={r.id}>
                <div className="row-between">
                  <strong>
                    Attempt {r.number} · {duration(r.duration)}
                  </strong>
                  <button
                    className="icon-btn"
                    aria-label={"Delete attempt " + r.number}
                    onClick={() =>
                      deleteRecording(user, r)
                        .then(() =>
                          setRows(
                            (values) =>
                              values?.filter((x) => x.id !== r.id) ?? [],
                          ),
                        )
                        .catch(() =>
                          setError("Could not delete this recording."),
                        )
                    }
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
                <Audio value={r} />
                {r.goal && <p className="muted">Improvement · {r.goal}</p>}
              </div>
            ))}
            {records.length > 1 && <Compare records={records} />}
          </section>
        ))
      )}
    </>
  );
}
