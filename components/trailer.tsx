'use client'

import { motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { Reveal } from './reveal'

export function Trailer() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)

  // autoplay (muted) when the video scrolls into view, pause when out
  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {})
        } else {
          video.pause()
        }
      },
      { threshold: 0.5 },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  const togglePlay = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      video.play().catch(() => {})
    } else {
      video.pause()
    }
  }

  const toggleMute = () => {
    const video = videoRef.current
    if (!video) return
    video.muted = !video.muted
    setMuted(video.muted)
  }

  return (
    <section id="trailer" className="relative overflow-hidden bg-white py-14 text-[#211e19] md:py-20">
      <div className="relative mx-auto max-w-5xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#9d7210]">
              Watch the Trailer
            </span>
            <h2 className="mt-4 text-4xl font-extrabold leading-tight text-balance text-black sm:text-5xl tracking-[-0.045em]">
              See the magic in motion
            </h2>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div
            ref={containerRef}
            className="group relative mt-8 overflow-hidden rounded-[24px] border border-[#2c2a22] bg-black shadow-[0_15px_50px_rgba(25,27,20,.2)]"
          >
            <video
              ref={videoRef}
              className="aspect-video w-full bg-black object-contain"
              src="/trailer.mp4"
              poster="/book-cover.jpeg"
              muted={muted}
              loop
              playsInline
              preload="none"
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
            />

            {/* big center play button when paused */}
            {!playing && (
              <motion.button
                type="button"
                onClick={togglePlay}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Play trailer"
                className="absolute inset-0 z-10 m-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#F4C542] text-[#211e19] shadow-lg shadow-black/25"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full border border-white/15"
                />
                <Play className="relative ml-1 h-8 w-8 fill-current" />
              </motion.button>
            )}

            {/* controls */}
            <div className="absolute bottom-4 right-4 flex gap-2">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={playing ? 'Pause trailer' : 'Play trailer'}
                className="flex h-10 w-10 items-center justify-center rounded-full glass-dark text-cream transition-transform hover:scale-110"
              >
                {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current" />}
              </button>
              <button
                type="button"
                onClick={toggleMute}
                aria-label={muted ? 'Unmute trailer' : 'Mute trailer'}
                className="flex h-10 w-10 items-center justify-center rounded-full glass-dark text-cream transition-transform hover:scale-110"
              >
                {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
