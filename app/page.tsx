"use client";

import { useState, type FormEvent } from "react";
import { ArrowDownRight, ArrowUpRight, Asterisk, Code2, Github, Instagram, Layers3, MousePointer2 } from "lucide-react";

const services = [
  { number: "01", title: "Website design", description: "Distinctive, thoughtful interfaces that make your brand feel clear, confident and memorable.", icon: MousePointer2 },
  { number: "02", title: "Creative development", description: "Responsive, polished websites built with modern tools and attention to every detail.", icon: Code2 },
  { number: "03", title: "Interactive development", description: "Engaging web experiences with thoughtful interactions, smooth motion and practical functionality.", icon: Layers3 },
];

const projects = [
  { number: "01", type: "CLOUD TRADING PLATFORM", title: "PF Nexus", description: "A cloud-based automated trading platform designed to simplify bot deployment and management. With MT5 connectivity, always-on cloud execution and prop-firm-focused risk controls, PF Nexus makes automated trading more accessible without the need for personal VPS infrastructure.", url: "https://pfnexus.lovable.app", label: "Live project" },
  { number: "02", type: "PRODUCT LAUNCH / LANDING PAGE", title: "PF Nexus Waitlist", description: "An early-access landing experience created to introduce PF Nexus, communicate its core benefits and onboard prospective traders. A clear signup journey, focused product highlights and founding-member proposition turn initial interest into early adoption.", url: "https://pfnexuswaitlist.lovable.app", label: "Live project" },
  { number: "03", type: "FINTECH DISCOVERY PLATFORM", title: "PF MarketMind", description: "A prop-firm discovery and comparison platform that helps traders explore funding opportunities with greater clarity. Firm listings, account pricing, trading conditions, free offers and discount information are brought together in one organised experience, with an emphasis on verified information and transparent comparisons.", url: "https://pfmarketmind.lovable.app", label: "Live project" },
  { number: "04", type: "TRADING TECHNOLOGY PLATFORM", title: "Prime CFD", description: "A trading technology and software platform focused on structured market intelligence, intelligent analysis and disciplined risk management. Its connected ecosystem is designed around informed decision-making, thoughtful analysis and a more structured approach to trading technology.", url: "https://primecfd.org", label: "Live project" },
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
        <div><h2 className="max-w-3xl text-3xl font-medium leading-[1.25] tracking-[-.05em] md:text-5xl">I bring ideas to life through <span className="text-[#c5f467]">design, code and creative problem-solving.</span></h2><div className="mt-8 max-w-2xl space-y-5 text-sm leading-8 text-white/50"><p>I’m a web designer and developer passionate about building modern, functional and user-friendly digital experiences.</p><p>I work with technologies like React, Next.js, TypeScript and Python to turn ideas into practical digital products. From thoughtful interface design to responsive websites, I focus on creating work that looks great and works smoothly.</p><p>I believe good digital experiences should be accessible, intuitive and built with purpose.</p></div><div className="mt-10 flex flex-wrap gap-2">{["JavaScript","Python","TypeScript","React","Next.js","HTML","CSS","UI / UX Design","Web design","Responsive design","Software engineering"].map((tag) => <span key={tag} className="rounded-full border border-white/15 px-4 py-2 text-xs text-white/65">{tag}</span>)}</div></div>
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
        <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end"><h2 className="text-4xl font-medium tracking-[-.06em] md:text-6xl">Selected digital<br/><span className="text-[#c5f467]">experiences.</span></h2><p className="max-w-xs text-sm leading-7 text-white/45">A selection of live platforms and digital experiences, designed and developed with a focus on clarity, usability and detail.</p></div>
        <div className="grid gap-5 md:grid-cols-2">{projects.map((project) => <article key={project.number} className="project-card overflow-hidden rounded-2xl border border-white/10 bg-[#101214]">
          <a href={project.url} target="_blank" rel="noreferrer" className="group relative block aspect-[1.35] overflow-hidden bg-[#080d10]">
            <img
              src={project.title === "PF Nexus" ? "https://image.thum.io/get/width/1200/crop/900/wait/5/noanimate/https://pfnexus.lovable.app" : project.title === "PF Nexus Waitlist" ? "https://image.thum.io/get/width/1200/crop/900/wait/5/noanimate/https://pfnexuswaitlist.lovable.app" : project.title === "PF MarketMind" ? "https://image.thum.io/get/width/1200/crop/900/wait/5/noanimate/https://pfmarketmind.lovable.app" : "https://image.thum.io/get/width/1200/crop/900/wait/5/noanimate/https://primecfd.org"}
              alt={project.title + " website screenshot preview"}
              loading="lazy"
              decoding="async"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/10 transition group-hover:from-black/45" />
            <span className="absolute bottom-4 left-4 rounded-full border border-white/20 bg-black/40 px-3 py-1.5 text-[10px] text-white/80 backdrop-blur">{project.label}</span>
            <span className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-white/25 bg-black/40 text-white transition group-hover:bg-[#c5f467] group-hover:text-black"><ArrowUpRight size={15}/></span>
          </a>
          <div className="px-5 pb-6 pt-4"><p className="text-[10px] tracking-[.18em] text-[#c5f467]">{project.number} / {project.type}</p><h3 className="mt-3 text-2xl font-medium tracking-[-.04em]">{project.title}</h3><p className="mt-2 text-sm leading-7 text-white/45">{project.description}</p><a href={project.url} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-xs text-white/65 transition hover:text-[#c5f467]">Visit live website <ArrowUpRight size={14}/></a></div>
        </article>)}</div>
      </section>

      <section className="border-y border-white/10 bg-[#c5f467] py-20 text-[#10120b] md:py-28">
        <div className="container"><p className="text-xs tracking-[.2em]">HAVE AN IDEA? LET’S MAKE IT HAPPEN.</p><div className="mt-7 flex flex-col justify-between gap-8 md:flex-row md:items-end"><h2 className="max-w-3xl text-5xl font-semibold leading-[.95] tracking-[-.08em] md:text-7xl">Let’s build<br/>something good.</h2><a href="#contact" className="inline-flex w-fit items-center gap-3 rounded-full bg-[#10120b] px-6 py-4 text-sm text-white transition hover:bg-black">Start a conversation <ArrowUpRight size={17}/></a></div></div>
      </section>

      <footer id="contact" className="container py-20">
        <div className="grid gap-12 md:grid-cols-[1fr_auto]"><div><SectionLabel>04 / GET IN TOUCH</SectionLabel><h2 className="max-w-2xl text-4xl font-medium tracking-[-.06em] md:text-6xl">Have a project in mind?</h2><p className="mt-5 max-w-md text-sm leading-7 text-white/45">I’m open to collaborations, freelance projects and interesting ideas. Tell me what you’re thinking.</p><a href="mailto:hello@primecfd.org" className="mt-8 inline-flex items-center gap-3 border-b border-[#c5f467] pb-2 text-lg transition hover:text-[#c5f467]">hello@primecfd.org <ArrowUpRight size={17}/></a></div><div className="flex flex-col gap-5">
          <p className="text-[10px] tracking-[.18em] text-white/35">CONNECT WITH ME</p>
          <div className="flex flex-wrap gap-3">
            <a href="https://wa.me/message/CK2JIXAPIDWZP1" target="_blank" rel="noreferrer" aria-label="WhatsApp" title="WhatsApp" className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white/65 transition hover:border-[#c5f467] hover:text-[#c5f467]">
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-[19px] w-[19px]" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.15 1.6 5.95L.05 24l6.27-1.64a11.9 11.9 0 0 0 5.75 1.46h.01c6.58 0 11.93-5.35 11.93-11.93 0-3.19-1.24-6.19-3.49-8.41ZM12.08 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.72.97.99-3.63-.24-.37a9.86 9.86 0 0 1-1.52-5.25c0-5.47 4.45-9.92 9.92-9.92 2.65 0 5.14 1.03 7.01 2.91a9.87 9.87 0 0 1 2.9 7.02c0 5.47-4.45 9.92-9.93 9.92Zm5.44-7.43c-.3-.15-1.77-.87-2.05-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.08-.15-.68-1.64-.93-2.25-.24-.58-.49-.5-.68-.51h-.58c-.2 0-.52.07-.8.37-.28.3-1.05 1.03-1.05 2.52s1.08 2.92 1.23 3.12c.15.2 2.12 3.24 5.13 4.54.72.31 1.28.5 1.72.64.72.23 1.38.2 1.9.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.08-.13-.28-.2-.58-.35Z"/></svg>
            </a>
            <a href="https://www.instagram.com/chucklesisher?cnvx=MW5yNW82Zm9nMzVtNg==" target="_blank" rel="noreferrer" aria-label="Instagram" title="Instagram" className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white/65 transition hover:border-[#c5f467] hover:text-[#c5f467]"><Instagram size={18}/></a>
            <a href="https://x.com/PfMarketMind" target="_blank" rel="noreferrer" aria-label="X" title="X" className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white/65 transition hover:border-[#c5f467] hover:text-[#c5f467]"><svg viewBox="0 0 24 24" fill="currentColor" className="h-[17px] w-[17px]" aria-hidden="true"><path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.4L5.58 22H2.45l7.25-8.29L1.8 2h6.4l4.43 6.77L18.9 2Zm-1.1 18h1.73L7.27 3.89H5.41L17.8 20Z"/></svg></a>
            <a href="https://discord.gg/NDyuxDnp" target="_blank" rel="noreferrer" aria-label="Join my Discord server" title="Join my Discord server" className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white/65 transition hover:border-[#c5f467] hover:text-[#c5f467]"><svg viewBox="0 0 24 24" fill="currentColor" className="h-[19px] w-[19px]" aria-hidden="true"><path d="M19.73 5.33A18.1 18.1 0 0 0 15.3 4l-.55 1.12a16.7 16.7 0 0 0-5.5 0L8.7 4a18.1 18.1 0 0 0-4.44 1.33C1.45 9.5.69 13.57 1.07 17.58a18.2 18.2 0 0 0 5.45 2.76l1.18-1.92c-.65-.24-1.27-.55-1.85-.91l.45-.35c3.57 1.66 7.44 1.66 10.97 0l.46.35c-.59.36-1.21.67-1.86.91l1.18 1.92a18.1 18.1 0 0 0 5.45-2.76c.45-4.65-.77-8.68-2.77-12.25ZM8.55 14.6c-1.07 0-1.95-.98-1.95-2.18s.86-2.18 1.95-2.18 1.97.98 1.95 2.18c0 1.2-.86 2.18-1.95 2.18Zm6.9 0c-1.07 0-1.95-.98-1.95-2.18s.86-2.18 1.95-2.18 1.97.98 1.95 2.18c0 1.2-.86 2.18-1.95 2.18Z"/></svg></a>
            <a href="https://github.com/Chucklescfd" target="_blank" rel="noreferrer" aria-label="GitHub profile" title="GitHub" className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white/65 transition hover:border-[#c5f467] hover:text-[#c5f467]"><Github size={18}/></a>
          </div>
          <a href="#work" className="w-fit text-xs text-white/45 transition hover:text-[#c5f467]">Explore projects <ArrowUpRight className="inline" size={13}/></a>
        </div></div>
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
            <p className="text-[11px] leading-5 text-white/30">Please don’t include sensitive personal information. By sending this form, you acknowledge our <a href="/privacy" className="text-[#c5f467] hover:underline">Privacy Policy</a>.</p>
          </form>
        </section>

        <div className="mt-20 flex flex-col justify-between gap-5 border-t border-white/10 pt-6 text-[10px] tracking-[.16em] text-white/35 md:flex-row md:items-center"><span>© {new Date().getFullYear()} CHUCKLES CFD. ALL RIGHTS RESERVED.</span><div className="flex flex-wrap gap-5"><a href="/privacy" className="transition hover:text-[#c5f467]">PRIVACY POLICY</a><a href="/terms" className="transition hover:text-[#c5f467]">TERMS OF SERVICE</a><span>DESIGNED WITH INTENTION. BUILT WITH CURIOSITY.</span></div></div>
      </footer>
    </main>
  );
}
