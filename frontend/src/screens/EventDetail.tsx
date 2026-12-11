// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";
import { DataForm, DataList } from "@/blocks";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Input, Label, Tabs } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Check, X, ChevronRight, FileText, Clock, Trash, Edit, Download, ArrowLeft, AlertCircle, CheckCircle } = Icons;

const EVENT = {
  id: "evt_7Qk2",
  name: "Harvest Supper at Clerkenwell Green",
  event_date: "2027-01-24",
  event_date_long: "Sunday 24 January 2027, 7pm",
  place: "The Old Sessions House, London EC1",
  max_guests: 12,
  public_token: "v7hqz2m4r8ld",
  status: "open",
  created_at: "2026-11-02",
};

const INITIAL_GUESTS = [
  { id: "g_8841", name: "Amara Okonkwo", email: "amara.okonkwo@outlook.com", created_at: "6 Dec, 09:14" },
  { id: "g_8846", name: "Tomás Carvalho", email: "t.carvalho@hey.com", created_at: "6 Dec, 11:02" },
  { id: "g_8850", name: "Lena Fischer", email: "lena.fischer@posteo.de", created_at: "7 Dec, 18:37" },
  { id: "g_8853", name: "Rhodri Pugh", email: "rhodri@pughjoinery.co.uk", created_at: "8 Dec, 07:55" },
  { id: "g_8861", name: "Siobhán Keane", email: "s.keane@trinitylaw.ie", created_at: "9 Dec, 13:20" },
  { id: "g_8867", name: "Niklas Berg", email: "niklas.berg@gmail.com", created_at: "9 Dec, 21:41" },
  { id: "g_8872", name: "Priya Raghunathan", email: "priya.r@kitchentable.studio", created_at: "10 Dec, 08:12" },
  { id: "g_8879", name: "Mo Haddad", email: "mo.haddad@fastmail.com", created_at: "10 Dec, 16:48" },
];

const SURFACE = "rgba(255,255,255,0.72)";

export default function Screen() {
  const navigate = useNavigate();
  const [event, setEvent] = React.useState(EVENT);
  const [guests, setGuests] = React.useState(INITIAL_GUESTS);
  const [access] = React.useState("owner");
  const [tab, setTab] = React.useState("guests");
  const [confirm, setConfirm] = React.useState(null);
  const [notice, setNotice] = React.useState(null);
  const [copied, setCopied] = React.useState(false);
  const [capacityWarning, setCapacityWarning] = React.useState("");
  const [exportNote, setExportNote] = React.useState("");
  const [formKey, setFormKey] = React.useState(0);

  const hairline = brand.neutralColor + "33";
  const link = "rsvp-react-flask.app/r/" + event.public_token;
  const spotsLeft = Math.max(0, event.max_guests - guests.length);

  React.useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2400);
    return () => clearTimeout(t);
  }, [copied]);

  React.useEffect(() => {
    if (!confirm) return;
    const onKey = (e) => { if (e.key === "Escape") setConfirm(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [confirm]);

  const copyLink = () => {
    try { navigator.clipboard && navigator.clipboard.writeText("https://" + link); } catch (e) { /* clipboard blocked */ }
    setCopied(true);
  };

  const saveEvent = (values) => {
    const max = Number(values.max_guests);
    if (!Number.isInteger(max) || max < 1) {
      setCapacityWarning("Maximum guests must be a whole number of 1 or more. Nothing was changed.");
      return;
    }
    if (max < guests.length) {
      setCapacityWarning(
        guests.length + " guests are already on the list. Set the maximum to " + guests.length +
        " or more, or remove a guest first. Nothing was changed."
      );
      return;
    }
    setCapacityWarning("");
    setEvent((e) => ({ ...e, name: values.name, event_date: values.event_date, place: values.place, max_guests: max }));
    setNotice({ tone: "ok", text: "Event details saved. The public RSVP form shows them now." });
  };

  const removeGuest = (g) => {
    setGuests((list) => list.filter((x) => x.id !== g.id));
    setConfirm(null);
    setNotice({ tone: "ok", text: g.name + " removed from the list. One spot has reopened." });
  };

  const closeRsvps = () => {
    setEvent((e) => ({ ...e, status: "closed" }));
    setConfirm(null);
    setNotice({ tone: "ok", text: "RSVPs are closed. The guest list and count stay here for you." });
  };

  const deleteEvent = () => {
    setConfirm(null);
    navigate("dashboard");
  };

  const exportCsv = () => {
    setExportNote(
      guests.length === 0
        ? "guests.csv downloaded with the header row only, no guests yet."
        : "guests.csv downloaded, " + guests.length + " guests with name and email."
    );
  };

  const pill = (filled) => ({
    borderRadius: 9999,
    minHeight: 44,
    padding: "0 16px",
    fontSize: 14,
    border: "1px solid " + (filled ? brand.primaryColor : hairline),
    backgroundColor: filled ? brand.primaryColor : "transparent",
    color: filled ? brand.backgroundColor : brand.primaryColor,
    transition: "background-color 400ms cubic-bezier(0.65,0,0.35,1), color 400ms cubic-bezier(0.65,0,0.35,1)",
  });

  const card = { backgroundColor: SURFACE, border: "1px solid " + hairline, borderRadius: 50 };

  if (access !== "owner") {
    return (
      <main className="p-[16px]" style={{ fontFamily: brand.fontBody, color: brand.primaryColor }}>
        <div className="mx-auto max-w-[640px] p-[16px]" style={card}>
          <div className="p-[16px]">
            <h1 style={{ fontSize: 49, fontFamily: brand.fontHeading, lineHeight: 1.1 }}>This event is not yours</h1>
            <p className="mt-[12px]" style={{ fontSize: 17, color: brand.neutralColor }}>
              Only the organiser who created the event can open its guest list. Ask them to send you the details, or sign in
              with the account that made it.
            </p>
            <button className="rsvp-focus mt-[16px]" style={pill(true)} onClick={() => navigate("dashboard")}>Back to my events</button>
          </div>
        </div>
      </main>
    );
  }

  const guestItems = guests.map((g) => ({
    id: g.id,
    title: g.name,
    subtitle: g.email,
    meta: "RSVPed " + g.created_at,
  }));

  return (
    <main className="p-[16px]" style={{ fontFamily: brand.fontBody, color: brand.primaryColor, backgroundColor: brand.backgroundColor }}>
      <style>{`
        .rsvp-focus:focus-visible { outline: 2px solid ${brand.accentColor}; outline-offset: 3px; }
        @keyframes rsvpRise { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        .rsvp-enter { animation: rsvpRise 400ms cubic-bezier(0.65,0,0.35,1) both; }
        @media (prefers-reduced-motion: reduce) {
          .rsvp-enter { animation: none; }
          * { transition-duration: 1ms !important; }
        }
      `}</style>

      <div className="mx-auto max-w-[1100px]">
        <button className="rsvp-focus inline-flex items-center gap-[6px]" onClick={() => navigate("dashboard")}
          style={{ fontSize: 14, color: brand.neutralColor, minHeight: 44 }}>
          <ArrowLeft size={14} aria-hidden="true" /> My events
        </button>

        {/* Hero band */}
        <section className="mt-[8px] p-[16px]" style={card}>
          <div className="grid gap-[16px] p-[16px] lg:grid-cols-[1.4fr_1fr]">
            <div>
              <span className="inline-flex items-center gap-[6px] rounded-full px-[12px] py-[6px]" style={{
                fontSize: 14,
                border: "1px solid " + (event.status === "open" ? brand.primaryColor : hairline),
                backgroundColor: event.status === "open" ? brand.accentColor : "transparent",
                color: brand.primaryColor,
              }}>
                {event.status === "open"
                  ? <><CheckCircle size={14} aria-hidden="true" /> Open for RSVPs</>
                  : <><X size={14} aria-hidden="true" /> Closed to RSVPs</>}
              </span>
              <h1 className="mt-[12px]" style={{ fontSize: 49, lineHeight: 1.05, fontFamily: brand.fontHeading }}>{event.name}</h1>
              <dl className="mt-[16px] flex flex-wrap gap-[16px]">
                <div>
                  <dt style={{ fontSize: 14, color: brand.neutralColor }}>Date</dt>
                  <dd style={{ fontSize: 17, fontVariantNumeric: "tabular-nums" }}>{event.event_date_long}</dd>
                </div>
                <div>
                  <dt style={{ fontSize: 14, color: brand.neutralColor }}>Place</dt>
                  <dd style={{ fontSize: 17 }}>{event.place}</dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-col justify-between gap-[12px] p-[16px]" style={{ border: "1px solid " + hairline, borderRadius: 50 }}>
              <div>
                <p style={{ fontSize: 66, lineHeight: 1, fontVariantNumeric: "tabular-nums", fontFamily: brand.fontHeading }}>
                  {guests.length}<span style={{ fontSize: 19, color: brand.neutralColor }}> of {event.max_guests}</span>
                </p>
                <p className="mt-[6px]" style={{ fontSize: 15, color: brand.neutralColor }}>
                  {spotsLeft === 0 ? "Full. Remove a guest to reopen a spot." : spotsLeft + " spots left at this table"}
                </p>
              </div>
              <p className="inline-flex items-center gap-[6px]" style={{ fontSize: 14, color: brand.neutralColor }}>
                <Clock size={14} aria-hidden="true" /> Count refreshed when you loaded this page
              </p>
            </div>
          </div>

          {/* Public link */}
          <div className="grid items-end gap-[12px] p-[16px] md:grid-cols-[1fr_auto_auto]" style={{ borderTop: "1px solid " + hairline }}>
            <div>
              <Label htmlFor="public-link" style={{ fontSize: 14, color: brand.neutralColor }}>Public RSVP link</Label>
              <Input id="public-link" readOnly value={link} className="rsvp-focus mt-[6px]"
                style={{ borderRadius: 50, border: "1px solid " + hairline, backgroundColor: "transparent", fontSize: 15, minHeight: 44, padding: "0 16px", color: brand.primaryColor }} />
            </div>
            <button className="rsvp-focus inline-flex items-center justify-center gap-[6px]" style={pill(true)} onClick={copyLink}>
              {copied ? <Check size={14} aria-hidden="true" /> : <FileText size={14} aria-hidden="true" />}
              {copied ? "Link copied" : "Copy link"}
            </button>
            <button className="rsvp-focus inline-flex items-center justify-center gap-[6px]" style={pill(false)} onClick={() => navigate("rsvp")}>
              Open the guest form <ChevronRight size={14} aria-hidden="true" />
            </button>
          </div>
        </section>

        {notice && (
          <p className="rsvp-enter mt-[12px] flex items-start gap-[8px] rounded-full px-[16px] py-[12px]"
            role="status" style={{ fontSize: 15, border: "1px solid " + brand.primaryColor, backgroundColor: brand.accentColor }}>
            <CheckCircle size={17} aria-hidden="true" /> {notice.text}
          </p>
        )}

        {/* Work band */}
        <div className="mt-[16px] grid gap-[16px] lg:grid-cols-[1.6fr_1fr]">
          <section className="p-[16px]" style={card}>
            <div className="p-[16px]">
              <Tabs
                tabs={[{ key: "guests", label: "Guest list" }, { key: "details", label: "Event details" }]}
                active={tab}
                onChange={setTab}
              />

              {tab === "guests" && (
                <div className="mt-[16px]">
                  <div className="flex flex-wrap items-center justify-between gap-[12px]">
                    <div>
                      <h2 style={{ fontSize: 19, fontFamily: brand.fontHeading }}>Who is coming</h2>
                      <p style={{ fontSize: 14, color: brand.neutralColor }}>
                        Names and emails here are visible only to you, the organiser.
                      </p>
                    </div>
                    <button className="rsvp-focus inline-flex items-center gap-[6px]" style={pill(false)} onClick={exportCsv}>
                      <Download size={14} aria-hidden="true" /> Export CSV
                    </button>
                  </div>

                  {exportNote && (
                    <p className="rsvp-enter mt-[12px]" role="status" style={{ fontSize: 14, color: brand.neutralColor }}>
                      {exportNote}
                    </p>
                  )}

                  <div className="mt-[12px]" style={{ fontVariantNumeric: "tabular-nums" }}>
                    <DataList
                      items={guestItems}
                      layout="rows"
                      searchable
                      state={guests.length === 0 ? "empty" : "ready"}
                      emptyText="No RSVPs yet. Share the public link and guests will appear here as they reply."
                      actions={[{ key: "remove", label: "Remove" }]}
                      onAction={(key, item) => {
                        if (key === "remove") {
                          const g = guests.find((x) => x.id === item.id);
                          if (g) setConfirm({ type: "guest", guest: g });
                        }
                      }}
                    />
                  </div>
                </div>
              )}

              {tab === "details" && (
                <div className="mt-[16px]">
                  <h2 style={{ fontSize: 19, fontFamily: brand.fontHeading }}>Edit the details</h2>
                  <p style={{ fontSize: 14, color: brand.neutralColor }}>
                    Changes show on the public RSVP form straight away.
                  </p>

                  {capacityWarning && (
                    <p className="rsvp-enter mt-[12px] flex items-start gap-[8px] px-[16px] py-[12px]" role="alert"
                      style={{ fontSize: 15, border: "1px solid " + brand.primaryColor, borderRadius: 50 }}>
                      <AlertCircle size={17} aria-hidden="true" /> {capacityWarning}
                    </p>
                  )}

                  <div className="mt-[12px]">
                    <DataForm
                      key={formKey}
                      fields={[
                        { key: "name", label: "Event name", required: true, placeholder: "Harvest Supper at Clerkenwell Green" },
                        { key: "event_date", label: "Date (YYYY-MM-DD)", required: true, placeholder: "2027-01-24" },
                        { key: "place", label: "Place", required: true, placeholder: "The Old Sessions House, London EC1" },
                        { key: "max_guests", label: "Maximum guests", type: "number", required: true },
                      ]}
                      defaultValues={{
                        name: event.name,
                        event_date: event.event_date,
                        place: event.place,
                        max_guests: event.max_guests,
                      }}
                      submitLabel="Save changes"
                      successMessage="Saved."
                      onSubmit={saveEvent}
                    />
                  </div>
                </div>
              )}
            </div>
          </section>

          <aside className="p-[16px]" style={card}>
            <div className="p-[16px]">
              <h2 style={{ fontSize: 19, fontFamily: brand.fontHeading }}>Manage this event</h2>

              <div className="mt-[16px]" style={{ borderTop: "1px solid " + hairline }} />

              <div className="py-[16px]">
                <h3 style={{ fontSize: 17 }}>{event.status === "open" ? "Stop taking RSVPs" : "RSVPs are closed"}</h3>
                <p className="mt-[6px]" style={{ fontSize: 14, color: brand.neutralColor }}>
                  {event.status === "open"
                    ? "Guests who open the link are told the event is no longer accepting RSVPs. Your list stays here."
                    : "Guests opening the link see a note that this event is no longer accepting RSVPs."}
                </p>
                <button
                  className="rsvp-focus mt-[12px] inline-flex items-center gap-[6px]"
                  style={{ ...pill(false), opacity: event.status === "open" ? 1 : 0.5, cursor: event.status === "open" ? "pointer" : "not-allowed" }}
                  disabled={event.status !== "open"}
                  onClick={() => setConfirm({ type: "close" })}
                >
                  <X size={14} aria-hidden="true" /> {event.status === "open" ? "Close RSVPs" : "Closed on 11 Dec"}
                </button>
              </div>

              <div style={{ borderTop: "1px solid " + hairline }} />

              <div className="py-[16px]">
                <h3 style={{ fontSize: 17 }}>Delete the event</h3>
                <p className="mt-[6px]" style={{ fontSize: 14, color: brand.neutralColor }}>
                  The event, its {guests.length} guest records and the public link all go. This cannot be undone.
                </p>
                <button className="rsvp-focus mt-[12px] inline-flex items-center gap-[6px]" style={pill(false)}
                  onClick={() => setConfirm({ type: "delete" })}>
                  <Trash size={14} aria-hidden="true" /> Delete event
                </button>
              </div>
            </div>
          </aside>
        </div>

        <p className="mt-[79px] text-center" style={{ fontSize: 14, color: brand.neutralColor }}>
          Event created 2 November 2026. Guest details are kept only to run this event, and go when you delete them.
        </p>
      </div>

      {confirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-[16px]" style={{ backgroundColor: "rgba(28,28,28,0.45)" }}>
          <div role="dialog" aria-modal="true" aria-labelledby="confirm-title"
            className="rsvp-enter w-full max-w-[480px] p-[16px]"
            style={{ backgroundColor: brand.backgroundColor, border: "1px solid " + brand.primaryColor, borderRadius: 50 }}>
            <div className="p-[16px]">
              <h2 id="confirm-title" style={{ fontSize: 19, fontFamily: brand.fontHeading }}>
                {confirm.type === "guest" && "Remove " + confirm.guest.name + "?"}
                {confirm.type === "close" && "Close RSVPs for this event?"}
                {confirm.type === "delete" && "Delete " + event.name + "?"}
              </h2>
              <p className="mt-[12px]" style={{ fontSize: 15, color: brand.neutralColor }}>
                {confirm.type === "guest" && "Their name and email are deleted for good and one spot reopens. If they RSVP again with the same email it is accepted as new."}
                {confirm.type === "close" && "New RSVPs stop at once. You keep the guest list and the count, and you can still export or remove guests."}
                {confirm.type === "delete" && "The guest list, the " + guests.length + " guest records and the public link are removed. Anyone opening the old link finds nothing."}
              </p>
              <div className="mt-[16px] flex flex-wrap gap-[8px]">
                <button
                  autoFocus
                  className="rsvp-focus inline-flex items-center gap-[6px]"
                  style={pill(true)}
                  onClick={() => {
                    if (confirm.type === "guest") removeGuest(confirm.guest);
                    if (confirm.type === "close") closeRsvps();
                    if (confirm.type === "delete") deleteEvent();
                  }}
                >
                  {confirm.type === "guest" && "Remove guest"}
                  {confirm.type === "close" && "Close RSVPs"}
                  {confirm.type === "delete" && "Delete event"}
                </button>
                <button className="rsvp-focus" style={pill(false)} onClick={() => setConfirm(null)}>Keep as it is</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
