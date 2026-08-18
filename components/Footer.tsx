"use client";

import React, { useState } from "react";
import { Send, CheckCircle, ShieldAlert } from "lucide-react";

export const Footer: React.FC = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail("");
        setSubscribed(false);
      }, 4000);
    }
  };

  return (
    <footer className="bg-gray-950 text-gray-400 border-t border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-iron-crimson flex items-center justify-center text-white font-black text-xs">
                PS
              </div>
              <span className="text-xl font-black tracking-tighter uppercase text-chalk-white">
                PRIMO STRENGTH
              </span>
            </div>
            <p className="text-xs text-gray-400 font-medium leading-relaxed">
              High-performance heavy athletics gear, biomechanical lift engineering, and elite strength athlete memberships.
            </p>
            <div className="text-[11px] text-gray-500 uppercase tracking-widest font-bold">
              © {new Date().getFullYear()} Primo Strength Inc. All rights reserved.
            </div>
          </div>

          {/* Column 2: Training Programs */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase tracking-widest text-chalk-white">
              Training Programs
            </h4>
            <ul className="space-y-2 text-xs font-bold uppercase tracking-wider">
              <li>
                <a href="#biomechanics" className="hover:text-iron-crimson transition-colors">
                  Apex Deadlift Series
                </a>
              </li>
              <li>
                <a href="#physics" className="hover:text-iron-crimson transition-colors">
                  Kinetic Power Hinge
                </a>
              </li>
              <li>
                <a href="#access-pass" className="hover:text-iron-crimson transition-colors">
                  Platform Mastery Vault
                </a>
              </li>
              <li>
                <a href="#biomechanics" className="hover:text-iron-crimson transition-colors">
                  Neuromuscular Activation
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Athlete Portal */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase tracking-widest text-chalk-white">
              Athlete Portal
            </h4>
            <ul className="space-y-2 text-xs font-bold uppercase tracking-wider">
              <li>
                <a href="#access-pass" className="hover:text-iron-crimson transition-colors">
                  Pass Authentication
                </a>
              </li>
              <li>
                <a href="#access-pass" className="hover:text-iron-crimson transition-colors">
                  VIP Event Access
                </a>
              </li>
              <li>
                <a href="#physics" className="hover:text-iron-crimson transition-colors">
                  Chalk & Gear Specifications
                </a>
              </li>
              <li>
                <a href="#access-pass" className="hover:text-iron-crimson transition-colors">
                  30-Day Guarantee Terms
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="space-y-4">
            <h4 className="text-xs font-black uppercase tracking-widest text-chalk-white">
              Join The Heavy Syndicate
            </h4>
            <p className="text-xs text-gray-400">
              Subscribe for exclusive athlete drop announcements, biomechanical research papers, and VIP access.
            </p>

            <form onSubmit={handleSubmit} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter athlete email..."
                  required
                  className="w-full bg-steel-dark border border-white/15 focus:border-iron-crimson text-chalk-white placeholder-gray-500 text-xs rounded-xl px-4 py-3 outline-none transition-all shadow-inner focus:ring-1 focus:ring-iron-crimson"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1.5 bottom-1.5 px-3 bg-iron-crimson hover:bg-red-600 text-white rounded-lg transition-all flex items-center justify-center"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>

              {subscribed && (
                <div className="flex items-center space-x-2 text-[11px] font-bold text-glow-amber">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>Welcome to the Syndicate! Check your inbox.</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </footer>
  );
};
