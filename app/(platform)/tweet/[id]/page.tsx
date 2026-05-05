import GlobalNav from "@/components/global-nav";
import TweetClient from "./tweet-client";

export default async function TweetPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  // Simulated lookup
  const tweetData = {
    id,
    title: "Aptos Move Contract Deep Dive",
    author: "0x89ab...45f1",
    pricePerTip: 0.05,
    shelbyUrl: "https://vjs.zencdn.net/v/oceans.mp4", // Mock open-source video for demo
    isVerified: true,
  };

  return (
    <>
      <GlobalNav />
      <main className="flex-1">
        <TweetClient tweet={tweetData} />
      </main>
    </>
  );
}
