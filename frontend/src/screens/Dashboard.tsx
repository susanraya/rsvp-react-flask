// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";
import { DataList } from "@/blocks";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Button, Card, CardHeader, CardTitle, CardDescription, CardContent, Input, Label, Tabs, Empty } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Plus, X, Home, Clock, AlertCircle, CheckCircle } = Icons;

const ORGANISER = { name: "Susan Raya", email: "susan.raya@quorq.ai" };

const EVENTS = [
  { id: "ev_7421", name: "December studio social", event_date: "2026-12-18", place: "The Bower, Shoreditch", max_guests: 40, guest_count: 31, status: "open" },
  { id: "ev_7318", name: "Volunteer orientation, winter cohort", event_date: "2027-01-09", place: "Peckham Levels, Studio 4", max_guests: 25, guest_count: 25, status: "open" },
  { id: "ev_7290", name: "Beta demo night", event_date: "2026-12-04", place: "Second Home, Holland Park", max_guests: 50, guest_count: 48, status: "closed" },
  { id: "ev_7255", name: "New year planning morning", event_date: "2027-01-14", place: "Huckletree, Oxford Circus", max_guests: 18, guest_count: 3, status: "open" },
  { id: "ev_7188", name: "Print swap and coffee", event_date: "2027-02-07", place: "Doyle's Studio, Hackney Wick", max_guests: 20, guest_count: 0, status: "open" },
  { id: "ev_7104", name: "Spring garden lunch", event_date: "2027-03-21", place: "Clissold House, Stoke Newington", max_guests: 60, guest_count: 12, status: "open" },
  { id: "ev_7033", name: "Hillside walk and picnic", event_date: "2027-05-02", place: "Box Hill car park, Dorking", max_guests: 30, guest_count: 7, status: "open" },
  { id: "ev_6980", name: "Team retro dinner", event_date: "2026-11-27", place: "Brat, Shoreditch", max_guests: 12, guest_count: 12, status: "closed" },
];

const TABS = [
  { key: "all", label: "All events" },
  { key: "open", label: "Taking RSVPs" },
  { key: "closed", label: "Closed" },
];

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatDate(iso) {
  const parts = iso.split("-");
  const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  return DAYS[d.getDay()] + " " + d.getDate() + " " + MONTHS[d.getMonth()] + " " + d.getFullYear();
}

function clockNow() {
  const d = new Date();
  return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
}

export default function Screen() {
  const navigate = useNavigate();
  const [events, setEvents] = React.useState(EVENTS);
  const [tab, setTab] = React.useState("all");
  const [showCreate, setShowCreate] = React.useState(false);
  const [form, setForm] = React.useState({ name: "", event_date: "", place: "", max_guests: "" });
  const [errors, setErrors] = React.useState({});
  const [saving, setSaving] = React.useState(false);
  const [listState, setListState] = React.useState("ready");
  const [syncedAt, setSyncedAt] = React.useState(clockNow);
  const [stale, setStale] = React.useState(true);
  const [toast, setToast] = React.useState(null);
  const [signOutOpen, setSignOutOpen] = React.useState(false);

  const timers = React.useRef([]);
  const confirmRef = React.useRef(null);
  const nameRef = React.useRef(null);
  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms));
  React.useEffect(() => () => timers.current.forEach(clearTimeout), []);
  React.useEffect(() => { if (signOutOpen && confirmRef.current) confirmRef.current.focus(); }, [signOutOpen]);
  React.useEffect(() => { if (showCreate && nameRef.current) nameRef.current.focus(); }, [showCreate]);

  const line = brand.neutralColor + "33";
  const pill = { borderRadius: "50px" };

  const openEvents = events.filter((e) => e.status === "open");
  const totalRsvps = events.reduce((n, e) => n + e.guest_count, 0);
  const spotsLeft = openEvents.reduce((n, e) => n + Math.max(0, e.max_guests - e.guest_count), 0);

  const shown = events.filter((e) => (tab === "all" ? true : tab === "open" ? e.status === "open" : e.status === "closed"));

  const badgeFor = (e) => {
    if (e.status === "closed") return "Closed to RSVPs";
    if (e.guest_count >= e.max_guests) return "Full";
    return "Taking RSVPs";
  };

  const items = shown.map((e) => ({
    id: e.id,
    title: e.name,
    subtitle: formatDate(e.event_date) + " at " + e.place,
    meta: e.guest_count + " of " + e.max_guests + " RSVPs",
    badge: badgeFor(e),
  }));

  const refresh = () => {
    setListState("loading");
    later(() => {
      setEvents((prev) => prev.map((e) => (e.id === "ev_7421" ? { ...e, guest_count: Math.min(e.max_guests, e.guest_count + 1) } : e)));
      setSyncedAt(clockNow());
      setStale(false);
      setListState("ready");
    }, 700);
  };

  const setField = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
  };

  const submit = (ev) => {
    ev.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = "Give the event a name your guests will recognise.";
    if (!form.event_date) next.event_date = "Pick the date the event takes place.";
    if (!form.place.trim()) next.place = "Add where guests should turn up.";
    const max = Number(form.max_guests);
    if (form.max_guests === "") next.max_guests = "Set how many guests can RSVP.";
    else if (!Number.isInteger(max) || max < 1) next.max_guests = "Maximum guests must be a whole number of 1 or more.";
    setErrors(next);
    if (Object.keys(next).length) return;

    setSaving(true);
    later(() => {
      const created = {
        id: "ev_" + (7500 + events.length),
        name: form.name.trim(),
        event_date: form.event_date,
        place: form.place.trim(),
        max_guests: max,
        guest_count: 0,
        status: "open",
      };
      setEvents((prev) => [created, ...prev]);
      setSaving(false);
      setShowCreate(false);
      setForm({ name: "", event_date: "", place: "", max_guests: "" });
      setTab("all");
      setToast(created.name + " is live. Its RSVP link is on the event page, ready to share.");
    }, 650);
  };

  const field = (key, label, type, hint, extra) => (
    <div>
      <Label htmlFor={"f-" + key} className="block text-[14px] font-medium" style={{ color: brand.primaryColor }}>{label}</Label>
      {hint ? <p id={"h-" + key} className="mt-[6px] text-[14px]" style={{ color: brand.neutralColor }}>{hint}</p> : null}
      <Input
        id={"f-" + key}
        ref={key === "name" ? nameRef : undefined}
        type={type}
        value={form[key]}
        onChange={(e) => setField(key, e.target.value)}
        aria-invalid={errors[key] ? "true" : undefined}
        aria-describedby={(hint ? "h-" + key + " " : "") + (errors[key] ? "e-" + key : "")}
        className="rsvp-focus mt-[8px] w-full border bg-transparent px-[16px] py-[12px] text-[15px]"
        style={{ ...pill, borderColor: errors[key] ? brand.accentColor : line, color: brand.primaryColor, fontVariantNumeric: "tabular-nums" }}
        {...(extra || {})}
      />
      {errors[key] ? (
        <p id={"e-" + key} role="alert" className="mt-[6px] flex items-start gap-[6px] px-[16px] text-[14px]" style={{ color: brand.primaryColor }}>
          <AlertCircle size={15} aria-hidden="true" style={{ color: brand.accentColor, flexShrink: 0, marginTop: 2 }} />
          <span>{errors[key]}</span>
        </p>
      ) : null}
    </div>
  );

  return (
    <div className="min-h-full px-[16px] py-[16px] sm:px-[16px]" style={{ backgroundColor: brand.backgroundColor, fontFamily: brand.fontBody, color: brand.primaryColor }}>
      <style>{`
        .rsvp-focus:focus-visible{outline:2px solid ${brand.accentColor};outline-offset:3px;}
        .rsvp-focus-light:focus-visible{outline:2px solid ${brand.backgroundColor};outline-offset:3px;}
        .rsvp-rise{animation:rsvp-rise 450ms cubic-bezier(0.65,0,0.35,1) both;}
        @keyframes rsvp-rise{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
        .rsvp-trans{transition:background-color 400ms cubic-bezier(0.65,0,0.35,1),color 400ms cubic-bezier(0.65,0,0.35,1),border-color 400ms cubic-bezier(0.65,0,0.35,1),opacity 400ms cubic-bezier(0.65,0,0.35,1);}
        @media (prefers-reduced-motion: reduce){.rsvp-rise{animation:none}.rsvp-trans{transition:none}}
      `}</style>

      <header
        className="grid gap-[16px] px-[16px] py-[16px] sm:grid-cols-5 sm:items-end sm:gap-[79px] sm:px-[79px] sm:py-[79px]"
        style={{ backgroundColor: brand.primaryColor, color: brand.backgroundColor, borderRadius: "50px" }}
      >
        <div className="sm:col-span-3">
          <p className="text-[14px]" style={{ color: brand.accentColor }}>Signed in as {ORGANISER.email}</p>
          <h1 className="mt-[8px] text-[49px] leading-[1.05]" style={{ fontFamily: brand.fontHeading }}>My events</h1>
          <p className="mt-[12px] max-w-[52ch] text-[17px]" style={{ color: brand.backgroundColor, opacity: 0.82 }}>
            Only the events you created. Free to run, no plans and no card, however many guests say yes.
          </p>
          <div className="mt-[16px] flex flex-wrap items-center gap-[8px]">
            <Button
              onClick={() => setShowCreate((v) => !v)}
              aria-expanded={showCreate}
              aria-controls="create-event-panel"
              className="rsvp-focus-light rsvp-trans min-h-[44px] px-[16px] text-[15px] font-medium"
              style={{ ...pill, backgroundColor: brand.accentColor, color: brand.primaryColor, border: "none" }}
            >
              <Plus size={17} aria-hidden="true" className="mr-[6px] inline-block align-text-bottom" />
              {showCreate ? "Hide the new event form" : "Create event"}
            </Button>
            <Button
              variant="ghost"
              onClick={() => setSignOutOpen(true)}
              className="rsvp-focus-light rsvp-trans min-h-[44px] border px-[16px] text-[15px]"
              style={{ ...pill, borderColor: brand.backgroundColor + "66", color: brand.backgroundColor, backgroundColor: "transparent" }}
            >
              Sign out
            </Button>
          </div>
        </div>

        <dl className="grid grid-cols-3 gap-[12px] sm:col-span-2" style={{ fontVariantNumeric: "tabular-nums" }}>
          <div>
            <dd className="text-[49px] leading-none" style={{ color: brand.accentColor }}>{totalRsvps}</dd>
            <dt className="mt-[8px] text-[14px]" style={{ color: brand.backgroundColor, opacity: 0.8 }}>RSVPs in total</dt>
          </div>
          <div>
            <dd className="text-[49px] leading-none">{openEvents.length}</dd>
            <dt className="mt-[8px] text-[14px]" style={{ color: brand.backgroundColor, opacity: 0.8 }}>Taking RSVPs</dt>
          </div>
          <div>
            <dd className="text-[49px] leading-none">{spotsLeft}</dd>
            <dt className="mt-[8px] text-[14px]" style={{ color: brand.backgroundColor, opacity: 0.8 }}>Spots left</dt>
          </div>
        </dl>
      </header>

      {toast ? (
        <div
          role="status"
          className="rsvp-rise mt-[16px] flex items-center justify-between gap-[12px] border px-[16px] py-[12px]"
          style={{ ...pill, borderColor: brand.accentColor, backgroundColor: brand.accentColor + "22" }}
        >
          <span className="flex items-center gap-[8px] text-[15px]">
            <CheckCircle size={17} aria-hidden="true" style={{ color: brand.accentColor }} />
            {toast}
          </span>
          <Button variant="ghost" aria-label="Dismiss this message" onClick={() => setToast(null)} className="rsvp-focus min-h-[44px] min-w-[44px]" style={pill}>
            <X size={17} aria-hidden="true" />
          </Button>
        </div>
      ) : null}

      {showCreate ? (
        <section id="create-event-panel" aria-labelledby="create-heading" className="rsvp-rise mt-[16px]">
          <Card className="border" style={{ ...pill, borderColor: line, backgroundColor: brand.backgroundColor, boxShadow: "none" }}>
            <CardHeader className="px-[16px] pt-[16px] sm:px-[79px] sm:pt-[79px]">
              <CardTitle id="create-heading" className="text-[19px]" style={{ fontFamily: brand.fontHeading }}>New event</CardTitle>
              <CardDescription className="text-[15px]" style={{ color: brand.neutralColor }}>
                We make the public RSVP link as soon as you save. Guests never need an account.
              </CardDescription>
            </CardHeader>
            <CardContent className="px-[16px] pb-[16px] sm:px-[79px] sm:pb-[79px]">
              <form onSubmit={submit} noValidate className="grid gap-[16px] sm:grid-cols-2">
                <div className="sm:col-span-2">{field("name", "Event name", "text", "Shown at the top of the RSVP page.")}</div>
                {field("event_date", "Date", "date", "The day guests should turn up.")}
                {field("max_guests", "Maximum guests", "number", "A whole number of 1 or more. RSVPs stop at this figure.", { min: 1, step: 1, inputMode: "numeric" })}
                <div className="sm:col-span-2">{field("place", "Place", "text", "Venue and area, as a guest would search for it.")}</div>
                <div className="flex flex-wrap items-center gap-[8px] sm:col-span-2">
                  <Button
                    type="submit"
                    disabled={saving}
                    className="rsvp-focus rsvp-trans min-h-[44px] px-[16px] text-[15px] font-medium"
                    style={{ ...pill, backgroundColor: saving ? brand.neutralColor : brand.primaryColor, color: brand.backgroundColor, border: "none", opacity: saving ? 0.75 : 1 }}
                  >
                    {saving ? "Saving event..." : "Save event"}
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => { setShowCreate(false); setErrors({}); }}
                    className="rsvp-focus min-h-[44px] border px-[16px] text-[15px]"
                    style={{ ...pill, borderColor: line, color: brand.primaryColor }}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </section>
      ) : null}

      <section aria-labelledby="events-heading" className="mt-[16px] px-[16px] sm:px-[79px]">
        <div className="flex flex-wrap items-end justify-between gap-[12px]">
          <div>
            <h2 id="events-heading" className="text-[19px]" style={{ fontFamily: brand.fontHeading }}>
              {events.length} event{events.length === 1 ? "" : "s"} you own
            </h2>
            <p className="mt-[6px] flex items-center gap-[6px] text-[14px]" style={{ color: brand.neutralColor, fontVariantNumeric: "tabular-nums" }}>
              <Clock size={14} aria-hidden="true" />
              {listState === "loading" ? "Checking for new RSVPs..." : (stale ? "Counts as of " + syncedAt + ", they may have moved on." : "Counts up to date at " + syncedAt + ".")}
            </p>
          </div>
          <Button
            variant="ghost"
            onClick={refresh}
            disabled={listState === "loading"}
            className="rsvp-focus rsvp-trans min-h-[44px] border px-[16px] text-[14px]"
            style={{ ...pill, borderColor: line, color: brand.primaryColor, opacity: listState === "loading" ? 0.6 : 1 }}
          >
            {listState === "loading" ? "Refreshing" : "Refresh counts"}
          </Button>
        </div>

        <div className="mt-[16px]">
          <Tabs tabs={TABS} active={tab} onChange={setTab} />
        </div>

        <div className="mt-[16px]">
          {events.length === 0 ? (
            <Empty
              title="No events yet"
              description="Create your first event and we will give you a link to send guests. They RSVP with a name and an email, nothing else."
              action={<Button onClick={() => setShowCreate(true)} className="rsvp-focus min-h-[44px] px-[16px]" style={{ ...pill, backgroundColor: brand.accentColor, color: brand.primaryColor, border: "none" }}>Create event</Button>}
            />
          ) : (
            <DataList
              items={items}
              layout="rows"
              searchable
              state={listState}
              emptyText={
                tab === "closed"
                  ? "Nothing closed yet. Events stay here once you stop taking RSVPs."
                  : tab === "open"
                  ? "No event is taking RSVPs right now. Create one, or reopen a closed event from its page."
                  : "No event matches that search. Try part of the name or the venue."
              }
              actions={[{ key: "preview", label: "Preview RSVP page" }, { key: "open", label: "Open event" }]}
              onAction={(key) => navigate(key === "preview" ? "rsvp" : "event-detail")}
              onItemClick={() => navigate("event-detail")}
            />
          )}
        </div>

        <p className="mt-[16px] text-[14px]" style={{ color: brand.neutralColor }}>
          Guest names and emails sit inside each event and are visible to you alone.
        </p>
      </section>

      {signOutOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-[16px]"
          style={{ backgroundColor: brand.primaryColor + "99" }}
          onKeyDown={(e) => { if (e.key === "Escape") setSignOutOpen(false); }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="signout-title"
            aria-describedby="signout-body"
            className="rsvp-rise w-full max-w-[460px] border p-[16px] sm:p-[16px]"
            style={{ ...pill, backgroundColor: brand.backgroundColor, borderColor: line }}
          >
            <h2 id="signout-title" className="px-[16px] pt-[16px] text-[19px]" style={{ fontFamily: brand.fontHeading }}>Sign out of rsvp react flask?</h2>
            <p id="signout-body" className="mt-[8px] px-[16px] text-[15px]" style={{ color: brand.neutralColor }}>
              This ends your session on this device. Your events and guest lists stay exactly as they are.
            </p>
            <div className="mt-[16px] flex flex-wrap justify-end gap-[8px] px-[16px] pb-[16px]">
              <Button
                variant="ghost"
                onClick={() => setSignOutOpen(false)}
                className="rsvp-focus min-h-[44px] border px-[16px] text-[15px]"
                style={{ ...pill, borderColor: line, color: brand.primaryColor }}
              >
                Stay signed in
              </Button>
              <Button
                ref={confirmRef}
                onClick={() => { setSignOutOpen(false); navigate("login"); }}
                className="rsvp-focus min-h-[44px] px-[16px] text-[15px] font-medium"
                style={{ ...pill, backgroundColor: brand.primaryColor, color: brand.backgroundColor, border: "none" }}
              >
                Sign out
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
