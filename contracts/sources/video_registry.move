module ace::video_registry {
    use std::string::String;
    use aptos_framework::account;
    use aptos_framework::event;

    struct VideoEntry has key, store {
        id: u64,
        creator: address,
        shelby_cid: String,       // Shelby content identifier
        price_per_minute: u64,    // In APT octas
        total_views: u64,
        total_earned: u64,
        is_active: bool,
    }

    struct VideoRegistry has key {
        videos: vector<VideoEntry>,
        next_id: u64,
    }

    public entry fun initialize(account: &signer) {
        let registry = VideoRegistry {
            videos: std::vector::empty(),
            next_id: 1,
        };
        move_to(account, registry);
    }

    public entry fun register_video(
        creator: &signer,
        shelby_cid: String,
        price_per_minute: u64
    ) acquires VideoRegistry {
        let registry_addr = @ace; // Assume registry is held at module address
        let registry = borrow_global_mut<VideoRegistry>(registry_addr);
        
        let id = registry.next_id;
        let new_video = VideoEntry {
            id,
            creator: std::signer::address_of(creator),
            shelby_cid,
            price_per_minute,
            total_views: 0,
            total_earned: 0,
            is_active: true,
        };
        
        std::vector::push_back(&mut registry.videos, new_video);
        registry.next_id = id + 1;
    }
}
