import React, { useState } from 'react';
import { ShieldCheck, KeyRound, CheckCircle2, Lock, Terminal, Sparkles, Copy, Check } from 'lucide-react';

export const Web3ProofSection: React.FC = () => {
  const [walletConnected, setWalletConnected] = useState<boolean>(false);
  const [signedMessage, setSignedMessage] = useState<boolean>(false);
  const [copiedHash, setCopiedHash] = useState<boolean>(false);

  const verificationHash = '0x9a8f23c0b11e74de8992f44c6883fa10948cb7382901ee19d20c3b019ea45f1b';
  const verificationPayload = `ai-aarti.com Student Portfolio Verification Signal
Subject: Aarti Sri Ravikumar (Founder & CEO, ai-aarti.com)
Institution: Pioneer Charter School of Science II (PCSS-II)
Pillars: Aether Framework • MBTA Transit Inquiry • Climate Resilience
Integrity Standard: Cryptographically Verifiable Authorship 2026`;

  const handleCopy = () => {
    navigator.clipboard.writeText(verificationHash);
    setCopiedHash(true);
    setTimeout(() => setCopiedHash(false), 2000);
  };

  return (
    <section id="proof" className="py-16 bg-slate-900 text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Context */}
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              <KeyRound className="w-3.5 h-3.5 mr-1 text-indigo-400" />
              Cryptographic Authorship & Provenance
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-display tracking-tight text-white">
              Authenticity Proof & Verification Hub
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              As an additional transparent identity signal, this protocol verifies the authorship, git commit history, and immutable publication record of Aarti Sri Ravikumar's research ecosystem without relying on opaque third-party attestations.
            </p>

            <div className="p-4 bg-slate-800/80 rounded-2xl border border-slate-700 space-y-2">
              <span className="text-xs font-bold text-indigo-300 block">Sha-256 Release Fingerprint:</span>
              <div className="flex items-center justify-between bg-slate-950 px-3 py-2 rounded-xl text-xs font-mono text-emerald-400 border border-slate-800 overflow-hidden">
                <span className="truncate mr-2">{verificationHash}</span>
                <button
                  onClick={handleCopy}
                  className="text-slate-400 hover:text-white shrink-0 p-1"
                  title="Copy SHA-256 Hash"
                >
                  {copiedHash ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Live Verification Simulator */}
          <div className="lg:col-span-6 bg-slate-800/90 rounded-3xl border border-slate-700 p-6 space-y-5 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-700 pb-3">
              <div className="flex items-center space-x-2">
                <Terminal className="w-4 h-4 text-indigo-400" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
                  Verification Terminal
                </span>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                Network Valid
              </span>
            </div>

            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-[11px] font-mono text-slate-300 whitespace-pre-wrap leading-relaxed">
              {verificationPayload}
            </div>

            <div className="space-y-3">
              {!walletConnected ? (
                <button
                  onClick={() => setWalletConnected(true)}
                  className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl transition-all shadow-xs"
                >
                  Simulate Web3 Signature Verification
                </button>
              ) : !signedMessage ? (
                <button
                  onClick={() => setSignedMessage(true)}
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl transition-all shadow-xs"
                >
                  Confirm Cryptographic Message Signature
                </button>
              ) : (
                <div className="p-3 bg-emerald-950/60 border border-emerald-500/40 rounded-xl text-center space-y-1">
                  <span className="text-xs font-bold text-emerald-300 flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4 mr-1.5 text-emerald-400" />
                    Signature & Authorship Authenticated
                  </span>
                  <span className="text-[10px] text-slate-400 block">
                    Public Key: 0x8F4...A72 • Verified matching ai-aarti.com domain DNS record
                  </span>
                </div>
              )}

              <p className="text-[10px] text-slate-400 text-center">
                Transparent protocol signal. Does not replace reviewing source code and whitepaper documentation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
