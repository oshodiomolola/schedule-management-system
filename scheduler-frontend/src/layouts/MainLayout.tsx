import { Link } from "react-router-dom";

const MainLayout = ({ children }: any) => {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="text-left">
            <Link to="/" className="text-xl font-bold tracking-tight text-white">
              Scheduler
            </Link>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-400">
              Appointment Manager
            </p>
          </div>

          <Link
            to="/create"
            className="inline-flex items-center justify-center rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-500 shadow-lg shadow-violet-500/20"
          >
            + New Appointment
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 py-8 md:px-6">
        {children}
      </main>
    </div>
  );
};

export default MainLayout;