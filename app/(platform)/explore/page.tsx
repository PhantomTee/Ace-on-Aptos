import GlobalNav from "@/components/global-nav";
import { TweetCard } from "@/components/tweet-card";
import { Search } from "lucide-react";

// Mock Data
const MOCK_TWEETS = [
  { id: "cm12a", title: "Aptos Move Contract Deep Dive", author: "0x89ab...45f1", pricePerTip: 0.05, thumbnail: "https://picsum.photos/seed/aptos1/800/450", isVerified: true },
  { id: "cm12b", title: "The Future of VL Storage", author: "0x12bc...8ae2", pricePerTip: 0.1, thumbnail: "https://picsum.photos/seed/shelby/800/450", isVerified: false },
  { id: "cm12c", title: "Building Ace on Testnet", author: "0xcd12...999f", pricePerTip: 0.025, thumbnail: "https://picsum.photos/seed/acebuild/800/450", isVerified: true },
  { id: "cm12d", title: "Understanding Constant Time Micro-streaming", author: "0x66fa...bb21", pricePerTip: 0.5, thumbnail: "https://picsum.photos/seed/tech/800/450", isVerified: false },
  { id: "cm12e", title: "Vlog: Dev Day 14 at Jump Crypto", author: "0x77ae...221b", pricePerTip: 0.01, thumbnail: "https://picsum.photos/seed/vlog1/800/450", isVerified: true },
];

export default function ExplorePage() {
  return (
    <>
      <GlobalNav />
      <main className="flex-grow p-8 bg-[#f0f0f0]">
        <div className="max-w-[1400px] mx-auto space-y-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-4 border-black bg-white p-8">
            <div>
              <h1 className="text-5xl md:text-6xl font-black uppercase tracking-tighter italic">Explore</h1>
              <p className="text-sm font-mono font-bold text-gray-600 uppercase tracking-widest mt-2 border-t-2 border-black pt-2 w-max">Discover decentralized microblogging</p>
            </div>
            <div className="relative w-full md:w-96 border-4 border-black bg-white flex">
              <div className="bg-black text-white p-4 flex items-center justify-center">
                <Search className="h-6 w-6" />
              </div>
              <input 
                placeholder="SEARCH TWEETS..." 
                className="flex-grow px-4 font-mono font-bold uppercase text-sm focus:outline-none bg-transparent" 
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {MOCK_TWEETS.map((tweet) => (
              <TweetCard key={tweet.id} {...tweet} />
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
