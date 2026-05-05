import GlobalNav from "@/components/global-nav";

export default function Home() {
  return (
    <>
      <GlobalNav />
      <main className="flex-grow flex flex-col items-center justify-center p-8 bg-[#f0f0f0]">
        <div className="max-w-5xl mx-auto w-full space-y-16 py-24">
          <div className="space-y-6 text-center lg:text-left border-4 border-black bg-white p-12 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none italic">
              Post to <span className="text-[#FF5F15]">Earn.</span>
            </h1>
            <p className="text-xl md:text-2xl font-mono font-bold text-gray-800 uppercase border-t-4 border-black pt-6">
              Decentralized microblogging on Aptos & Shelby Protocol
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 text-left">
            <div className="border-4 border-black p-8 bg-white hover:bg-[#FF5F15] hover:text-white transition-colors group">
              <h3 className="font-black text-2xl uppercase tracking-tight mb-4 group-hover:text-black">01. Register Wallet</h3>
              <p className="text-sm font-mono font-bold leading-relaxed">Sign up instantly. An Aptos wallet is generated behind the scenes. Receive testnet APT.</p>
            </div>
            <div className="border-4 border-black p-8 bg-white hover:bg-[#FF5F15] hover:text-white transition-colors group">
              <h3 className="font-black text-2xl uppercase tracking-tight mb-4 group-hover:text-black">02. Post & Price</h3>
              <p className="text-sm font-mono font-bold leading-relaxed">Creators post media to Shelby decentralized hot storage and set an APT per tip pricing tier.</p>
            </div>
            <div className="border-4 border-black p-8 bg-white hover:bg-[#FF5F15] hover:text-white transition-colors group">
              <h3 className="font-black text-2xl uppercase tracking-tight mb-4 group-hover:text-black">03. Micro-tips</h3>
              <p className="text-sm font-mono font-bold leading-relaxed">Followers tip authors instantly. Real-time payouts settlement on 600ms Aptos finality.</p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
