import { useState } from 'react';
import { MapPin, X } from 'lucide-react';

export default function Navbar() {
  const [showNotice, setShowNotice] = useState(true);

  return (
    <header className="sticky top-0 z-50 w-full shadow-sm">
      {/* Main Burgundy-Pink Top Bar (No Burger Icon) */}
      <div className="bg-gradient-to-r from-[#6B103B] via-[#831548] to-[#9B1D55] text-white">
        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6"
        >
          <a href="/" className="flex items-center gap-2.5 leading-tight">
            <img
              src="/logo.svg"
              alt="Lucknow Escorts Logo"
              width="40"
              height="40"
              className="h-9 w-9 shrink-0 rounded-full shadow-sm sm:h-10 sm:w-10"
            />
            <div className="flex flex-col">
              <span className="text-base font-bold tracking-[0.12em] uppercase sm:text-lg">
                LUCKNOW ESCORTS
              </span>
              <span className="mt-0.5 inline-flex items-center gap-1 text-[10px] text-[#FFD7E8] sm:text-[11px]">
                <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>Trusted • Discreet • Lucknow</span>
              </span>
            </div>
          </a>

          <div className="flex items-center gap-4 sm:gap-6">
            <a
              href="#home"
              className="hidden text-xs font-medium tracking-wide text-white/90 transition-colors hover:text-white sm:inline"
            >
              Home
            </a>
            <a
              href="#profiles"
              className="rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-white/25"
            >
              Listings
            </a>
          </div>
        </nav>
      </div>

      {/* Dismissible Safety Notice Bar */}
      {showNotice && (
        <div className="relative bg-[#A81C5A] px-8 py-2 text-center text-[11px] leading-snug text-white sm:text-xs">
          <p className="mx-auto max-w-4xl font-medium">
            Important Notice: Your safety is our priority. Please verify
            details directly before making any payment.
          </p>
          <button
            type="button"
            onClick={() => setShowNotice(false)}
            aria-label="Dismiss notice"
            className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-white/80 transition-colors hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </header>
  );
}
