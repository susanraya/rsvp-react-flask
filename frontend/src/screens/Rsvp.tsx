// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";
import { DataForm } from "@/blocks";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Badge } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Check, AlertCircle } = Icons;

const EVENT = {
  name: "Cedar Lane Supper Club: December sitting",
  event_date: "Saturday 20 December 2026",
  day: "20",
  month: "Dec",
  year: "2026",
  doors: "Doors 7:00pm, sitting at 7:45pm",
  place: "Quay Street Cellar, Galway",
  host: "Órla Brennan",
  max_guests: 48,
};

// Already on the list on the server. Never rendered to a guest.
const SEED_RSVPS = [
  "sofia.navarro@brightfold.ie",
  "declan.moore@cedarlane.ie",
  "yusuf.aktas@harbourworks.com",
  "maeve.okeeffe@tuathmail.ie",
];

const PROMISES = [
  {
    title: "Confirmation by email",
    body: "One email goes out the moment your RSVP is saved, naming the evening, the date and the room.",
  },
  {
    title: "One RSVP per email",
    body: "Each address can sit on this list once. A second try with the same email is turned away.",
  },
  {
    title: "Changes go through Órla",
    body: "There is no self-serve cancel here. If your plans change, email Órla and she frees the spot.",
  },
  {
    title: "Your details stay private",
    body: "Only the organiser sees the guest list. Your name and email are shown to nobody else.",
  },
];

const LINK_STATES = [
  { key: "open", label: "Taking RSVPs" },
  { key: "closed", label: "Closed by organiser" },
  { key: "full", label: "Full" },
  { key: "missing", label: "Link not found" },
];

const FIELDS = [
  { key: "name", label: "Your full name", required: true, placeholder: "As you'd like it read out at the door" },
  { key: "email", label: "Email", type: "email", required: true, placeholder: "Where your confirmation goes" },
];

export default function Screen() {
  const navigate = useNavigate();
  const C = {
    bg: brand.backgroundColor,
    fg: brand.primaryColor,
    muted: brand.neutralColor,
    accent: brand.accentColor,
    line: brand.neutralColor + "40",
  };

  const [linkState, setLinkState] = React.useState("open");
  const [phase, setPhase] = React.useState("form"); // form | sending | confirmed
  const [notice, setNotice] = React.useState(null);
  const [draft, setDraft] = React.useState({ name: "", email: "" });
  const [formKey, setFormKey] = React.useState(0);
  const [taken, setTaken] = React.useState(SEED_RSVPS);
  const [count, setCount] = React.useState(46); // server-side only, never shown
  const [confirmed, setConfirmed] = React.useState(null);
  const timer = React.useRef(null);

  React.useEffect(() => () => clearTimeout(timer.current), []);

  const effective = linkState === "open" && count >= EVENT.max_guests ? "full" : linkState;

  function submit(values) {
    const next = { name: (values.name || "").trim(), email: (values.email || "").trim() };
    setDraft(next);
    setPhase("sending");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      const email = next.email.toLowerCase();
      if (taken.indexOf(email) !== -1) {
        setNotice({
          title: "That email is already on the list",
          body: "Each guest can be on this evening once. If this wasn't you, ask Órla to check the list.",
        });
        setFormKey((k) => k + 1);
        setPhase("form");
        return;
      }
      if (count >= EVENT.max_guests) {
        setNotice(null);
        setPhase("form");
        return;
      }
      setTaken((t) => t.concat(email));
      setCount((c) => c + 1);
      setConfirmed(next);
      setNotice(null);
      setPhase("confirmed");
    }, 650);
  }

  function preview(key) {
    clearTimeout(timer.current);
    setLinkState(key);
    setPhase("form");
    setNotice(null);
    setConfirmed(null);
    if (key === "open") {
      setCount(46);
      setTaken(SEED_RSVPS);
      setDraft({ name: "", email: "" });
      setFormKey((k) => k + 1);
    }
  }

  function againForSomeoneElse() {
    setConfirmed(null);
    setDraft({ name: "", email: "" });
    setNotice(null);
    setFormKey((k) => k + 1);
    setPhase("form");
  }

  const panelStyle = {
    backgroundColor: C.bg,
    border: "1px solid " + C.line,
    borderRadius: "50px",
    padding: "16px",
  };

  const focusRing =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 transition-[transform,background-color,color] duration-[450ms]";
  const ringVars = { "--tw-ring-color": C.accent, "--tw-ring-offset-color": C.bg };

  const Seal = (
    <div
      className="flex h-[112px] w-[112px] shrink-0 flex-col items-center justify-center rounded-full"
      style={{ backgroundColor: C.accent, color: C.fg, fontVariantNumeric: "tabular-nums" }}
      aria-hidden="true"
    >
      <span className="text-[49px] font-semibold leading-none">{EVENT.day}</span>
      <span className="text-[14px] leading-none" style={{ marginTop: "6px" }}>
        {EVENT.month} {EVENT.year}
      </span>
    </div>
  );

  function Footer() {
    return (
      <div style={{ marginTop: "79px" }}>
        <div style={{ borderTop: "1px solid " + C.line, paddingTop: "16px" }}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="max-w-[46ch] text-[14px] leading-[1.5]" style={{ color: C.muted }}>
              rsvp react flask. Your name and email are kept for this evening's guest list and nothing else.
            </p>
            <button
              type="button"
              onClick={() => navigate("login")}
              className={"rounded-full px-4 py-3 text-[14px] font-medium underline underline-offset-4 " + focusRing}
              style={{ ...ringVars, color: C.fg, minHeight: "44px" }}
            >
              Organising your own evening? Log in
            </button>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            style={{ marginTop: "16px" }}
            role="group"
            aria-label="Preview this link in another state"
          >
            <span className="text-[14px]" style={{ color: C.muted, marginRight: "6px" }}>
              Preview this link as:
            </span>
            {LINK_STATES.map((s) => {
              const on = linkState === s.key;
              return (
                <button
                  key={s.key}
                  type="button"
                  aria-pressed={on}
                  onClick={() => preview(s.key)}
                  className={"rounded-full px-4 text-[14px] font-medium " + focusRing}
                  style={{
                    ...ringVars,
                    minHeight: "44px",
                    backgroundColor: on ? C.fg : "transparent",
                    color: on ? C.bg : C.fg,
                    border: "1px solid " + (on ? C.fg : C.line),
                  }}
                >
                  {s.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  const styleTag = (
    <style>{`
      @keyframes rsvpRise { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
      .rsvp-rise { animation: rsvpRise 450ms cubic-bezier(0.65,0,0.35,1) both; }
      @media (prefers-reduced-motion: reduce) { .rsvp-rise { animation: none !important; } .rsvp-pulse { animation: none !important; } }
    `}</style>
  );

  if (effective === "missing") {
    return (
      <div style={{ fontFamily: brand.fontBody, backgroundColor: C.bg, color: C.fg }} className="px-4 py-[79px]">
        {styleTag}
        <div className="mx-auto w-full max-w-[1120px]">
          <div className="rsvp-rise grid gap-4 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h1 className="text-[49px] font-semibold leading-[1.05]" style={{ fontFamily: brand.fontHeading }}>
                This link doesn't open an invitation
              </h1>
              <p className="max-w-[56ch] text-[17px] leading-[1.6]" style={{ color: C.muted, marginTop: "16px" }}>
                The address was changed on the way here, or the organiser deleted the event and its guest list with it.
                Nothing is stored against this link.
              </p>
              <p className="text-[15px] leading-[1.6]" style={{ color: C.fg, marginTop: "12px" }}>
                Ask whoever invited you to send the RSVP link again.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div style={panelStyle} className="flex items-center gap-4 px-4 py-4">
                <span
                  className="flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-full"
                  style={{ border: "1px solid " + C.line }}
                >
                  <AlertCircle size={22} aria-hidden="true" />
                </span>
                <p className="text-[15px] leading-[1.5]" style={{ color: C.muted }}>
                  Links look like <span style={{ color: C.fg }}>/rsvp/&lt;event-token&gt;</span>. One character out and
                  it resolves to nothing.
                </p>
              </div>
            </div>
          </div>
          <Footer />
        </div>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: brand.fontBody, backgroundColor: C.bg, color: C.fg }} className="px-4 py-[79px]">
      {styleTag}
      <div className="mx-auto w-full max-w-[1120px]">
        <div className="grid gap-4 lg:grid-cols-12 lg:gap-x-4">
          {/* Invitation */}
          <div className="lg:col-span-7">
            <div className="flex items-start gap-4">
              {Seal}
              <div>
                <Badge
                  className="rounded-full px-4 py-2 text-[14px] font-medium"
                  style={{
                    backgroundColor: effective === "open" ? C.accent : "transparent",
                    color: C.fg,
                    border: "1px solid " + (effective === "open" ? C.accent : C.line),
                  }}
                >
                  {effective === "open" ? "RSVP open" : effective === "full" ? "List full" : "RSVPs closed"}
                </Badge>
                <h1
                  className="text-[49px] font-semibold leading-[1.05]"
                  style={{ fontFamily: brand.fontHeading, marginTop: "12px" }}
                >
                  {EVENT.name}
                </h1>
              </div>
            </div>

            <dl className="text-[17px] leading-[1.6]" style={{ marginTop: "16px" }}>
              <div className="flex gap-2" style={{ marginTop: "12px" }}>
                <dt className="w-[88px] shrink-0 text-[15px]" style={{ color: C.muted }}>
                  When
                </dt>
                <dd>
                  {EVENT.event_date}
                  <span className="block text-[15px]" style={{ color: C.muted }}>
                    {EVENT.doors}
                  </span>
                </dd>
              </div>
              <div className="flex gap-2" style={{ marginTop: "12px" }}>
                <dt className="w-[88px] shrink-0 text-[15px]" style={{ color: C.muted }}>
                  Where
                </dt>
                <dd>{EVENT.place}</dd>
              </div>
              <div className="flex gap-2" style={{ marginTop: "12px" }}>
                <dt className="w-[88px] shrink-0 text-[15px]" style={{ color: C.muted }}>
                  Host
                </dt>
                <dd>{EVENT.host}</dd>
              </div>
            </dl>

            <p className="max-w-[56ch] text-[15px] leading-[1.6]" style={{ color: C.muted, marginTop: "16px" }}>
              No account, no password. Your name and email go straight to Órla's guest list, and you'll get an email
              back confirming the sitting.
            </p>
          </div>

          {/* The one thing to do */}
          <div className="lg:col-span-5">
            <section
              aria-labelledby="rsvp-panel-heading"
              style={{
                ...panelStyle,
                padding: "16px",
                borderColor: effective === "open" ? C.accent : C.line,
              }}
              className="px-4 py-4 sm:px-[16px]"
            >
              {effective === "closed" && (
                <div className="rsvp-rise" style={{ padding: "12px" }}>
                  <h2
                    id="rsvp-panel-heading"
                    className="text-[19px] font-semibold"
                    style={{ fontFamily: brand.fontHeading }}
                  >
                    RSVPs are closed
                  </h2>
                  <p className="text-[15px] leading-[1.6]" style={{ color: C.muted, marginTop: "12px" }}>
                    Órla stopped taking names for this sitting on 8 December. The form is off, so nothing you send here
                    would reach the list.
                  </p>
                  <p className="text-[15px] leading-[1.6]" style={{ color: C.fg, marginTop: "12px" }}>
                    If you were told to come, email Órla directly and she can add you.
                  </p>
                </div>
              )}

              {effective === "full" && (
                <div className="rsvp-rise" style={{ padding: "12px" }}>
                  <h2
                    id="rsvp-panel-heading"
                    className="text-[19px] font-semibold"
                    style={{ fontFamily: brand.fontHeading }}
                  >
                    The table is full
                  </h2>
                  <p className="text-[15px] leading-[1.6]" style={{ color: C.muted, marginTop: "12px" }}>
                    Every seat for 20 December has been claimed, so the server is turning new RSVPs away. Nothing has
                    been saved against your name.
                  </p>
                  <p className="text-[15px] leading-[1.6]" style={{ color: C.fg, marginTop: "12px" }}>
                    Seats reopen only when Órla takes someone off the list. Ask her to keep you in mind.
                  </p>
                </div>
              )}

              {effective === "open" && phase === "sending" && (
                <div style={{ padding: "12px" }} aria-busy="true">
                  <h2
                    id="rsvp-panel-heading"
                    className="text-[19px] font-semibold"
                    style={{ fontFamily: brand.fontHeading }}
                  >
                    Saving your RSVP
                  </h2>
                  <p className="text-[15px]" style={{ color: C.muted, marginTop: "6px" }}>
                    Checking the list for {draft.email || "your email"} and keeping a seat.
                  </p>
                  <div className="rsvp-pulse animate-pulse" style={{ marginTop: "16px" }}>
                    <div className="h-[14px] w-[96px] rounded-full" style={{ backgroundColor: C.line }} />
                    <div
                      className="h-[48px] w-full rounded-full"
                      style={{ backgroundColor: C.line, marginTop: "8px" }}
                    />
                    <div
                      className="h-[14px] w-[72px] rounded-full"
                      style={{ backgroundColor: C.line, marginTop: "16px" }}
                    />
                    <div
                      className="h-[48px] w-full rounded-full"
                      style={{ backgroundColor: C.line, marginTop: "8px" }}
                    />
                    <div
                      className="h-[48px] w-[180px] rounded-full"
                      style={{ backgroundColor: C.fg, opacity: 0.25, marginTop: "16px" }}
                    />
                  </div>
                </div>
              )}

              {effective === "open" && phase === "confirmed" && confirmed && (
                <div className="rsvp-rise" style={{ padding: "12px" }}>
                  <span
                    className="flex h-[56px] w-[56px] items-center justify-center rounded-full"
                    style={{ backgroundColor: C.accent, color: C.fg }}
                  >
                    <Check size={26} aria-hidden="true" />
                  </span>
                  <h2
                    id="rsvp-panel-heading"
                    className="text-[19px] font-semibold"
                    style={{ fontFamily: brand.fontHeading, marginTop: "12px" }}
                  >
                    You're on the list, {confirmed.name.split(" ")[0]}
                  </h2>
                  <p className="text-[15px] leading-[1.6]" style={{ color: C.muted, marginTop: "12px" }}>
                    A confirmation is on its way to <span style={{ color: C.fg }}>{confirmed.email}</span>. It names the
                    sitting, the date and the room.
                  </p>
                  <p className="text-[15px] leading-[1.6]" style={{ color: C.muted, marginTop: "12px" }}>
                    There's nothing to edit or cancel from here. If your plans change, email Órla and she'll free your
                    seat for someone else.
                  </p>
                  <button
                    type="button"
                    onClick={againForSomeoneElse}
                    className={"rounded-full px-4 text-[15px] font-medium " + focusRing}
                    style={{
                      ...ringVars,
                      marginTop: "16px",
                      minHeight: "44px",
                      border: "1px solid " + C.fg,
                      color: C.fg,
                    }}
                  >
                    RSVP for someone else
                  </button>
                </div>
              )}

              {effective === "open" && phase === "form" && (
                <div style={{ padding: "12px" }}>
                  <h2
                    id="rsvp-panel-heading"
                    className="text-[19px] font-semibold"
                    style={{ fontFamily: brand.fontHeading }}
                  >
                    Tell Órla you're coming
                  </h2>
                  <p className="text-[15px] leading-[1.5]" style={{ color: C.muted, marginTop: "6px" }}>
                    Two fields. One seat per email.
                  </p>

                  {notice && (
                    <div
                      role="alert"
                      className="rsvp-rise flex gap-2"
                      style={{
                        marginTop: "16px",
                        padding: "12px",
                        borderRadius: "50px",
                        border: "1px solid " + C.accent,
                      }}
                    >
                      <AlertCircle size={20} aria-hidden="true" style={{ flexShrink: 0, marginTop: "2px" }} />
                      <div>
                        <p className="text-[15px] font-semibold">{notice.title}</p>
                        <p className="text-[14px] leading-[1.5]" style={{ color: C.muted, marginTop: "6px" }}>
                          {notice.body}
                        </p>
                      </div>
                    </div>
                  )}

                  <div style={{ marginTop: "16px" }}>
                    <DataForm
                      key={formKey}
                      fields={FIELDS}
                      defaultValues={draft}
                      submitLabel="Send my RSVP"
                      successMessage="Saved. Check your email for the confirmation."
                      onSubmit={submit}
                    />
                  </div>
                </div>
              )}
            </section>
          </div>
        </div>

        {/* How this list works */}
        <section aria-labelledby="how-heading" style={{ marginTop: "79px" }}>
          <h2 id="how-heading" className="text-[19px] font-semibold" style={{ fontFamily: brand.fontHeading }}>
            How this list works
          </h2>
          <ul
            className="grid gap-4 md:grid-cols-2 lg:grid-cols-4"
            style={{ marginTop: "16px", borderTop: "1px solid " + C.line, paddingTop: "16px" }}
          >
            {PROMISES.map((p, i) => (
              <li
                key={p.title}
                className={i === 0 ? "" : "lg:pl-4"}
                style={i === 0 ? {} : { borderLeftWidth: "1px", borderLeftColor: C.line, borderLeftStyle: "solid" }}
              >
                <h3 className="text-[15px] font-semibold" style={{ fontFamily: brand.fontHeading }}>
                  {p.title}
                </h3>
                <p className="text-[14px] leading-[1.6]" style={{ color: C.muted, marginTop: "8px" }}>
                  {p.body}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <Footer />
      </div>
    </div>
  );
}
