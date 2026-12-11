"use client";
import { useState } from "react";
import Link from "next/link";
import { FileText, Menu, X, PanelsTopLeft, MessagesSquare } from "lucide-react";
import { useDispatch } from "react-redux";
import { ClearState } from "@/Libraries/ReduxToolkit/Slices/ChatPDFSlice";
import { clearState } from "@/Libraries/ReduxToolkit/Slices/SummarySlice";
import LogIn from "../Buttons/LogIn";
import LogOut from "../Buttons/LogOut";
export default function AdminMobileHeader() {
  const dispatch = useDispatch(); const [showMenu, setShowMenu] = useState(false);
  const closeMenu = () => { setShowMenu(false); dispatch(clearState()); dispatch(ClearState()); };
  return <header className="sticky top-0 z-50 border-b border-[#e6e9e4] bg-white md:hidden"><div className="flex h-16 items-center justify-between px-4"><Link href="/UserDashboard" onClick={closeMenu} className="flex items-center gap-2 font-semibold"><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#246b55] text-white"><FileText size={16}/></span>Papertrail<span className="text-[#246b55]">.</span></Link><div className="flex items-center gap-2"><LogIn/><LogOut/><button aria-label="Toggle navigation" onClick={() => setShowMenu(!showMenu)} className="rounded-lg p-2">{showMenu ? <X size={20}/> : <Menu size={20}/>}</button></div></div>{showMenu && <nav className="border-t border-[#e6e9e4] bg-white p-3"><Link href="/UserDashboard" onClick={closeMenu} className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-[#46524b] hover:bg-[#f4f6f3]"><PanelsTopLeft size={17}/>Summarize</Link><Link href="/UserDashboard/AskQuestions" onClick={closeMenu} className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-[#46524b] hover:bg-[#f4f6f3]"><MessagesSquare size={17}/>Ask your PDF</Link></nav>}</header>;
}
