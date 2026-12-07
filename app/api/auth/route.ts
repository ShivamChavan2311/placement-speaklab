import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import nodemailer from "nodemailer";
import {
  hosted,
  supa,
  local,
  makeSession,
  clearSession,
  rateLimit,
  passwordHash,
  verifyPassword,
  createReset,
  consumeReset,
  identity,
} from "../../../lib/storage";
const reply = (message: string, status = 200, extra = {}) =>
  NextResponse.json({ message, ...extra }, { status });
export async function POST(req: NextRequest) {
  try {
    const input = await req.json();
    const action = String(input.action ?? ""),
      email = String(input.email ?? "")
        .trim()
        .toLowerCase(),
      password = String(input.password ?? "");
    if (action === "signout") {
      if (hosted) {
        const { error } = await (await supa()).auth.signOut({ scope: "local" });
        if (error) return reply("Could not sign out. Try again.", 502);
      } else await clearSession();
      return reply("Signed out.");
    }
    if (
      !rateLimit(
        "auth:" +
          email +
          ":" +
          (req.headers.get("x-forwarded-for")?.split(",")[0] ?? "local"),
        30,
        900000,
      )
    )
      return reply("Too many attempts. Try again in 15 minutes.", 429);
    if (
      ["login", "register", "forgot"].includes(action) &&
      (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254)
    )
      return reply("Enter a valid email address.", 400);
    if (
      ["register", "login", "reset"].includes(action) &&
      (password.length < 8 || password.length > 128)
    )
      return reply("Use a password between 8 and 128 characters.", 400);
    const origin =
      process.env.APP_URL || req.headers.get("origin") || req.nextUrl.origin;
    if (hosted) {
      const client = await supa();
      if (action === "register") {
        const { data, error } = await client.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: origin + "/auth/confirm" },
        });
        return error
          ? reply(error.message, 400)
          : reply(
              data.session
                ? "Account created."
                : "Check your email to confirm your account.",
              200,
              { signedIn: Boolean(data.session) },
            );
      }
      if (action === "login") {
        const { error } = await client.auth.signInWithPassword({
          email,
          password,
        });
        return error
          ? reply(error.message, 401)
          : reply("Signed in.", 200, { signedIn: true });
      }
      if (action === "forgot") {
        const { error } = await client.auth.resetPasswordForEmail(email, {
          redirectTo: origin + "/auth/confirm?recovery=1",
        });
        return error
          ? reply(
              "The reset email could not be requested. Try again shortly.",
              502,
            )
          : reply("If an account exists, check your email for the reset link.");
      }
      if (action === "reset") {
        if (!(await identity()))
          return reply("Open a valid password reset link first.", 401);
        const { error } = await client.auth.updateUser({ password });
        if (error) return reply(error.message, 400);
        await client.auth.signOut({ scope: "global" });
        return reply("Password changed. Sign in with your new password.");
      }
    } else {
      if (action === "register") {
        const id = randomUUID();
        const result = local()
          .prepare(
            "insert or ignore into accounts(id,email,secret) values (?,?,?)",
          )
          .run(id, email, passwordHash(password));
        if (!result.changes)
          return reply("This email is already registered.", 409);
        await makeSession(id);
        return reply("Account created.", 200, { signedIn: true });
      }
      if (action === "login") {
        const row = local()
          .prepare("select id,secret from accounts where email=?")
          .get(email) as { id: string; secret: string } | undefined;
        const valid = verifyPassword(
          password,
          row?.secret ?? "0123456789abcdef:" + "00".repeat(64),
        );
        if (!row || !valid)
          return reply("The email or password is incorrect.", 401);
        await makeSession(row.id);
        return reply("Signed in.", 200, { signedIn: true });
      }
      if (action === "forgot") {
        if (!process.env.RESET_SMTP_URL && process.env.DEV_RESET_LOG !== "true")
          return reply(
            "Password reset email is unavailable on this instance.",
            503,
          );
        const row = local()
          .prepare("select id from accounts where email=?")
          .get(email);
        if (row) {
          const url = new URL(
            "/?mode=reset&token=" + createReset(String(row.id)),
            origin,
          ).href;
          if (process.env.RESET_SMTP_URL)
            await nodemailer
              .createTransport(process.env.RESET_SMTP_URL)
              .sendMail({
                from: process.env.RESET_FROM,
                to: email,
                subject: "Reset your Placement SpeakLab password",
                text: "This personal link expires in 30 minutes.\n" + url,
              });
          else if (process.env.DEV_RESET_LOG === "true")
            console.info("Local reset link:", url);
        }
        return reply("If an account exists, check for the reset link.");
      }
      if (action === "reset")
        return consumeReset(String(input.token ?? ""), password)
          ? reply("Password changed. Sign in with your new password.")
          : reply("This link is invalid or has expired.", 400);
    }
    return reply("Invalid action.", 400);
  } catch {
    return reply("The request could not be completed. Try again.", 500);
  }
}
