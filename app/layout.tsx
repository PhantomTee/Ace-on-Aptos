import type {Metadata} from 'next';
import './globals.css';
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/sonner";

const spaceGrotesk = Space_Grotesk({subsets:['latin'],variable:'--font-sans'});
const jetbrains = JetBrains_Mono({subsets:['latin'],variable:'--font-mono'});

export const metadata: Metadata = {
  title: 'Ace - Built on Shelby Protocol',
  description: 'A Watch-to-Earn Decentralized Video Platform',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={cn("font-sans", spaceGrotesk.variable, jetbrains.variable)}>
      <body suppressHydrationWarning className="min-h-screen bg-white text-black antialiased flex flex-col border-[12px] border-black overflow-x-hidden">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
