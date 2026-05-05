"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

/**
 * Sign-In With Aptos Flow (SIWA)
 * This component demonstrates the "Sign-In With Wallet to get a session" flow.
 * 
 * 1. User connects wallet (using @aptos-labs/wallet-adapter-react)
 * 2. We request a signature of a cryptographic nonce.
 * 3. We send the signature, public key, and payload to our backend.
 * 4. Backend verifies the signature against the public key.
 * 5. If valid, backend issues a JWT (Session Token).
 * 6. We save the JWT to local storage or global state and use it for shelbyService (Likes/Follows)
 *    to bypass wallet popup prompts for frictionless UX.
 */
export function SignMessageFlow() {
  const [loading, setLoading] = useState(false);
  const [sessionToken, setSessionToken] = useState<string | null>(null);

  // In a real app, this comes from useWallet():
  // const { account, signMessage } = useWallet();

  const handleSignIn = async () => {
    setLoading(true);
    try {
      // 1. Get Nonce from backend
      // const nonceRes = await fetch("/api/auth/nonce");
      // const { nonce } = await nonceRes.json();
      const mockNonce = "09x8f7s6d5f4";

      const messageToSign = `Welcome to Decentralized SocialFi!\n\nClick to sign in and accept the Terms of Service.\n\nThis request will not trigger a blockchain transaction or cost any gas fees.\n\nNonce: ${mockNonce}`;

      // 2. Request Signature
      /* 
      const response = await signMessage({
        message: messageToSign,
        nonce: mockNonce
      });
      const signature = response.signature; 
      */
      
      // Simulate signature
      const mockSignature = "0xS1gNatUrE...";
      const mockPublicKey = "0xPubL1cK3y...";
      const mockAddress = "0x89ab...45f1";

      toast.success("Message signed successfully (no gas used)");

      // 3. Verify on backend & get session token
      /*
      const verifyRes = await fetch("/api/auth/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          address: mockAddress,
          publicKey: mockPublicKey,
          signature: mockSignature,
          nonce: mockNonce
        })
      });
      const { token } = await verifyRes.json();
      */
      
      const sessionToken = "mock_jwt_token_for_shelby_network";
      setSessionToken(sessionToken);
      
      // Save to local storage for Shelby Service
      localStorage.setItem("socialfi_session", sessionToken);

      toast.success("Session activated! You can now Like/Follow gaslessly.");
      
    } catch (error: any) {
      toast.error(error.message || "Failed to sign message");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="border-4 border-black p-6 bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
      <h3 className="text-xl font-black uppercase tracking-tight mb-2">Gasless Engagement</h3>
      <p className="text-sm font-mono font-bold text-gray-600 mb-6 leading-relaxed">
        Sign a one-time gasless message to create a session token. Use this session to Like and Follow frictionlessly via the Shelby Network without wallet popups.
      </p>

      {sessionToken ? (
        <div className="bg-[#FF5F15]/10 border-2 border-[#FF5F15] p-4 flex flex-col gap-2">
          <p className="text-xs font-black uppercase tracking-widest text-[#FF5F15]">Active Session</p>
          <p className="text-[10px] font-mono font-bold text-black break-all">{sessionToken}</p>
        </div>
      ) : (
        <Button 
          onClick={handleSignIn}
          disabled={loading}
          className="w-full border-2 border-black bg-black text-[#FF5F15] hover:bg-[#FF5F15] hover:text-white uppercase font-black tracking-widest rounded-none shadow-[2px_2px_0px_0px_rgba(255,95,21,1)] transition-colors"
        >
          {loading ? "Signing..." : "Sign-In (Gasless)"}
        </Button>
      )}
    </div>
  );
}
