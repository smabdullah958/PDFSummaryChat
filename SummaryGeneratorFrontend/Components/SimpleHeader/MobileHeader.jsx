"use client";
import { useState } from "react";
import Link from "next/link";
import { FileText, Menu, X } from "lucide-react";
import LogIn from "../Buttons/LogIn";
import LogOut from "../Buttons/LogOut";

export default function MobileHeader() {
  const [showMenu, setShowMenu] = useState(false);
  const links = [["Home", "/"], ["Features", "/Feature"], ["About", "/About"]];
  return <header className="sticky top-0 z-50 border-b border-[#e6e9e4] bg-[#f7f7f4]/95 backdrop-blur md:hidden">
    <div className="flex h-16 items-center justify-between px-5">
      <Link href="/" className="flex items-center gap-2 font-semibold"><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#246b55] text-white"><FileText size={16}/></span>Papertrail<span className="text-[#246b55]">.</span></Link>
      <div className="flex items-center gap-3"><LogOut/><LogIn/><button aria-label="Toggle navigation" onClick={() => setShowMenu(!showMenu)} className="rounded-lg p-2 text-[#46524b]">{showMenu ? <X size={20}/> : <Menu size={20}/>}</button></div>
    </div>
    {showMenu && <nav className="border-t border-[#e6e9e4] bg-white px-5 py-3">{links.map(([label, href]) => <Link key={href} href={href} onClick={() => setShowMenu(false)} className="block rounded-lg px-3 py-3 text-sm font-medium text-[#46524b] hover:bg-[#f4f6f3]">{label}</Link>)}</nav>}
  </header>;
}
