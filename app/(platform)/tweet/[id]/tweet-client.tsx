'use client';

import { useEffect, useRef, useState } from 'react';
import { useWalletStore } from '@/lib/store';
import { PaymentStream } from '@/lib/payment-stream';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { AlertCircle, Wallet, BadgeCheck } from 'lucide-react';

interface TweetClientProps {
  tweet: {
    id: string;
    title: string;
    author: string;
    pricePerTip: number;
    shelbyUrl: string;
    isVerified?: boolean;
  };
}

export default function TweetClient({ tweet }: TweetClientProps) {
  const { address, balance, isAuthenticated } = useWalletStore();
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<PaymentStream | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [sessionCost, setSessionCost] = useState(0);

  useEffect(() => {
    if (isAuthenticated && !streamRef.current) {
      streamRef.current = new PaymentStream();
    }
    return () => {
      if (streamRef.current) {
        streamRef.current.stop();
        streamRef.current = null;
      }
    };
  }, [isAuthenticated, address]);

  useEffect(() => {
    const handlePlay = () => {
      setIsPlaying(true);
      if (streamRef.current && address) {
        streamRef.current.start(tweet.id, address, (reason) => {
          videoRef.current?.pause();
          toast.error(reason || "Stream stopped");
        });
        const localTick = setInterval(() => {
          setSessionCost(prev => prev + tweet.pricePerTip);
        }, 10000);
        (streamRef.current as any).localTickId = localTick;
      }
    };

    const handlePause = () => {
      setIsPlaying(false);
      if (streamRef.current) {
        streamRef.current.stop();
        if ((streamRef.current as any).localTickId) {
          clearInterval((streamRef.current as any).localTickId);
        }
      }
    };

    const v = videoRef.current;
    if (v) {
      v.addEventListener('play', handlePlay);
      v.addEventListener('pause', handlePause);
    }
    
    return () => {
      if (v) {
        v.removeEventListener('play', handlePlay);
        v.removeEventListener('pause', handlePause);
      }
    };
  }, [tweet.id, address, tweet.pricePerTip]);

  return (
    <div className="flex-grow flex flex-col lg:flex-row items-stretch bg-white border-t-4 border-black min-h-[calc(100vh-80px)]">
      {!isAuthenticated && (
        <div className="absolute inset-x-0 top-20 z-40 bg-[#FF5F15] text-white p-4 border-b-4 border-black flex items-center justify-between px-8">
          <div className="flex items-center gap-3 font-bold uppercase tracking-widest text-xs md:text-sm">
            <AlertCircle className="w-6 h-6" />
            <span className="hidden md:inline">Wallet Required: You must connect an Aptos wallet to stream via Shelby Protocol.</span>
            <span className="inline md:hidden">Wallet Required to stream.</span>
          </div>
          <Link href="/wallet" className="bg-black border-2 border-white px-4 py-2 font-black uppercase text-xs hover:bg-white hover:text-black transition-colors">
            Connect
          </Link>
        </div>
      )}

      {/* PLAYER SECTION */}
      <div className="flex-grow border-r-4 border-black p-4 md:p-8 bg-[#f0f0f0] flex flex-col">
        <div className="relative flex-grow bg-black border-4 border-black flex items-center justify-center group overflow-hidden min-h-[400px]">
          <div className="absolute top-4 left-4 flex gap-2 z-20">
            <span className="bg-[#FF5F15] text-white px-3 py-1 font-bold text-xs uppercase">Live Stream</span>
            <span className="bg-white text-black px-3 py-1 font-bold text-xs uppercase border border-black backdrop-blur-sm">4K Decrypted</span>
          </div>
          
          <video 
            ref={videoRef}
            src={tweet.shelbyUrl} 
            controls 
            className="w-full h-full object-contain relative z-10"
            style={{ pointerEvents: !isAuthenticated ? 'none' : 'auto', opacity: !isAuthenticated ? 0.3 : 1 }}
            controlsList="nodownload"
          />
          
          {!isPlaying && isAuthenticated && (
             <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
                <div className="w-24 h-24 border-4 border border-[#FF5F15] flex items-center justify-center backdrop-blur-md bg-black/40">
                  <div className="w-0 h-0 border-t-[20px] border-t-transparent border-l-[30px] border-l-[#FF5F15] border-b-[20px] border-b-transparent ml-2"></div>
                </div>
             </div>
          )}

          {/* Status Bar */}
          <div className="absolute bottom-0 left-0 w-full h-1.5 bg-gray-800 z-20 pointer-events-none">
            <div className="h-full bg-[#FF5F15] transition-all duration-1000" style={{ width: isPlaying ? '100%' : '0%' }}></div>
          </div>
        </div>

        <div className="mt-8 flex flex-col lg:flex-row justify-between items-start gap-6">
          <div>
            <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tight leading-none italic">{tweet.title}</h1>
            <p className="text-sm md:text-lg font-bold mt-3 text-gray-600 font-mono tracking-widest uppercase border-l-4 border-black pl-4 flex items-center gap-1">
              Creator // {tweet.author}
              {tweet.isVerified && <BadgeCheck className="text-[#FF5F15] w-5 h-5 flex-shrink-0" />}
            </p>
          </div>
          <div className="text-right border-4 border-black p-4 bg-white whitespace-nowrap">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#FF5F15]">Tip Cost</p>
            <p className="text-2xl md:text-4xl font-mono font-black">{tweet.pricePerTip} <span className="text-base">APT</span></p>
          </div>
        </div>
      </div>

      {/* RIGHT SIDEBAR */}
      <div className="w-full lg:w-96 flex flex-col bg-white shrink-0 border-t-4 lg:border-t-0 border-black">
        <div className="p-6 border-b-4 border-black bg-[#FF5F15] text-white">
          <h3 className="text-xs font-black uppercase tracking-widest mb-4">Payment Stream</h3>
          <div className="flex flex-col gap-2">
            <div className="flex justify-between font-mono text-sm font-bold">
              <span>STATUS</span>
              <span>{isPlaying ? 'ACTIVE TICKING' : 'PAUSED'}</span>
            </div>
            <div className="h-4 bg-black p-[2px]">
              <div className="h-full bg-white transition-all duration-1000" style={{ width: isPlaying ? '100%' : '5%' }}></div>
            </div>
          </div>
        </div>

        <div className="flex-grow p-6 space-y-8 bg-white">
          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-3 border-b-2 border-black pb-2">Viewer Wallet</h4>
            <div className="flex justify-between items-end">
              <span className="font-bold text-sm uppercase">Balance:</span>
              <span className="font-mono text-xl font-black">{isAuthenticated ? balance.toFixed(4) : "0.0000"} APT</span>
            </div>
            {isAuthenticated && (
              <button className="w-full mt-4 bg-black text-white font-black uppercase text-xs py-3 border-2 border-black hover:bg-white hover:text-black transition-colors flex items-center justify-center gap-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1">
                <Wallet className="h-4 w-4" /> Top Up (Faucet)
              </button>
            )}
          </div>

          <div className="border-4 border-black p-4">
            <h4 className="text-[10px] font-bold uppercase tracking-widest mb-2">Creator Profile</h4>
            <p className="font-black uppercase truncate flex items-center gap-1">
              {tweet.author}
              {tweet.isVerified && <BadgeCheck className="text-[#FF5F15] w-4 h-4 flex-shrink-0" />}
            </p>
            <div className="mt-4 flex gap-2">
              <div className="flex-grow border-2 border-black py-2 text-center text-xs font-black uppercase hover:bg-black hover:text-white cursor-pointer transition-colors">Follow</div>
              <div className="flex-grow border-2 border-black py-2 text-center text-xs font-black uppercase bg-[#FF5F15] text-white cursor-pointer italic hover:bg-black transition-colors border-[#FF5F15] hover:border-black">Tip</div>
            </div>
          </div>
        </div>

        <div className="bg-black text-white p-6 border-t-4 border-black mt-auto">
          <p className="text-[10px] font-bold uppercase tracking-widest opacity-50">Current Session</p>
          <p className="text-3xl font-mono font-black text-[#FF5F15]">{sessionCost.toFixed(6)} APT</p>
          <p className="text-[10px] uppercase mt-2 italic border-t border-white/20 pt-2">Total Debited Real-Time</p>
        </div>
      </div>
    </div>
  );
}
