import { useState } from "react";
import { Check, Mic, MousePointer2, Send, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Mode = "answer" | "show" | "send";

const requests: { id: Mode; say: string; does: string }[] = [
  { id: "answer", say: "What’s over budget?", does: "It reads the sheet and answers." },
  { id: "show", say: "Show me where", does: "It marks the spot on your screen." },
  { id: "send", say: "Tell Sam we’re over", does: "It writes the message, then asks you first." },
];

const rows = [
  { name: "Rent", budget: "1,800", spent: "1,800", left: "0", over: false },
  { name: "Groceries", budget: "600", spent: "742", left: "−142", over: true },
  { name: "Eating out", budget: "250", spent: "391", left: "−141", over: true },
  { name: "Transport", budget: "180", spent: "164", left: "16", over: false },
  { name: "Fun", budget: "200", spent: "138", left: "62", over: false },
];

/** A drawing of Windows Sky at work, with sample data. Nothing is recorded or sent. */
export function SkyDemo() {
  const [mode, setMode] = useState<Mode>("answer");
  const [sent, setSent] = useState<"asking" | "allowed" | "declined">("asking");
  const current = requests.find((r) => r.id === mode) ?? requests[0];

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="flex flex-col gap-3" role="group" aria-label="Pick a request">
        {requests.map((r) => (
          <button
            key={r.id}
            type="button"
            aria-pressed={mode === r.id}
            onClick={() => {
              setMode(r.id);
              setSent("asking");
            }}
            className={cn(
              "glass cursor-pointer rounded-3xl px-5 py-4 text-left transition-transform hover:-translate-y-0.5 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring",
              mode === r.id && "ring-3 ring-primary-glow/70",
            )}
          >
            <span className="font-display text-lg font-semibold">“{r.say}”</span>
            <span className="mt-1 block text-sm text-muted-foreground">{r.does}</span>
          </button>
        ))}
        <p className="px-2 text-sm text-muted-foreground">
          This is a drawing with sample data. It doesn’t use your microphone or send anything.
        </p>
      </div>

      <div className="glass relative overflow-hidden rounded-[2rem] p-4 sm:p-6">
        {/* The bar */}
        <div className="glass mx-auto flex max-w-md items-center gap-3 rounded-full py-2 pr-2 pl-3">
          <img src="/favicon.svg" alt="" width={28} height={28} className="size-7 rounded-lg" />
          <span className="min-w-0 flex-1 truncate text-sm font-medium">{current?.say}</span>
          <span className="btn-sky grid size-9 shrink-0 place-items-center rounded-full">
            <Mic className="size-4" aria-hidden />
          </span>
        </div>

        {/* The sheet on screen */}
        <div className="glass-well mt-5 rounded-2xl p-4">
          <div className="mb-3 flex items-baseline justify-between gap-3">
            <span className="font-display font-semibold">Monthly budget</span>
            <span className="text-sm text-muted-foreground">December</span>
          </div>
          <table className="w-full text-sm tabular-nums">
            <thead className="text-muted-foreground">
              <tr>
                <th className="py-1.5 text-left font-medium" scope="col">
                  <span className="sr-only">Category</span>
                </th>
                <th className="py-1.5 text-right font-medium" scope="col">
                  Budget
                </th>
                <th className="py-1.5 text-right font-medium" scope="col">
                  Spent
                </th>
                <th className="py-1.5 text-right font-medium" scope="col">
                  Left
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr
                  key={row.name}
                  className={cn(
                    "border-t border-border/60 transition-colors",
                    mode === "show" && row.over && "bg-primary/45 outline-2 outline-primary-glow",
                  )}
                >
                  <th className="py-2 pl-2 text-left font-medium" scope="row">
                    {row.name}
                  </th>
                  <td className="py-2 text-right">{row.budget}</td>
                  <td className="py-2 text-right">{row.spent}</td>
                  <td className={cn("py-2 pr-2 text-right", row.over && "font-semibold text-warn")}>
                    {row.left}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* What Windows Sky says or asks */}
        <div className="mt-5 min-h-36" aria-live="polite">
          {mode === "answer" && (
            <div className="glass rounded-2xl p-4 text-sm leading-relaxed">
              <p className="font-medium">You’re over in two places:</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-muted-foreground">
                <li>Groceries by 142</li>
                <li>Eating out by 141</li>
              </ul>
              <p className="mt-2 text-muted-foreground">The rest is on track.</p>
            </div>
          )}
          {mode === "show" && (
            <div className="glass flex items-center gap-3 rounded-2xl p-4 text-sm">
              <MousePointer2 className="size-5 shrink-0 text-primary-glow" aria-hidden />
              <p>These two went over. Windows Sky marks them right on your screen.</p>
            </div>
          )}
          {mode === "send" && (
            <div className="glass rounded-2xl p-4 text-sm">
              <p className="font-display font-semibold">Send this to Sam?</p>
              <p className="glass-well mt-2 rounded-xl px-3 py-2 text-muted-foreground">
                “We’re $283 over on groceries and eating out. Let’s cook at home this week?”
              </p>
              {sent === "asking" ? (
                <div className="mt-3 flex gap-2">
                  <Button variant="glass" className="flex-1" onClick={() => setSent("declined")}>
                    <X aria-hidden /> Don’t send
                  </Button>
                  <Button variant="sky" className="flex-1" onClick={() => setSent("allowed")}>
                    <Send aria-hidden /> Allow
                  </Button>
                </div>
              ) : (
                <p className="mt-3 flex items-center gap-2 font-medium">
                  <Check className="size-4 text-ok" aria-hidden />
                  {sent === "allowed" ? "Sent. Nothing leaves without your OK." : "Not sent."}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
