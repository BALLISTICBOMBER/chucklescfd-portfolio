"use client";

import { useState, type FormEvent } from "react";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Asterisk, Code2, Layers3, MousePointer2 } from "lucide-react";

const services = [
  { number: "01", title: "Website design", description: "Distinctive, thoughtful interfaces that make your brand feel clear, confident and memorable.", icon: MousePointer2 },
  { number: "02", title: "Creative development", description: "Responsive, polished websites built with modern tools and attention to every detail.", icon: Code2 },
  { number: "03", title: "Interactive development", description: "Engaging web experiences with thoughtful interactions, smooth motion and practical functionality.", icon: Layers3 },
];

const projects = [
  { number: "01", type: "WEB DESIGN / CONCEPT", title: "Digital presence", description: "A bold brand-led landing page concept focused on clarity and conversion.", label: "Concept study", art: "from-[#26332a] via-[#101a16] to-[#090d0b]", mark: "FORM / FUNCTION" },
  { number: "02", type: "CREATIVE DEVELOPMENT / CONCEPT", title: "Product experience", description: "A clean product interface exploring hierarchy, interaction and visual rhythm.", label: "Concept study", art: "from-[#303044] via-[#171725] to-[#0b0b12]", mark: "MAKE IT MATTER" },
  { number: "03", type: "INTERACTIVE DEVELOPMENT / CONCEPT", title: "Interactive experience", description: "A focused web experience combining clear storytelling, purposeful motion and intuitive interactions.", label: "Concept study", art: "from-[#3a3021] via-[#21190f] to-[#0d0b08]", mark: "IDEAS IN MOTION" },
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow mb-5 flex items-center gap-3"><span className="h-px w-7 bg-[#c5f467]" />{children}</p>;
}

export default function Home() {
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [formMessage, setFormMessage] = useState("");

  async function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      setFormStatus("error");
      setFormMessage("The contact form is being configured. Please email hello@primecfd.org for now.");
      return;
    }

    setFormStatus("sending");
    setFormMessage("Sending your message…");

    const formData = new FormData(form);
    formData.append("access_key", accessKey);
    formData.append("from_name", "CHUCKLES CFD Website");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });
      const result = await response.json();

      if (response.ok && result.success) {
        setFormStatus("success");
        setFormMessage("Thanks for reaching out. Your message has been sent successfully.");
        form.reset();
      } else {
        setFormStatus("error");
        setFormMessage(result.message || "Your message could not be sent. Please try again.");
      }
    } catch {
      setFormStatus("error");
      setFormMessage("Something went wrong. Please try again or email hello@primecfd.org.");
    }
  }

  return (
    <main className="overflow-hidden">
      <header className="relative z-10 border-b border-white/10">
        <nav className="container flex h-[78px] items-center justify-between">
          <a href="#" className="text-lg font-semibold tracking-[-.06em]">CHUCKLES<span className="text-[#c5f467]">.</span>CFD</a>
          <div className="hidden items-center gap-9 text-xs text-white/65 md:flex">
            <a className="transition hover:text-[#c5f467]" href="#about">About</a>
            <a className="transition hover:text-[#c5f467]" href="#services">Services</a>
            <a className="transition hover:text-[#c5f467]" href="#work">Work</a>
          </div>
          <a href="#contact" className="flex items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-xs transition hover:border-[#c5f467] hover:text-[#c5f467]">Let’s talk <ArrowUpRight size={14} /></a>
        </nav>
      </header>

      <section className="relative">
        <div className="grid-bg pointer-events-none absolute inset-0" />
        <div className="container relative grid min-h-[690px] items-center gap-12 py-24 lg:grid-cols-[1.2fr_.8fr] lg:py-28">
          <div>
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.03] px-3 py-2 text-[11px] text-white/65"><span className="h-2 w-2 rounded-full bg-[#c5f467] shadow-[0_0_12px_#c5f467]" /> INDEPENDENT CREATIVE DEVELOPER</div>
            <h1 className="max-w-4xl text-[clamp(3.8rem,9vw,7.8rem)] font-semibold leading-[.88] tracking-[-.085em]">Ideas into <span className="outline-text">digital</span> reality<span className="text-[#c5f467]">.</span></h1>
            <p className="mt-9 max-w-lg text-base leading-8 text-white/55">I’m Chuckles — a website designer and creative developer creating digital experiences that look sharp, feel intuitive and get ideas moving.</p>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <a href="#work" className="inline-flex items-center gap-3 rounded-full bg-[#c5f467] px-6 py-4 text-sm font-semibold text-[#10120b] transition hover:bg-[#d5ff7a]">Explore my work <ArrowUpRight size={16} /></a>
              <a href="#about" className="inline-flex items-center gap-2 text-sm text-white/65 transition hover:text-white">More about me <ArrowDownRight size={16} /></a>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[420px]">
            <div className="absolute -inset-8 rounded-full bg-[#c5f467]/[.08] blur-3xl" />
            <div className="relative aspect-[.88] overflow-hidden rounded-[2rem] border border-white/15 bg-[#111512] p-6">
              <div className="flex items-center justify-between text-[10px] tracking-[.18em] text-white/40"><span>CREATIVE CODE / 001</span><Asterisk size={18} className="text-[#c5f467]" /></div>
              <div className="absolute inset-x-6 top-[23%]">
                <p className="eyebrow">DESIGN WITH INTENTION</p>
                <p className="mt-5 text-[clamp(3rem,7vw,5.3rem)] font-semibold leading-[.83] tracking-[-.09em]">MAKE<br/><span className="text-[#c5f467]">IT</span><br/>REAL<span className="text-[#c5f467]">.</span></p>
              </div>
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between border-t border-white/15 pt-4">
                <span className="text-[10px] leading-5 tracking-[.15em] text-white/45">THOUGHTFUL DIGITAL<br/>EXPERIENCES</span>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#c5f467] text-black"><ArrowUpRight size={20}/></span>
              </div>
              <div className="absolute bottom-[29%] right-8 h-24 w-24 rounded-full border border-[#c5f467]/50" />
              <div className="absolute bottom-[32%] right-11 h-16 w-16 rounded-full border border-[#c5f467]/25" />
            </div>
            <p className="mt-4 text-center text-[10px] tracking-[.2em] text-white/35">DESIGN / BUILD / ITERATE</p>
          </div>
        </div>
        <div className="container border-t border-white/10 py-5">
          <div className="flex flex-wrap items-center justify-between gap-4 text-[10px] tracking-[.16em] text-white/40"><span>INDEPENDENT & AVAILABLE FOR PROJECTS</span><span>DESIGN-LED. DETAIL-DRIVEN. ALWAYS CURIOUS.</span><span>SCROLL TO EXPLORE ↓</span></div>
        </div>
      </section>

      <section id="about" className="container grid gap-12 py-28 md:grid-cols-[.7fr_1.3fr] md:py-36">
        <div><SectionLabel>01 / A LITTLE ABOUT ME</SectionLabel><p className="text-sm text-white/40">Curiosity first.<br/>Good work always.</p></div>
        <div><h2 className="max-w-3xl text-3xl font-medium leading-[1.25] tracking-[-.05em] md:text-5xl">I bring ideas to life through <span className="text-[#c5f467]">design, code and creative problem-solving.</span></h2><p className="mt-8 max-w-2xl text-sm leading-8 text-white/50">I enjoy the space where creativity meets technology. Whether it’s shaping a brand’s online presence or turning a fresh idea into a working website, my focus is on making the digital experience feel effortless and intentional.</p><div className="mt-10 flex flex-wrap gap-2">{["Web design","Next.js","React","UI / UX","TypeScript","Responsive design"].map((tag) => <span key={tag} className="rounded-full border border-white/15 px-4 py-2 text-xs text-white/65">{tag}</span>)}</div></div>
      </section>

      <section id="services" className="border-y border-white/10 bg-[#0d0f10] py-28 md:py-32">
        <div className="container">
          <SectionLabel>02 / WHAT I DO</SectionLabel>
          <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end"><h2 className="max-w-xl text-4xl font-medium tracking-[-.06em] md:text-6xl">A good idea<br/>deserves a <span className="text-[#c5f467]">great build.</span></h2><p className="max-w-xs text-sm leading-7 text-white/45">A focused mix of creative thinking and practical execution, from the first sketch to the final detail.</p></div>
          <div className="border-t border-white/15">{services.map(({number,title,description,icon:Icon}) => <div key={number} className="group grid gap-5 border-b border-white/15 py-8 transition md:grid-cols-[70px_1fr_1fr_40px] md:items-center"><span className="text-xs text-[#c5f467]">{number}</span><h3 className="text-2xl font-medium tracking-[-.04em] md:text-3xl">{title}</h3><p className="max-w-sm text-sm leading-7 text-white/45">{description}</p><Icon className="text-white/35 transition group-hover:text-[#c5f467]" size={22}/></div>)}</div>
        </div>
      </section>

      <section id="work" className="container py-28 md:py-36">
        <SectionLabel>03 / SELECTED WORK</SectionLabel>
        <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end"><h2 className="text-4xl font-medium tracking-[-.06em] md:text-6xl">A few things<br/>I’m <span className="text-[#c5f467]">working on.</span></h2><p className="max-w-xs text-sm leading-7 text-white/45">A starting collection of visual directions. Real client projects and case studies can be added here as the portfolio grows.</p></div>
        <div className="grid gap-5 md:grid-cols-2">{projects.map((project) => <article key={project.number} className="project-card overflow-hidden rounded-2xl border border-white/10 bg-[#101214]"><div className={`relative m-3 aspect-[1.35] overflow-hidden rounded-xl bg-gradient-to-br ${project.art}`}><div className="project-art absolute inset-0 grid place-items-center"><div className="absolute inset-5 border border-white/15" /><div className="absolute inset-x-0 top-1/2 h-px bg-white/15" /><div className="absolute left-1/2 top-0 h-full w-px bg-white/15" /><div className="relative text-center"><p className="text-[10px] tracking-[.35em] text-white/50">{project.type}</p><p className="mt-4 text-3xl font-semibold tracking-[-.08em] text-white md:text-4xl">{project.mark}</p><div className="mx-auto mt-5 h-1 w-12 bg-[#c5f467]" /></div></div><span className="absolute bottom-5 left-5 rounded-full border border-white/20 bg-black/25 px-3 py-1.5 text-[10px] text-white/70 backdrop-blur">{project.label}</span><span className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full border border-white/25 bg-black/20 text-white"><ArrowUpRight size={15}/></span></div><div className="flex items-start justify-between gap-4 px-5 pb-6 pt-3"><div><p className="text-[10px] tracking-[.18em] text-[#c5f467]">{project.number} / {project.type}</p><h3 className="mt-3 text-2xl font-medium tracking-[-.04em]">{project.title}</h3><p className="mt-2 max-w-sm text-sm leading-6 text-white/45">{project.description}</p></div></div></article>)}</div>
      </section>

      <section className="border-y border-white/10 bg-[#c5f467] py-20 text-[#10120b] md:py-28">
        <div className="container"><p className="text-xs tracking-[.2em]">HAVE AN IDEA? LET’S MAKE IT HAPPEN.</p><div className="mt-7 flex flex-col justify-between gap-8 md:flex-row md:items-end"><h2 className="max-w-3xl text-5xl font-semibold leading-[.95] tracking-[-.08em] md:text-7xl">Let’s build<br/>something good.</h2><a href="#contact" className="inline-flex w-fit items-center gap-3 rounded-full bg-[#10120b] px-6 py-4 text-sm text-white transition hover:bg-black">Start a conversation <ArrowUpRight size={17}/></a></div></div>
      </section>

      <footer id="contact" className="container py-20">
        <div className="grid gap-12 md:grid-cols-[1fr_auto]"><div><SectionLabel>04 / GET IN TOUCH</SectionLabel><h2 className="max-w-2xl text-4xl font-medium tracking-[-.06em] md:text-6xl">Have a project in mind?</h2><p className="mt-5 max-w-md text-sm leading-7 text-white/45">I’m open to collaborations, freelance projects and interesting ideas. Tell me what you’re thinking.</p><a href="mailto:hello@primecfd.org" className="mt-8 inline-flex items-center gap-3 border-b border-[#c5f467] pb-2 text-lg transition hover:text-[#c5f467]">hello@primecfd.org <ArrowUpRight size={17}/></a></div><div className="flex gap-8 text-sm text-white/55"><a href="https://github.com/BALLISTICBOMBER" target="_blank" rel="noreferrer" className="h-fit hover:text-[#c5f467]">GitHub <ArrowUpRight className="inline" size={13}/></a><a href="#work" className="h-fit hover:text-[#c5f467]">Projects <ArrowUpRight className="inline" size={13}/></a></div></div>
        <section className="mt-16 grid gap-8 border-t border-white/10 pt-12 md:grid-cols-[.7fr_1.3fr]">
          <div><p className="eyebrow mb-4 flex items-center gap-3"><span className="h-px w-7 bg-[#c5f467]" />SEND A MESSAGE</p><h3 className="text-3xl font-medium tracking-[-.05em]">Let’s hear<br/>from you.</h3><p className="mt-4 max-w-xs text-sm leading-7 text-white/45">Prefer not to open your email app? Send your enquiry directly through this form.</p></div>
          <form onSubmit={handleContactSubmit} className="grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-xs text-white/60">Your name<input name="name" type="text" autoComplete="name" required maxLength={100} placeholder="Your name" className="w-full rounded-xl border border-white/15 bg-white/[.03] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#c5f467]" /></label>
              <label className="grid gap-2 text-xs text-white/60">Email address<input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" className="w-full rounded-xl border border-white/15 bg-white/[.03] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#c5f467]" /></label>
            </div>
            <label className="grid gap-2 text-xs text-white/60">Subject<input name="subject" type="text" required maxLength={150} placeholder="What would you like to discuss?" className="w-full rounded-xl border border-white/15 bg-white/[.03] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#c5f467]" /></label>
            <label className="grid gap-2 text-xs text-white/60">Message<textarea name="message" required minLength={10} maxLength={5000} rows={5} placeholder="Tell me a little about your project or enquiry…" className="w-full resize-y rounded-xl border border-white/15 bg-white/[.03] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#c5f467]" /></label>
            <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            <div className="flex flex-wrap items-center gap-4">
              <button type="submit" disabled={formStatus === "sending"} className="inline-flex items-center gap-3 rounded-full bg-[#c5f467] px-6 py-4 text-sm font-semibold text-[#10120b] transition hover:bg-[#d5ff7a] disabled:cursor-not-allowed disabled:opacity-60">{formStatus === "sending" ? "Sending…" : "Send message"} <ArrowUpRight size={16}/></button>
              <p role="status" aria-live="polite" className={`text-xs ${formStatus === "success" ? "text-[#c5f467]" : formStatus === "error" ? "text-red-300" : "text-white/45"}`}>{formMessage}</p>
            </div>
            <p className="text-[11px] leading-5 text-white/30">Messages are processed by Web3Forms and delivered to my inbox. Please don’t include sensitive personal information.</p>
          </form>
        </section>

        <div className="mt-20 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-[10px] tracking-[.16em] text-white/35 md:flex-row"><span>© {new Date().getFullYear()} CHUCKLES CFD. ALL RIGHTS RESERVED.</span><span>DESIGNED WITH INTENTION. BUILT WITH CURIOSITY.</span></div>
      </footer>
    </main>
  );
}
