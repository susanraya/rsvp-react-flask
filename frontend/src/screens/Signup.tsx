// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Button, Input, Label } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Check, Users, FileText, Calendar, AlertCircle, CheckCircle } = Icons;

// Placecard - organiser signup (US-001 only).
// Hand-written instead of AuthForm/DataForm: AC-002 needs a server-side
// "already registered" rejection that keeps the typed values, which no prefab prop exposes.

const TAKEN_EMAILS = [
  "mara.whitfield@northlight.co",
  "j.okonkwo@fernbrook.events",
  "rsvps@thistledownbarn.uk",
];

const PROMISES = [
  { Icon: Calendar, title: "One link per event", body: "Share it by message or print it on the invite. Guests never make an account." },
  { Icon: Users, title: "Seats held by the server", body: "RSVPs stop the moment an event reaches its maximum guests." },
  { Icon: Check, title: "One RSVP per email", body: "A second try with the same address on the same event is refused." },
  { Icon: FileText, title: "Private to you", body: "Only the organiser who made the event sees guest names and emails." },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function Screen() {
  const navigate = useNavigate();
  const fg = brand.primaryColor;
  const muted = brand.neutralColor;
  const line = `color-mix(in srgb, ${brand.primaryColor} 15%, transparent)`;
  const pageBg = `color-mix(in srgb, ${brand.primaryColor} 5%, ${brand.backgroundColor})`;
  const cardBg = brand.backgroundColor;
  const fieldBg = `color-mix(in srgb, ${brand.primaryColor} 4%, ${brand.backgroundColor})`;
  const tint = `color-mix(in srgb, ${brand.accentColor} 20%, ${brand.backgroundColor})`;

  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [reveal, setReveal] = React.useState(false);
  const [errors, setErrors] = React.useState({});
  const [taken, setTaken] = React.useState(null);
  const [status, setStatus] = React.useState("idle"); // idle | submitting | done

  const emailRef = React.useRef(null);
  const passwordRef = React.useRef(null);

  React.useEffect(() => {
    if (status !== "submitting") return;
    const t = setTimeout(() => {
      const value = email.trim().toLowerCase();
      if (TAKEN_EMAILS.indexOf(value) !== -1) {
        setTaken(value);
        setStatus("idle");
        setErrors({ email: "This address already has an account." });
        if (emailRef.current) emailRef.current.focus();
      } else {
        setStatus("done");
      }
    }, 900);
    return () => clearTimeout(t);
  }, [status, email]);

  const busy = status === "submitting";

  function handleSubmit(e) {
    e.preventDefault();
    const next = {};
    const value = email.trim();
    if (!value) next.email = "Enter the email address you'll sign in with.";
    else if (!EMAIL_RE.test(value)) next.email = "Enter a full email address, like rowan@fernbrook.events.";
    if (!password) next.password = "Choose a password of at least 8 characters.";
    else if (password.length < 8) next.password = `That's ${password.length} characters. Use at least 8.`;

    setTaken(null);
    setErrors(next);
    if (next.email) { if (emailRef.current) emailRef.current.focus(); return; }
    if (next.password) { if (passwordRef.current) passwordRef.current.focus(); return; }
    setStatus("submitting");
  }

  const fieldStyle = (bad) => ({
    width: "100%",
    borderRadius: "50px",
    border: `1px solid ${bad ? fg : `color-mix(in srgb, ${fg} 22%, transparent)`}`,
    background: fieldBg,
    color: fg,
    fontSize: "17px",
    lineHeight: "1.5",
    padding: "12px 16px",
    fontFamily: brand.fontBody,
  });

  const labelStyle = { color: fg, fontSize: "14px", fontWeight: 600, letterSpacing: "0.01em" };
  const helpStyle = { color: muted, fontSize: "14px", lineHeight: "1.5" };

  return (
    <div
      className="pc min-h-screen w-full"
      style={{
        background: pageBg,
        color: fg,
        fontFamily: brand.fontBody,
        ["--pc-fg"]: fg,
        ["--pc-accent"]: brand.accentColor,
      }}
    >
      <style>{`
        .pc *:focus-visible{outline:2px solid var(--pc-fg);outline-offset:3px;border-radius:50px;}
        .pc-cta{transition:transform 400ms cubic-bezier(.65,0,.35,1),filter 400ms cubic-bezier(.65,0,.35,1);}
        .pc-cta:hover:not(:disabled){filter:brightness(1.05);transform:translateY(-1px);}
        .pc-cta:active:not(:disabled){transform:translateY(0);filter:brightness(.95);}
        .pc-cta:disabled{opacity:.6;cursor:not-allowed;}
        .pc-ghost{transition:background-color 400ms cubic-bezier(.65,0,.35,1);}
        .pc-ghost:hover{background:color-mix(in srgb, var(--pc-fg) 8%, transparent);}
        .pc-input{transition:border-color 400ms cubic-bezier(.65,0,.35,1),background-color 400ms cubic-bezier(.65,0,.35,1);}
        .pc-input:hover:not(:disabled){border-color:color-mix(in srgb, var(--pc-fg) 45%, transparent);}
        .pc-input:disabled{opacity:.55;}
        .pc-input::placeholder{color:color-mix(in srgb, var(--pc-fg) 45%, transparent);}
        @keyframes pc-rise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
        .pc-rise{animation:pc-rise 450ms cubic-bezier(.65,0,.35,1) both;}
        @keyframes pc-pulse{0%,100%{opacity:.3}50%{opacity:1}}
        .pc-dot{animation:pc-pulse 900ms cubic-bezier(.65,0,.35,1) infinite;}
        @media (prefers-reduced-motion: reduce){
          .pc-rise,.pc-dot{animation:none!important}
          .pc *{transition-duration:1ms!important}
        }
      `}</style>

      <div className="mx-auto w-full max-w-[1120px] px-[16px]">
        {/* Top bar */}
        <header
          className="flex items-center justify-between gap-[16px] py-[16px]"
          style={{ borderBottom: `1px solid ${line}` }}
        >
          <div className="flex items-center gap-[12px]">
            <span
              aria-hidden="true"
              className="inline-flex h-[32px] w-[32px] items-center justify-center"
              style={{ background: brand.accentColor, borderRadius: "50px" }}
            >
              <Check className="h-[16px] w-[16px]" style={{ color: fg }} />
            </span>
            <span style={{ fontFamily: brand.fontHeading, fontSize: "19px", fontWeight: 700 }}>
              Placecard
            </span>
          </div>
          <Button
            type="button"
            className="pc-ghost inline-flex min-h-[44px] items-center px-[16px]"
            onClick={() => navigate("login")}
            style={{
              background: "transparent",
              color: fg,
              border: `1px solid ${line}`,
              borderRadius: "50px",
              fontSize: "14px",
              fontWeight: 600,
            }}
          >
            I already have an account
          </Button>
        </header>

        {/* Hero band */}
        <main className="grid grid-cols-1 items-start gap-[16px] pb-[79px] pt-[16px] lg:grid-cols-12 lg:gap-[79px] lg:pt-[79px]">
          <div className="lg:col-span-5">
            <h1
              style={{
                fontFamily: brand.fontHeading,
                fontSize: "49px",
                lineHeight: "1.05",
                fontWeight: 700,
                letterSpacing: "-0.02em",
              }}
            >
              Start your guest list
            </h1>
            <p className="mt-[16px] max-w-[46ch]" style={{ fontSize: "19px", lineHeight: "1.5", color: muted }}>
              Placecard is a free RSVP page for small gatherings. Make an account, add the
              event, share one link. The seat count is held on the server, so the party
              never overbooks.
            </p>
            <p
              className="mt-[16px] max-w-[46ch]"
              style={{ fontSize: "14px", lineHeight: "1.5", color: muted }}
            >
              Already running a supper club or a village hall booking? Your events stay
              yours: no other organiser can see them.
            </p>
          </div>

          {/* The tented place card */}
          <section className="lg:col-span-7">
            <div style={{ background: cardBg, border: `1px solid ${line}`, borderRadius: "50px", overflow: "hidden" }}>
              {/* fold band */}
              <div
                className="flex flex-wrap items-center justify-between gap-[8px] px-[16px] py-[12px] sm:px-[79px]"
                style={{ background: tint, borderBottom: `1px dashed ${line}` }}
              >
                <span style={{ fontSize: "14px", fontWeight: 600 }}>Organiser account</span>
                <span style={{ fontSize: "14px", color: muted }}>Free. No card, no plans.</span>
              </div>

              <div className="px-[16px] py-[16px] sm:px-[79px] sm:py-[79px]">
                {status === "done" ? (
                  <div className="pc-rise">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-[48px] w-[48px] items-center justify-center"
                      style={{ background: brand.accentColor, borderRadius: "50px" }}
                    >
                      <CheckCircle className="h-[24px] w-[24px]" style={{ color: fg }} />
                    </span>
                    <h2
                      className="mt-[16px]"
                      style={{ fontFamily: brand.fontHeading, fontSize: "19px", fontWeight: 700 }}
                    >
                      Your account is ready
                    </h2>
                    <p className="mt-[8px] max-w-[48ch]" style={{ fontSize: "17px", lineHeight: "1.5", color: muted }}>
                      You're signed in as <span style={{ color: fg, fontWeight: 600 }}>{email.trim()}</span>.
                      Your password is stored as a hash, so nobody here can read it back.
                    </p>
                    <p className="mt-[12px] max-w-[48ch]" style={{ ...helpStyle }}>
                      Next: add your first event with a name, a date, a place and the number of seats.
                    </p>
                    <Button
                      type="button"
                      className="pc-cta mt-[16px] inline-flex min-h-[48px] w-full items-center justify-center px-[16px] sm:w-auto"
                      onClick={() => navigate("dashboard")}
                      style={{
                        background: brand.accentColor,
                        color: fg,
                        border: "none",
                        borderRadius: "50px",
                        fontSize: "17px",
                        fontWeight: 700,
                      }}
                    >
                      Go to my events
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate>
                    <h2
                      style={{ fontFamily: brand.fontHeading, fontSize: "19px", fontWeight: 700 }}
                    >
                      Create your account
                    </h2>
                    <p className="mt-[8px] max-w-[46ch]" style={{ ...helpStyle }}>
                      An email address and a password. That is the whole form.
                    </p>

                    {taken ? (
                      <div
                        role="alert"
                        className="pc-rise mt-[16px] flex items-start gap-[12px] px-[16px] py-[12px]"
                        style={{
                          background: fieldBg,
                          border: `1px solid ${line}`,
                          borderLeft: `6px solid ${brand.accentColor}`,
                          borderRadius: "50px",
                        }}
                      >
                        <AlertCircle aria-hidden="true" className="mt-[2px] h-[16px] w-[16px] shrink-0" style={{ color: fg }} />
                        <div>
                          <p style={{ fontSize: "14px", fontWeight: 700 }}>
                            That email is already registered
                          </p>
                          <p className="mt-[6px]" style={{ ...helpStyle }}>
                            {taken} already has a Placecard account. Log in with it, or sign up
                            with a different address. Your password box is untouched.
                          </p>
                          <Button
                            type="button"
                            className="pc-ghost mt-[8px] inline-flex min-h-[44px] items-center px-[16px]"
                            onClick={() => navigate("login")}
                            style={{
                              background: "transparent",
                              color: fg,
                              border: `1px solid ${line}`,
                              borderRadius: "50px",
                              fontSize: "14px",
                              fontWeight: 600,
                            }}
                          >
                            Log in instead
                          </Button>
                        </div>
                      </div>
                    ) : null}

                    {/* Email */}
                    <div className="mt-[16px]">
                      <Label htmlFor="signup-email" style={labelStyle}>
                        Email address
                      </Label>
                      <p id="signup-email-help" className="mt-[6px]" style={helpStyle}>
                        Used to sign you in and to send you your event links.
                      </p>
                      <Input
                        id="signup-email"
                        ref={emailRef}
                        name="email"
                        type="email"
                        autoComplete="email"
                        inputMode="email"
                        placeholder="rowan@fernbrook.events"
                        value={email}
                        disabled={busy}
                        onChange={(e) => setEmail(e.target.value)}
                        aria-invalid={errors.email ? "true" : "false"}
                        aria-describedby={errors.email ? "signup-email-help signup-email-error" : "signup-email-help"}
                        className="pc-input mt-[8px]"
                        style={fieldStyle(Boolean(errors.email))}
                      />
                      {errors.email ? (
                        <p
                          id="signup-email-error"
                          className="pc-rise mt-[8px] flex items-start gap-[6px] px-[12px]"
                          style={{ fontSize: "14px", lineHeight: "1.5", color: fg, fontWeight: 600 }}
                        >
                          <AlertCircle aria-hidden="true" className="mt-[2px] h-[14px] w-[14px] shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      ) : null}
                    </div>

                    {/* Password */}
                    <div className="mt-[16px]">
                      <div className="flex flex-wrap items-center justify-between gap-[8px]">
                        <Label htmlFor="signup-password" style={labelStyle}>
                          Password
                        </Label>
                        <Button
                          type="button"
                          className="pc-ghost inline-flex min-h-[44px] items-center px-[12px]"
                          aria-pressed={reveal}
                          onClick={() => setReveal((v) => !v)}
                          style={{
                            background: "transparent",
                            color: fg,
                            border: "none",
                            borderRadius: "50px",
                            fontSize: "14px",
                            fontWeight: 600,
                          }}
                        >
                          {reveal ? "Hide password" : "Show password"}
                        </Button>
                      </div>
                      <p
                        id="signup-password-help"
                        className="mt-[6px]"
                        style={{ ...helpStyle, fontVariantNumeric: "tabular-nums" }}
                      >
                        At least 8 characters. Stored as a hash, never as plain text.
                      </p>
                      <Input
                        id="signup-password"
                        ref={passwordRef}
                        name="password"
                        type={reveal ? "text" : "password"}
                        autoComplete="new-password"
                        value={password}
                        disabled={busy}
                        onChange={(e) => setPassword(e.target.value)}
                        aria-invalid={errors.password ? "true" : "false"}
                        aria-describedby={errors.password ? "signup-password-help signup-password-error" : "signup-password-help"}
                        className="pc-input mt-[8px]"
                        style={fieldStyle(Boolean(errors.password))}
                      />
                      {errors.password ? (
                        <p
                          id="signup-password-error"
                          className="pc-rise mt-[8px] flex items-start gap-[6px] px-[12px]"
                          style={{
                            fontSize: "14px",
                            lineHeight: "1.5",
                            color: fg,
                            fontWeight: 600,
                            fontVariantNumeric: "tabular-nums",
                          }}
                        >
                          <AlertCircle aria-hidden="true" className="mt-[2px] h-[14px] w-[14px] shrink-0" />
                          <span>{errors.password}</span>
                        </p>
                      ) : null}
                    </div>

                    <Button
                      type="submit"
                      disabled={busy}
                      aria-busy={busy ? "true" : "false"}
                      className="pc-cta mt-[16px] inline-flex min-h-[48px] w-full items-center justify-center gap-[8px] px-[16px]"
                      style={{
                        background: brand.accentColor,
                        color: fg,
                        border: "none",
                        borderRadius: "50px",
                        fontSize: "17px",
                        fontWeight: 700,
                      }}
                    >
                      {busy ? (
                        <React.Fragment>
                          <span
                            aria-hidden="true"
                            className="pc-dot inline-block h-[8px] w-[8px]"
                            style={{ background: fg, borderRadius: "50px" }}
                          />
                          Creating account
                        </React.Fragment>
                      ) : (
                        "Create account"
                      )}
                    </Button>

                    <div className="mt-[16px]" style={{ borderTop: `1px solid ${line}` }} />
                    <div className="mt-[12px] flex flex-wrap items-center gap-[8px]">
                      <span style={helpStyle}>Already organising with Placecard?</span>
                      <Button
                        type="button"
                        className="pc-ghost inline-flex min-h-[44px] items-center px-[12px]"
                        onClick={() => navigate("login")}
                        style={{
                          background: "transparent",
                          color: fg,
                          border: "none",
                          borderRadius: "50px",
                          fontSize: "14px",
                          fontWeight: 700,
                          textDecoration: "underline",
                          textUnderlineOffset: "4px",
                        }}
                      >
                        Log in
                      </Button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </section>
        </main>

        {/* Four-column band */}
        <section aria-labelledby="how-it-works" style={{ borderTop: `1px solid ${line}` }}>
          <h2 id="how-it-works" className="pt-[16px]" style={{ fontSize: "14px", fontWeight: 700 }}>
            What your account gives you
          </h2>
          <ul className="grid grid-cols-1 gap-[16px] pb-[79px] pt-[16px] sm:grid-cols-2 lg:grid-cols-4">
            {PROMISES.map(({ Icon, title, body }) => (
              <li
                key={title}
                className="px-[16px] py-[12px]"
                style={{ borderLeft: `1px solid ${line}` }}
              >
                <Icon aria-hidden="true" className="h-[16px] w-[16px]" style={{ color: fg }} />
                <h3 className="mt-[8px]" style={{ fontFamily: brand.fontHeading, fontSize: "17px", fontWeight: 700 }}>
                  {title}
                </h3>
                <p className="mt-[6px]" style={{ fontSize: "14px", lineHeight: "1.5", color: muted }}>
                  {body}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
