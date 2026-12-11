"use client";
import Link from "next/link";
import { ArrowRight, BookOpenText, FileText, MessageSquareText, ShieldCheck, Sparkles } from "lucide-react";

export default function HomePage() {
  return <main className="app-shell">
    <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 pb-20 pt-16 md:grid-cols-[1.05fr_.95fr] md:px-10 md:pb-28 md:pt-24">
      <div>
        <div className="eyebrow mb-6 flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-[#246b55]"/>A clearer way to read</div>
        <h1 className="max-w-xl text-5xl font-semibold leading-[1.08] tracking-[-.045em] text-[#202522] md:text-7xl">Make room for <span className="text-[#246b55]">understanding.</span></h1>
        <p className="mt-6 max-w-lg text-base leading-7 text-[#68736c] md:text-lg">Turn dense PDFs into clear summaries, or ask your document a question and get straight to the useful parts.</p>
        <div className="mt-9 flex flex-wrap items-center gap-3"><Link href="/SignUpForm" className="primary-button px-5 py-3 text-sm">Get started <ArrowRight size={16}/></Link><Link href="/Feature" className="soft-button px-5 py-3 text-sm font-medium">Explore features</Link></div>
        <div className="mt-10 flex items-center gap-3 text-xs text-[#7c857f]"><ShieldCheck size={16} className="text-[#246b55]"/>Private document processing <span className="text-[#c2c9c3]">•</span> PDFs up to 5 MB</div>
      </div>
      <div className="relative mx-auto w-full max-w-[490px]">
        <div className="surface-card relative z-10 overflow-hidden p-5 md:p-7">
          <div className="flex items-center justify-between border-b border-[#edf0ec] pb-4"><div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f0f4f0] text-[#246b55]"><FileText size={19}/></span><div><p className="text-sm font-semibold">Quarterly report.pdf</p><p className="mt-0.5 text-xs text-[#8a938d]">Document workspace</p></div></div><span className="rounded-full bg-[#edf5ef] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#47735f]">Ready</span></div>
          <div className="py-6"><p className="eyebrow mb-3">Summary</p><div className="space-y-2.5"><div className="h-2.5 w-[94%] rounded-full bg-[#e8ece8]"/><div className="h-2.5 w-[84%] rounded-full bg-[#e8ece8]"/><div className="h-2.5 w-[89%] rounded-full bg-[#e8ece8]"/></div><div className="mt-5 rounded-xl bg-[#f6f8f5] p-4"><div className="flex gap-3"><span className="mt-0.5 text-[#246b55]"><Sparkles size={16}/></span><div><p className="text-xs font-semibold">Key finding</p><p className="mt-1 text-xs leading-5 text-[#68736c]">Revenue grew steadily through the quarter, led by expansion in the core market.</p></div></div></div></div>
          <div className="flex items-center gap-2 border-t border-[#edf0ec] pt-4 text-xs text-[#6b756e]"><MessageSquareText size={15} className="text-[#246b55]"/> Ask a question about this report <ArrowRight size={14} className="ml-auto"/></div>
        </div><div className="absolute -bottom-5 -left-5 -z-0 h-36 w-36 rounded-full bg-[#dfeae2]"/><div className="absolute -right-6 -top-7 -z-0 h-24 w-24 rounded-full border border-[#d8e2da]"/>
      </div>
    </section>
    <section className="border-y border-[#e6e9e4] bg-white"><div className="mx-auto grid max-w-7xl gap-0 px-6 py-4 md:grid-cols-3 md:px-10 md:py-0">
      {[[BookOpenText,"Read less, know more","A concise overview keeps the main ideas in view."],[MessageSquareText,"Ask with context","Get answers grounded in the document you uploaded."],[ShieldCheck,"Your files stay yours","A focused workspace for your documents and questions."]].map(([Icon,title,desc],i)=><div key={title} className={`flex gap-4 py-6 md:px-7 md:py-8 ${i ? "border-t border-[#edf0ec] md:border-l md:border-t-0" : ""}`}><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f0f4f0] text-[#246b55]"><Icon size={18}/></span><div><h2 className="text-sm font-semibold">{title}</h2><p className="mt-1 text-sm leading-6 text-[#77817a]">{desc}</p></div></div>)}
    </div></section>
    <footer className="mx-auto max-w-7xl px-6 py-7 text-xs text-[#8a938d] md:px-10">Papertrail · A calmer way to work with PDFs</footer>
  </main>;
}
