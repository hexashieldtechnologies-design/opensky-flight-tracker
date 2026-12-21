import { createFileRoute } from "@tanstack/react-router";
import {
  Bot,
  Download,
  Eye,
  HandMetal,
  HardDrive,
  KeyRound,
  Keyboard,
  MessageSquareText,
  MousePointerClick,
  Octagon,
  Server,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Logo } from "@/components/site/Logo";
import { SkyDemo } from "@/components/site/SkyDemo";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { windowsDownload } from "@/lib/download";

const title = "Windows Sky — control your PC by voice or text";
const description =
  "Windows Sky is a free AI desktop agent for Windows. Say or type what you want: it sees your screen, points to buttons, clicks, scrolls and types for you.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = [
  { href: "#how", label: "How it works" },
  { href: "#ai", label: "Choose your AI" },
  { href: "#control", label: "You’re in charge" },
  { href: "#questions", label: "Questions" },
];

const abilities: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: MessageSquareText,
    title: "Ask about your screen",
    text: "No buttons to learn. Ask a question and Windows Sky reads what’s in front of you and answers.",
  },
  {
    icon: Eye,
    title: "See where to click",
    text: "Lost in a menu? It puts a label on the exact button, so you learn the app as you go.",
  },
  {
    icon: MousePointerClick,
    title: "Let it do the clicking",
    text: "It opens apps, clicks, scrolls and types across windows while you watch every step.",
  },
];

const ais: { icon: LucideIcon; title: string; text: string; best?: boolean }[] = [
  {
    icon: Sparkles,
    title: "Use ChatGPT",
    text: "Sign in with the account you have. Requests count toward your plan, and there’s no key to find.",
    best: true,
  },
  {
    icon: KeyRound,
    title: "Use an API key",
    text: "Paste a key from OpenAI, Google, OpenRouter, Vercel, DeepSeek or TrustedRouter. You pay that company.",
  },
  {
    icon: Server,
    title: "Connect your own server",
    text: "Ollama, LM Studio, vLLM or anything else that speaks the OpenAI API, at home or online.",
  },
  {
    icon: Keyboard,
    title: "Decide later",
    text: "Try it with no account at all. Type “label Hello” or “open downloads” and it runs on your PC.",
  },
];

const controls: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: HandMetal,
    title: "It asks before a costly mistake",
    text: "Before it sends, buys, deletes or moves something, you see exactly what it’s about to do and choose Allow.",
  },
  {
    icon: Octagon,
    title: "Stop is always there",
    text: "Say “Stop” or press it. Windows Sky uses its own pointer, so your mouse stays yours.",
  },
  {
    icon: ShieldCheck,
    title: "Your keys stay on your PC",
    text: "Keys are encrypted on your computer and only ever sent to the AI service you picked.",
  },
  {
    icon: Bot,
    title: "The code is open",
    text: "Windows Sky is built on the open-source Opensky project under the MIT license. Read it or change it.",
  },
];

const steps = [
  "Download the ZIP and extract the whole folder.",
  "Open “Windows Sky.exe”. If Windows warns about an unknown publisher, choose More info, then Run anyway.",
  "Follow setup, then press Ctrl + Space and type or say what you want.",
];

const faqs = [
  {
    q: "Do I need an account or an API key?",
    a: "No. Choose “Decide later” in setup, type “label Hello” and press Enter. A label appears on your screen. To ask about your screen or hand over a task, connect ChatGPT, an API key or your own server.",
  },
  {
    q: "What does it cost?",
    a: "Windows Sky is free. If you connect an AI service, that company bills you under its own prices, or your requests count toward your ChatGPT plan.",
  },
  {
    q: "Can I talk to it?",
    a: "Yes, in a live conversation with an AI that understands speech. This first Windows build doesn’t include on-device speech recognition yet, so without such an AI you type your requests.",
  },
  {
    q: "Why does Windows show a warning when I open it?",
    a: "This build isn’t signed with a publisher certificate yet, so Windows doesn’t recognize it. Choose More info, then Run anyway.",
  },
  {
    q: "Which versions of Windows does it run on?",
    a: "It’s built for 64-bit Windows 10 and Windows 11 on Intel and AMD processors.",
  },
  {
    q: "Where does it come from?",
    a: "Windows Sky is a redesigned build of Opensky, an open-source desktop agent by Saad Kamal and contributors, used under the MIT license.",
  },
];

function DownloadButton({ size = "xl" }: { size?: "xl" | "default" }) {
  return (
    <Button asChild variant="sky" size={size}>
      <a href={windowsDownload.url} download={windowsDownload.fileName}>
        <Download aria-hidden />
        {size === "xl" ? "Download for Windows" : "Download"}
      </a>
    </Button>
  );
}

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      <p className="text-sm font-semibold tracking-[0.18em] text-primary-glow uppercase">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold text-balance sm:text-4xl">{title}</h2>
      {text && <p className="mt-4 text-lg text-pretty text-muted-foreground">{text}</p>}
    </div>
  );
}

function GlassCard({ icon: Icon, title, text, badge }: { icon: LucideIcon; title: string; text: string; badge?: string }) {
  return (
    <article className="glass relative rounded-3xl p-6">
      <span className="btn-sky grid size-12 place-items-center rounded-2xl">
        <Icon className="size-5" aria-hidden />
      </span>
      {badge && (
        <span className="glass absolute top-6 right-6 rounded-full px-3 py-1 text-xs font-semibold">
          {badge}
        </span>
      )}
      <h3 className="mt-5 text-xl font-semibold">{title}</h3>
      <p className="mt-2 leading-relaxed text-muted-foreground">{text}</p>
    </article>
  );
}

function Index() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      {/* Light drifting behind the glass */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="orb absolute top-24 left-[8%] size-72 bg-primary-glow/50" />
        <div className="orb absolute top-[38rem] right-[6%] size-96 bg-primary/60 [animation-delay:-6s]" />
        <div className="orb absolute top-[92rem] left-[30%] size-80 bg-primary-glow/35 [animation-delay:-11s]" />
        <div className="orb absolute top-[150rem] right-[20%] size-96 bg-primary/50 [animation-delay:-3s]" />
      </div>

      <header className="sticky top-4 z-40 px-4">
        <div className="glass mx-auto flex max-w-5xl items-center justify-between gap-4 rounded-full py-2 pr-2 pl-4">
          <a href="#top" aria-label="Windows Sky home">
            <Logo />
          </a>
          <nav aria-label="Sections" className="hidden items-center gap-1 md:flex">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <DownloadButton size="default" />
        </div>
      </header>

      <main id="top">
        <section className="mx-auto max-w-5xl px-4 pt-20 pb-16 text-center sm:pt-28">
          <p className="glass mx-auto inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium">
            <span className="size-2 rounded-full bg-ok" aria-hidden />
            Free for Windows 10 and 11
          </p>
          <h1 className="mt-7 text-5xl leading-[1.05] font-semibold text-balance sm:text-7xl">
            Your PC, <span className="text-sky-gradient">by voice or text</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-pretty text-muted-foreground sm:text-xl">
            Say what you want, or type it. Windows Sky sees your screen, shows you where to click, or
            does the clicking for you.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <DownloadButton />
            <Button asChild variant="glass" size="xl">
              <a href="#how">See how it works</a>
            </Button>
          </div>
          <p className="mt-5 text-sm text-muted-foreground">
            Version {windowsDownload.version} · {windowsDownload.sizeLabel} ZIP · 64-bit
          </p>
        </section>

        <section id="how" className="mx-auto max-w-6xl px-4 py-16">
          <SectionHeading
            eyebrow="How it works"
            title="Ask about what’s on your screen"
            text="Windows Sky answers, shows you where, or does it for you. Pick a request to see what happens."
          />
          <SkyDemo />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {abilities.map((item) => (
              <GlassCard key={item.title} {...item} />
            ))}
          </div>
        </section>

        <section id="ai" className="mx-auto max-w-6xl px-4 py-16">
          <SectionHeading
            eyebrow="Choose your AI"
            title="Bring the AI you already use"
            text="It reads your screen and works out the steps. Setup suggests one, and you can switch any time."
          />
          <div className="grid gap-5 sm:grid-cols-2">
            {ais.map(({ best, ...item }) => (
              <GlassCard key={item.title} {...item} {...(best ? { badge: "Best for most people" } : {})} />
            ))}
          </div>
        </section>

        <section id="control" className="mx-auto max-w-6xl px-4 py-16">
          <SectionHeading eyebrow="You’re in charge" title="It works for you, not around you" />
          <div className="grid gap-5 sm:grid-cols-2">
            {controls.map((item) => (
              <GlassCard key={item.title} {...item} />
            ))}
          </div>
        </section>

        <section id="download" className="mx-auto max-w-5xl px-4 py-16">
          <div className="glass grid gap-8 rounded-[2.5rem] p-7 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
            <div>
              <span className="btn-sky grid size-14 place-items-center rounded-2xl">
                <HardDrive className="size-6" aria-hidden />
              </span>
              <h2 className="mt-5 text-3xl font-semibold sm:text-4xl">Get Windows Sky</h2>
              <p className="mt-3 text-lg text-muted-foreground">
                One ZIP, no installer. Extract it, open it and you’re ready in a minute.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <DownloadButton />
                <span className="text-sm text-muted-foreground">
                  {windowsDownload.fileName}
                  <br />
                  {windowsDownload.sizeLabel}
                </span>
              </div>
            </div>
            <ol className="space-y-3">
              {steps.map((step, i) => (
                <li key={step} className="glass-well flex gap-4 rounded-2xl p-4">
                  <span className="btn-sky grid size-8 shrink-0 place-items-center rounded-full text-sm font-semibold">
                    {i + 1}
                  </span>
                  <span className="min-w-0 leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="questions" className="mx-auto max-w-3xl px-4 py-16">
          <SectionHeading eyebrow="Questions" title="Before you download" />
          <Accordion type="single" collapsible className="glass rounded-3xl px-6">
            {faqs.map((faq) => (
              <AccordionItem key={faq.q} value={faq.q} className="border-border/60 last:border-b-0">
                <AccordionTrigger className="py-5 text-base font-semibold">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      </main>

      <footer className="px-4 pb-10">
        <div className="glass mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 rounded-3xl px-6 py-5 text-sm text-muted-foreground sm:flex-row">
          <Logo className="text-foreground" />
          <p className="text-center sm:text-right">
            Based on{" "}
            <a
              className="font-medium text-foreground underline underline-offset-4"
              href="https://github.com/saadkamal/opensky"
              target="_blank"
              rel="noreferrer"
            >
              Opensky
            </a>{" "}
            by Saad Kamal and contributors, MIT license.
          </p>
        </div>
      </footer>
    </div>
  );
}
