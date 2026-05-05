import GlobalNav from "@/components/global-nav";
import { UploadForm } from "@/components/upload-form";

export default function CreatorPage() {
  return (
    <>
      <GlobalNav />
      <main className="flex-grow p-8 bg-[#f0f0f0]">
        <div className="max-w-[1400px] mx-auto space-y-12">
          <div className="border-4 border-black bg-white p-8 md:p-12 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div>
              <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter italic">Creator Studio</h1>
              <p className="text-sm font-mono font-bold text-gray-500 uppercase tracking-widest mt-4 border-l-4 border-[#FF5F15] pl-4">Manage videos & set on-chain pricing</p>
            </div>
            <div className="text-right border-4 border-black p-6 bg-black text-white w-full md:w-auto">
              <p className="text-[10px] font-bold uppercase tracking-widest opacity-70">Total Earnings</p>
              <p className="text-3xl md:text-5xl font-mono font-black text-[#FF5F15]">14.2059 APT</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 md:gap-12">
            <div className="border-4 border-black bg-white p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
               <h2 className="text-3xl font-black uppercase tracking-tight italic border-b-4 border-black pb-4 mb-6">Upload to Shelby</h2>
               <p className="text-sm font-mono font-bold text-gray-600 leading-relaxed mb-8">
                 Upload your video directly to the Shelby Protocol&apos;s decentralized hot-storage. You will receive a unique Content Identifier (CID). 
               </p>
               <UploadForm />
            </div>

            <div className="space-y-12">
              <div className="border-4 border-black bg-white p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                 <h2 className="text-3xl font-black uppercase tracking-tight italic border-b-4 border-black pb-4 mb-6">Earnings Escrow</h2>
                 <div className="flex justify-between items-end mb-6">
                   <span className="font-mono font-bold uppercase text-xs tracking-widest">Available to Withdraw</span>
                   <span className="text-[#FF5F15] font-black font-mono text-2xl">0.00 APT</span>
                 </div>
                 <button className="w-full bg-[#FF5F15] text-white font-black uppercase text-sm tracking-widest py-4 border-4 border-black hover:bg-black transition-colors shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1">
                   Withdraw to Wallet
                 </button>
               </div>
               
               <div className="border-4 border-black bg-[#f0f0f0] p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hidden md:block">
                 <h2 className="text-xl font-black uppercase tracking-tight italic border-b-4 border-black pb-4 mb-6">Your Videos</h2>
                 <div className="flex items-center justify-center py-12 border-4 border-dashed border-black bg-white">
                   <p className="font-mono font-bold text-gray-500 uppercase text-center text-xs tracking-widest">No active videos.<br/><span className="text-black">Upload to start earning.</span></p>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
