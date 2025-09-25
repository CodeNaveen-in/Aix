module 0xYourAddress::event_nft {
    use aptos_framework::token;

    public entry fun mint_event_nft(account: &signer, name: string, description: string, uri: string) {
        token::create_collection(
            account,
            "EventNFTs",
            "NFTs for registered event attendees",
            uri,
            1000,
            true,
            false,
            false
        );

        token::create_token(
            account,
            "EventNFTs",
            name,
            description,
            1,
            uri,
            account.address(),
            0,
            0,
            false,
            false,
            None
        );
    }
}
