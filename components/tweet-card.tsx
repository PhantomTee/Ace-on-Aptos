import { Play, BadgeCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface TweetCardProps {
  id: string;
  title: string;
  author: string;
  pricePerTip: number;
  thumbnail: string;
  isVerified?: boolean;
}

export function TweetCard({ id, title, author, pricePerTip, thumbnail, isVerified }: TweetCardProps) {
  return (
    <Link href={`/tweet/${id}`} className="group flex flex-col h-full bg-white border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[8px_8px_0px_0px_rgba(255,95,21,1)] hover:-translate-y-1 transition-all">
      <div className="relative aspect-video bg-black overflow-hidden border-b-4 border-black">
        <Image 
          src={thumbnail || "https://picsum.photos/seed/ace/800/450"} 
          alt={title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500 grayscale group-hover:grayscale-0"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors z-10 flex items-center justify-center">
          <div className="w-16 h-16 border-4 border-white group-hover:border-[#FF5F15] bg-black/60 flex items-center justify-center text-white group-hover:text-[#FF5F15] backdrop-blur-sm transition-colors">
              <Play className="h-8 w-8 ml-1" fill="currentColor" />
          </div>
        </div>
        <div className="absolute top-0 right-0 bg-[#FF5F15] text-white px-3 py-1 font-bold font-mono text-[10px] uppercase border-l-4 border-b-4 border-black z-20">
          TIP {pricePerTip} APT
        </div>
      </div>
      <div className="p-5 flex-1 flex flex-col justify-between">
        <h3 className="font-black text-xl leading-none uppercase tracking-tight group-hover:text-[#FF5F15] transition-colors">{title}</h3>
        <p className="text-[10px] font-mono font-bold text-gray-500 mt-3 uppercase truncate italic flex items-center gap-1">
          {author}
          {isVerified && <BadgeCheck className="text-[#FF5F15] w-3 h-3 flex-shrink-0" />}
        </p>
      </div>
    </Link>
  );
}
