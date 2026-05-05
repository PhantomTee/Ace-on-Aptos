'use client';

import GlobalNav from "@/components/global-nav";
import { Button } from "@/components/ui/button";
import { useWalletStore } from "@/lib/store";
import { Wallet } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { SignMessageFlow } from "@/components/auth/sign-message-flow";

export default function WalletPage() {
  const [loading, setLoading] = useState(false);
  const setWallet = useWalletStore((state) => state.setWallet);
  const router = useRouter();

  const handleConnect = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: "anon_" + Date.now() + "@example.com" })
      });
      const data = await res.json();
      if (data.success) {
        setWallet(data.walletAddress, 100, "VIEWER"); // Mock 100 APT initial balance
        toast.success("Wallet generated automatically!");
        router.push("/explore");
      } else {
        toast.error("Failed to generate wallet");
      }
    } catch (err) {
      toast.error("Network error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <GlobalNav />
      <div className="flex-grow flex flex-col justify-center items-center p-8 bg-[#f0f0f0]">
        <div className="w-full max-w-md border-4 border-black bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8 md:p-10">
          <div className="text-center space-y-4 mb-8 border-b-4 border-black pb-8">
            <h1 className="uppercase font-black tracking-tighter text-4xl italic">Wallet Connect</h1>
            <p className="font-mono text-xs uppercase font-bold tracking-widest text-gray-500">
              Aptos / Shelby Protocol Access
            </p>
          </div>
          <div className="flex justify-center flex-col gap-6">
            <Button 
                onClick={handleConnect}
                disabled={loading}
                className="w-full font-black uppercase tracking-wider h-16 rounded-none border-4 border-black bg-[#FF5F15] text-white hover:bg-black hover:text-white transition-all text-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1"
            >
              <Wallet className="mr-3 h-6 w-6" />
              {loading ? "Generating..." : "Generate Aptos Wallet"}
            </Button>
            
            <div className="border-t-2 border-dashed border-gray-300 pt-6 mt-2">
              <SignMessageFlow />
            </div>

            <p className="text-xs font-mono font-bold text-center border-t-2 border-dashed border-gray-300 pt-6">
              Creates a secure Ed25519 keypair for 600ms micro-tips.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
