import { NavLink, Navigate, Outlet, Route, Routes } from "react-router-dom";

import Signup from "@/screens/Signup";
import Login from "@/screens/Login";
import Dashboard from "@/screens/Dashboard";
import EventDetail from "@/screens/EventDetail";
import Rsvp from "@/screens/Rsvp";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  [
    "block rounded-[var(--brand-radius)] px-3 py-2 text-sm font-medium transition-colors",
    isActive ? "bg-[var(--brand-hover)] text-[var(--brand-fg)]" : "text-[var(--brand-fg-muted)]",
  ].join(" ");

// The screens behind sign-in render inside the side menu. Login and the other
// screens shown before sign-in render on their own, with no menu around them.
function Shell() {
  return (
    <div className="flex min-h-screen">
      <aside
        className="w-56 shrink-0 border-r p-4"
        style={{
          backgroundColor: "var(--brand-surface)",
          borderColor: "var(--brand-border)",
        }}
      >
        <p
          className="mb-4 px-3 text-sm font-semibold"
          style={{ fontFamily: "var(--brand-font-heading)" }}
        >
          {"rsvp react flask"}
        </p>
        <nav className="flex flex-col gap-1">
          <NavLink to="/dashboard" className={navLinkClass}>
            {"My events"}
          </NavLink>
          <NavLink to="/event-detail" className={navLinkClass}>
            {"Event"}
          </NavLink>
          <NavLink to="/rsvp" className={navLinkClass}>
            {"RSVP"}
          </NavLink>
        </nav>
      </aside>
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route element={<Shell />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/event-detail" element={<EventDetail />} />
        <Route path="/rsvp" element={<Rsvp />} />
      </Route>
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
