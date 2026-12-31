import { useEffect, useState } from "react";

type HealthStatus = "checking" | "online" | "offline";

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ?? "http://127.0.0.1:8000/api/v1"
).replace(/\/api\/v1\/?$/, "");

export default function App() {
  const [status, setStatus] = useState<HealthStatus>("checking");

  useEffect(() => {
    const controller = new AbortController();

    fetch(`${API_BASE_URL}/api/v1/health`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("API health check failed");
        return response.json();
      })
      .then(() => setStatus("online"))
      .catch((error: unknown) => {
        if (error instanceof Error && error.name === "AbortError") return;
        setStatus("offline");
      });

    return () => controller.abort();
  }, []);

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-slate-100">
      <div className="mx-auto max-w-5xl">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="grid size-10 place-items-center rounded-xl bg-emerald-400 font-bold text-slate-950">
              S
            </div>
            <span className="text-xl font-semibold tracking-tight">StockVision</span>
          </div>
          <span className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-300">
            NSE · BSE Research
          </span>
        </header>

        <section className="mt-24">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-emerald-300">
            Intelligent Stock Market Analysis
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
            Understand the numbers behind every company.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-400">
            A research workspace for company fundamentals, market data,
            technical indicators, stock comparisons, and transparent insights.
          </p>

          <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <p className="text-sm font-medium text-slate-200">Backend connection</p>
            <p className="mt-2 text-sm text-slate-400" role="status">
              {status === "checking" && "Checking API health…"}
              {status === "online" && "API is reachable."}
              {status === "offline" && "API is not reachable. Start the FastAPI server to connect."}
            </p>
          </div>
          <p className="mt-8 text-xs text-slate-500">
            Initial development scaffold. This screen does not display live market
            figures or investment signals.
          </p>
        </section>
      </div>
    </main>
  );
}
