module ace::payment_stream {
    use aptos_framework::coin;
    use aptos_framework::aptos_coin::AptosCoin;
    use std::signer;

    // Called every N seconds while viewer watches
    public entry fun tick_payment(
        viewer: &signer,
        creator_addr: address,
        video_id: u64,
        seconds_watched: u64,
        price_per_minute: u64
    ) {
        // Calculate micropayment in required octas format
        // debit amount = (price_per_minute / 60) * seconds_watched
        // Assume price_per_minute is given in octas.
        let debit_amount = (price_per_minute / 60) * seconds_watched;
        
        if (debit_amount > 0) {
            coin::transfer<AptosCoin>(viewer, creator_addr, debit_amount);
        }
    }
}
