import GlobalNav from "@/components/global-nav";
import { BadgeCheck, Users, Heart, Coins } from "lucide-react";
import Image from "next/image";

// Mock Data
const PROFILE = {
  username: "0x89ab...45f1",
  displayName: "Aptos Dev",
  bio: "Building the future of decentralized tech on Aptos & Shelby.",
  isVerified: true,
  avatar: "https://picsum.photos/seed/aptosdev/400/400",
  followers: 1245,
  following: 89,
};

const MOCK_TWEETS = [
  { id: "cm12a", title: "Aptos Move Contract Deep Dive", author: "0x89ab...45f1", pricePerTip: 0.05, thumbnail: "https://picsum.photos/seed/aptos1/800/450" },
  { id: "cm12x", title: "My new side project", author: "0x89ab...45f1", pricePerTip: 0.01, thumbnail: "https://picsum.photos/seed/techside/800/450" },
];

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-[#f4f4f5] font-sans selection:bg-[#FF5F15] selection:text-white pb-20">
      <GlobalNav />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          <div className="lg:col-span-1 space-y-6">
            <div className="border-4 border-black bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col items-center p-8 text-center relative">
              <div className="absolute top-0 right-0 bg-[#FF5F15] text-white px-3 py-1 font-bold font-mono text-[10px] uppercase border-l-4 border-b-4 border-black z-20">
                Level 12
              </div>
              <div className="relative mb-6">
                <Image 
                  src={PROFILE.avatar} 
                  alt={PROFILE.displayName}
                  width={128}
                  height={128}
                  className="w-32 h-32 border-4 border-black object-cover rounded-none"
                />
              </div>
              <h1 className="text-3xl font-black uppercase tracking-tight flex items-center justify-center gap-2">
                {PROFILE.displayName}
                {PROFILE.isVerified && <BadgeCheck className="text-[#FF5F15] h-6 w-6" />}
              </h1>
              <p className="text-sm font-mono font-bold text-gray-500 uppercase tracking-widest mt-1 border-t-2 border-dashed border-gray-300 pt-2 w-full">{PROFILE.username}</p>
              
              <p className="mt-6 text-sm font-mono leading-relaxed bg-[#f0f0f0] p-4 border-2 border-black">
                {PROFILE.bio}
              </p>

              <div className="flex gap-4 mt-6 w-full justify-between items-center text-center">
                <div className="flex-1 border-2 border-black p-2 bg-yellow-300">
                  <p className="text-[10px] font-bold uppercase tracking-widest">Followers</p>
                  <p className="text-xl font-black">{PROFILE.followers}</p>
                </div>
                <div className="flex-1 border-2 border-black p-2 bg-purple-300">
                  <p className="text-[10px] font-bold uppercase tracking-widest">Following</p>
                  <p className="text-xl font-black">{PROFILE.following}</p>
                </div>
              </div>
              
              <button className="mt-6 w-full py-3 bg-[#FF5F15] text-white font-black uppercase text-sm border-4 border-black hover:bg-black hover:text-[#FF5F15] transition-colors shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-y-1 hover:translate-x-1">
                Edit Profile
              </button>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-6">
             <div className="border-4 border-black bg-white p-6 md:p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
               <h2 className="text-3xl font-black uppercase tracking-tight border-b-4 border-black pb-4 mb-6 italic">Recent Tweets</h2>
               
               <div className="space-y-6">
                  {MOCK_TWEETS.map((tweet) => (
                     <div key={tweet.id} className="border-4 border-black p-4 bg-[#f0f0f0] flex flex-col md:flex-row gap-4 hover:border-[#FF5F15] transition-colors group">
                       <Image 
                         src={tweet.thumbnail}
                         alt="thumbnail"
                         width={160}
                         height={90}
                         className="border-2 border-black w-32 h-24 object-cover"
                       />
                       <div className="flex-1 flex flex-col justify-between">
                         <div>
                           <h3 className="font-black text-xl uppercase tracking-tight">{tweet.title}</h3>
                           <p className="text-xs font-mono font-bold text-gray-500 uppercase mt-1">TIP: {tweet.pricePerTip} APT</p>
                         </div>
                         <div className="flex gap-4 mt-2 mb-1">
                           <span className="text-xs font-mono font-bold flex items-center gap-1"><Heart size={14} className="text-red-500" /> 1.2k</span>
                           <span className="text-xs font-mono font-bold flex items-center gap-1"><Coins size={14} className="text-yellow-500" /> 35 APT</span>
                         </div>
                       </div>
                       <div className="flex items-center justify-end">
                          <button className="px-4 py-2 border-2 border-black font-black uppercase text-xs hover:bg-[#FF5F15] hover:text-white transition-colors">
                            View Tweet
                          </button>
                       </div>
                     </div>
                  ))}
               </div>
             </div>
          </div>

        </div>
      </main>
    </div>
  );
}
