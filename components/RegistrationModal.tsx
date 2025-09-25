import React, { useState, useEffect } from 'react';
import type { Event } from '../types';
import { CalendarIcon, CheckCircleIcon, LocationMarkerIcon, XIcon, WalletIcon, SendIcon } from './IconComponents';
import { GoogleGenAI } from "@google/genai";

interface RegistrationModalProps {
  event: Event;
  onClose: () => void;
}

const RegistrationModal: React.FC<RegistrationModalProps> = ({ event, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isMinting, setIsMinting] = useState(false);
  const [isTransferring, setIsTransferring] = useState(false);
  const [isTransferred, setIsTransferred] = useState(false);
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [nftImageUrl, setNftImageUrl] = useState<string | null>(null);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email) {
      console.log('Registration details:', { name, email, event: event.title });
      setIsSubmitted(true);
    }
  };

  const handleConnectWallet = async () => {
    setIsConnecting(true);
    await new Promise(resolve => setTimeout(resolve, 1500)); 
    
    const fakeAddress = `0x${[...Array(40)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')}`;
    setWalletAddress(fakeAddress);
    setIsConnecting(false);

    setIsMinting(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateImages({
          model: 'imagen-4.0-generate-001',
          prompt: 'A unique, single pixel art flower on a clean white background. Make it colorful and simple, 8-bit style. The flower must be one of a kind.',
          config: {
            numberOfImages: 1,
            outputMimeType: 'image/png',
          },
      });

      const base64ImageBytes = response.generatedImages[0].image.imageBytes;
      const imageUrl = `data:image/png;base64,${base64ImageBytes}`;
      setNftImageUrl(imageUrl);
    } catch (error) {
      console.error("Error generating NFT image:", error);
    } finally {
      setIsMinting(false);
    }
  };

  const handleTransferNft = async () => {
    setIsTransferring(true);
    // Simulate transfer delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsTransferring(false);
    setIsTransferred(true);
  };

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(onClose, 300);
  };
  
  const modalAnimation = isClosing ? 'opacity-0' : 'opacity-100';
  const panelAnimation = isClosing ? 'scale-95 opacity-0' : 'scale-100 opacity-100';

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm transition-opacity duration-300 ${modalAnimation}`}>
      <div className={`bg-white text-black rounded-2xl border-2 border-black shadow-2xl w-full max-w-lg overflow-hidden transform transition-all duration-300 ${panelAnimation}`}>
        <div className="p-8 relative">
          <button onClick={handleClose} className="absolute top-4 right-4 text-gray-400 hover:text-black transition-colors">
            <XIcon className="w-6 h-6" />
          </button>

          <h2 className="text-3xl font-display text-black mb-2">{event.title}</h2>
          <div className="flex items-center text-sm text-gray-600 mb-1">
            <CalendarIcon className="w-4 h-4 mr-2" />
            <span>{event.date}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600 mb-6">
            <LocationMarkerIcon className="w-4 h-4 mr-2" />
            <span>{event.location}</span>
          </div>
          
          {isSubmitted ? (
            <div className="text-center py-8">
              <CheckCircleIcon className="w-16 h-16 text-green-500 mx-auto mb-4"/>
              <h3 className="text-2xl font-bold mb-2">Registration Confirmed!</h3>
              <p className="text-gray-600 mb-6">Thank you, <span className="font-bold">{name}</span>. A confirmation has been sent to <span className="font-bold">{email}</span>.</p>
              
              <div className="bg-gray-100 p-6 rounded-lg border-2 border-gray-200 min-h-[220px] flex flex-col items-center justify-center">
                {nftImageUrl && walletAddress ? (
                  <div className="text-center w-full">
                    <h4 className="font-bold text-lg mb-2">Your Unique Ticket NFT!</h4>
                    <img src={nftImageUrl} alt="Your unique pixel flower NFT ticket" className="w-40 h-40 mx-auto rounded-lg border-2 border-gray-300 shadow-md object-cover" style={{ imageRendering: 'pixelated' }} />
                    <p className="text-gray-600 text-xs font-mono break-all mt-3">{`${walletAddress.substring(0, 6)}...${walletAddress.substring(walletAddress.length - 4)}`}</p>
                    
                    <div className="mt-4">
                        {isTransferred ? (
                            <div className="flex items-center justify-center text-green-600 font-bold py-3 px-4 rounded-lg bg-green-100 border-2 border-green-200">
                                <CheckCircleIcon className="w-6 h-6 mr-2"/>
                                Successfully Transferred!
                            </div>
                        ) : (
                            <button
                                onClick={handleTransferNft}
                                disabled={isTransferring}
                                className="w-full flex items-center justify-center bg-black text-white font-display text-lg py-3 px-4 rounded-lg hover:bg-gradient-to-r from-yellow-400 to-amber-500 hover:text-black focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-amber-500 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isTransferring ? (
                                    <>
                                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        TRANSFERRING...
                                    </>
                                ) : (
                                    <>
                                        <SendIcon className="w-6 h-6 mr-2" />
                                        TRANSFER TO WALLET
                                    </>
                                )}
                            </button>
                        )}
                    </div>

                  </div>
                ) : isConnecting || isMinting ? (
                  <div className="text-center">
                    <svg className="animate-spin h-10 w-10 text-black mx-auto mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <h4 className="font-bold text-lg">{isConnecting ? 'Connecting Wallet...' : 'Minting your NFT...'}</h4>
                    <p className="text-gray-600 text-sm">Please wait a moment.</p>
                  </div>
                ) : (
                  <div>
                    <h4 className="font-bold text-lg mb-2">Get Your Ticket NFT</h4>
                    <p className="text-gray-600 text-sm mb-4">Connect your wallet to mint your exclusive event ticket as an NFT.</p>
                    <button
                      onClick={handleConnectWallet}
                      className="w-full flex items-center justify-center bg-black text-white font-display text-lg py-3 px-4 rounded-lg hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-black transition-all duration-300 transform hover:scale-105"
                    >
                      <WalletIcon className="w-6 h-6 mr-2" />
                      CONNECT WALLET
                    </button>
                  </div>
                )}
              </div>

              <button
                onClick={handleClose}
                className="mt-8 w-full bg-gradient-to-r from-yellow-400 to-amber-500 text-black font-display py-2 px-4 rounded-lg hover:from-yellow-500 hover:to-amber-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-amber-500 transition-all transform hover:scale-105"
              >
                CLOSE
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <p className="text-gray-600 mb-6">Please fill out the form below to secure your spot.</p>
              <div className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-gray-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full px-4 py-2 bg-gray-100 border-2 border-gray-300 rounded-md focus:ring-yellow-500 focus:border-yellow-500 transition"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full px-4 py-2 bg-gray-100 border-2 border-gray-300 rounded-md focus:ring-yellow-500 focus:border-yellow-500 transition"
                    placeholder="you@example.com"
                  />
                </div>
              </div>
              <div className="mt-8">
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-yellow-400 to-amber-500 text-black font-display text-lg py-3 px-4 rounded-lg hover:from-yellow-500 hover:to-amber-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-amber-500 transition-all duration-300 transform hover:scale-105"
                >
                  CONFIRM REGISTRATION
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default RegistrationModal;