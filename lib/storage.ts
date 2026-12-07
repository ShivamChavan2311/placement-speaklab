import "server-only";
import { DatabaseSync } from "node:sqlite";
import {
  createHash,
  randomBytes,
  scryptSync,
  timingSafeEqual,
} from "node:crypto";
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import type { Profile, Entry, RecordKind } from "./types";
export const hosted = Boolean(
  process.env.SUPABASE_URL && process.env.SUPABASE_ANON_KEY,
);
export const aiEnabled = Boolean(
  process.env.GD_AI_KEY && process.env.GD_AI_MODEL,
);
const sessionCookie = "speaklab_session";
const hash = (s: string) => createHash("sha256").update(s).digest("hex");
const token = () => randomBytes(32).toString("hex");
const expires = 30 * 24 * 60 * 60 * 1000;
let database: DatabaseSync;
export function local() {
  if (database) return database;
  const path = resolve(
    /* turbopackIgnore: true */ process.env.SPEAKLAB_DB ||
      ".data/speaklab.sqlite",
  );
  mkdirSync(dirname(path), { recursive: true, mode: 0o700 });
  database = new DatabaseSync(path);
  database.exec(`pragma journal_mode=WAL; pragma foreign_keys=ON;
 create table if not exists accounts(id text primary key,email text unique not null,secret text not null,profile text);
 create table if not exists sessions(token text primary key,user_id text not null references accounts(id),expiry integer not null);
 create table if not exists resets(token text primary key,user_id text not null references accounts(id),expiry integer not null);
 create table if not exists learning(user_id text not null references accounts(id),kind text not null,id text not null,data text not null,created text not null,primary key(user_id,kind,id));
 create table if not exists rate_limits(key text primary key, count integer not null, expires integer not null);`);
  return database;
}
export function passwordHash(password: string) {
  const salt = randomBytes(16).toString("hex");
  return salt + ":" + scryptSync(password, salt, 64).toString("hex");
}
export function verifyPassword(password: string, stored: string) {
  const [salt, value] = stored.split(":");
  return timingSafeEqual(
    scryptSync(password, salt, 64),
    Buffer.from(value, "hex"),
  );
}
export async function supa() {
  const jar = await cookies();
  return createServerClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => jar.getAll(),
        setAll(values) {
          try {
            values.forEach(({ name, value, options }) =>
              jar.set(name, value, options),
            );
          } catch {
            /* Proxy refreshes cookies for server components. */
          }
        },
      },
    },
  );
}
export function rateLimit(key: string, max: number, window: number) {
  const db = local();
  const now = Date.now();
  db.prepare("delete from rate_limits where expires <= ?").run(now);
  const row = db
    .prepare(
      "insert into rate_limits values (?,1,?) on conflict(key) do update set count=count+1 returning count",
    )
    .get(hash(key), now + window);
  return Number(row?.count) <= max;
}
export async function makeSession(id: string) {
  const raw = token();
  const db = local();
  db.prepare("delete from sessions where expiry < ?").run(Date.now());
  db.prepare("insert into sessions values (?,?,?)").run(
    hash(raw),
    id,
    Date.now() + expires,
  );
  const jar = await cookies();
  jar.set(sessionCookie, raw, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.COOKIE_SECURE === "true",
    path: "/",
    maxAge: expires / 1000,
  });
}
export async function clearSession() {
  const jar = await cookies(),
    raw = jar.get(sessionCookie)?.value;
  if (raw) local().prepare("delete from sessions where token=?").run(hash(raw));
  jar.delete(sessionCookie);
}
export function createReset(userId: string) {
  const db = local(),
    raw = token();
  db.prepare("delete from resets where user_id=? or expiry < ?").run(
    userId,
    Date.now(),
  );
  db.prepare("insert into resets values (?,?,?)").run(
    hash(raw),
    userId,
    Date.now() + 1800000,
  );
  return raw;
}
export function consumeReset(raw: string, password: string) {
  const db = local();
  db.exec("begin immediate");
  try {
    const row = db
      .prepare(
        "delete from resets where token=? and expiry>? returning user_id",
      )
      .get(hash(raw), Date.now()) as { user_id: string } | undefined;
    if (row) {
      db.prepare("update accounts set secret=? where id=?").run(
        passwordHash(password),
        row.user_id,
      );
      db.prepare("delete from sessions where user_id=?").run(row.user_id);
      db.prepare("delete from resets where user_id=?").run(row.user_id);
    }
    db.exec("commit");
    return Boolean(row);
  } catch (error) {
    db.exec("rollback");
    throw error;
  }
}
export async function identity(): Promise<{
  id: string;
  email: string;
} | null> {
  if (hosted) {
    const { data } = await (await supa()).auth.getUser();
    return data.user
      ? { id: data.user.id, email: data.user.email ?? "" }
      : null;
  }
  const raw = (await cookies()).get(sessionCookie)?.value;
  if (!raw) return null;
  return (
    (local()
      .prepare(
        "select a.id,a.email from accounts a join sessions s on s.user_id=a.id where s.token=? and s.expiry>?",
      )
      .get(hash(raw), Date.now()) as
      { id: string; email: string } | undefined) ?? null
  );
}
export async function workspace(user: { id: string; email: string }) {
  const week = Math.floor((Date.now() + 3 * 86400000 + 19800000) / 604800000);
  if (hosted) {
    const client = await supa();
    const [
      { data: profile, error: profileError },
      { data: rows, error: recordsError },
    ] = await Promise.all([
      client
        .from("profiles")
        .select("data")
        .eq("user_id", user.id)
        .maybeSingle(),
      client
        .from("learning_records")
        .select("kind,record_id,data,created_at")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false }),
    ]);
    if (profileError || recordsError)
      throw new Error("Could not load the learning workspace.");
    return {
      ...user,
      profile: (profile?.data as Profile) ?? null,
      entries: (rows ?? []).map((row) => ({
        kind: row.kind,
        id: row.record_id,
        data: row.data,
        created: row.created_at,
      })) as Entry[],
      ai: aiEnabled,
      week,
    };
  }
  const row = local()
    .prepare("select profile from accounts where id=?")
    .get(user.id);
  const entries = local()
    .prepare(
      "select kind,id,data,created from learning where user_id=? order by created desc",
    )
    .all(user.id);
  return {
    ...user,
    profile: row?.profile ? (JSON.parse(String(row.profile)) as Profile) : null,
    entries: entries.map((e) => ({
      ...e,
      data: JSON.parse(String(e.data)),
    })) as Entry[],
    ai: aiEnabled,
    week,
  };
}
export async function storeProfile(user: string, profile: Profile) {
  if (hosted) {
    const { error } = await (
      await supa()
    )
      .from("profiles")
      .upsert({ user_id: user, data: profile });
    if (error) throw error;
  } else
    local()
      .prepare("update accounts set profile=? where id=?")
      .run(JSON.stringify(profile), user);
}
export async function storeEntry(user: string, entry: Entry, remove = false) {
  if (hosted) {
    const table = (await supa()).from("learning_records");
    const { error } = remove
      ? await table
          .delete()
          .eq("user_id", user)
          .eq("kind", entry.kind)
          .eq("record_id", entry.id)
      : await table.upsert(
          {
            user_id: user,
            kind: entry.kind,
            record_id: entry.id,
            data: entry.data,
            created_at: entry.created,
          },
          { ignoreDuplicates: entry.kind === "attempt" || entry.kind === "gd" },
        );
    if (error) throw error;
  } else if (remove)
    local()
      .prepare("delete from learning where user_id=? and kind=? and id=?")
      .run(user, entry.kind, entry.id);
  else {
    const conflict: RecordKind[] = ["attempt", "gd"];
    if (conflict.includes(entry.kind))
      local()
        .prepare("insert or ignore into learning values (?,?,?,?,?)")
        .run(
          user,
          entry.kind,
          entry.id,
          JSON.stringify(entry.data),
          entry.created,
        );
    else
      local()
        .prepare(
          "insert into learning values (?,?,?,?,?) on conflict do update set data=excluded.data,created=excluded.created",
        )
        .run(
          user,
          entry.kind,
          entry.id,
          JSON.stringify(entry.data),
          entry.created,
        );
  }
}
