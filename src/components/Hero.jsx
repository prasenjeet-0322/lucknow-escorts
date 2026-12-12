import { useState, useEffect } from 'react';
import {
  ChevronRight,
  Search,
  ShieldCheck,
  Banknote,
  MapPin,
  ArrowDown,
  Phone,
  MessageCircle,
  CheckCircle2,
  ArrowLeft,
} from 'lucide-react';

export default function Hero({
  searchQuery,
  onSearchChange,
  activeArea,
  onNavigate,
}) {
  const [expanded, setExpanded] = useState(false);
  const [loadVideos, setLoadVideos] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoadVideos(true), 150);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const el = document.getElementById('profiles');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleLink = (e, path) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  return (
    <section id="home" className="bg-white pt-4 pb-4 sm:pt-6 sm:pb-6">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs text-[#6B5B63]"
        >
          <a
            href="/"
            onClick={(e) => handleLink(e, '/')}
            className="hover:text-[#9B1D55]"
          >
            Home
          </a>
          <ChevronRight className="h-3.5 w-3.5 text-[#A798A0]" />
          <a
            href="/"
            onClick={(e) => handleLink(e, '/')}
            className="hover:text-[#9B1D55]"
          >
            Call Girls
          </a>
          <ChevronRight className="h-3.5 w-3.5 text-[#A798A0]" />
          <span>Uttar Pradesh</span>
          <ChevronRight className="h-3.5 w-3.5 text-[#A798A0]" />
          <a
            href="/"
            onClick={(e) => handleLink(e, '/')}
            className={
              activeArea
                ? 'hover:text-[#9B1D55]'
                : 'rounded-full bg-[#FCE7F0] px-2.5 py-0.5 font-semibold text-[#9B1D55]'
            }
          >
            Lucknow
          </a>
          {activeArea && (
            <>
              <ChevronRight className="h-3.5 w-3.5 text-[#A798A0]" />
              <span className="rounded-full bg-[#FCE7F0] px-2.5 py-0.5 font-semibold text-[#9B1D55]">
                {activeArea.name}
              </span>
            </>
          )}
        </nav>

        {/* Pill Search Bar */}
        <form
          onSubmit={handleSubmit}
          className="mt-4 flex items-center rounded-full border border-[#E9D5DF] bg-white p-1.5 shadow-[0_4px_16px_rgba(155,29,85,0.06)] focus-within:border-[#9B1D55]"
        >
          <Search
            className="ml-3 h-4 w-4 shrink-0 text-[#8B7A82]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search Lucknow listings..."
            aria-label="Search Lucknow listings"
            className="w-full bg-transparent px-3 py-1.5 text-sm text-[#1A1518] placeholder-[#8B7A82] focus:outline-none"
          />
          <button
            type="submit"
            className="shrink-0 rounded-full bg-[#9B1D55] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#7D1443] sm:px-6 sm:text-sm"
          >
            Search
          </button>
        </form>

        {/* Dedicated Neighborhood Page Header OR Main Home First-Screen Showcase */}
        {activeArea ? (
          <div className="mt-5 rounded-2xl border border-[#EFE2E8] bg-[#FAF7F9] p-5 shadow-[0_4px_18px_rgba(155,29,85,0.07)] sm:p-6">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9B1D55] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>View All Lucknow Listings</span>
            </a>

            <h1 className="mt-3 text-2xl font-bold leading-snug text-[#9B1D55] sm:text-3xl">
              {activeArea.heading}
            </h1>
            <div className="mt-1.5 h-0.5 w-20 bg-[#9B1D55]" />

            <div className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-[#5A4E54]">
              {activeArea.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {activeArea.highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2 rounded-lg border border-[#EFE2E8] bg-white p-3 text-xs font-medium text-[#1A1518]"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9B1D55]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <a
                href="tel:+917579527834"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#9B1D55] py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#7D1443]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call</span>
              </a>

              <a
                href="https://wa.me/917579527834"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1B8A4B] py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#15733D]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        ) : (
          <>
            {/* First-Screen Showcase (from Client Wireframe) */}
            <div className="mt-5 rounded-2xl border border-[#EFE2E8] bg-[#FAF7F9] p-4 shadow-[0_4px_18px_rgba(155,29,85,0.07)] sm:p-6">
              <h1 className="text-center text-xl font-bold leading-snug text-[#9B1D55] sm:text-3xl">
                Searching a Trusted Site in Lucknow
              </h1>

              {/* Two Side-by-Side Live Videos (Instant Poster + Deferred Stream) */}
              <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-5">
                <a
                  href="#profiles"
                  className="group relative aspect-[3/4] overflow-hidden rounded-xl border border-[#E9D5DF] bg-[#FAF7F9] shadow-sm"
                >
                  <video
                    src={loadVideos ? '/videos/live-1.mp4' : undefined}
                    poster="/images/64404764_001_1fd2.jpg.webp"
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="none"
                    className="h-full w-full object-cover object-center"
                  />
                  <span className="absolute bottom-2 left-2 rounded-full bg-black/55 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-white backdrop-blur-sm sm:text-xs">
                    Live Photo
                  </span>
                </a>

                <a
                  href="#profiles"
                  className="group relative aspect-[3/4] overflow-hidden rounded-xl border border-[#E9D5DF] bg-[#FAF7F9] shadow-sm"
                >
                  <video
                    src={loadVideos ? '/videos/live-2.mp4' : undefined}
                    poster="/images/80788241_038_ce93.jpg.webp"
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="none"
                    className="h-full w-full object-cover object-center"
                  />
                  <span className="absolute bottom-2 left-2 rounded-full bg-black/55 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-white backdrop-blur-sm sm:text-xs">
                    Live Photo
                  </span>
                </a>
              </div>

              {/* 3 Key Highlights */}
              <div className="mt-4 space-y-2 rounded-xl border border-[#EFE2E8] bg-white p-3.5 text-xs font-semibold text-[#1A1518] sm:grid sm:grid-cols-3 sm:gap-3 sm:space-y-0 sm:p-4 sm:text-sm">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#9B1D55]" />
                  <span>100% Genuine Service</span>
                </div>
                <div className="flex items-center gap-2">
                  <Banknote className="h-4 w-4 shrink-0 text-[#9B1D55]" />
                  <span>Full Cash on Delivery</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0 text-[#9B1D55]" />
                  <span>All Lucknow City</span>
                </div>
              </div>

              {/* Contact Here Prompt + Call & WhatsApp Buttons */}
              <div className="mt-4">
                <p className="flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#9B1D55] sm:text-sm">
                  <span>Contact here</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </p>

                <div className="mt-2.5 grid grid-cols-2 gap-3">
                  <a
                    href="tel:+917579527834"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#9B1D55] py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#7D1443] sm:py-3 sm:text-sm"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Call</span>
                  </a>

                  <a
                    href="https://wa.me/917579527834"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1B8A4B] py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#15733D] sm:py-3 sm:text-sm"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Directory Heading & Intro */}
            <div className="mt-6">
              <h2 className="text-xl font-bold leading-snug text-[#9B1D55] sm:text-2xl">
                Call Girls &amp; Escorts in Lucknow, Uttar Pradesh
              </h2>
              <div className="mt-1.5 h-0.5 w-20 bg-[#9B1D55]" />

              <p className="mt-3 text-sm leading-relaxed text-[#5A4E54]">
                Explore independently managed adult companionship listings in{' '}
                <span className="font-semibold text-[#9B1D55]">
                  Gomti Nagar, Hazratganj, Indira Nagar, Vibhuti Khand
                </span>{' '}
                and{' '}
                <span className="font-semibold text-[#9B1D55]">Aliganj</span>.
                {expanded && (
                  <>
                    {' '}
                    Each profile displays transparent location, language, and
                    direct authorized Call and WhatsApp contact options so you
                    can connect discreetly at your convenience.
                  </>
                )}
              </p>

              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                className="mt-1.5 text-xs font-bold text-[#9B1D55] hover:underline"
              >
                {expanded ? 'Show less' : 'Read more'}
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
