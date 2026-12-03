import { useEffect, useRef, useState } from 'react';
import { Film, Pause, Play, Upload, Volume2, VolumeX } from 'lucide-react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { COFFEE_VIDEO_CONFIG } from '../data/realMedia';

export default function CoffeeVideoSection() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [videoSrc, setVideoSrc] = useState<string>(COFFEE_VIDEO_CONFIG.src);
  const [videoUnavailable, setVideoUnavailable] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(19.8);

  // Subtle 3D tilt on desktop hover
  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const rotateX = useSpring(rawTiltX, { stiffness: 160, damping: 24 });
  const rotateY = useSpring(rawTiltY, { stiffness: 160, damping: 24 });

  // Autoplay muted loop when section scrolls into view
  useEffect(() => {
    const el = sectionRef.current;
    const vid = videoRef.current;
    if (!el || !vid || videoUnavailable || prefersReducedMotion) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!videoRef.current) return;
        if (entry.isIntersecting) {
          videoRef.current
            .play()
            .then(() => setIsPlaying(true))
            .catch(() => setIsPlaying(false));
        } else {
          videoRef.current.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [videoSrc, videoUnavailable, prefersReducedMotion]);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid || videoUnavailable) return;
    if (vid.paused) {
      vid.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  const jumpToChapter = (time: number) => {
    const vid = videoRef.current;
    if (!vid || videoUnavailable) return;
    vid.currentTime = time;
    setCurrentTime(time);
    if (vid.paused) {
      vid.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const handleUploadVideo = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setVideoUnavailable(false);
    setVideoSrc(url);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse') return;
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawTiltX.set(-py * 3.5);
    rawTiltY.set(px * 3.5);
  };

  const handlePointerLeave = () => {
    rawTiltX.set(0);
    rawTiltY.set(0);
  };

  // Determine currently active chapter index
  const activeChapterIdx = COFFEE_VIDEO_CONFIG.chapters.reduce((active, ch, idx) => {
    return currentTime >= ch.time - 0.15 ? idx : active;
  }, 0);

  const progressPct = duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;

  return (
    <section
      ref={sectionRef}
      id="coffee-making"
      className="py-20 lg:py-28 bg-[#FFF8EC] text-[#30231C]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs sm:text-sm font-medium tracking-[0.14em] uppercase text-[#795548] mb-2">
              Inside The Espresso Bar
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#09274F] [text-wrap:balance]">
              The Art of COCOCHICO Coffee
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#30231C]/75 max-w-md">
            Fresh beans, precision grinding, espresso extraction, silky milk frothing, and iced
            coffee craft.
          </p>
        </div>

        <div className="perspective-1000">
          <motion.div
            ref={frameRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            style={
              prefersReducedMotion
                ? undefined
                : { rotateX, rotateY, transformStyle: 'preserve-3d' }
            }
            className="relative rounded-3xl overflow-hidden bg-[#09274F] shadow-[0_28px_64px_-18px_rgba(9,39,79,0.42)] border border-[#09274F]/15 aspect-[16/9] max-h-[600px] w-full will-change-transform"
          >
            {!videoUnavailable ? (
              <>
                <video
                  ref={videoRef}
                  key={videoSrc}
                  src={videoSrc}
                  poster={COFFEE_VIDEO_CONFIG.poster}
                  muted={isMuted}
                  loop
                  playsInline
                  preload="auto"
                  controls={false}
                  onError={() => setVideoUnavailable(true)}
                  onLoadedMetadata={(e) => {
                    const vid = e.currentTarget;
                    if (vid.duration && Number.isFinite(vid.duration)) {
                      setDuration(vid.duration);
                    }
                  }}
                  onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  className="w-full h-full object-cover"
                />

                {/* Warm dark scrim for editorial readability */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#09274F]/88 via-[#09274F]/20 to-[#09274F]/35 pointer-events-none"
                />

                {/* Top right discreet upload-own-video option */}
                <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="video/mp4,video/webm,video/*"
                    onChange={handleUploadVideo}
                    className="hidden"
                    aria-label="Preview custom coffee making video file"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    title="Load your own .mp4 clip"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#09274F]/75 border border-white/20 text-[#FFF8EC]/90 text-[11px] font-medium hover:bg-[#123B75] transition-colors cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5 text-[#D4AF68]" aria-hidden="true" />
                    <span className="hidden sm:inline">Swap Clip</span>
                  </button>
                </div>

                {/* Overlay Text, Progress & Controls */}
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 lg:p-10 flex flex-col gap-4">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div>
                      <p className="text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#D4AF68] mb-1.5">
                        COCOCHICO CAFÉ · {COFFEE_VIDEO_CONFIG.chapters[activeChapterIdx]?.label}
                      </p>
                      <h3 className="font-display text-xl sm:text-3xl lg:text-4xl font-semibold text-white tracking-wide uppercase">
                        {COFFEE_VIDEO_CONFIG.overlayHeadline}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      <button
                        type="button"
                        onClick={togglePlay}
                        aria-label={isPlaying ? 'Pause video' : 'Play video'}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#FFF8EC] text-[#09274F] text-xs font-semibold hover:bg-white transition-colors cursor-pointer"
                      >
                        {isPlaying ? (
                          <>
                            <Pause className="w-4 h-4" aria-hidden="true" />
                            <span>Pause</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-4 h-4" aria-hidden="true" />
                            <span>Play Film</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={toggleMute}
                        aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                        className="w-10 h-10 rounded-lg bg-[#09274F]/85 border border-white/25 text-white hover:bg-[#123B75] flex items-center justify-center transition-colors cursor-pointer"
                      >
                        {isMuted ? (
                          <VolumeX className="w-4 h-4" />
                        ) : (
                          <Volume2 className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Slim Playback Progress Bar */}
                  <div
                    aria-hidden="true"
                    className="w-full h-1 rounded-full bg-white/20 overflow-hidden"
                  >
                    <div
                      className="h-full bg-[#D4AF68] transition-[width] duration-150"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>
              </>
            ) : (
              /* Fallback if user removes video */
              <div className="w-full h-full flex flex-col items-center justify-center p-6 sm:p-12 text-center bg-gradient-to-br from-[#071D3B] via-[#09274F] to-[#281C15] text-white relative">
                <div className="relative z-10 max-w-2xl flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-white/10 border border-[#D4AF68]/45 flex items-center justify-center mb-4">
                    <Film className="w-6 h-6 text-[#D4AF68]" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl sm:text-4xl font-semibold text-white uppercase tracking-wide">
                    {COFFEE_VIDEO_CONFIG.overlayHeadline}
                  </h3>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="video/mp4,video/webm,video/*"
                    onChange={handleUploadVideo}
                    className="hidden"
                    aria-label="Preview local coffee making video file"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#FFF8EC] text-[#09274F] text-xs sm:text-sm font-semibold hover:bg-white transition-colors cursor-pointer"
                  >
                    <Upload className="w-4 h-4 text-[#123B75]" aria-hidden="true" />
                    <span>Load Coffee Video (.mp4)</span>
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* Interactive Coffee-Making Stage Selector Tabs below frame */}
        {!videoUnavailable && (
          <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {COFFEE_VIDEO_CONFIG.chapters.map((chapter, idx) => {
              const isActive = idx === activeChapterIdx;
              return (
                <button
                  key={chapter.label}
                  type="button"
                  onClick={() => jumpToChapter(chapter.time)}
                  className={`px-3 py-2.5 rounded-xl text-left text-xs font-medium transition-colors border cursor-pointer ${
                    isActive
                      ? 'bg-[#09274F] text-[#FFF8EC] border-[#09274F]'
                      : 'bg-[#F5EFE3] text-[#30231C]/80 border-[#09274F]/10 hover:border-[#123B75]/35 hover:text-[#09274F]'
                  }`}
                >
                  <span className="block truncate">{chapter.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
