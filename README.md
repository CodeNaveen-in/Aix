# 🪪 Aix — Proof of Attendance via Aptos Blockchain

**Aix** is a decentralized application (dApp) that provides verifiable proof of attendance for events by minting unique NFTs on the Aptos blockchain. Each participant who registers for an event through Aix receives a personalized NFT that serves as a permanent, tamper-proof record of their attendance.

---

## 🚀 Features

- ✅ **Blockchain-backed Proof of Attendance**  
  Mint NFTs for each registered participant using Aptos blockchain.

- 🎟️ **Event Registration System**  
  Simple and secure registration flow for attendees.

- 🧾 **NFT Metadata Customization**  
  Include event details, participant info, and timestamps in each NFT.

- 🔐 **Decentralized and Verifiable**  
  All attendance records are stored immutably on-chain.

- 📱 **User-Friendly Interface**  
  Clean UI for organizers and attendees to interact with the app.

---

## 🛠️ Tech Stack

| Layer        | Technology         |
|--------------|--------------------|
| Frontend     | React / Next.js    |
| Backend      | Node.js / Express  |
| Blockchain   | Aptos              |
| Wallet       | Martian / Petra    |
| Storage      | IPFS (for metadata)|

---

## 🧑‍💻 Getting Started

### Prerequisites

- Node.js ≥ 18
- Aptos CLI
- Wallet extension (Martian or Petra)

### Installation

```bash
git clone https://github.com/yourusername/aix.git
cd aix
npm install
```

### Environment Setup

Create a `.env` file and configure:

```env
APTOS_NODE_URL=https://fullnode.mainnet.aptoslabs.com/v1
CONTRACT_ADDRESS=your_contract_address
IPFS_API_KEY=your_ipfs_key
```

### Run Locally

```bash
npm run dev
```

---

## 🧬 How It Works

1. **Event Organizer** creates an event via Aix dashboard.
2. **Participants** register using their Aptos wallet.
3. Upon registration, Aix mints a unique NFT to the participant’s wallet.
4. The NFT contains metadata such as event name, date, and participant ID.
5. All NFTs are stored on Aptos and can be viewed in the participant’s wallet.

---

## 🖼️ NFT Metadata Example

```json
{
  "name": "Aix Attendance Token",
  "description": "Proof of attendance for DevCon 2025",
  "image": "ipfs://Qm.../devcon2025.png",
  "attributes": [
    { "trait_type": "Event", "value": "DevCon 2025" },
    { "trait_type": "Date", "value": "2025-09-25" },
    { "trait_type": "Participant", "value": "0xabc123..." }
  ]
}
```

---

## 📦 Deployment

To deploy the smart contract:

```bash
aptos move publish --package-dir ./contracts
```

To deploy frontend:

```bash
npm run build
npm run start
```

---

## 🤝 Contributing

We welcome contributions! Please fork the repo, make changes, and submit a pull request.

---

## 📄 License

MIT License © 2025 Aix Team

---

Let me know if you'd like a version tailored for mobile, enterprise, or multi-chain support!
