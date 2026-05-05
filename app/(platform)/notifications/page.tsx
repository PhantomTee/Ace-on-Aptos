import GlobalNav from "@/components/global-nav";
import { Bell, Heart, Coins, UserPlus, CheckCircle } from "lucide-react";

// Mock Data
const MOCK_NOTIFICATIONS = [
  { id: 1, type: "TIP", message: "0x12bc...8ae2 tipped you 0.05 APT on 'Aptos Move Contract Deep Dive'", time: "2m ago", read: false },
  { id: 2, type: "VERIFICATION_STATUS", message: "Your verification request has been approved! You now have a verified badge.", time: "1h ago", read: true },
  { id: 3, type: "LIKE", message: "0xcd12...999f liked your tweet 'Building Ace on Testnet'", time: "3h ago", read: true },
  { id: 4, type: "FOLLOW", message: "0x66fa...bb21 started following you", time: "5h ago", read: true },
];

const getIcon = (type: string) => {
  switch(type) {
    case "TIP": return <Coins className="text-[#FF5F15]" size={24} />;
    case "VERIFICATION_STATUS": return <CheckCircle className="text-green-500" size={24} />;
    case "LIKE": return <Heart className="text-red-500" size={24} />;
    case "FOLLOW": return <UserPlus className="text-blue-500" size={24} />;
    default: return <Bell className="text-black" size={24} />;
  }
};

export default function NotificationsPage() {
  return (
    <div className="min-h-screen bg-[#f4f4f5] font-sans selection:bg-[#FF5F15] selection:text-white pb-20">
      <GlobalNav />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="border-4 border-black bg-white p-6 md:p-10 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex justify-between items-end mb-8 border-b-4 border-black pb-4">
            <div>
              <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter italic">Notifications</h1>
              <p className="text-sm font-mono font-bold text-gray-500 uppercase tracking-widest mt-2 ml-1">Stay updated with your network</p>
            </div>
            <button className="text-xs font-black uppercase tracking-widest border-2 border-black px-4 py-2 hover:bg-black hover:text-white transition-colors">
              Mark all as read
            </button>
          </div>

          <div className="space-y-4">
            {MOCK_NOTIFICATIONS.map((notif) => (
              <div 
                key={notif.id} 
                className={`p-4 sm:p-6 border-4 flex gap-4 sm:gap-6 items-start transition-all ${notif.read ? 'border-gray-300 bg-gray-50 opacity-80' : 'border-black bg-white hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'}`}
              >
                <div className={`p-3 border-2 border-black ${notif.read ? 'bg-gray-200' : 'bg-[#f0f0f0]'}`}>
                  {getIcon(notif.type)}
                </div>
                <div className="flex-1 mt-1">
                  <p className={`text-base sm:text-lg uppercase leading-tight ${notif.read ? 'font-bold text-gray-600' : 'font-black'}`}>
                    {notif.message}
                  </p>
                  <p className="text-xs font-mono font-bold text-gray-500 mt-2 tracking-widest uppercase">{notif.time}</p>
                </div>
                {!notif.read && (
                  <div className="w-3 h-3 bg-[#FF5F15] mt-3 mr-2 shrink-0 border border-black rounded-full" />
                )}
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
