# Placement SpeakLab

Practice English for interviews and group discussions. A Next.js App Router and TypeScript application for Indian college students and freshers.

## Run locally

Install Node.js 24 or later. From the extracted project directory:

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000, choose **Create account**, then complete the onboarding. Unless both Supabase variables are set, the app creates a SQLite database at `.data/speaklab.sqlite` on first use. Accounts, preferences and progress persist between sessions on this server. Use a persistent writable mount or set an absolute `SPEAKLAB_DB` path for a single-instance deployment. Run `npm run lint`, `npm run typecheck`, `npm test` and `npm run build` to check changes. Run `npm start` after a build to serve it.

### Supabase accounts and synced progress

1. Create a Supabase project with Email authentication enabled. Apply `supabase/migrations/001_workspace.sql` in the SQL Editor, or place it in your normal Supabase CLI migrations and apply it. The migration is safe to reapply.
2. Set `SUPABASE_URL` and `SUPABASE_ANON_KEY` in `.env.local`. Use the project's public anon or publishable key. Set `APP_URL` to the exact browser-facing origin. Local SQLite and Supabase have independent accounts and progress.
3. In Supabase Auth URL Configuration, add `APP_URL/auth/confirm` and `APP_URL/auth/confirm?recovery=1` to redirect URLs. The route exchanges the PKCE code for a session. Use the standard Supabase confirmation URL in auth templates and enable a custom SMTP service for production delivery. Use HTTPS and set `COOKIE_SECURE=true` for hosted SQLite sessions.
4. Restart the server. Create two users, complete a lesson as one user, and confirm it appears only for that user. The app uses the authenticated user's Supabase client and RLS checks ownership on both tables.

For SQLite password reset, set `RESET_SMTP_URL` and `RESET_FROM`, with `APP_URL` set to the user-facing origin. For local development, `DEV_RESET_LOG=true` prints the reset link to the trusted server console without SMTP. The local hosted preview has no SMTP configured.

### Enable AI group discussions

Set `GD_AI_KEY`, `GD_AI_MODEL`, and optionally `GD_AI_BASE_URL` for your OpenAI-compatible Chat Completions provider. Restart and select **AI GD** when opening a topic. The browser sends only the text explicitly entered and submitted for GD. The server provides topic and turn context to the configured provider. The adapter authenticates users, caps input and rate, times out after 12 seconds, and returns learners to Guided GD on failure. Without configuration, all 15 topics run as Guided GD.

## Where data lives

- Account storage contains the user profile, server-scored quiz attempts and completion, speaking and checkpoint completion, expression bookmarks, and GD text/feedback only where the learner clicks **Save session to my account**.
- IndexedDB stores microphone Blobs, MIME type, per-user and activity IDs, attempt number, duration, time created, checklists, transcripts, improvement notes and written drafts. Recordings and their feedback stay in the originating browser profile. Clearing site data removes them. Account filtering is not encryption against someone with browser-profile access.
- Recording requests microphone access on click only. It requires a supported browser on localhost or HTTPS. Browser text-to-speech reads the provided model scripts. Each script can also be read from the page.

## Curriculum handoff

| Stage | Grammar | Speaking | Delivery drills | Expressions | Guided GD | Checkpoints |
|---|---:|---:|---:|---:|---:|---:|
| Foundation | 12 | 7 | 4 | 0 | 0 | 2 |
| Application | 21 | 17 | 5 | 60 | 0 | 2 |
| Placement & Workplace | 8 | 24 | 5 | 60 | 15 | 2 |
| Delivered | **41** | **48** | **14** | **120** | **15** | **6** |
| Minimum requested | 30 | 48 with 8 per speaking group | 12 | 120 | 15 | 6, one per stage per path |

A six-question diagnostic with a speaking self-review and a four-station placement practice session are also available. The stage tables do not count diagnostic or checkpoint speaking prompts in the 48. Drills are embedded in activities. The request specified overall content minimums and per-stage checkpoints, with no numerical content quotas for each stage.

The typed modules in `content/` are the version-controlled curriculum seed. They render and grade directly from the same data, so there is no separate curriculum import or database dependency. Use stable IDs so saved progress and local recordings continue to resolve.

- `content/grammar.ts` contains lessons, practice answers and explanations in English with Marathi and Hindi support. Add a record for a new lesson and set its speaking activity ID. Use accepted variants for constrained rewrites. Use an open item and sample for genuine free responses.
- `content/speaking.ts` contains the 48 speaking activities, six groups, and optional delivery scripts and writing tasks.
- `content/vocabulary.ts` contains 30 entries per category, with provenance for the book's idioms.
- `content/discussions.ts` contains briefs, perspectives, turn prompts and rubrics.
- `content/assessments.ts` contains checkpoints, the diagnostic and the mock session's sequence.
- `CURRICULUM-SOURCES.md` maps FinalBook.docx to the lessons and flags source material that was unsuitable for automatic grading.

Run `npm test` after editing to verify content minimums, unique IDs, valid answer keys, and curriculum links.
