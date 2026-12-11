import { FileText, MessagesSquare, ShieldCheck, Languages, ListChecks, Gauge } from "lucide-react";
const features = [
  [MessagesSquare, "Ask your document", "Ask questions in everyday language and get useful answers based on the PDF you uploaded."],
  [FileText, "Clear summaries", "Turn long reports and reading into an overview you can scan and understand."],
  [Languages, "Your preferred language", "Choose from supported languages to make the summary easier to work with."],
  [ListChecks, "Choose the format", "Read a concise paragraph or switch to bullet points to make key ideas easier to review."],
  [Gauge, "Choose the level of detail", "Set the summary length to suit a quick read or a closer review."],
  [ShieldCheck, "A focused workspace", "Keep your document and its conversation together while you work through the material."],
];
export default function Features() {
  return <main className="app-shell min-h-[calc(100vh-72px)] px-5 py-16 md:px-8 md:py-24"><div className="mx-auto max-w-6xl"><div className="max-w-2xl"><p className="eyebrow mb-4">Tools for thoughtful reading</p><h1 className="text-4xl font-semibold leading-tight tracking-[-.035em] md:text-6xl">Get to the useful parts, sooner.</h1><p className="mt-5 text-base leading-7 text-[#727b75]">Practical tools to help you understand a document and keep moving.</p></div><div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{features.map(([Icon,title,desc])=><article key={title} className="surface-card p-6"><span className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-[#eaf2ed] text-[#246b55]"><Icon size={18}/></span><h2 className="font-semibold">{title}</h2><p className="mt-2 text-sm leading-6 text-[#727b75]">{desc}</p></article>)}</div></div></main>;
}
