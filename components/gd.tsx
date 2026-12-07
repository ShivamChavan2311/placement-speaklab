"use client";
import { useState } from "react";
import { ArrowRight, Check, MessageSquare, UsersRound } from "lucide-react";
import { discussions } from "../content/discussions";
import { Studio } from "./studio";
import type { Workspace } from "../lib/types";
import type { Save } from "./lesson";
export function Discussion({
  topic,
  data,
  save,
}: {
  topic: (typeof discussions)[number];
  data: Workspace;
  save: Save;
}) {
  const [step, setStep] = useState(0),
    [opening, setOpening] = useState(""),
    [reply, setReply] = useState(""),
    [closing, setClosing] = useState(""),
    [view, setView] = useState(0),
    [views, setViews] = useState(topic.views),
    [mode, setMode] = useState("guided"),
    [message, setMessage] = useState(""),
    [follow, setFollow] = useState(""),
    [feedback, setFeedback] = useState(""),
    [checks, setChecks] = useState<boolean[]>([]),
    [busy, setBusy] = useState(false),
    [saved, setSaved] = useState(false),
    [id] = useState(
      () => globalThis.crypto?.randomUUID?.() ?? "gd-" + Date.now(),
    );
  const labels = [
    "Opening point",
    "Respond to a viewpoint",
    "Closing summary",
    "Review",
  ];
  const current = step === 0 ? opening : step === 1 ? reply : closing;
  const written = step === 0 ? setOpening : step === 1 ? setReply : setClosing;
  const guidance = !checks[0]
    ? "Put your position in the first sentence."
    : !checks[1]
      ? "Add one campus example and explain how it supports your reason."
      : !checks[2]
        ? "Start your reply by restating one argument you heard."
        : !checks[3]
          ? "End by naming a workable next step or compromise."
          : "Replace one general claim with a specific observation or example.";
  async function advance() {
    setBusy(true);
    setMessage("");
    if (mode === "ai") {
      try {
        const result = await fetch("/api/gd", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: topic.id,
            phase: ["views", "follow", "feedback"][step],
            opening,
            reply,
            closing,
            view,
            selected: views[view].point,
          }),
        });
        const output = await result.json();
        if (!result.ok) throw new Error(output.message);
        if (step === 0)
          setViews(
            topic.views.map((item, i) => ({ ...item, point: output.views[i] })),
          );
        if (step === 1) setFollow(output.follow);
        if (step === 2) setFeedback(output.feedback);
      } catch {
        setMessage("AI practice is unavailable. You can finish in Guided GD.");
        setMode("guided");
      }
    }
    setStep(step + 1);
    setBusy(false);
  }
  return (
    <>
      <section className="panel">
        <div className="row-between">
          <span className="pill">
            <UsersRound size={16} /> {mode === "ai" ? "AI GD" : "Guided GD"}
          </span>
          {data.ai && step === 0 && (
            <label className="sr-label">
              Mode
              <select value={mode} onChange={(e) => setMode(e.target.value)}>
                <option value="guided">Guided GD</option>
                <option value="ai">AI GD</option>
              </select>
            </label>
          )}
        </div>
        <p className="lesson-copy">{topic.brief}</p>
        <p>
          <strong>Discussion goal</strong> · Take a position, address a distinct
          argument, and summarize a possible next step.
        </p>
        {mode === "ai" && (
          <p className="note">
            When you submit a turn, the AI service processes the text you
            entered here. Voice recordings and local transcripts are excluded.
          </p>
        )}
        <div className="step-line">
          {labels.map((label, i) => (
            <span
              key={label}
              className={i === step ? "current" : i < step ? "past" : ""}
            >
              {i + 1}. {label}
            </span>
          ))}
        </div>
        {message && (
          <p className="note" role="status">
            {message}
          </p>
        )}
        {step === 1 && (
          <fieldset>
            <legend>Choose the participant you want to reply to</legend>
            <div className="grid two">
              {views.map((v, i) => (
                <label
                  className={"viewpoint " + (view === i ? "selected" : "")}
                  key={v.name}
                >
                  <input
                    type="radio"
                    name="view"
                    checked={view === i}
                    onChange={() => setView(i)}
                  />
                  <strong>{v.name}</strong>
                  <span>{v.point}</span>
                </label>
              ))}
            </div>
          </fieldset>
        )}
        {step < 3 ? (
          <div className="gd-input">
            <h2>{labels[step]}</h2>
            <p>{[topic.opening, topic.reply, topic.closing][step]}</p>
            {step === 1 && (
              <p className="muted">
                Start with “{views[view].name}, I heard your point about…” and
                name the exact claim before adding your reason.
              </p>
            )}
            {step === 2 && (
              <details>
                <summary>Review both viewpoints</summary>
                {views.map((v) => (
                  <p key={v.name}>
                    <strong>{v.name}</strong> · {v.point}
                  </p>
                ))}
              </details>
            )}
            {step === 2 && follow && <p className="note">{follow}</p>}
            <label>
              {mode === "ai"
                ? "Text to submit to the AI service"
                : "Your contribution (optional in Guided GD)"}
              <textarea
                value={current}
                onChange={(e) => written(e.target.value)}
                maxLength={1800}
                placeholder={
                  step === 0
                    ? "My position is…"
                    : step === 1
                      ? "I see your point about…"
                      : "We heard two approaches…"
                }
              />
            </label>
            <div className="row-end">
              <button
                className="primary"
                disabled={busy || (mode === "ai" && !current.trim())}
                onClick={() => void advance()}
              >
                {busy
                  ? "Working…"
                  : mode === "ai"
                    ? "Submit text and continue"
                    : "Continue"}
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        ) : (
          <div className="gd-input">
            <h2>Discussion review</h2>
            {feedback && (
              <p className="note">
                <strong>AI feedback on submitted text</strong>
                <br />
                {feedback}
              </p>
            )}
            <p>Use this checklist to review what you said or wrote.</p>
            <div className="checks">
              {topic.rubric.map((item, i) => (
                <label key={item}>
                  <input
                    type="checkbox"
                    checked={Boolean(checks[i])}
                    onChange={(e) => {
                      const next = [...checks];
                      next[i] = e.target.checked;
                      setChecks(next);
                    }}
                  />
                  {item}
                </label>
              ))}
            </div>
            <p className="note">
              <strong>One improvement</strong>
              <br />
              {guidance}
            </p>
            <button
              className="primary"
              disabled={busy || saved}
              onClick={async () => {
                setBusy(true);
                const ok = await save({
                  kind: "gd",
                  id,
                  activity: topic.id,
                  data: {
                    opening,
                    reply,
                    closing,
                    view,
                    feedback: feedback || guidance,
                  },
                });
                setSaved(ok);
                setBusy(false);
              }}
            >
              {saved ? (
                <>
                  <Check size={17} /> Session saved
                </>
              ) : busy ? (
                "Saving…"
              ) : (
                <>
                  <MessageSquare size={17} /> Save session to my account
                </>
              )}
            </button>
          </div>
        )}
      </section>
      {step < 3 && (
        <Studio
          key={topic.id}
          user={data.id}
          activity={"gd-" + topic.id}
          seconds={60}
          checks={topic.rubric}
          hint="Name the other participant’s argument before replying."
        />
      )}
    </>
  );
}
