"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, MessagesSquare, PanelsTopLeft } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { ClearState } from "@/Libraries/ReduxToolkit/Slices/ChatPDFSlice";
import { clearState } from "@/Libraries/ReduxToolkit/Slices/SummarySlice";
import LogIn from "../Buttons/LogIn";
import LogOut from "../Buttons/LogOut";
export default function AdminSidebar() {
  const dispatch = useDispatch();
  const pathname = usePathname();
  const reset = () => { dispatch(clearState()); dispatch(ClearState()); };
  const navClass = (active) => `flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition ${active ? "bg-[#eaf2ed] text-[#246b55]" : "text-[#68736c] hover:bg-[#f3f5f2] hover:text-[#202522]"}`;
  return <header className="sticky top-0 z-50 hidden border-b border-[#e6e9e4] bg-white/95 backdrop-blur md:block">
    <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-8">
      <Link href="/UserDashboard" onClick={reset} className="flex items-center gap-2.5 font-semibold tracking-tight"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#246b55] text-white"><FileText size={18}/></span>Papertrail<span className="text-[#246b55]">.</span></Link>
      <nav className="flex items-center gap-1"><Link href="/UserDashboard" onClick={reset} className={navClass(pathname === "/UserDashboard")}><PanelsTopLeft size={16}/> Summarize</Link><Link href="/UserDashboard/AskQuestions" onClick={reset} className={navClass(pathname.includes("AskQuestions"))}><MessagesSquare size={16}/> Ask your PDF</Link></nav>
      <div className="flex items-center gap-2"><LogIn/><LogOut/></div>
    </div>
  </header>;
}
