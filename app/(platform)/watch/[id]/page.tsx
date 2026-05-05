import GlobalNav from "@/components/global-nav";
import WatchClient from "./watch-client";

export default async function WatchPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  // Simulated lookup
  const videoData = {
    id,
    title: "Aptos Move Contract Deep Dive",
    creator: "0x89ab...45f1",
    pricePerMin: 0.005,
    shelbyUrl: "https://vjs.zencdn.net/v/oceans.mp4", // Mock open-source video for demo
  };

  return (
    <>
      <GlobalNav />
      <main className="flex-1">
        <WatchClient video={videoData} />
      </main>
    </>
  );
}
