"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check, Copy, Mail } from "lucide-react";
import { useState } from "react";
import Magnetic from "./Magnetic";
import { site } from "@/lib/data";
import Rise from "./Rise";
import Words from "./Words";
import RisingPanel from "./RisingPanel";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  const details = [
    { label: "Email", value: site.email, href: `mailto:${site.email}` },
    { label: "Location", value: site.location },
    { label: "LinkedIn", value: site.linkedinHandle, href: site.linkedin },
    { label: "GitHub", value: site.githubHandle, href: site.github },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden py-24 text-paper md:py-36">
      <RisingPanel />
      <div className="container-grid">
        <p className="col-span-4 mb-6 text-sm text-[#a6a6a6] md:col-span-3 md:mb-0">Contact</p>
        <h2
          id="contact-title"
          className="col-span-4 text-[clamp(2.75rem,7.5vw,7rem)] font-semibold leading-[0.98] tracking-[-0.045em] md:col-span-9"
        >
          <Words text="Have an idea?" />{" "}
          <Words text="Let’s build something together." from={3} />
        </h2>
      </div>

      <div className="container-grid mt-12 md:mt-16">
        <div className="col-span-4 md:col-span-5 md:col-start-4">
          <Rise>
            <p className="max-w-[46ch] text-[17px] leading-relaxed text-[#bdbdbd]">
              I&rsquo;m always interested in connecting with developers, exploring interesting opportunities and
              building meaningful digital products.
            </p>
          </Rise>
          <Rise>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Magnetic>
                <a
                  href={`mailto:${site.email}?subject=${encodeURIComponent("Hello Abdul")}`}
                  className="inline-flex h-12 items-center justify-center gap-3 btn-fill bg-sage px-6 text-[15px] font-medium text-ink [--fill-ink:var(--color-ink)] [--fill:var(--color-paper)]"
                >
                  <Mail size={17} strokeWidth={1.75} />
                  Email me
                </a>
              </Magnetic>
              <Magnetic>
                <button
                  type="button"
                  onClick={copy}
                  className="btn-fill inline-flex h-12 min-w-[170px] items-center justify-center gap-3 border border-[#3a3a3a] px-6 text-[15px] font-medium [--fill-ink:var(--color-ink)] [--fill:var(--color-paper)]"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {copied ? (
                      <motion.span
                        key="done"
                        initial={{ y: 14, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -14, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="inline-flex items-center gap-3"
                      >
                        <Check size={17} strokeWidth={1.75} className="text-sage" />
                        Email copied
                      </motion.span>
                    ) : (
                      <motion.span
                        key="idle"
                        initial={{ y: 14, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -14, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="inline-flex items-center gap-3"
                      >
                        <Copy size={17} strokeWidth={1.75} />
                        Copy email
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </Magnetic>
              <span className="sr-only" aria-live="polite">{copied ? "Email address copied to clipboard" : ""}</span>
            </div>
          </Rise>
        </div>

        <dl className="col-span-4 mt-14 md:col-span-4 md:mt-0">
          {details.map((d) => (
            <Rise key={d.label} className="flex items-baseline justify-between gap-4 border-t border-[#2e2e2e] py-4 last:border-b">
              <dt className="text-[15px] text-[#a6a6a6]">{d.label}</dt>
              <dd className="min-w-0 truncate text-right text-[15px]">
                {d.href ? (
                  <a
                    href={d.href}
                    {...(d.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="link-underline"
                  >
                    {d.value}
                  </a>
                ) : (
                  d.value
                )}
              </dd>
            </Rise>
          ))}
        </dl>
      </div>
    </section>
  );
}
