export class PaymentStream {
  private interval: NodeJS.Timeout | null = null;
  private readonly TICK_INTERVAL = 10; // seconds

  start(tweetId: string, walletAddress: string, onStop?: (reason: string) => void) {
    if (this.interval) return;

    this.interval = setInterval(async () => {
      try {
        const result = await fetch('/api/stream/tick', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ tweetId, walletAddress, seconds: this.TICK_INTERVAL })
        });
        
        if (!result.ok) {
            this.stop();
            onStop?.('Payment tick failed or balance insufficient');
            return;
        }

        const data = await result.json();
        if (!data.success || data.newBalance <= 0) {
          this.stop();
          onStop?.('Insufficient balance');
        }
      } catch (err) {
        console.error("Tick error", err instanceof Error ? err.message : String(err));
        // Fault tolerant: retry next tick rather than immediate fail on network drop
      }
    }, this.TICK_INTERVAL * 1000);
  }

  stop() {
    if (this.interval) clearInterval(this.interval);
    this.interval = null;
    fetch('/api/stream/stop', { method: 'POST' }).catch(() => {});
  }
}
