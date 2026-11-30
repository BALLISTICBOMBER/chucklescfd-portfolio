"use client";

import { useState, type FormEvent } from "react";
import { ArrowLeft, Check, Copy, ImagePlus, LockKeyhole, UploadCloud } from "lucide-react";

type Project = "Prime CFD" | "DoraLens";
type UploadResult = { url: string; status: string };

export default function TemporaryUploadPage() {
  const [password, setPassword] = useState("");
  const [results, setResults] = useState<Partial<Record<Project, UploadResult>>>({});
  const [busy, setBusy] = useState<Project | null>(null);
  const [error, setError] = useState<Partial<Record<Project, string>>>({});
  const [copied, setCopied] = useState<Project | null>(null);

  async function upload(event: FormEvent<HTMLFormElement>, project: Project) {
    event.preventDefault();
    const form = event.currentTarget;
    const selected = (form.elements.namedItem("file") as HTMLInputElement).files?.[0];
    if (!selected) return;
    setBusy(project);
    setError((current) => ({ ...current, [project]: "" }));
    const data = new FormData();
    data.append("password", password);
    data.append("project", project);
    data.append("file", selected);
    try {
      const response = await fetch("/api/upload", { method: "POST", body: data });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Upload failed.");
      setResults((current) => ({ ...current, [project]: { url: result.url, status: "Uploaded" } }));
      form.reset();
    } catch (err) {
      setError((current) => ({ ...current, [project]: err instanceof Error ? err.message : "Upload failed." }));
    } finally {
      setBusy(null);
    }
  }

  async function copyLink(project: Project) {
    const url = results[project]?.url;
    if (!url) return;
    await navigator.clipboard.writeText(url);
    setCopied(project);
  }

  return (
    <main className="min-h-screen bg-[#08090b] px-5 py-10 text-[#f3f1ed] sm:px-8">
      <div className="mx-auto max-w-3xl">
        <a href="/" className="inline-flex items-center gap-2 text-sm text-white/50 transition hover:text-[#c5f467]"><ArrowLeft size={16}/> Back to portfolio</a>
        <div className="mt-14">
          <p className="text-[11px] uppercase tracking-[.22em] text-[#c5f467]">CHUCKLES CFD / TEMPORARY TOOL</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-.06em] sm:text-6xl">Project image<br/><span className="text-[#c5f467]">upload.</span></h1>
          <p className="mt-5 max-w-xl text-sm leading-7 text-white/50">Upload screenshots for the Prime CFD and DoraLens websites. After uploading, copy each image link and paste it into our chat so I can review it.</p>
        </div>

        <div className="mt-10 rounded-2xl border border-white/10 bg-white/[.035] p-5 sm:p-6">
          <label className="flex items-center gap-2 text-sm font-medium"><LockKeyhole size={16} className="text-[#c5f467}"/> Upload access password</label>
          <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter the temporary password" autoComplete="off" className="mt-3 w-full rounded-xl border border-white/15 bg-black/30 px-4 py-3 text-sm outline-none transition focus:border-[#c5f467]" />
          <p className="mt-2 text-xs text-white/35">Only share this password with people you trust.</p>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {(["Prime CFD", "DoraLens"] as Project[]).map((project) => (
            <section key={project} className="rounded-2xl border border-white/10 bg-[#101214] p-5">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#c5f467]/10 text-[#c5f467]"><ImagePlus size={19}/></div>
                <div><h2 className="font-medium">{project}</h2><p className="text-xs text-white/35">Website screenshot</p></div>
              </div>
              {results[project] ? (
                <div className="mt-5">
                  <div className="overflow-hidden rounded-xl border border-white/10 bg-black"><img src={results[project]?.url} alt={project + " uploaded preview"} className="aspect-[4/3] w-full object-contain"/></div>
                  <p className="mt-3 flex items-center gap-2 text-xs text-[#c5f467]"><Check size={14}/> Upload complete</p>
                  <button type="button" onClick={() => copyLink(project)} className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#c5f467] px-4 py-3 text-sm font-semibold text-[#10120b] hover:bg-[#d5ff7a]"><Copy size={15}/>{copied === project ? "Link copied" : "Copy image link"}</button>
                  <a href={results[project]?.url} target="_blank" rel="noreferrer" className="mt-3 block break-all text-xs text-white/40 underline">Open uploaded image</a>
                </div>
              ) : (
                <form onSubmit={(event) => upload(event, project)} className="mt-5">
                  <label className="flex min-h-36 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-white/20 bg-black/20 px-4 text-center transition hover:border-[#c5f467]/60">
                    <UploadCloud size={24} className="text-[#c5f467]"/>
                    <span className="mt-3 text-sm text-white/75">Choose an image</span>
                    <span className="mt-1 text-xs text-white/35">JPG, PNG or WebP · Max 8 MB</span>
                    <input name="file" type="file" accept="image/jpeg,image/png,image/webp" required className="sr-only"/>
                  </label>
                  {error[project] && <p className="mt-3 text-xs text-red-400">{error[project]}</p>}
                  <button disabled={!password || busy !== null} type="submit" className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#c5f467] px-4 py-3 text-sm font-semibold text-[#10120b] transition hover:bg-[#d5ff7a] disabled:cursor-not-allowed disabled:opacity-40">{busy === project ? "Uploading…" : "Upload image"} <UploadCloud size={15}/></button>
                </form>
              )}
            </section>
          ))}
        </div>
        <p className="mt-8 text-xs leading-6 text-white/30">Temporary workspace. Uploaded images are stored in public link-accessible storage; anyone with an image URL can view it. Please upload only screenshots you’re comfortable sharing.</p>
      </div>
    </main>
  );
}
