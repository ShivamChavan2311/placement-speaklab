"use client";
import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  AudioLines,
  BookOpen,
  Eye,
  EyeOff,
  LockKeyhole,
  Mic,
  UsersRound,
} from "lucide-react";
import { Brand } from "./brand";
export function Auth({ mode, token }: { mode: string; token: string }) {
  const [form, setForm] = useState(mode === "invalid" ? "login" : mode);
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [visible, setVisible] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(
    mode === "invalid"
      ? "This link could not be verified. Request a new link."
      : "",
  );
  const [bad, setBad] = useState(mode === "invalid");
  const signIn = form === "login",
    register = form === "register",
    reset = form === "reset",
    forgot = form === "forgot";
  function switchForm(next: string) {
    setForm(next);
    setMessage("");
    setBad(false);
    setPw("");
    setVisible(false);
  }
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fields = new FormData(e.currentTarget);
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: form,
          email: fields.get("email"),
          password: fields.get("password"),
          token,
        }),
      });
      const data = await response.json();
      if (data.signedIn) {
        window.location.replace("/learn");
        return;
      }
      if (reset && response.ok) switchForm("login");
      setBad(!response.ok);
      setMessage(data.message);
    } catch {
      setBad(true);
      setMessage("Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="entry">
      <header className="entry-header">
        <Brand />
        <button
          className="outline-btn"
          onClick={() => switchForm(signIn ? "register" : "login")}
        >
          {signIn ? "Create account" : "Sign in"}
          <ArrowRight size={16} />
        </button>
      </header>
      <main className="entry-main">
        <section className="entry-hero">
          <div className="hero-photo" />
          <div className="hero-wash" />
          <div className="entry-hero-inner">
            <div className="eyebrow hero-eyebrow">
              <AudioLines size={17} /> YOUR SPEAKING PRACTICE SPACE
            </div>
            <h1>
              Find your voice
              <br />
              before the <em>interview.</em>
            </h1>
            <p>Practice English for interviews and group discussions.</p>
            <div className="hero-bottom">
              <div className="hero-wave" aria-hidden="true">
                {[
                  8, 14, 11, 21, 32, 17, 28, 43, 29, 16, 24, 38, 27, 16, 10, 15,
                  7,
                ].map((h, i) => (
                  <i key={i} style={{ height: h }} />
                ))}
              </div>
            </div>
          </div>
        </section>
        <section className="entry-form-wrap">
          <div className="entry-form">
            <div className="entry-icon">
              <AudioLines size={27} />
            </div>
            <h2>
              {signIn
                ? "Welcome back"
                : register
                  ? "Create your account"
                  : forgot
                    ? "Reset your password"
                    : "Choose a new password"}
            </h2>
            <p className="muted">
              {signIn
                ? "Sign in to continue your placement practice."
                : register
                  ? "Start building your interview and GD skills."
                  : forgot
                    ? "Enter the email linked to your account."
                    : "Use at least eight characters."}
            </p>
            <form onSubmit={submit}>
              {!reset && (
                <label>
                  Email address
                  <input
                    name="email"
                    autoComplete="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                  />
                </label>
              )}
              {!forgot && (
                <div className="auth-password">
                  <span className="label-row">
                    <label htmlFor="account-password">Password</label>
                    {signIn && (
                      <button
                        type="button"
                        className="text-btn"
                        onClick={() => switchForm("forgot")}
                      >
                        Forgot password?
                      </button>
                    )}
                  </span>
                  <span className="password-field">
                    <input
                      name="password"
                      id="account-password"
                      type={visible ? "text" : "password"}
                      required
                      minLength={8}
                      maxLength={128}
                      autoComplete={
                        signIn ? "current-password" : "new-password"
                      }
                      value={pw}
                      onChange={(e) => setPw(e.target.value)}
                      placeholder={
                        signIn ? "Enter your password" : "At least 8 characters"
                      }
                    />
                    <button
                      aria-label={visible ? "Hide password" : "Show password"}
                      type="button"
                      onClick={() => setVisible(!visible)}
                    >
                      {visible ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </span>
                </div>
              )}
              {message && (
                <p
                  role={bad ? "alert" : "status"}
                  className={bad ? "error note" : "note"}
                >
                  {message}
                </p>
              )}
              <button className="primary auth-submit" disabled={busy}>
                {busy
                  ? "Please wait…"
                  : signIn
                    ? "Sign in"
                    : register
                      ? "Create account"
                      : forgot
                        ? "Send reset link"
                        : "Update password"}
                <ArrowRight size={18} />
              </button>
            </form>
            <div className="entry-switch">
              {signIn
                ? "New to SpeakLab?"
                : register
                  ? "Already have an account?"
                  : ""}{" "}
              <button
                className="text-btn"
                onClick={() => switchForm(signIn ? "register" : "login")}
              >
                {signIn
                  ? "Create an account"
                  : register
                    ? "Sign in"
                    : "Back to sign in"}
              </button>
            </div>
            <p className="privacy">
              <LockKeyhole size={14} /> Voice recordings stay in this browser.
            </p>
          </div>
        </section>
      </main>
      <footer className="entry-footer">
        <span>
          <BookOpen size={18} /> Grammar for Placements
        </span>
        <span>
          <Mic size={18} /> Speaking &amp; Communication
        </span>
        <span>
          <UsersRound size={19} /> Guided Group Discussions
        </span>
      </footer>
    </div>
  );
}
