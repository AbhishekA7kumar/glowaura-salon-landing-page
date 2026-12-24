import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  X,
} from 'lucide-react';
import { EXPERIENCE_REELS, type ExperienceReel } from '../data/salonData';

export default function ExperienceGallery() {
  const [selectedReel, setSelectedReel] = useState<ExperienceReel>(EXPERIENCE_REELS[0]);
  const [lightboxReel, setLightboxReel] = useState<ExperienceReel | null>(null);
  const [frameIndex, setFrameIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const markFailed = (src: string) => {
    setFailedImages((prev) => ({ ...prev, [src]: true }));
  };

  const openLightbox = (reel: ExperienceReel) => {
    setSelectedReel(reel);
    setLightboxReel(reel);
    setFrameIndex(0);
    setIsPlaying(true);
  };

  const closeLightbox = () => {
    setLightboxReel(null);
    setIsPlaying(false);
  };

  useEffect(() => {
    if (!lightboxReel) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') {
        setFrameIndex((prev) => (prev + 1) % lightboxReel.frames.length);
      }
      if (e.key === 'ArrowLeft') {
        setFrameIndex(
          (prev) => (prev - 1 + lightboxReel.frames.length) % lightboxReel.frames.length
        );
      }
      if (e.key === ' ') {
        e.preventDefault();
        setIsPlaying((prev) => !prev);
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxReel]);

  useEffect(() => {
    if (!lightboxReel || !isPlaying || lightboxReel.frames.length <= 1) return;
    const timer = window.setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % lightboxReel.frames.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [lightboxReel, isPlaying]);

  const activeFrame = lightboxReel?.frames[frameIndex];

  return (
    <section
      id="experience"
      className="bg-[#0E0D0C] py-20 text-[#FAF9F6] sm:py-24 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wider text-[#C9A46B]">
              Salon Experience &amp; Video Gallery
            </p>
            <h2 className="mt-2 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-tight text-[#FAF9F6] [text-wrap:balance]">
              Inside the <span className="italic font-medium text-[#C9A46B]">Atelier</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#C4BFB5]">
            Explore our calm interiors, precision hair artistry, restorative spa
            suites, and event styling reels before your visit.
          </p>
        </div>

        {/* Featured Preview Stage */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          <button
            type="button"
            onClick={() => openLightbox(selectedReel)}
            className="group relative aspect-[16/10] w-full overflow-hidden border border-white/10 bg-[#181614] text-left lg:col-span-8 lg:aspect-auto lg:min-h-[420px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A46B] cursor-pointer"
            aria-label={`Play reel: ${selectedReel.title}`}
          >
            {!failedImages[selectedReel.coverImage] ? (
              <img
                src={selectedReel.coverImage}
                alt={selectedReel.coverAlt}
                referrerPolicy="no-referrer"
                onError={() => markFailed(selectedReel.coverImage)}
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
            ) : (
              <div className="h-full w-full bg-gradient-to-br from-[#17261E] to-[#0E0D0C]" />
            )}

            <div
              className="absolute inset-0 bg-gradient-to-t from-[#0E0D0C]/90 via-[#0E0D0C]/30 to-transparent"
              aria-hidden="true"
            />

            {/* Play button */}
            <span className="absolute inset-0 flex items-center justify-center pb-14 sm:pb-0">
              <span className="flex h-13 w-13 sm:h-16 sm:w-16 items-center justify-center border border-[#C9A46B]/80 bg-[#0E0D0C]/75 text-[#C9A46B] backdrop-blur-sm transition-transform duration-200 group-hover:scale-110 group-hover:bg-[#C9A46B] group-hover:text-[#0E0D0C]">
                <Play className="ml-0.5 h-5 w-5 sm:h-6 sm:w-6 fill-current" aria-hidden="true" />
              </span>
            </span>

            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-8">
              <p className="text-xs text-[#C9A46B]">
                <span>{selectedReel.category}</span>
                <span className="mx-2" aria-hidden="true">
                  ·
                </span>
                <span className="tabular-nums">{selectedReel.duration} Reel</span>
              </p>
              <h3 className="mt-1 font-serif text-2xl font-semibold text-[#FAF9F6] sm:mt-1.5 sm:text-4xl">
                {selectedReel.title}
              </h3>
              <p className="mt-0.5 text-xs text-[#D8D3C9] sm:mt-1 sm:text-sm">
                {selectedReel.subtitle}
              </p>
            </div>
          </button>

          {/* Selectable Video Reel List */}
          <div className="flex flex-col divide-y divide-white/10 border border-white/10 bg-[#151311] lg:col-span-4">
            {EXPERIENCE_REELS.map((reel) => {
              const isSelected = reel.id === selectedReel.id;
              return (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => openLightbox(reel)}
                  onMouseEnter={() => setSelectedReel(reel)}
                  className={`flex flex-1 items-center gap-4 p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C9A46B] cursor-pointer ${
                    isSelected ? 'bg-[#1F1C18]' : 'hover:bg-[#1A1815]'
                  }`}
                >
                  <div className="relative h-18 w-24 shrink-0 overflow-hidden bg-[#0E0D0C]">
                    {!failedImages[reel.coverImage] ? (
                      <img
                        src={reel.coverImage}
                        alt={reel.coverAlt}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        onError={() => markFailed(reel.coverImage)}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="h-full w-full bg-[#17261E]" />
                    )}
                    <span
                      className="absolute inset-0 flex items-center justify-center bg-[#0E0D0C]/40"
                      aria-hidden="true"
                    >
                      <Play className="h-4 w-4 fill-[#FAF9F6] text-[#FAF9F6]" />
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-[#C9A46B] tabular-nums">
                      {reel.index} · {reel.duration}
                    </p>
                    <h3 className="mt-0.5 truncate font-serif text-xl font-semibold text-[#FAF9F6]">
                      {reel.title}
                    </h3>
                    <p className="mt-0.5 truncate text-xs text-[#B5AFA4]">
                      {reel.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Interactive Lightbox Reel Player */}
      {lightboxReel && activeFrame && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Salon reel viewer: ${lightboxReel.title}`}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#0E0D0C]/95 p-4 backdrop-blur-sm sm:p-6"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-4xl border border-white/15 bg-[#151311] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header bar */}
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
              <div className="min-w-0">
                <p className="text-xs text-[#C9A46B]">
                  {lightboxReel.category} · Frame {frameIndex + 1} of{' '}
                  {lightboxReel.frames.length}
                </p>
                <h3 className="truncate font-serif text-2xl font-semibold text-[#FAF9F6]">
                  {lightboxReel.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close reel viewer"
                className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/15 text-[#FAF9F6] transition-colors hover:border-[#C9A46B] hover:text-[#C9A46B] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Animated frame stage */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0E0D0C]">
              <img
                key={`${lightboxReel.id}-${frameIndex}`}
                src={activeFrame.image}
                alt={activeFrame.alt}
                referrerPolicy="no-referrer"
                className={`h-full w-full object-cover object-center ${
                  isPlaying ? 'animate-reel-zoom' : ''
                }`}
              />
              <div
                className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0E0D0C]/90 via-[#0E0D0C]/45 to-transparent p-6"
                aria-hidden="true"
              />
              <p className="absolute inset-x-0 bottom-4 px-6 text-sm text-[#FAF9F6] sm:text-base">
                {activeFrame.caption}
              </p>
            </div>

            {/* Playback Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 px-5 py-3.5">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsPlaying((prev) => !prev)}
                  className="inline-flex min-h-[40px] items-center gap-2 bg-[#C9A46B] px-4 py-2 text-xs font-semibold text-[#0E0D0C] hover:bg-[#B89157] transition-colors cursor-pointer"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Pause Reel</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Play Reel</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setFrameIndex(
                      (prev) =>
                        (prev - 1 + lightboxReel.frames.length) %
                        lightboxReel.frames.length
                    )
                  }
                  aria-label="Previous scene"
                  className="flex h-10 w-10 items-center justify-center border border-white/15 text-[#FAF9F6] hover:border-[#C9A46B] hover:text-[#C9A46B] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setFrameIndex((prev) => (prev + 1) % lightboxReel.frames.length)
                  }
                  aria-label="Next scene"
                  className="flex h-10 w-10 items-center justify-center border border-white/15 text-[#FAF9F6] hover:border-[#C9A46B] hover:text-[#C9A46B] transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Scene selector dots */}
              <div className="flex items-center gap-2">
                {lightboxReel.frames.map((frame, idx) => (
                  <button
                    key={frame.caption}
                    type="button"
                    onClick={() => setFrameIndex(idx)}
                    aria-label={`View scene ${idx + 1}`}
                    className={`h-2 transition-all cursor-pointer ${
                      idx === frameIndex
                        ? 'w-8 bg-[#C9A46B]'
                        : 'w-2 bg-white/30 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
