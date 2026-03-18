import { useLocation } from "react-router-dom";
import { BrowserRouter, Link, Route, Routes, useNavigate } from "react-router-dom";
import { GeneratorPage } from "./pages/GeneratorPage";
import { HistoryPage } from "./pages/HistoryPage";
import type { GeneratedTicket } from "./types/ticket";

function NavLink({ to, children }: { to: string; children: React.ReactNode }) {
  const location = useLocation();
  const active = location.pathname === to;
  return (
    <Link
      to={to}
      className={`text-sm font-medium px-3 py-1.5 rounded transition-colors ${
        active
          ? "bg-indigo-100 text-indigo-700"
          : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
      }`}
    >
      {children}
    </Link>
  );
}

function GeneratorPageWithState() {
  const location = useLocation();
  const state = location.state as {
    draftId?: number;
    ticket?: GeneratedTicket;
    rawInput?: string;
    issueType?: string;
    context?: string | null;
  } | null;

  return (
    <GeneratorPage
      initialDraftId={state?.draftId}
      initialTicket={state?.ticket}
      initialRawInput={state?.rawInput ?? ""}
      initialIssueType={state?.issueType ?? "Story"}
      initialContext={state?.context ?? ""}
    />
  );
}

function Layout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="font-bold text-gray-900 text-base tracking-tight">
            Ticket Smith
          </span>
          <nav className="flex gap-1">
            <NavLink to="/">Generator</NavLink>
            <NavLink to="/history">History</NavLink>
          </nav>
        </div>
      </header>
      <main className="max-w-5xl mx-auto px-6 py-8">
        <Routes>
          <Route path="/" element={<GeneratorPageWithState />} />
          <Route path="/history" element={<HistoryPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}
