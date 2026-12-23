"use client";

import { useState } from "react";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { DATA } from "@/data/resume";
import { Check, Copy, Mail, MessageCircle } from "lucide-react";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(DATA.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="border rounded-xl p-8 sm:p-10 relative">
      <div className="absolute -top-4 border bg-primary z-10 rounded-xl px-4 py-1 left-1/2 -translate-x-1/2">
        <span className="text-background text-sm font-medium">Contact</span>
      </div>
      <div className="absolute inset-0 top-0 left-0 right-0 h-1/2 rounded-xl overflow-hidden pointer-events-none">
        <FlickeringGrid
          className="h-full w-full"
          squareSize={2}
          gridGap={2}
          style={{
            maskImage: "linear-gradient(to bottom, black, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
          }}
        />
      </div>
      <div className="relative flex flex-col items-center gap-5 text-center z-10">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
          Tell me what you need
        </h2>
        <p className="mx-auto max-w-lg text-muted-foreground text-balance">
          Send me the problem you want solved, any deadline and a rough budget.
          A voice note is fine.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-xl flex-wrap pt-2">
          <a
            href={DATA.contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors shadow-sm w-full sm:w-auto justify-center"
          >
            <MessageCircle className="size-4" />
            <span>WhatsApp {DATA.contact.tel}</span>
          </a>
          <a
            href={`mailto:${DATA.contact.email}`}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-border bg-background hover:bg-muted text-foreground text-sm font-medium transition-colors w-full sm:w-auto justify-center"
          >
            <Mail className="size-4 text-muted-foreground" />
            <span>Send an email</span>
          </a>
          <button
            onClick={handleCopy}
            type="button"
            className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-border bg-background hover:bg-muted text-foreground text-sm font-medium transition-colors w-full sm:w-auto justify-center"
          >
            {copied ? <Check className="size-4 text-green-500" /> : <Copy className="size-4 text-muted-foreground" />}
            <span>{copied ? "Copied" : DATA.contact.email}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

