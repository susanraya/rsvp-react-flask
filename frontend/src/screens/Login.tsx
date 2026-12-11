// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Card, CardContent, Label } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Check, X, Users, FileText, Clock, ArrowRight, AlertCircle, CheckCircle } = Icons;

const PRODUCT = "rsvp react flask";

// Organiser accounts that exist in this sample dataset. Passwords are never stored here.
const KNOWN_ORGANISERS = [
  "mara.olofsson@tidewell.events",
  "jonas.bakke@kvarterhuset.no",
  "susan.raya@quorq.ai",
  "priya.nandakumar@wardendrive.org",
];

const ASSURANCES = [
  { icon: "clock", title: "Idle sessions expire", body: "After 30 minutes without activity you are signed out and asked to sign in again." },
  { icon: "check", title: "Sign out ends it", body: "Signing out ends the session on this device straight away, including shared laptops." },
  { icon: "users", title: "Only your events", body: "A session reaches the events you created. Nobody else's dashboard is in reach." },
  { icon: "alert", title: "Guest details stay put", body: "Names and emails guests give you are visible to you alone, never on the public link." },
];

export default function Screen() {
  const navigate = useNavigate();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [errors, setErrors] = React.useState({});
  const [formError, setFormError] = React.useState("");
  const [status, setStatus] = React.useState("idle"); // idle | signing | success | locked
  const [attempts, setAttempts] = React.useState(0);
  const [notice, setNotice] = React.useState(true); // returned here by an expired session
  const timer = React.useRef(null);

  React.useEffect(() => () => clearTimeout(timer.current), []);

  const fg = "#1c1c1c" === brand.primaryColor ? brand.primaryColor : brand.primaryColor;
  const muted = brand.neutralColor;
  const hairline = "1px solid rgba(28,28,28,0.14)";
  const surface = "rgba(255,255,255,0.74)";
  const busy = status === "signing";
  const locked = status === "locked";

  const onSubmit = (e) => {
    e.preventDefault();
    if (busy || locked) return;
    const next = {};
    const value = email.trim();
    if (!value) next.email = "Enter the email you signed up with.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) next.email = "That is not a full email address. Check for a missing @ or domain.";
    if (!password) next.password = "Enter your password to continue.";
    setErrors(next);
    setFormError("");
    if (Object.keys(next).length > 0) return;

    setStatus("signing");
    timer.current = setTimeout(() => {
      const ok = KNOWN_ORGANISERS.indexOf(value.toLowerCase()) !== -1 && password.length >= 8;
      if (ok) {
        setStatus("success");
        timer.current = setTimeout(() => navigate("dashboard"), 900);
      } else {
        const n = attempts + 1;
        setAttempts(n);
        setStatus(n >= 3 ? "locked" : "idle");
        setFormError("We could not sign you in. Check the email and password, then try again.");
      }
    }, 900);
  };

  const startOver = () => {
    setPassword("");
    setErrors({});
    setFormError("");
    setAttempts(0);
    setStatus("idle");
  };

  const fieldStyle = (bad) => ({
    borderRadius: brand.radius,
    border: bad ? "1px solid " + brand.accentColor : hairline,
    backgroundColor: bad ? "rgba(240,146,92,0.10)" : "rgba(255,255,255,0.9)",
    color: brand.primaryColor,
    fontSize: 17,
    height: 56,
    paddingLeft: 16,
    paddingRight: 16,
    width: "100%",
    outline: "none",
  });

  return (
    <div className="min-h-screen w-full" style={{ backgroundColor: brand.backgroundColor, color: fg, fontFamily: brand.fontBody }}>
      <style>{`
        .rv-fade { animation: rvFade 400ms cubic-bezier(0.65,0,0.35,1) both; }
        @keyframes rvFade { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
        .rv-t { transition: background-color 400ms cubic-bezier(0.65,0,0.35,1), color 400ms cubic-bezier(0.65,0,0.35,1), border-color 400ms cubic-bezier(0.65,0,0.35,1), opacity 400ms cubic-bezier(0.65,0,0.35,1); }
        .rv-focus:focus-visible { outline: 3px solid ${brand.primaryColor}; outline-offset: 2px; }
        .rv-field:focus { border-color: ${brand.primaryColor} !important; box-shadow: inset 0 0 0 1px ${brand.primaryColor}; }
        .rv-pulse { animation: rvPulse 900ms cubic-bezier(0.65,0,0.35,1) infinite; }
        @keyframes rvPulse { 0%,100% { opacity: 1; } 50% { opacity: 0.45; } }
        @media (prefers-reduced-motion: reduce) {
          .rv-fade, .rv-pulse { animation: none !important; }
          .rv-t { transition: none !important; }
        }
      `}</style>

      {/* top bar */}
      <header className="w-full" style={{ borderBottom: hairline }}>
        <div className="mx-auto flex max-w-[1120px] items-center justify-between px-[16px] py-[12px]">
          <p style={{ fontSize: 17, fontWeight: 700, letterSpacing: "-0.01em", fontFamily: brand.fontHeading }}>
            {PRODUCT}
          </p>
          <div className="flex items-center gap-[12px]">
            <span className="hidden sm:inline" style={{ fontSize: 14, color: muted }}>No account yet?</span>
            <button
              type="button"
              onClick={() => navigate("signup")}
              className="rv-focus rv-t rounded-full px-[16px]"
              style={{ height: 44, border: "1px solid " + brand.primaryColor, backgroundColor: "transparent", color: brand.primaryColor, fontSize: 14, fontWeight: 600 }}
            >
              Create an organiser account
            </button>
          </div>
        </div>
      </header>

      {/* hero band */}
      <main className="mx-auto max-w-[1120px] px-[16px] pb-[79px] pt-[48px] lg:pt-[79px]">
        <div className="grid grid-cols-1 gap-[48px] lg:grid-cols-12 lg:gap-[79px]">
          <div className="lg:col-span-5">
            <h1
              className="text-[49px] leading-[1.02] lg:text-[66px]"
              style={{ fontFamily: brand.fontHeading, fontWeight: 700, letterSpacing: "-0.03em" }}
            >
              Sign in to your guest lists.
            </h1>
            <p className="mt-[16px] max-w-[46ch]" style={{ fontSize: 19, lineHeight: 1.5, color: muted }}>
              Your events, their RSVP links and every guest who has replied. Guests never sign in, so this page is only for organisers.
            </p>

            {notice ? (
              <div
                className="rv-fade mt-[16px] flex items-start gap-[12px] px-[16px] py-[14px]"
                style={{ borderRadius: brand.radius, border: "1px solid " + brand.accentColor, backgroundColor: "rgba(240,146,92,0.14)" }}
                role="status"
              >
                <Clock size={18} aria-hidden="true" style={{ marginTop: 2, color: brand.primaryColor }} />
                <p style={{ fontSize: 15, lineHeight: 1.5 }}>
                  <strong>Session expired.</strong> Your last session was idle for 30 minutes, so we closed it. Sign in again to pick up where you left off.
                </p>
                <button
                  type="button"
                  onClick={() => setNotice(false)}
                  aria-label="Dismiss the session expired notice"
                  className="rv-focus rv-t ml-auto flex items-center justify-center rounded-full"
                  style={{ width: 44, height: 44, flex: "0 0 auto", border: "none", backgroundColor: "transparent", color: brand.primaryColor }}
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>
            ) : null}
          </div>

          {/* sign-in card: the focal point */}
          <div className="lg:col-span-7">
            <Card style={{ borderRadius: brand.radius, border: hairline, backgroundColor: surface, boxShadow: "none" }}>
              <CardContent className="px-[16px] py-[16px] sm:px-[79px] sm:py-[48px]">
                {status === "success" ? (
                  <div className="rv-fade" role="status">
                    <CheckCircle size={32} aria-hidden="true" style={{ color: brand.primaryColor }} />
                    <h2 className="mt-[12px]" style={{ fontFamily: brand.fontHeading, fontSize: 19, fontWeight: 700 }}>
                      Signed in as {email.trim()}
                    </h2>
                    <p className="mt-[8px]" style={{ fontSize: 15, color: muted }}>
                      Opening your events now.
                    </p>
                    <div className="mt-[16px] flex items-center gap-[8px]" style={{ fontSize: 14, color: muted, fontVariantNumeric: "tabular-nums" }}>
                      <span className="rv-pulse" aria-hidden="true">Loading your dashboard</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate("dashboard")}
                      className="rv-focus rv-t mt-[16px] inline-flex items-center gap-[8px] rounded-full px-[16px]"
                      style={{ height: 56, backgroundColor: brand.accentColor, color: brand.primaryColor, border: "none", fontSize: 17, fontWeight: 700 }}
                    >
                      Go to my events <ArrowRight size={16} aria-hidden="true" />
                    </button>
                  </div>
                ) : (
                  <form onSubmit={onSubmit} noValidate>
                    <h2 style={{ fontFamily: brand.fontHeading, fontSize: 19, fontWeight: 700 }}>Organiser sign in</h2>
                    <p className="mt-[6px]" style={{ fontSize: 14, color: muted }}>
                      Email and password only. No code, no social accounts.
                    </p>

                    {formError && !locked ? (
                      <div
                        className="rv-fade mt-[16px] flex items-start gap-[12px] px-[16px] py-[14px]"
                        role="alert"
                        style={{ borderRadius: brand.radius, border: "1px solid " + brand.primaryColor, backgroundColor: "rgba(28,28,28,0.06)" }}
                      >
                        <AlertCircle size={18} aria-hidden="true" style={{ marginTop: 2 }} />
                        <p style={{ fontSize: 15, lineHeight: 1.5 }}>
                          {formError} <span style={{ color: muted }}>Attempt {attempts} of 3.</span>
                        </p>
                      </div>
                    ) : null}

                    {locked ? (
                      <div
                        className="rv-fade mt-[16px] px-[16px] py-[14px]"
                        role="alert"
                        style={{ borderRadius: brand.radius, border: "1px solid " + brand.primaryColor, backgroundColor: "rgba(28,28,28,0.06)" }}
                      >
                        <p style={{ fontSize: 15, lineHeight: 1.5 }}>
                          <strong>Sign-in paused on this device.</strong> Three attempts did not match an account, so we paused it for five minutes. Your email is still in the field below.
                        </p>
                        <button
                          type="button"
                          onClick={startOver}
                          className="rv-focus rv-t mt-[12px] rounded-full px-[16px]"
                          style={{ height: 44, border: "1px solid " + brand.primaryColor, backgroundColor: "transparent", color: brand.primaryColor, fontSize: 14, fontWeight: 600 }}
                        >
                          Clear the password and try again
                        </button>
                      </div>
                    ) : null}

                    <div className="mt-[16px]">
                      <Label htmlFor="login-email" style={{ fontSize: 14, fontWeight: 600, color: brand.primaryColor }}>
                        Email address
                      </Label>
                      <p id="login-email-help" className="mt-[6px]" style={{ fontSize: 14, color: muted }}>
                        The address you used when you created the account.
                      </p>
                      <input
                        id="login-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        disabled={busy || locked}
                        onChange={(e) => setEmail(e.target.value)}
                        aria-invalid={errors.email ? "true" : undefined}
                        aria-describedby={errors.email ? "login-email-help login-email-error" : "login-email-help"}
                        className="rv-field rv-focus rv-t mt-[8px]"
                        style={fieldStyle(!!errors.email)}
                      />
                      {errors.email ? (
                        <p id="login-email-error" className="rv-fade mt-[8px] flex items-center gap-[6px]" style={{ fontSize: 14, fontWeight: 600 }}>
                          <AlertCircle size={14} aria-hidden="true" /> {errors.email}
                        </p>
                      ) : null}
                    </div>

                    <div className="mt-[16px]">
                      <div className="flex items-end justify-between gap-[12px]">
                        <Label htmlFor="login-password" style={{ fontSize: 14, fontWeight: 600, color: brand.primaryColor }}>
                          Password
                        </Label>
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="rv-focus rv-t rounded-full px-[12px]"
                          style={{ height: 44, border: "none", backgroundColor: "transparent", color: brand.primaryColor, fontSize: 14, fontWeight: 600, textDecoration: "underline" }}
                        >
                          {showPassword ? "Hide password" : "Show password"}
                        </button>
                      </div>
                      <input
                        id="login-password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="current-password"
                        value={password}
                        disabled={busy || locked}
                        onChange={(e) => setPassword(e.target.value)}
                        aria-invalid={errors.password ? "true" : undefined}
                        aria-describedby={errors.password ? "login-password-error" : undefined}
                        className="rv-field rv-focus rv-t mt-[8px]"
                        style={fieldStyle(!!errors.password)}
                      />
                      {errors.password ? (
                        <p id="login-password-error" className="rv-fade mt-[8px] flex items-center gap-[6px]" style={{ fontSize: 14, fontWeight: 600 }}>
                          <AlertCircle size={14} aria-hidden="true" /> {errors.password}
                        </p>
                      ) : null}
                    </div>

                    <button
                      type="submit"
                      disabled={busy || locked}
                      className="rv-focus rv-t mt-[16px] inline-flex w-full items-center justify-center gap-[8px] rounded-full px-[16px]"
                      style={{
                        height: 56,
                        border: "none",
                        backgroundColor: busy || locked ? "rgba(28,28,28,0.16)" : brand.accentColor,
                        color: busy || locked ? muted : brand.primaryColor,
                        fontSize: 17,
                        fontWeight: 700,
                        cursor: busy || locked ? "not-allowed" : "pointer",
                      }}
                    >
                      {busy ? <span className="rv-pulse">Signing in</span> : "Sign in"}
                      {busy || locked ? null : <ArrowRight size={16} aria-hidden="true" />}
                    </button>

                    <p className="mt-[12px]" style={{ fontSize: 14, color: muted, lineHeight: 1.5 }}>
                      We show the same message for a wrong email and a wrong password, so nobody can learn which addresses are registered here.
                    </p>
                  </form>
                )}
              </CardContent>
            </Card>

            <p className="mt-[12px] px-[16px]" style={{ fontSize: 14, color: muted }}>
              Have an invitation link instead? Guests RSVP from the link the organiser sent.{" "}
              <button
                type="button"
                onClick={() => navigate("rsvp")}
                className="rv-focus rv-t rounded-full"
                style={{ border: "none", background: "transparent", color: brand.primaryColor, fontSize: 14, fontWeight: 600, textDecoration: "underline", padding: "6px 8px" }}
              >
                Open an RSVP page
              </button>
            </p>
          </div>
        </div>

        {/* what a session means here */}
        <section className="mt-[79px] pt-[48px]" style={{ borderTop: hairline }} aria-labelledby="session-heading">
          <h2 id="session-heading" style={{ fontFamily: brand.fontHeading, fontSize: 19, fontWeight: 700 }}>
            How sessions work
          </h2>
          <ul className="mt-[16px] grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
            {ASSURANCES.map((item) => (
              <li
                key={item.title}
                className="px-[16px] py-[16px]"
                style={{ borderRadius: brand.radius, border: hairline, backgroundColor: "rgba(255,255,255,0.5)" }}
              >
                <span aria-hidden="true" style={{ color: brand.primaryColor }}>
                  {item.icon === "clock" ? <Clock size={18} /> : null}
                  {item.icon === "check" ? <Check size={18} /> : null}
                  {item.icon === "users" ? <Users size={18} /> : null}
                  {item.icon === "alert" ? <FileText size={18} /> : null}
                </span>
                <h3 className="mt-[8px]" style={{ fontSize: 15, fontWeight: 700 }}>{item.title}</h3>
                <p className="mt-[6px]" style={{ fontSize: 14, lineHeight: 1.5, color: muted }}>{item.body}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="mx-auto max-w-[1120px] px-[16px] pb-[48px]">
        <div style={{ borderTop: hairline }} className="pt-[16px]">
          <p style={{ fontSize: 14, color: muted }}>
            {PRODUCT} keeps guest names and emails for the event they replied to and nothing else.
          </p>
        </div>
      </footer>
    </div>
  );
}
