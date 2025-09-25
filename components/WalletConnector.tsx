import React, { useState, useEffect } from "react";

declare global {
  interface Window {
    aptos: any;
  }
}

export default function WalletConnector({ onConnect }: { onConnect: (address: string) => void }) {
  const [walletAddress, setWalletAddress] = useState<string>("");

  const connectWallet = async () => {
    try {
      const wallet = await window.aptos.connect();
      const address = wallet.address;
      setWalletAddress(address);
      onConnect(address);
    } catch (err) {
      console.error("Wallet connection failed", err);
    }
  };

  return (
    <div>
      {walletAddress ? (
        <p>Wallet: {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}</p>
      ) : (
        <button onClick={connectWallet}>Connect Wallet</button>
      )}
    </div>
  );
}
