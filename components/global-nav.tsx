import Link from 'next/link';
import { PlaySquare, Wallet } from 'lucide-react';

export default function GlobalNav() {
  return (
    <header className="sticky top-0 z-50 w-full border-b-4 border-black bg-white flex justify-between items-stretch h-20">
      <div className="border-r-4 border-black px-4 md:px-8 flex items-center bg-white">
        <Link href="/" className="flex items-center space-x-3">
          <PlaySquare className="h-8 w-8 text-[#FF5F15]" fill="#FF5F15" />
          <span className="hidden font-black text-4xl md:text-5xl uppercase italic tracking-tighter sm:inline-block">
            ACE
          </span>
        </Link>
      </div>
      <div className="flex-grow flex xl:items-center px-4 md:px-8 gap-4 md:gap-8 justify-between bg-white overflow-x-auto">
        <nav className="flex items-center space-x-6 md:space-x-8">
          <Link
            href="/explore"
            className="text-sm md:text-base font-black uppercase tracking-widest hover:text-[#FF5F15] transition-colors whitespace-nowrap"
          >
            Explore
          </Link>
          <Link
            href="/notifications"
            className="text-sm md:text-base font-black uppercase tracking-widest hover:text-[#FF5F15] transition-colors whitespace-nowrap"
          >
            Notifications
          </Link>
          <Link
            href="/profile"
            className="text-sm md:text-base font-black uppercase tracking-widest hover:text-[#FF5F15] transition-colors whitespace-nowrap"
          >
            Profile
          </Link>
          <Link
            href="/creator"
            className="text-sm md:text-base font-black uppercase tracking-widest hover:text-[#FF5F15] transition-colors whitespace-nowrap"
          >
            Creator
          </Link>
          <Link
            href="/verify"
            className="text-sm md:text-base font-black uppercase tracking-widest text-[#FF5F15] flex gap-1 items-center hover:text-black transition-colors whitespace-nowrap"
          >
            Verify <span className="bg-[#FF5F15] text-white text-[10px] px-1 pb-0.5 pt-1 ml-1 rounded-sm leading-none inline-block">NEW</span>
          </Link>
        </nav>
      </div>
      <div className="border-l-4 border-black bg-black text-white px-4 md:px-8 flex items-center shrink-0">
        <Link href="/wallet" className="flex items-center gap-2 md:gap-4 hover:opacity-80 transition-opacity">
          <div className="text-right hidden md:block">
            <p className="text-[10px] font-bold uppercase tracking-widest opacity-70">Connect</p>
            <p className="text-xl font-mono font-black tracking-tight text-[#FF5F15]">Wallet</p>
          </div>
          <div className="w-10 h-10 bg-[#FF5F15] border-2 border-white flex items-center justify-center">
            <Wallet className="h-5 w-5 text-white" />
          </div>
        </Link>
      </div>
    </header>
  );
}
