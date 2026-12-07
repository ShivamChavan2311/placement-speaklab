"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  BookOpen,
  Bookmark,
  Check,
  ChevronRight,
  CircleHelp,
  Clock3,
  GraduationCap,
  House,
  ListChecks,
  LogOut,
  Menu,
  Mic,
  Search,
  Settings,
  Sparkles,
  UsersRound,
  X,
} from "lucide-react";
import { grammar, stages, correct, type Question } from "../content/grammar";
import {
  activities,
  findActivity,
  groups,
  type Activity,
} from "../content/speaking";
import { vocabulary, vocabGroups } from "../content/vocabulary";
import { discussions } from "../content/discussions";
import {
  assessmentScenes,
  checkpoints,
  diagnostic,
  mockSteps,
} from "../content/assessments";
import type { Entry, Profile, Workspace } from "../lib/types";
import { Brand } from "./brand";
import { ActivityView, LessonView, Quiz, type Save } from "./lesson";
import { Recordings } from "./studio";
import { Discussion } from "./gd";

const nav = [
  ["", "Dashboard", House],
  ["grammar", "Grammar", BookOpen],
  ["speaking", "Speaking", Mic],
  ["gd", "GD Practice", UsersRound],
  ["recordings", "My Recordings", AudioLines],
  ["settings", "Settings", Settings],
] as const;
const goals = ["Interview confidence", "GD practice", "Spoken English basics"];
const clean = (v: string) => v.toLowerCase().trim();
const link = (sub: string) => "/learn" + (sub ? "/" + sub : "");
const titleDate = (date: string) =>
  new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeZone: "Asia/Kolkata",
  }).format(new Date(date));
const backup: Profile = {
  name: "",
  level: "Beginner",
  goal: goals[0],
  language: "English",
};
function PageHeading({
  title,
  desc,
  crumb,
  badge,
}: {
  title: string;
  desc?: string;
  crumb?: [string, string];
  badge?: string;
}) {
  return (
    <header className="page-heading">
      {crumb && (
        <div className="breadcrumbs">
          <Link href={crumb[1]}>{crumb[0]}</Link>
          <ChevronRight size={15} />
          {badge || "Practice"}
        </div>
      )}
      <h1>{title}</h1>
      {desc && <p>{desc}</p>}
    </header>
  );
}
function ProfileForm({
  data,
  save,
  onboard = false,
}: {
  data: Workspace;
  save: Save;
  onboard?: boolean;
}) {
  const values = data.profile ?? backup;
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fields = Object.fromEntries(new FormData(e.currentTarget));
    setBusy(true);
    setSaved(await save({ kind: "profile", ...fields }));
    setBusy(false);
  }
  return (
    <section className="panel profile-form">
      <h2>{onboard ? "Your practice preferences" : "Profile preferences"}</h2>
      <form onSubmit={submit} onChange={() => setSaved(false)}>
        <div className="grid two">
          <label>
            Preferred name
            <input
              required
              name="name"
              defaultValue={values.name}
              maxLength={60}
              placeholder="Your first name"
            />
          </label>
          <label>
            English level
            <select name="level" defaultValue={values.level}>
              {["Beginner", "Intermediate", "Advanced"].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <label>
            Primary goal
            <select name="goal" defaultValue={values.goal}>
              {goals.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <label>
            Explanation language
            <select name="language" defaultValue={values.language}>
              {["English", "Marathi", "Hindi"].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
        </div>
        <button className="primary" disabled={busy}>
          {busy ? "Saving…" : onboard ? "Go to dashboard" : "Save preferences"}
          <ArrowRight size={17} />
        </button>
        {saved && !onboard && (
          <span className="muted" role="status">
            {" "}
            Preferences saved.
          </span>
        )}
      </form>
    </section>
  );
}
function Dashboard({ data }: { data: Workspace }) {
  const attempts = data.entries.filter((e) => e.kind === "attempt");
  const completed = new Set(attempts.map((a) => a.data.activity));
  const spoken = new Set(
    data.entries.filter((a) => a.kind === "speaking").map((a) => a.id),
  );
  const diag = attempts.find((a) => a.data.activity === "diagnostic")?.data
    .recommended;
  const next =
    grammar.find((l) => l.stage === diag && !completed.has(l.id)) ??
    grammar.find((l) => !completed.has(l.id));
  const goal = data.profile!.goal;
  const focusOrder =
    goal === "Interview confidence"
      ? ["intro", "project", "follow-up", "star"]
      : goal === "GD practice"
        ? ["gd-points", "agree", "counterpoint", "closing"]
        : [];
  const speaking =
    activities.find((a) => a.stage === diag && !spoken.has(a.id)) ??
    findActivity(focusOrder.find((id) => !spoken.has(id)) ?? "") ??
    activities.find((a) => !spoken.has(a.id));
  const promptSet = [
    "intro",
    "project",
    "story",
    "opinion",
    "status",
    "pitch",
    "follow-up",
    "clarify",
  ];
  const week = data.week;
  const prompt = findActivity(promptSet[week % promptSet.length])!;
  const missed = attempts.some((e) =>
    (e.data.graded as { correct: boolean }[] | undefined)?.some(
      (g) => !g.correct,
    ),
  );
  const recommendation =
    goal === "GD practice"
      ? {
          title: "Try a Guided GD",
          url: link("gd"),
          icon: UsersRound,
          desc: "Practise opening, replying and summarizing.",
        }
      : goal === "Interview confidence"
        ? {
            title: speaking?.title ?? "Placement practice session",
            url: speaking ? link("speaking/" + speaking.id) : link("mock"),
            icon: Mic,
            desc: "Rehearse a first-job interview answer.",
          }
        : {
            title: next?.title ?? "Review the grammar library",
            url: next ? link("grammar/" + next.id) : link("grammar"),
            icon: BookOpen,
            desc: "Build a clear grammar foundation.",
          };
  const Icon = recommendation.icon;
  return (
    <>
      <PageHeading
        title={"Welcome, " + data.profile!.name}
        desc="Build the English skills you’ll use in your next placement round."
      />
      <section className="dashboard-hero">
        <div>
          <span className="hero-mini">
            <Mic size={16} /> WEEKLY SPEAKING PROMPT
          </span>
          <h2>{prompt.title}</h2>
          <p>
            {prompt.scenario} {prompt.prompt}
          </p>
          <Link className="light-btn" href={link("speaking/" + prompt.id)}>
            Start practice <ArrowRight size={17} />
          </Link>
        </div>
        <div className="dash-wave" aria-hidden="true">
          {[
            16, 26, 34, 52, 28, 69, 92, 49, 33, 68, 104, 61, 42, 21, 38, 51, 28,
            12,
          ].map((h, i) => (
            <i key={i} style={{ height: h }} />
          ))}
        </div>
      </section>
      <div className="section-title">
        <h2>Continue learning</h2>
        <span className="muted">
          {diag ? String(diag) + " starting stage" : goal}
        </span>
      </div>
      <Link className="panel continue" href={recommendation.url}>
        <span className="tile-icon teal">
          <Icon size={24} />
        </span>
        <div>
          <strong>{recommendation.title}</strong>
          <p>{recommendation.desc}</p>
        </div>
        <ArrowRight size={20} />
      </Link>
      <div className="section-title">
        <h2>Your learning paths</h2>
      </div>
      <div className="grid two path-grid">
        <div className="panel path-card">
          <span className="tile-icon lavender">
            <BookOpen size={25} />
          </span>
          <h3>Grammar for Placements</h3>
          <p>
            Build accurate sentences for interviews, GDs and workplace
            conversations.
          </p>
          <div className="progress-line">
            <span
              style={{
                width:
                  (100 * grammar.filter((l) => completed.has(l.id)).length) /
                    grammar.length +
                  "%",
              }}
            />
          </div>
          <div className="row-between">
            <span className="muted">
              {grammar.filter((l) => completed.has(l.id)).length} of{" "}
              {grammar.length} complete
            </span>
            <Link
              className="text-btn"
              href={next ? link("grammar/" + next.id) : link("grammar")}
            >
              {next?.title ?? "Open library"} <ArrowRight size={16} />
            </Link>
          </div>
        </div>
        <div className="panel path-card">
          <span className="tile-icon teal">
            <Mic size={25} />
          </span>
          <h3>Speaking &amp; Communication</h3>
          <p>
            Rehearse introductions, project explanations and the questions that
            follow.
          </p>
          <div className="progress-line">
            <span
              style={{
                width:
                  (100 * activities.filter((a) => spoken.has(a.id)).length) /
                    activities.length +
                  "%",
              }}
            />
          </div>
          <div className="row-between">
            <span className="muted">
              {activities.filter((a) => spoken.has(a.id)).length} of{" "}
              {activities.length} complete
            </span>
            <Link
              className="text-btn"
              href={
                speaking ? link("speaking/" + speaking.id) : link("speaking")
              }
            >
              {speaking?.title ?? "Open activities"} <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
      <div className="section-title">
        <h2>Progress by stage</h2>
      </div>
      <section className="panel stage-progress">
        {stages.map((stage) => {
          const g = grammar.filter((a) => a.stage === stage),
            s = activities.filter((a) => a.stage === stage);
          return (
            <div key={stage}>
              <h3>{stage}</h3>
              <p>
                Grammar · {g.filter((x) => completed.has(x.id)).length}/
                {g.length}
              </p>
              <p>
                Speaking · {s.filter((x) => spoken.has(x.id)).length}/{s.length}
              </p>
            </div>
          );
        })}
      </section>
      <div className="grid two">
        <section className="panel">
          <h2>Recent quiz attempts</h2>
          {attempts.length ? (
            <ul className="simple-list">
              {attempts.slice(0, 4).map((a) => (
                <li key={a.id}>
                  <span>
                    {String(a.data.title)}
                    <small>{titleDate(a.created)}</small>
                  </span>
                  <strong>
                    {String(a.data.score)}/{String(a.data.total)}
                  </strong>
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted">Finish a quiz to see your progress here.</p>
          )}
          {missed && (
            <Link className="text-btn" href={link("review")}>
              Review mistakes <ArrowRight size={16} />
            </Link>
          )}
        </section>
        <section className="panel">
          <h2>Prepare for placement day</h2>
          <ul className="simple-list tools-list">
            <li>
              <Link href={link("diagnostic")}>
                <ListChecks size={19} /> Placement diagnostic{" "}
                <ArrowUpRight size={16} />
              </Link>
            </li>
            <li>
              <Link href={link("mock")}>
                <GraduationCap size={19} /> Full placement practice{" "}
                <ArrowUpRight size={16} />
              </Link>
            </li>
            <li>
              <Link href={link("vocabulary")}>
                <Bookmark size={19} /> Expression library{" "}
                <ArrowUpRight size={16} />
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </>
  );
}
function Catalog({
  type,
  data,
}: {
  type: "grammar" | "speaking";
  data: Workspace;
}) {
  const isGrammar = type === "grammar";
  const [query, setQuery] = useState(""),
    [group, setGroup] = useState("All topics");
  const topics = isGrammar ? [...new Set(grammar.map((l) => l.topic))] : groups;
  const completed = new Set(
    data.entries
      .filter((e) => e.kind === (isGrammar ? "attempt" : "speaking"))
      .map((e) => (isGrammar ? e.data.activity : e.id)),
  );
  const base = isGrammar
    ? grammar.map((l) => ({
        id: l.id,
        title: l.title,
        stage: l.stage,
        tag: l.topic,
        detail: l.explain,
      }))
    : activities.map((a) => ({
        id: a.id,
        title: a.title,
        stage: a.stage,
        tag: a.group,
        detail: a.scenario,
        seconds: a.seconds,
      }));
  return (
    <>
      <PageHeading
        title={
          isGrammar ? "Grammar for Placements" : "Speaking & Communication"
        }
        desc={
          isGrammar
            ? "Learn the rule, check your understanding, and apply it in a spoken answer."
            : "Practise campus conversations and placement answers at your own pace."
        }
      />
      <div className="filter-bar">
        <label className="search">
          <Search size={18} />
          <input
            aria-label="Search activities"
            placeholder={
              isGrammar ? "Find a grammar topic…" : "Find a speaking activity…"
            }
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <select
          aria-label="Filter by topic"
          value={group}
          onChange={(e) => setGroup(e.target.value)}
        >
          {["All topics", ...topics].map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        {isGrammar && (
          <Link href={link("vocabulary")} className="outline-btn">
            <Bookmark size={16} /> Expression library
          </Link>
        )}
      </div>
      {stages.map((stage, i) => {
        const full = base.filter((a) => a.stage === stage),
          rows = full.filter(
            (a) =>
              (group === "All topics" || group === a.tag) &&
              clean(a.title + " " + a.tag + " " + a.detail).includes(
                clean(query),
              ),
          );
        if (!rows.length && (query || group !== "All topics")) return null;
        const assess = checkpoints.find(
          (c) =>
            c.stage === stage &&
            c.type === (isGrammar ? "Grammar" : "Speaking"),
        )!;
        const done = full.filter((a) => completed.has(a.id)).length;
        const checkpointDone = data.entries.some((e) =>
          isGrammar
            ? e.kind === "attempt" && e.data.activity === assess.id
            : e.kind === "speaking" && e.id === assess.activity,
        );
        return (
          <section key={stage} className="catalog-stage">
            <div className="section-title">
              <h2>
                <span className="stage-number">{i + 1}</span> {stage}
              </h2>
              <span className="muted">
                {done} / {full.length} complete
              </span>
            </div>
            <div className="panel catalog-list">
              {rows.map((a) => (
                <Link
                  href={link(type + "/" + a.id)}
                  key={a.id}
                  className="catalog-row"
                >
                  <span
                    className={"tile-icon " + (isGrammar ? "lavender" : "teal")}
                  >
                    {isGrammar ? <BookOpen size={19} /> : <Mic size={19} />}
                  </span>
                  <span>
                    <strong>{a.title}</strong>
                    <small>
                      {a.tag}
                      {"seconds" in a ? " · " + a.seconds + " sec" : ""}
                    </small>
                  </span>
                  {completed.has(a.id) ? (
                    <Check size={20} className="teal-text" />
                  ) : (
                    <ChevronRight size={19} />
                  )}
                </Link>
              ))}
              {!query && group === "All topics" && (
                <Link
                  className="catalog-row checkpoint-row"
                  href={link("checkpoint/" + assess.id)}
                >
                  <span className="tile-icon warm">
                    <ListChecks size={19} />
                  </span>
                  <span>
                    <strong>{assess.title}</strong>
                    <small>
                      {checkpointDone ? "Completed" : "Stage checkpoint"}
                    </small>
                  </span>
                  <ChevronRight size={19} />
                </Link>
              )}
            </div>
          </section>
        );
      })}
      {!base.some(
        (a) =>
          (group === "All topics" || group === a.tag) &&
          clean(a.title + " " + a.tag + " " + a.detail).includes(clean(query)),
      ) && (
        <div className="panel empty">
          <h2>No matching practice</h2>
          <p>Try a different topic or search term.</p>
        </div>
      )}
    </>
  );
}
function Vocab({ data, save }: { data: Workspace; save: Save }) {
  const [query, setQuery] = useState(""),
    [group, setGroup] = useState("All expressions"),
    [bookmarks, setBookmarks] = useState(false),
    [pending, setPending] = useState("");
  const marked = new Set(
    data.entries.filter((e) => e.kind === "bookmark").map((e) => e.id),
  );
  const matches = vocabulary.filter(
    (v) =>
      (!bookmarks || marked.has(v.id)) &&
      (group === "All expressions" || group === v.group) &&
      clean(v.term + " " + v.meaning).includes(clean(query)),
  );
  return (
    <>
      <PageHeading
        title="Expression library"
        desc="Build a practical vocabulary for interviews, discussions, and work."
        crumb={["Grammar", link("grammar")]}
        badge="Expressions"
      />
      <div className="filter-bar">
        <label className="search">
          <Search size={18} />
          <input
            placeholder="Search expressions…"
            aria-label="Search expressions"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <select
          aria-label="Expression group"
          value={group}
          onChange={(e) => setGroup(e.target.value)}
        >
          {["All expressions", ...vocabGroups].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
        <button
          className={"outline-btn " + (bookmarks ? "selected" : "")}
          onClick={() => setBookmarks(!bookmarks)}
        >
          <Bookmark size={17} /> Bookmarks ({marked.size})
        </button>
      </div>
      <div className="grid two">
        {matches.map((v) => (
          <article key={v.id} className="panel expression">
            <div className="row-between">
              <span className="pill">{v.group}</span>
              <button
                disabled={pending === v.id}
                className="icon-btn"
                aria-pressed={marked.has(v.id)}
                aria-label={
                  (marked.has(v.id) ? "Remove bookmark for " : "Bookmark ") +
                  v.term
                }
                onClick={async () => {
                  setPending(v.id);
                  await save({
                    kind: "bookmark",
                    id: v.id,
                    remove: marked.has(v.id),
                  });
                  setPending("");
                }}
              >
                <Bookmark
                  size={19}
                  fill={marked.has(v.id) ? "currentColor" : "none"}
                />
              </button>
            </div>
            <h2>{v.term}</h2>
            <p>{v.meaning}</p>
            <blockquote>{v.example}</blockquote>
            <p className="muted">{v.note}</p>
            <details>
              <summary>Try the expression</summary>
              <p>Complete the sentence: {v.practice}</p>
              <details>
                <summary>Show answer</summary>
                <p>{v.answer}</p>
              </details>
            </details>
          </article>
        ))}
      </div>
      {!matches.length && (
        <div className="panel empty">
          <h2>No expressions found</h2>
          <p>
            {bookmarks
              ? "Bookmark an expression to practise it here."
              : "Try a different search term."}
          </p>
        </div>
      )}
    </>
  );
}
function Retry({ question, answer }: { question: Question; answer: string }) {
  const [draft, setDraft] = useState(""),
    [result, setResult] = useState(false);
  return (
    <details className="panel retry">
      <summary>{question.prompt}</summary>
      <p className="muted">Your earlier answer · {answer || "No answer"}</p>
      {question.options ? (
        <label>
          Try again
          <select
            value={draft}
            onChange={(e) => {
              setDraft(e.target.value);
              setResult(false);
            }}
          >
            <option value="">Choose an answer</option>
            {question.options.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
      ) : (
        <label>
          Try again
          <input
            value={draft}
            onChange={(e) => {
              setDraft(e.target.value);
              setResult(false);
            }}
          />
        </label>
      )}
      <button
        className="outline-btn"
        disabled={!draft.trim()}
        onClick={() => setResult(true)}
      >
        Check answer
      </button>
      {result && (
        <div className="note" role="status">
          <strong>
            {correct(question, draft)
              ? "Correct"
              : "Accepted answer · " + question.answers.join(" · ")}
          </strong>
          <p>{question.feedback}</p>
        </div>
      )}
    </details>
  );
}
function Review({ entries }: { entries: Entry[] }) {
  const latest = new Map<string, { question: Question; answer: string }>();
  for (const e of entries.filter((x) => x.kind === "attempt")) {
    const qs =
      grammar.find((l) => l.id === e.data.activity)?.questions ??
      (e.data.activity === "diagnostic"
        ? diagnostic
        : checkpoints.find((c) => c.id === e.data.activity)
      )?.questions ??
      [];
    for (const grade of (e.data.graded as {
      id: string;
      answer: string;
      correct: boolean;
    }[]) ?? []) {
      const q = qs.find((x) => x.id === grade.id);
      if (q && !grade.correct && !latest.has(q.id))
        latest.set(q.id, { question: q, answer: grade.answer });
    }
  }
  return (
    <>
      <PageHeading
        title="Mistake review"
        desc="Try missed questions again and read the rule behind each answer."
        crumb={["Dashboard", link("")]}
        badge="Mistake review"
      />
      {latest.size ? (
        [...latest.values()].map((x) => <Retry key={x.question.id} {...x} />)
      ) : (
        <div className="panel empty">
          <h2>No missed questions yet</h2>
          <Link href={link("grammar")} className="primary">
            Open grammar lessons
          </Link>
        </div>
      )}
    </>
  );
}
function GDCatalog({ data }: { data: Workspace }) {
  const [theme, setTheme] = useState("All topics");
  const saved = data.entries.filter((e) => e.kind === "gd");
  return (
    <>
      <PageHeading
        title="GD Practice"
        desc="Take a position, respond to a different view, and close with a clear summary."
      />
      <div className="filter-bar">
        <select
          aria-label="Discussion theme"
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
        >
          {["All topics", ...new Set(discussions.map((d) => d.theme))].map(
            (t) => (
              <option key={t}>{t}</option>
            ),
          )}
        </select>
        <span className="pill">Guided GD · no AI key needed</span>
      </div>
      <div className="grid two">
        {discussions
          .filter((d) => theme === "All topics" || d.theme === theme)
          .map((d) => (
            <Link
              href={link("gd/" + d.id)}
              key={d.id}
              className="panel gd-card"
            >
              <span className="tile-icon teal">
                <UsersRound size={23} />
              </span>
              <small>{d.theme}</small>
              <h2>{d.title}</h2>
              <p>{d.brief}</p>
              <span className="text-btn">
                Start discussion <ArrowRight size={16} />
              </span>
            </Link>
          ))}
      </div>
      {saved.length > 0 && (
        <section className="panel">
          <h2>Saved sessions</h2>
          {saved.map((e) => (
            <details key={e.id}>
              <summary>
                {discussions.find((d) => d.id === e.data.activity)?.title} ·{" "}
                {titleDate(e.created)}
              </summary>
              <p>
                <strong>Opening</strong> · {String(e.data.opening)}
              </p>
              <p>
                <strong>Reply</strong> · {String(e.data.reply)}
              </p>
              <p>
                <strong>Closing</strong> · {String(e.data.closing)}
              </p>
              <p>
                <strong>Feedback</strong> · {String(e.data.feedback)}
              </p>
            </details>
          ))}
        </section>
      )}
    </>
  );
}
function AssessedActivity({
  id,
  data,
  save,
  hideComplete = false,
}: {
  id: string;
  data: Workspace;
  save: Save;
  hideComplete?: boolean;
}) {
  const [activityId, title, prompt, checklist] = assessmentScenes.find(
    (s) => s[0] === id,
  )!;
  const scene: Activity = {
    id: activityId,
    title,
    prompt,
    checklist: checklist.split("; "),
    scenario:
      "Use a fresh example and practise as you would in a placement round.",
    seconds: 60,
    hints: [
      "Plan one main point",
      "Choose one concrete example",
      "End with a clear next step",
    ],
    outline: "Opening point → example → takeaway",
    follow: "What is one detail you could explain more clearly?",
    group: "Placement check",
    stage: "Placement & Workplace",
    origin: "newly authored",
  };
  return (
    <ActivityView
      activity={scene}
      data={data}
      save={save}
      hideComplete={hideComplete}
    />
  );
}
function Mock({ data, save }: { data: Workspace; save: Save }) {
  const [step, setStep] = useState(0),
    [done, setDone] = useState(false),
    [busy, setBusy] = useState(false);
  const a = findActivity(mockSteps[step]);
  return (
    <>
      <PageHeading
        title="Placement practice session"
        desc="Rehearse four consecutive placement tasks in one sitting."
        crumb={["Dashboard", link("")]}
        badge="Full practice"
      />
      <div className="panel step-line">
        {[
          "Introduction",
          "Project explanation",
          "Interview follow-up",
          "GD response",
        ].map((x, i) => (
          <span
            key={x}
            className={i === step ? "current" : i < step ? "past" : ""}
          >
            {i + 1}. {x}
          </span>
        ))}
      </div>
      {done ? (
        <div className="panel empty">
          <h2>Session complete</h2>
          <p>Compare your local takes or practise another round.</p>
          <Link href={link("recordings")} className="primary">
            My recordings
          </Link>
        </div>
      ) : (
        a && (
          <>
            <ActivityView
              key={a.id}
              activity={a}
              data={data}
              save={save}
              hideComplete
            />
            <div className="row-end">
              <button
                className="primary"
                disabled={busy}
                onClick={async () => {
                  if (step < 3) {
                    setStep(step + 1);
                    window.scrollTo({ top: 0 });
                  } else {
                    setBusy(true);
                    setDone(
                      await save({ kind: "speaking", id: "mock-placement" }),
                    );
                    setBusy(false);
                  }
                }}
              >
                {step === 3 ? "Finish session" : "Next station"}{" "}
                <ArrowRight size={17} />
              </button>
            </div>
          </>
        )
      )}
    </>
  );
}
export function Lab({ initial }: { initial: Workspace }) {
  const path = usePathname(),
    [data, setData] = useState(initial),
    [error, setError] = useState(""),
    [mobile, setMobile] = useState(false),
    [exit, setExit] = useState(false);
  const [area = "", id = ""] = path.split("/").slice(2);
  useEffect(() => {
    if (typeof BroadcastChannel === "undefined") return;
    const channel = new BroadcastChannel("speaklab-account");
    channel.onmessage = () => window.location.reload();
    return () => channel.close();
  }, []);
  const save: Save = async (input) => {
    setError("");
    try {
      const r = await fetch("/api/workspace", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      const result = await r.json();
      if (r.status === 401) {
        window.location.replace("/");
        return false;
      }
      if (!r.ok || result.id !== data.id)
        throw new Error(result.message || "Could not save your work.");
      setData(result);
      return true;
    } catch (e) {
      setError((e as Error).message);
      return false;
    }
  };
  async function signout() {
    setExit(true);
    try {
      const result = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: '{"action":"signout"}',
      });
      if (!result.ok) throw new Error();
      if (typeof BroadcastChannel !== "undefined") {
        const channel = new BroadcastChannel("speaklab-account");
        channel.postMessage("signout");
        channel.close();
      }
      window.location.replace("/");
    } catch {
      setExit(false);
      setError("Could not sign out. Try again.");
    }
  }
  let screen: ReactNode;
  const lesson = grammar.find((l) => l.id === id),
    activity = findActivity(id),
    topic = discussions.find((d) => d.id === id),
    checkpoint = checkpoints.find((c) => c.id === id);
  if (!data.profile)
    screen = (
      <>
        <PageHeading
          title="Set up your practice space"
          desc="Choose a starting goal. You can use both learning paths at any time."
        />
        <ProfileForm data={data} save={save} onboard />
      </>
    );
  else if (area === "") screen = <Dashboard data={data} />;
  else if (area === "grammar" && !id)
    screen = <Catalog key="grammar" type="grammar" data={data} />;
  else if (area === "speaking" && !id)
    screen = <Catalog key="speaking" type="speaking" data={data} />;
  else if (area === "grammar" && lesson)
    screen = (
      <>
        <PageHeading
          title={lesson.title}
          desc={lesson.topic}
          crumb={["Grammar", link("grammar")]}
          badge={lesson.stage}
        />
        <LessonView key={id} lesson={lesson} data={data} save={save} />
      </>
    );
  else if (area === "speaking" && activity)
    screen = (
      <>
        <PageHeading
          title={activity.title}
          desc={activity.group}
          crumb={["Speaking", link("speaking")]}
          badge={activity.stage}
        />
        <ActivityView key={id} activity={activity} data={data} save={save} />
      </>
    );
  else if (area === "gd" && !id) screen = <GDCatalog data={data} />;
  else if (area === "gd" && topic)
    screen = (
      <>
        <PageHeading
          title={topic.title}
          crumb={["GD Practice", link("gd")]}
          badge={topic.theme}
        />
        <Discussion key={id} topic={topic} data={data} save={save} />
      </>
    );
  else if (area === "recordings")
    screen = (
      <>
        <PageHeading
          title="My Recordings"
          desc="Listen to your saved voice practice and compare attempts."
        />
        <Recordings user={data.id} />
      </>
    );
  else if (area === "settings")
    screen = (
      <>
        <PageHeading title="Settings" desc={data.email} />
        <ProfileForm data={data} save={save} />
        <section className="panel">
          <h2>Account security</h2>
          <p className="muted">
            Sign out on a shared computer after practising.
          </p>
          <button
            className="outline-btn"
            disabled={exit}
            onClick={() => void signout()}
          >
            <LogOut size={16} /> Sign out
          </button>
        </section>
      </>
    );
  else if (area === "vocabulary") screen = <Vocab data={data} save={save} />;
  else if (area === "review") screen = <Review entries={data.entries} />;
  else if (area === "diagnostic")
    screen = (
      <>
        <PageHeading
          title="Placement diagnostic"
          desc="Answer six questions and reflect on a short spoken response to find a starting stage."
          crumb={["Dashboard", link("")]}
          badge="Diagnostic"
        />
        <AssessedActivity
          id={diagnostic.activity}
          data={data}
          save={save}
          hideComplete
        />
        <Quiz
          questions={diagnostic.questions}
          id="diagnostic"
          save={save}
          diagnostic
        />
      </>
    );
  else if (area === "checkpoint" && checkpoint)
    screen = (
      <>
        <PageHeading
          title={checkpoint.title}
          crumb={[checkpoint.type, link(checkpoint.type.toLowerCase())]}
          badge={checkpoint.stage}
        />
        {checkpoint.type === "Grammar" ? (
          <Quiz key={id} questions={checkpoint.questions} id={id} save={save} />
        ) : (
          <AssessedActivity
            key={id}
            id={checkpoint.activity}
            data={data}
            save={save}
          />
        )}
      </>
    );
  else if (area === "mock") screen = <Mock data={data} save={save} />;
  else
    screen = (
      <>
        <PageHeading title="Practice page not found" />
        <Link className="primary" href={link("")}>
          Go to dashboard
        </Link>
      </>
    );
  return (
    <div className="layout">
      <aside className={"sidebar " + (mobile ? "open" : "")}>
        <Link
          className="side-brand"
          href={link("")}
          onClick={() => setMobile(false)}
        >
          <Brand />
        </Link>
        {data.profile && (
          <>
            <nav aria-label="Main navigation">
              {nav.map(([route, label, Icon]) => (
                <Link
                  href={link(route)}
                  key={route}
                  className={route === area ? "active" : ""}
                  aria-current={route === area ? "page" : undefined}
                  onClick={() => {
                    setMobile(false);
                    setError("");
                  }}
                >
                  <Icon size={20} />
                  {label}
                </Link>
              ))}
            </nav>
            <div className="side-extra">
              <Link href={link("diagnostic")} onClick={() => setMobile(false)}>
                <CircleHelp size={18} /> Diagnostic
              </Link>
              <Link href={link("vocabulary")} onClick={() => setMobile(false)}>
                <Bookmark size={18} /> Expressions
              </Link>
            </div>
          </>
        )}
        <div className="sidebar-foot">
          <span className="avatar">
            {(data.profile?.name || data.email).slice(0, 1).toUpperCase()}
          </span>
          <span>
            <strong>{data.profile?.name || "My account"}</strong>
            <small>{data.email}</small>
          </span>
          <button
            className="icon-btn"
            aria-label="Sign out"
            disabled={exit}
            onClick={() => void signout()}
          >
            <LogOut size={17} />
          </button>
        </div>
      </aside>
      <div className="main-layout">
        <header className="app-top">
          <button
            className="icon-btn menu-btn"
            aria-label={mobile ? "Close navigation" : "Open navigation"}
            onClick={() => setMobile(!mobile)}
          >
            {mobile ? <X size={24} /> : <Menu size={24} />}
          </button>
          <span>Placement practice</span>
          <span className="app-top-right">
            <Sparkles size={16} /> My workspace
          </span>
        </header>
        <main className="app-content">
          {error && (
            <p className="note error" role="alert">
              {error}
            </p>
          )}
          {exit ? <div className="panel">Signing out…</div> : screen}
        </main>
      </div>
    </div>
  );
}
