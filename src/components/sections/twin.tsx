"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, Send, Sparkles, User, Wand2 } from "lucide-react";
import { content, siteConfig } from "@/lib/content";
import { SectionHeader } from "@/components/ui/section-header";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Message = {
  id: number;
  role: "user" | "twin";
  text: string;
};

const QUICK_PROMPTS = [
  "Tell me about orchestration",
  "What projects have you shipped?",
  "How do I work with you?",
  "What's your stack?",
];

/**
 * Digital twin — chat interface backed by a client-side JSON knowledge base.
 * The match is keyword-driven (intentionally simple so it always works
 * without a backend). Pair this with the "Try Prompt Engineering" tab to
 * show a structured-output demo.
 */
export function Twin() {
  const { twin } = content;
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      role: "twin",
      text: `Hey 👋 I'm ${twin.name}. ${twin.tagline}`,
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState<"chat" | "prompt">("chat");

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing]);

  const replyFor = (q: string): string => {
    const lower = q.toLowerCase();
    for (const entry of twin.knowledgeBase) {
      if (entry.patterns.some((p) => lower.includes(p))) {
        return entry.response
          .replace(/\{\{name\}\}/g, siteConfig.name)
          .replace(/\{\{email\}\}/g, siteConfig.social.email);
      }
    }
    return `Great question — I'm best at topics in my knowledge base: orchestration, EdTech, decision trees, video, prompts, workflow, marketing, contact. Try a quick prompt below or ask about a specific project.`;
  };

  const send = (raw?: string) => {
    const text = (raw ?? input).trim();
    if (!text) return;
    const id = messages.length + Math.floor(Math.random() * 1e6);
    setMessages((m) => [...m, { id, role: "user", text }]);
    setInput("");
    setTyping(true);
    // Simulated network latency so the typing indicator actually shows
    const delay = 450 + Math.min(900, text.length * 12);
    setTimeout(() => {
      setMessages((m) => [
        ...m,
        { id: id + 1, role: "twin", text: replyFor(text) },
      ]);
      setTyping(false);
    }, delay);
  };

  return (
    <section id="twin" className="section" aria-label="Digital twin">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Interactive"
          title="Talk to my digital twin."
          description="Ask anything from the portfolio — orchestration, projects, how to work together. Powered by a JSON knowledge base, so it works offline."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-border-strong bg-bg-elev/60 p-4 backdrop-blur sm:p-6">
              {/* Tabs */}
              <div
                role="tablist"
                aria-label="Twin mode"
                className="mb-4 inline-flex rounded-lg border border-border-strong bg-bg-elev-2 p-1"
              >
                <TabBtn
                  active={tab === "chat"}
                  onClick={() => setTab("chat")}
                  icon={<Bot className="h-3.5 w-3.5" />}
                >
                  Chat
                </TabBtn>
                <TabBtn
                  active={tab === "prompt"}
                  onClick={() => setTab("prompt")}
                  icon={<Wand2 className="h-3.5 w-3.5" />}
                >
                  Try prompt engineering
                </TabBtn>
              </div>

              {tab === "chat" ? (
                <ChatPanel
                  messages={messages}
                  typing={typing}
                  input={input}
                  setInput={setInput}
                  onSend={() => send()}
                  scrollRef={scrollRef}
                  quickPrompts={QUICK_PROMPTS}
                  onQuick={(q) => send(q)}
                />
              ) : (
                <PromptPlayground />
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <SidePanel />
          </div>
        </div>
      </div>
    </section>
  );
}

function TabBtn({
  active,
  onClick,
  children,
  icon,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  icon?: React.ReactNode;
}) {
  return (
    <button
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-all",
        active ? "bg-gradient-primary text-bg" : "text-muted hover:text-text"
      )}
      data-cursor="hover"
    >
      {icon}
      {children}
    </button>
  );
}

function ChatPanel({
  messages,
  typing,
  input,
  setInput,
  onSend,
  scrollRef,
  quickPrompts,
  onQuick,
}: {
  messages: Message[];
  typing: boolean;
  input: string;
  setInput: (v: string) => void;
  onSend: () => void;
  scrollRef: React.RefObject<HTMLDivElement>;
  quickPrompts: string[];
  onQuick: (q: string) => void;
}) {
  return (
    <>
      <div
        ref={scrollRef}
        className="h-[360px] overflow-y-auto rounded-xl border border-border bg-bg/60 p-4"
        aria-live="polite"
      >
        <div className="space-y-3">
          {messages.map((m) => (
            <Bubble key={m.id} role={m.role}>
              {m.text}
            </Bubble>
          ))}
          <AnimatePresence>
            {typing ? (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2"
              >
                <Avatar role="twin" />
                <div className="flex items-center gap-1 rounded-2xl border border-border bg-bg-elev px-3 py-2 text-sm text-muted">
                  <Dot delay={0} />
                  <Dot delay={0.15} />
                  <Dot delay={0.3} />
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {quickPrompts.map((q) => (
          <button
            key={q}
            onClick={() => onQuick(q)}
            className="rounded-full border border-border bg-bg-elev px-3 py-1 text-xs text-muted transition-all hover:border-cyan/50 hover:text-cyan"
            data-cursor="hover"
          >
            {q}
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSend();
        }}
        className="mt-3 flex items-center gap-2"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask the twin anything…"
          aria-label="Message the digital twin"
          className="flex-1 rounded-md border border-border-strong bg-bg-elev px-3 py-2.5 text-sm text-text placeholder:text-dim focus:border-cyan focus:outline-none"
          data-cursor="text"
        />
        <Button type="submit" size="md" aria-label="Send">
          <Send className="h-4 w-4" />
        </Button>
      </form>
    </>
  );
}

function Bubble({ role, children }: { role: "user" | "twin"; children: React.ReactNode }) {
  const isUser = role === "user";
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "flex items-start gap-2",
        isUser ? "flex-row-reverse" : "flex-row"
      )}
    >
      <Avatar role={role} />
      <div
        className={cn(
          "max-w-[80%] rounded-2xl px-3 py-2 text-sm leading-relaxed",
          isUser
            ? "bg-gradient-primary text-bg"
            : "border border-border bg-bg-elev text-text"
        )}
      >
        {children}
      </div>
    </motion.div>
  );
}

function Avatar({ role }: { role: "user" | "twin" }) {
  return (
    <div
      className={cn(
        "grid h-7 w-7 shrink-0 place-items-center rounded-full",
        role === "user" ? "bg-bg-elev text-text" : "bg-gradient-primary text-bg"
      )}
      aria-hidden
    >
      {role === "user" ? <User className="h-3.5 w-3.5" /> : <Bot className="h-3.5 w-3.5" />}
    </div>
  );
}

function Dot({ delay }: { delay: number }) {
  return (
    <motion.span
      animate={{ y: [0, -3, 0], opacity: [0.4, 1, 0.4] }}
      transition={{ duration: 0.9, repeat: Infinity, delay, ease: "easeInOut" }}
      className="block h-1.5 w-1.5 rounded-full bg-cyan"
    />
  );
}

function PromptPlayground() {
  const { twin } = content;
  const [input, setInput] = useState(twin.prompts[0]?.input ?? "");
  const [active, setActive] = useState(0);
  const structured = twin.prompts[active]?.structured;

  return (
    <div>
      <p className="mb-3 text-sm text-muted">
        Pick a prompt, edit it, and watch the twin decompose it into a
        structured plan. This is what a real prompt architecture looks like —
        intent, steps, output.
      </p>

      <div className="mb-3 flex flex-wrap gap-1.5">
        {twin.prompts.map((p, i) => (
          <button
            key={p.label}
            onClick={() => {
              setActive(i);
              setInput(p.input);
            }}
            className={cn(
              "rounded-full border px-3 py-1 text-xs transition-all",
              active === i
                ? "border-cyan/60 bg-cyan/10 text-cyan"
                : "border-border bg-bg-elev text-muted hover:text-text"
            )}
            data-cursor="hover"
          >
            {p.label}
          </button>
        ))}
      </div>

      <label className="text-xs uppercase tracking-widest text-muted">
        Your prompt
      </label>
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        rows={3}
        className="mt-1 w-full resize-none rounded-md border border-border-strong bg-bg-elev p-3 font-mono text-sm text-text focus:border-cyan focus:outline-none"
        data-cursor="text"
      />

      <div className="mt-4 rounded-lg border border-border bg-bg-elev-2 p-4">
        <div className="mb-3 flex items-center gap-2 text-xs uppercase tracking-widest text-muted">
          <Sparkles className="h-3.5 w-3.5 text-cyan" />
          Structured output
        </div>
        {structured ? (
          <div className="space-y-3 text-sm">
            <div>
              <div className="text-xs text-muted">Intent</div>
              <div className="text-text">{structured.intent}</div>
            </div>
            <div>
              <div className="text-xs text-muted">Steps</div>
              <ol className="ml-4 list-decimal space-y-1 text-text">
                {structured.steps.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ol>
            </div>
            <div>
              <div className="text-xs text-muted">Output</div>
              <div className="rounded-md border border-border bg-bg p-3 font-mono text-xs text-cyan/90">
                {structured.output}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function SidePanel() {
  const { twin } = content;
  const topics = useMemo(() => {
    const seen = new Set<string>();
    twin.knowledgeBase.forEach((kb) =>
      kb.patterns.forEach((p) => seen.add(p))
    );
    return Array.from(seen)
      .filter((p) => p.length > 3 && !p.includes(" "))
      .slice(0, 16);
  }, [twin.knowledgeBase]);

  return (
    <div className="rounded-2xl border border-border bg-bg-elev/40 p-6">
      <h3 className="font-display text-lg font-semibold">What it knows</h3>
      <p className="mt-1 text-sm text-muted">
        Every keyword the twin can match on. The knowledge base lives in
        <code className="mx-1 rounded bg-bg-elev-2 px-1 text-xs text-cyan">content.json</code>
        — extend it without touching code.
      </p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {topics.map((t) => (
          <span
            key={t}
            className="rounded-md border border-border bg-bg-elev-2 px-2 py-1 text-xs text-muted"
          >
            {t}
          </span>
        ))}
      </div>
      <div className="mt-6 rounded-lg border border-border bg-bg-elev-2 p-4 text-xs text-muted">
        <strong className="block text-text">Tip</strong>
        Try asking: &ldquo;Tell me about the decision tree&rdquo; or &ldquo;How do I hire you?&rdquo; — the twin routes by keyword, so be specific.
      </div>
    </div>
  );
}
