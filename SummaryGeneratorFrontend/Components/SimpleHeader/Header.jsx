import Link from "next/link";
import { FileText } from "lucide-react";
import LogIn from "../Buttons/LogIn";
import LogOut from "../Buttons/LogOut";

const Header = () => (
  <header className="sticky top-0 z-50 hidden border-b border-[#e6e9e4] bg-[#f7f7f4]/95 backdrop-blur md:block">
    <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-8">
      <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight text-[#202522]">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#246b55] text-white"><FileText size={18} /></span>
        <span>Papertrail<span className="text-[#246b55]">.</span></span>
      </Link>
      <nav className="flex items-center gap-8 text-sm font-medium text-[#66716a]">
        <Link href="/" className="transition hover:text-[#246b55]">Home</Link>
        <Link href="/Feature" className="transition hover:text-[#246b55]">Features</Link>
        <Link href="/About" className="transition hover:text-[#246b55]">About</Link>
      </nav>
      <div className="flex items-center gap-2"><LogOut /><LogIn /></div>
    </div>
  </header>
);
export default Header;
