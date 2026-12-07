import { NextRequest, NextResponse } from "next/server";
import {
  identity,
  workspace,
  storeProfile,
  storeEntry,
} from "../../../lib/storage";
import { findLesson, correct } from "../../../content/grammar";
import { findActivity } from "../../../content/speaking";
import {
  assessmentScenes,
  checkpoints,
  diagnostic,
} from "../../../content/assessments";
import { discussions } from "../../../content/discussions";
import { vocabulary } from "../../../content/vocabulary";
const result = (data: unknown, status = 200) =>
  NextResponse.json(data, { status, headers: { "Cache-Control": "no-store" } });
export async function GET() {
  const user = await identity();
  if (!user) return result({ message: "Sign in to continue." }, 401);
  try {
    return result(await workspace(user));
  } catch {
    return result({ message: "Could not load your workspace." }, 500);
  }
}
export async function POST(req: NextRequest) {
  const user = await identity();
  if (!user) return result({ message: "Sign in to continue." }, 401);
  try {
    const body = await req.text();
    if (body.length > 28000)
      return result({ message: "This submission is too large." }, 413);
    const input = JSON.parse(body);
    if (input.kind === "profile") {
      const name = String(input.name ?? "").trim();
      if (
        !name ||
        name.length > 60 ||
        !["Beginner", "Intermediate", "Advanced"].includes(input.level) ||
        ![
          "Interview confidence",
          "GD practice",
          "Spoken English basics",
        ].includes(input.goal) ||
        !["English", "Marathi", "Hindi"].includes(input.language)
      )
        return result({ message: "Check the profile fields." }, 400);
      await storeProfile(user.id, {
        name,
        level: input.level,
        goal: input.goal,
        language: input.language,
      });
      return result(await workspace(user));
    }
    const id = String(input.id ?? ""),
      activity = String(input.activity ?? "");
    const created = new Date().toISOString();
    if (!/^[\w-]{1,100}$/.test(id))
      return result({ message: "Invalid record ID." }, 400);
    if (input.kind === "attempt") {
      const assess = [...checkpoints, diagnostic].find(
          (c) => c.id === activity,
        ),
        lesson = findLesson(activity);
      const questions = (lesson?.questions ?? assess?.questions)?.filter(
        (q) => !q.open,
      );
      if (
        !questions?.length ||
        !Array.isArray(input.answers) ||
        input.answers.length !== questions.length ||
        input.answers.some(
          (a: unknown) => typeof a !== "string" || a.length > 320,
        )
      )
        return result({ message: "Complete all quiz questions first." }, 400);
      const graded = questions.map((q, i) => ({
        id: q.id,
        answer: input.answers[i],
        correct: correct(q, input.answers[i]),
      }));
      const score = graded.filter((g) => g.correct).length;
      const review = Array.isArray(input.review)
        ? input.review
            .slice(0, 3)
            .filter((x: unknown) => typeof x === "boolean")
        : [];
      const recommended =
        score >= 5 && review.filter(Boolean).length >= 2
          ? "Placement & Workplace"
          : score >= 3
            ? "Application"
            : "Foundation";
      await storeEntry(user.id, {
        id,
        kind: "attempt",
        created,
        data: {
          activity,
          title: lesson?.title ?? assess?.title,
          score,
          total: questions.length,
          graded,
          ...(activity === "diagnostic" ? { recommended, review } : {}),
        },
      });
    } else if (
      input.kind === "bookmark" &&
      vocabulary.some((v) => v.id === id)
    ) {
      await storeEntry(
        user.id,
        { id, kind: "bookmark", created, data: {} },
        input.remove === true,
      );
    } else if (
      input.kind === "speaking" &&
      (findActivity(id) ||
        assessmentScenes.some((s) => s[0] === id) ||
        id === "mock-placement")
    ) {
      await storeEntry(user.id, { id, kind: "speaking", created, data: {} });
    } else if (
      input.kind === "gd" &&
      discussions.some((d) => d.id === activity) &&
      input.data &&
      typeof input.data === "object"
    ) {
      const { opening, reply, closing, view, feedback } = input.data;
      if (
        [opening, reply, closing, feedback].some(
          (x) => typeof x !== "string" || x.length > 3200,
        ) ||
        ![0, 1].includes(view)
      )
        return result({ message: "Check the discussion fields." }, 400);
      await storeEntry(user.id, {
        id,
        kind: "gd",
        created,
        data: { activity, opening, reply, closing, view, feedback },
      });
    } else return result({ message: "Unknown activity." }, 400);
    return result(await workspace(user));
  } catch {
    return result({ message: "Could not save. Try again." }, 500);
  }
}
