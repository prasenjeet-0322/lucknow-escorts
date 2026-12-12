import { useState } from 'react';
import { Heart, Phone, MessageCircle } from 'lucide-react';

export default function ProfileCard({ profile, priority = false }) {
  const [liked, setLiked] = useState(false);
  const {
    headline,
    image,
    imageAlt,
    age,
    category,
    location,
    introduction,
    authorizedPhone,
    authorizedWhatsApp,
  } = profile;

  return (
    <article className="flex overflow-hidden rounded-xl border border-[#EFE2E8] bg-white shadow-[0_3px_14px_rgba(0,0,0,0.06)] transition-shadow duration-200 hover:shadow-[0_6px_22px_rgba(155,29,85,0.12)]">
      {/* Left: Portrait Image */}
      <div className="relative w-32 shrink-0 bg-[#FDF2F6] sm:w-44">
        <img
          src={image}
          alt={imageAlt}
          width="600"
          height="800"
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className="h-full min-h-[168px] w-full object-cover object-center"
        />

        {/* Favorite Heart Button */}
        <button
          type="button"
          onClick={() => setLiked((prev) => !prev)}
          aria-label={liked ? 'Remove from favorites' : 'Save to favorites'}
          className="absolute bottom-2 left-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm transition-colors hover:bg-black/65"
        >
          <Heart
            className={`h-3.5 w-3.5 ${
              liked ? 'fill-[#FF4D8D] text-[#FF4D8D]' : 'text-white'
            }`}
          />
        </button>
      </div>

      {/* Right: Listing Details & Action Buttons */}
      <div className="flex min-w-0 flex-1 flex-col justify-between p-3 sm:p-4">
        <div>
          <h3 className="line-clamp-2 text-sm font-bold leading-snug text-[#9B1D55] sm:text-base">
            {headline}
          </h3>

          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#5A4E54] sm:text-sm">
            {introduction}
          </p>

          <p className="mt-2 truncate text-[11px] font-medium text-[#9B1D55] sm:text-xs">
            <span>{age} Years</span>
            <span className="mx-1.5 text-[#C9B3BE]">|</span>
            <span>{category}</span>
            <span className="mx-1.5 text-[#C9B3BE]">|</span>
            <span>{location}</span>
          </p>
        </div>

        {/* WhatsApp (Green) + Call (Magenta/Pink) Buttons */}
        <div className="mt-3 grid grid-cols-2 gap-2">
          <a
            href={`https://wa.me/${authorizedWhatsApp}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`WhatsApp ${profile.displayName}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#1B8A4B] py-2 text-xs font-semibold text-white transition-colors hover:bg-[#15733D]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>

          <a
            href={`tel:${authorizedPhone}`}
            aria-label={`Call ${profile.displayName}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#9B1D55] py-2 text-xs font-semibold text-white transition-colors hover:bg-[#7D1443]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Call</span>
          </a>
        </div>
      </div>
    </article>
  );
}
