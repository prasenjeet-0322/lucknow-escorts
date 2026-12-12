import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { DEMO_PROFILES } from '../data/profiles';
import ProfileCard from './ProfileCard';

const PROFILES_PER_PAGE = 6;

export default function ProfileGrid({ searchQuery = '', activeArea = null }) {
  const [currentPage, setCurrentPage] = useState(1);

  const query = searchQuery.trim().toLowerCase();
  const baseProfiles = activeArea
    ? [
        ...DEMO_PROFILES.filter((p) =>
          p.location.toLowerCase().includes(activeArea.name.toLowerCase())
        ),
        ...DEMO_PROFILES.filter(
          (p) =>
            !p.location.toLowerCase().includes(activeArea.name.toLowerCase())
        ).slice(0, 4),
      ]
    : DEMO_PROFILES;

  const filteredProfiles = query
    ? baseProfiles.filter(
        (p) =>
          p.displayName.toLowerCase().includes(query) ||
          p.headline.toLowerCase().includes(query) ||
          p.location.toLowerCase().includes(query) ||
          p.introduction.toLowerCase().includes(query)
      )
    : baseProfiles;

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProfiles.length / PROFILES_PER_PAGE)
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, activeArea]);

  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * PROFILES_PER_PAGE;
  const visibleProfiles = filteredProfiles.slice(
    startIndex,
    startIndex + PROFILES_PER_PAGE
  );

  const goToPage = (page) => {
    const next = Math.max(1, Math.min(page, totalPages));
    setCurrentPage(next);
    const el = document.getElementById('profiles');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="profiles" className="bg-[#FAF7F9] py-5 sm:py-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Heading with Left Magenta Accent Bar */}
        <div className="border-l-4 border-[#9B1D55] pl-3">
          <h2 className="text-lg font-bold leading-snug text-[#9B1D55] sm:text-xl">
            {activeArea
              ? `Profiles near ${activeArea.name}, Lucknow`
              : 'Latest listing of Call Girls & Escorts in Lucknow'}
          </h2>
        </div>

        <p className="mt-1.5 text-xs text-[#6B5B63]">
          Last Updated: 09 Dec 2026
        </p>

        {/* Horizontal Listing Cards Feed */}
        {filteredProfiles.length === 0 ? (
          <div className="mt-6 rounded-xl border border-[#EFE2E8] bg-white p-8 text-center text-sm text-[#6B5B63]">
            No listings matched &ldquo;{searchQuery}&rdquo;. Try searching a
            Lucknow area like Gomti Nagar or Hazratganj.
          </div>
        ) : (
          <>
            <div className="mt-4 grid grid-cols-1 gap-3.5 lg:grid-cols-2 lg:gap-5">
              {visibleProfiles.map((profile, idx) => (
                <ProfileCard
                  key={profile.id}
                  profile={profile}
                  priority={idx < 2}
                />
              ))}
            </div>

            {/* Numbered Pagination */}
            {totalPages > 1 && (
              <nav
                aria-label="Listings Pagination"
                className="mt-7 flex items-center justify-center gap-2"
              >
                <button
                  type="button"
                  onClick={() => goToPage(safePage - 1)}
                  disabled={safePage === 1}
                  aria-label="Previous page"
                  className="inline-flex h-9 items-center gap-1 rounded-lg border border-[#E9D5DF] bg-white px-3 text-xs font-semibold text-[#9B1D55] transition-colors hover:bg-[#FCE7F0] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span className="hidden sm:inline">Prev</span>
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (pageNum) => {
                    const isActive = pageNum === safePage;
                    return (
                      <button
                        key={pageNum}
                        type="button"
                        onClick={() => goToPage(pageNum)}
                        aria-current={isActive ? 'page' : undefined}
                        className={`inline-flex h-9 w-9 items-center justify-center rounded-lg text-xs font-bold transition-colors ${
                          isActive
                            ? 'bg-[#9B1D55] text-white shadow-sm'
                            : 'border border-[#E9D5DF] bg-white text-[#5A4E54] hover:border-[#9B1D55] hover:text-[#9B1D55]'
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  }
                )}

                <button
                  type="button"
                  onClick={() => goToPage(safePage + 1)}
                  disabled={safePage === totalPages}
                  aria-label="Next page"
                  className="inline-flex h-9 items-center gap-1 rounded-lg border border-[#E9D5DF] bg-white px-3 text-xs font-semibold text-[#9B1D55] transition-colors hover:bg-[#FCE7F0] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <span className="hidden sm:inline">Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </nav>
            )}
          </>
        )}
      </div>
    </section>
  );
}
