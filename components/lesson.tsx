"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check, ChevronRight, ListChecks, Mic } from "lucide-react";
import { correct, type Lesson, type Question } from "../content/grammar";
import { activityLanguage, type Activity } from "../content/speaking";
import { Studio } from "./studio";
import type { Workspace } from "../lib/types";
export type Save = (input: Record<string, unknown>) => Promise<boolean>;
export function Quiz({
  questions,
  id,
  save,
  diagnostic = false,
}: {
  questions: Question[];
  id: string;
  save: Save;
  diagnostic?: boolean;
}) {
  const [index, setIndex] = useState(0),
    [draft, setDraft] = useState(""),
    [answers, setAnswers] = useState<string[]>([]),
    [checked, setChecked] = useState(false),
    [complete, setComplete] = useState(false),
    [busy, setBusy] = useState(false),
    [attempt, setAttempt] = useState(""),
    [review, setReview] = useState([false, false, false]);
  const current = questions[index],
    graded = questions.filter((q) => !q.open),
    total = graded.length;
  const last = index === questions.length - 1;
  const score = graded.filter((q, i) => correct(q, answers[i] ?? "")).length;
  function next() {
    setIndex(index + 1);
    setChecked(false);
    setDraft("");
  }
  async function finish() {
    const key = attempt || crypto.randomUUID();
    setAttempt(key);
    setBusy(true);
    const ok = await save({
      kind: "attempt",
      id: key,
      activity: id,
      answers: graded.map((q) => answers[questions.indexOf(q)] ?? ""),
      review,
    });
    setBusy(false);
    if (ok) setComplete(true);
  }
  if (complete)
    return (
      <section className="panel success-panel">
        <span className="tile-icon teal">
          <Check size={25} />
        </span>
        <h2>{diagnostic ? "Diagnostic saved" : "Practice complete"}</h2>
        <p>
          You answered {score} of {total} graded questions correctly.
        </p>
        {diagnostic && (
          <p>
            Suggested starting stage ·{" "}
            <strong>
              {score >= 5 && review.filter(Boolean).length >= 2
                ? "Placement & Workplace"
                : score >= 3
                  ? "Application"
                  : "Foundation"}
            </strong>
          </p>
        )}
        <Link href="/learn/review" className="outline-btn">
          Review missed questions <ArrowRight size={16} />
        </Link>
      </section>
    );
  return (
    <section className="panel quiz">
      <div className="row-between">
        <h2>
          <ListChecks size={22} />{" "}
          {diagnostic ? "Grammar diagnostic" : "Practice questions"}
        </h2>
        <span className="pill">
          {index + 1} / {questions.length}
        </span>
      </div>
      <div className="progress-line" aria-hidden="true">
        <span
          style={{
            width: ((index + Number(checked)) / questions.length) * 100 + "%",
          }}
        />
      </div>
      <fieldset>
        <legend>{current.prompt}</legend>
        {current.options ? (
          <div className="options">
            {current.options.map((option, i) => (
              <label
                className={"option" + (draft === option ? " selected" : "")}
                key={option}
              >
                <input
                  type="radio"
                  name={"q-" + current.id}
                  value={option}
                  checked={draft === option}
                  disabled={checked}
                  onChange={() => setDraft(option)}
                />
                <span className="option-letter">
                  {String.fromCharCode(65 + i)}
                </span>
                {option}
              </label>
            ))}
          </div>
        ) : current.open ? (
          <label className="sr-label">
            Optional self-review draft
            <textarea
              placeholder="Write a practice answer, or say it aloud."
              disabled={checked}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              maxLength={2000}
            />
          </label>
        ) : (
          <label className="sr-label">
            Your answer
            <input
              placeholder="Type your answer"
              disabled={checked}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              maxLength={320}
            />
          </label>
        )}
      </fieldset>
      {checked && (
        <div
          className={
            "note " +
            (!current.open && !correct(current, draft) ? "correction" : "")
          }
          role="status"
        >
          <strong>
            {current.open
              ? "Sample answer"
              : correct(current, draft)
                ? "Correct"
                : "Accepted answer"}
          </strong>
          {(current.open || !correct(current, draft)) && (
            <p>{current.answers.join(" · ")}</p>
          )}
          <p>{current.feedback}</p>
        </div>
      )}
      {checked && last && diagnostic && (
        <div className="checks">
          <h3>After your speaking self-review</h3>
          {[
            "I can speak in complete thoughts.",
            "I gave a concrete example.",
            "I finished with a clear takeaway.",
          ].map((item, i) => (
            <label key={item}>
              <input
                type="checkbox"
                checked={review[i]}
                onChange={(e) =>
                  setReview(
                    review.map((v, j) => (j === i ? e.target.checked : v)),
                  )
                }
              />
              {item}
            </label>
          ))}
        </div>
      )}
      <div className="row-end">
        {!checked ? (
          <button
            className="primary"
            disabled={!current.open && !draft.trim()}
            onClick={() => {
              setAnswers([...answers, draft]);
              setChecked(true);
            }}
          >
            {current.open ? "Show sample" : "Check answer"}
            <ArrowRight size={17} />
          </button>
        ) : last ? (
          <button
            className="primary"
            disabled={busy}
            onClick={() => void finish()}
          >
            {busy ? "Saving…" : "Finish and save"}
            <Check size={17} />
          </button>
        ) : (
          <button className="primary" onClick={next}>
            Next question
            <ChevronRight size={17} />
          </button>
        )}
      </div>
    </section>
  );
}
export function LessonView({
  lesson,
  data,
  save,
}: {
  lesson: Lesson;
  data: Workspace;
  save: Save;
}) {
  const [language, setLanguage] = useState(data.profile?.language ?? "English");
  return (
    <>
      <section className="panel">
        <div className="row-between">
          <h2>The rule in practice</h2>
          <label className="sr-label language">
            Explanation language
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option>English</option>
              <option>Marathi</option>
              <option>Hindi</option>
            </select>
          </label>
        </div>
        <p className="lesson-copy">{lesson.explain}</p>
        {language !== "English" && (
          <p className="note" lang={language === "Marathi" ? "mr" : "hi"}>
            {language === "Marathi" ? lesson.mr : lesson.hi}
          </p>
        )}
        <h3>Worked examples</h3>
        <ol className="examples">
          {lesson.examples.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ol>
        <p className="note correction">
          <strong>Common mistake</strong>
          <br />
          {lesson.mistake}
        </p>
        {lesson.source && (
          <details className="source">
            <summary>Curriculum source</summary>
            {lesson.source}
          </details>
        )}
      </section>
      <Quiz
        key={lesson.id}
        questions={lesson.questions}
        id={lesson.id}
        save={save}
      />
      <Link
        className="linked-practice panel"
        href={"/learn/speaking/" + lesson.activity}
      >
        <span className="tile-icon teal">
          <Mic size={22} />
        </span>
        <div>
          <h3>Apply it in speaking practice</h3>
          <p className="muted">Use this grammar in a placement scenario.</p>
        </div>
        <ArrowRight size={20} />
      </Link>
    </>
  );
}
function ScenarioVisual({ id }: { id: string }) {
  const chart =
    id === "describe-chart"
      ? [24, 31, 31, 19]
      : id === "chart-talk"
        ? [12, 5, 3]
        : null;
  if (chart) {
    const labels =
      id === "describe-chart"
        ? ["Week 1", "Week 2", "Week 3", "Week 4"]
        : ["Interviews", "GDs", "Résumé reviews"];
    return (
      <figure className="scenario-chart">
        <figcaption>
          {id === "describe-chart"
            ? "Club attendance by week"
            : "Placement practice preferences · 20 responses"}
        </figcaption>
        {chart.map((n, i) => (
          <div className="chart-row" key={labels[i]}>
            <span>{labels[i]}</span>
            <span className="chart-track" aria-hidden="true">
              <i
                style={{
                  width: (100 * n) / (id === "describe-chart" ? 35 : 20) + "%",
                }}
              />
            </span>
            <strong>{n}</strong>
          </div>
        ))}
      </figure>
    );
  }
  if (id === "describe-image")
    return (
      <figure className="scenario-chart">
        <figcaption>Floor plan · view from above</figcaption>
        <div className="floorplan">
          <span className="floor-stage">Demo stage</span>
          <span className="floor-stalls">Stalls along left wall</span>
          <span className="floor-route" aria-label="Open walkway">
            ↑
          </span>
          <span className="floor-desk">Registration desk</span>
          <span className="floor-entry">Entrance</span>
        </div>
      </figure>
    );
  return null;
}
export function ActivityView({
  activity,
  data,
  save,
  hideComplete = false,
}: {
  activity: Activity;
  data: Workspace;
  save: Save;
  hideComplete?: boolean;
}) {
  const [hints, setHints] = useState(true),
    [follow, setFollow] = useState(false),
    [speech, setSpeech] = useState(""),
    [busy, setBusy] = useState(false);
  const a = activity,
    done = data.entries.some((e) => e.kind === "speaking" && e.id === a.id);
  const translation = activityLanguage[a.group];
  return (
    <>
      <section className="panel activity-prompt">
        <div className="row-between">
          <span className="pill">{a.seconds} seconds</span>
          <button className="outline-btn" onClick={() => setHints(!hints)}>
            {hints ? "Hide hints" : "Show hints"}
          </button>
        </div>
        <p className="muted">{a.scenario}</p>
        <h2>{a.prompt}</h2>
        <ScenarioVisual id={a.id} />
        {translation && data.profile?.language !== "English" && (
          <p className="note">
            {translation[data.profile?.language === "Marathi" ? 0 : 1]}
          </p>
        )}
        {hints && (
          <div className="hint">
            <h3>Plan your answer</h3>
            <ol>
              {a.hints.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ol>
            <p>
              <strong>Sample outline</strong> · {a.outline}
            </p>
          </div>
        )}
        <button className="text-btn" onClick={() => setFollow(!follow)}>
          {follow ? "Hide follow-up" : "Reveal follow-up question"}
        </button>
        {follow && <p className="note">{a.follow}</p>}
      </section>
      {a.drill && (
        <section className="panel">
          <h2>{a.drill.name}</h2>
          <p>{a.drill.instruction}</p>
          <blockquote>{a.drill.script}</blockquote>
          <button
            className="outline-btn"
            onClick={() => {
              if (!("speechSynthesis" in window)) {
                setSpeech(
                  "Speech playback is unavailable. Read the script aloud.",
                );
                return;
              }
              window.speechSynthesis.cancel();
              const utterance = new SpeechSynthesisUtterance(
                a.drill!.script.replaceAll("/", " "),
              );
              utterance.lang = "en-IN";
              utterance.rate = 0.88;
              utterance.onstart = () => setSpeech("Playing model…");
              utterance.onend = () =>
                setSpeech("Your turn. Repeat the script aloud.");
              utterance.onerror = () =>
                setSpeech(
                  "Speech playback is unavailable. Read the script aloud.",
                );
              window.speechSynthesis.speak(utterance);
            }}
          >
            Play example
          </button>
          {speech && (
            <p role="status" className="muted">
              {speech}
            </p>
          )}
        </section>
      )}
      <Studio
        key={data.id + ":" + a.id}
        user={data.id}
        activity={a.id}
        seconds={a.seconds}
        checks={a.checklist}
        hint={a.hints[0]}
        writing={a.writing}
      />
      {!hideComplete && (
        <div className="row-end">
          <button
            className="primary"
            disabled={done || busy}
            onClick={async () => {
              setBusy(true);
              await save({ kind: "speaking", id: a.id });
              setBusy(false);
            }}
          >
            {done
              ? "Practice complete"
              : busy
                ? "Saving…"
                : "Mark practice complete"}
            <Check size={17} />
          </button>
        </div>
      )}
    </>
  );
}
