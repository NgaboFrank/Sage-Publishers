'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Poppins } from 'next/font/google'
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, X, Pause, Play, Volume2, VolumeX } from 'lucide-react'

const bannerFont = Poppins({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'], display: 'swap' })

const slides = [
  {
    title: 'The Breeze',
    accent: 'of the Forest',
    subtitle: 'Animal stories that children remember.',
    description: 'A beautifully illustrated collection of gentle adventures that encourage bravery, kindness, friendship and imagination, one story at a time.',
    image: '/book-cover.jpeg',
    alt: 'The Breeze of the Forest book cover',
    label: 'A Sage Publishers original',
  },
  {
    title: 'Animal Tales',
    accent: 'under a starry night sky',
    subtitle: 'Wild stories beneath a beautiful African sky.',
    description: 'A collection of animal tales filled with wonder, friendship and lessons for young readers, bringing the magic of the wild to every page.',
    image: '/animal-tales.webp',
    alt: 'Animal Tales under a starry night sky book cover',
    label: 'A Sage Publishers original',
  },
  {
    title: 'Contes d’animaux',
    accent: 'sous une nuit étoilée',
    subtitle: 'Des histoires sauvages sous un magnifique ciel africain.',
    description: 'Une collection de contes animaliers remplis de merveille, d’amitié et de leçons pour les jeunes lecteurs, avec la magie de la nature à chaque page.',
    image: '/animal-tales-fr.jpeg',
    alt: 'Couverture française de Contes d’animaux sous une nuit étoilée',
    label: 'Une création originale de Sage Publishers',
  },
]

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause()
      else if (!media.matches) video.play().catch(() => {})
    }, { threshold: 0.25 })
    observer.observe(video)
    return () => observer.disconnect()
  }, [])
  const [slideImages, setSlideImages] = useState<Record<string, string>>({})
  const [copy, setCopy] = useState<Record<string, string>>({})
  const [sampleOpen, setSampleOpen] = useState(false)
  const [pendingSample, setPendingSample] = useState<number | null>(null)

  useEffect(() => {
    fetch('/api/home-content', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        const map: Record<string, string> = {}
        const texts: Record<string, string> = {}
        for (const item of data.content || []) {
          if (item.image_url) map[item.content_key] = item.image_url
          if (item.value) texts[item.content_key] = item.value
        }
        setSlideImages(map)
        setCopy(texts)
      })
      .catch(() => {})
  }, [])

  useEffect(() => {
    if (!sampleOpen) return
    const onEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') setSampleOpen(false) }
    window.addEventListener('keydown', onEscape)
    return () => window.removeEventListener('keydown', onEscape)
  }, [sampleOpen])

  const imageKeys = ['home_slide_breeze', 'home_slide_animal_tales', 'home_slide_animal_tales_fr']

  return (
    <section id="top" aria-label="Featured books" className="bg-white pb-14 sm:pb-20">
      <div id="featured-books" className="mx-auto max-w-7xl scroll-mt-24 px-5 pt-28 sm:px-8 sm:pt-32">
        <div className="relative isolate mb-12 flex flex-col overflow-hidden rounded-2xl bg-[#2E2921] sm:relative sm:min-h-[600px] sm:items-start sm:justify-center sm:rounded-3xl sm:px-14 sm:py-20 lg:min-h-[680px] lg:px-20">
          <video ref={videoRef} src="/trailer.mp4" autoPlay={false} muted={muted} loop playsInline preload="auto" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} className="aspect-video w-full bg-black object-contain sm:absolute sm:inset-0 sm:-z-20 sm:h-full sm:object-cover" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 hidden sm:block bg-gradient-to-r from-black/90 via-black/65 to-black/25" />
          <div className="max-w-3xl px-5 pb-7 pt-5 sm:p-0">
            <h1 className={`${bannerFont.className} text-[clamp(2rem,6vw,5.5rem)] font-extrabold leading-[1.1] tracking-[-0.045em] !text-white`}>A new story<br /> <span className="sage-hero-accent">starts here.</span></h1>
            <p className={`${bannerFont.className} mt-6 max-w-xl text-base leading-relaxed !text-white/90 sm:text-lg`}>Discover beautifully illustrated books that spark imagination and make every reading moment special.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/new-books" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#F4C542] px-6 text-sm font-semibold text-[#211e19]">New Books <ArrowUpRight className="h-4 w-4" /></Link>
              <Link href="/gallery" className="inline-flex min-h-12 items-center rounded-full border border-white/40 bg-black/20 px-6 text-sm font-semibold !text-white">View Gallery</Link>
            </div>
          </div>
          <div className="flex justify-end gap-2 px-5 pb-5 sm:absolute sm:bottom-5 sm:right-5 sm:p-0">
            <button type="button" aria-label={playing ? 'Pause trailer' : 'Play trailer'} onClick={() => { const v = videoRef.current; if (v) { if (v.paused) v.play().catch(() => {}); else v.pause() } }} className="flex h-11 w-11 items-center justify-center rounded-full bg-black/70 !text-white">{playing ? <Pause size={18}/> : <Play size={18}/>}</button>
            <button type="button" aria-label={muted ? 'Unmute trailer' : 'Mute trailer'} onClick={() => { const v = videoRef.current; if(v) { v.muted = !v.muted; setMuted(v.muted) } }} className="flex h-11 w-11 items-center justify-center rounded-full bg-black/70 !text-white">{muted ? <VolumeX size={18}/> : <Volume2 size={18}/>}</button>
          </div>
        </div>
        <div id="our-books-list" className="mb-6 flex scroll-mt-28 justify-center sm:mb-8"><h2 className="inline-flex motion-safe:animate-[sageBadgePop_2.4s_ease-in-out_infinite] items-center gap-2 rounded-full border border-[#e5dfd2] bg-white px-6 py-3 text-base font-medium !text-[#211e19]"><span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#D4A017] motion-safe:animate-pulse" />Our Books</h2><style jsx global>{`#top h1 span.sage-hero-accent { color: #F4C542 !important; } @keyframes sageBadgePop { 0%, 100% { transform: scale(1); } 45% { transform: scale(1.08); } 65% { transform: scale(1); } }`}</style></div>
        <div className="sage-book-grid grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {slides.map((book, index) => (
            <article key={book.image} className={`sage-book-card flex min-w-0 flex-col overflow-hidden rounded-2xl ${index === 0 ? 'sage-book-forest' : index === 1 ? 'sage-book-night' : 'sage-book-french'}`}>
              <div className="sage-book-art relative aspect-square overflow-hidden">
                <Image src={slideImages[imageKeys[index]] || book.image} alt={book.alt} fill sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 300px" priority={index === 0} className="object-cover object-center" />
                {index === 0 && <button type="button" onClick={() => setSampleOpen(true)} aria-label="Read a sample of The Breeze of the Forest" className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-4 focus-visible:outline-offset-[-4px] focus-visible:outline-yellow-500" />}
              </div>
              <div className="sage-book-copy relative flex flex-1 flex-col px-4 pb-5 sm:px-5">
                <h3 className="text-[1.3rem] font-bold leading-tight tracking-tight text-white">{book.title} {book.accent}</h3>
                <p className="sage-book-subtitle mt-2 text-sm font-medium leading-5">{book.subtitle}</p>
                <p className="mt-3 text-[13px] leading-6">{index === 0 ? 'Meet Mani, a little bird with big questions and a brave heart. Discover how her forest adventure begins in a free sneak peek.' : index === 1 ? 'Step into a starry African night where wild animals and unforgettable adventures await. Discover the magic of these stories and explore the book today.' : 'Entrez dans une nuit africaine étoilée, où les animaux et leurs aventures éveillent la curiosité. Découvrez la magie de ces histoires et explorez le livre dès aujourd’hui.'}</p>
                <div className="mt-auto grid gap-2 pt-5">
                  <button type="button" onClick={() => index === 0 ? setSampleOpen(true) : setPendingSample(index)} className="inline-flex min-h-10 items-center justify-center rounded-full border border-white/50 px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400">Read a Sample</button>
                  <a href={`/payment?book=${encodeURIComponent(`${book.title} ${book.accent}`)}`} className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full bg-[#F4C542] px-3 py-2 text-sm font-semibold text-[#211e19] transition-colors hover:bg-[#E9B72D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400">Order the Book <ArrowUpRight className="h-4 w-4 shrink-0" /></a>
                </div>
              </div>
            </article>
          ))}
          <article className="sage-book-card sage-book-explore flex min-w-0 flex-col overflow-hidden rounded-2xl">
            <a href="/gallery" aria-label="Explore the Sage Publishers illustration gallery" className="sage-book-art relative grid aspect-square grid-rows-2 overflow-hidden focus-visible:outline-4 focus-visible:outline-offset-[-4px] focus-visible:outline-yellow-400">
              <div className="relative min-h-0 overflow-hidden bg-white">
                <Image src="/gallery/illustration-9.jpg" alt="Illustration of a shepherd with his flock" fill sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 300px" className="object-cover object-center" />
              </div>
              <div className="relative min-h-0 overflow-hidden bg-white">
                <Image src="/gallery/illustration-11.jpg" alt="Illustration of a shepherd and sheep near a tent" fill sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 300px" className="object-cover object-center" />
              </div>
            </a>
            <div className="sage-book-copy relative flex flex-1 flex-col px-4 pb-5 sm:px-5">
              <h3 className="text-[1.3rem] font-bold leading-tight tracking-tight text-white">Your next favorite story awaits</h3>
              <p className="mt-3 text-[13px] leading-6">Every book opens a new world. Explore our illustrated stories, meet unforgettable characters, and find a story to share together.</p>
              <div className="mt-auto pt-5">
                <a href="/gallery" className="sage-book-gallery-link inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-full bg-[#F4C542] px-3 py-2 text-sm font-semibold text-[#211e19] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400">Explore books <ArrowUpRight className="h-4 w-4 shrink-0" /></a>
              </div>
            </div>
          </article>
        </div>
        <style jsx global>{`
          #top .sage-book-card {
            background-color: var(--sage-book-tone);
            color: #fff;
            border: 1px solid rgba(34, 30, 22, .12);
          }
          .sage-book-forest { --sage-book-tone: #243b29; }
          .sage-book-night { --sage-book-tone: #42331c; }
          .sage-book-french { --sage-book-tone: #34382a; }
          .sage-book-explore { --sage-book-tone: #37312a; }
          #top .sage-book-art::after {
            content: '';
            position: absolute;
            inset: 0;
            background: linear-gradient(180deg, transparent 60%, var(--sage-book-tone) 100%);
            pointer-events: none;
          }
          #top .sage-book-copy { margin-top: -0.35rem; }
          #top .sage-book-card h3 { color: #fff !important; }
          #top .sage-book-card .sage-book-copy p { color: #f1ebdf !important; }
          #top .sage-book-card .sage-book-copy .sage-book-subtitle { color: #ffdf80 !important; }
          #top .sage-book-card a.sage-book-gallery-link { color: #211e19 !important; border-color: transparent !important; }
          #top .sage-book-card a.sage-book-gallery-link:hover { background-color: #e9b72d !important; }
        `}</style>
      </div>
        {pendingSample !== null && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) setPendingSample(null) }}>
            <div role="dialog" aria-modal="true" aria-labelledby="pending-sample-title" className="relative w-full max-w-md rounded-2xl bg-white p-7 shadow-2xl sm:p-9">
              <button type="button" onClick={() => setPendingSample(null)} aria-label="Close sample preview" className="absolute right-4 top-4 rounded-full p-2 text-black hover:bg-neutral-100"><X className="h-6 w-6" /></button>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B88400]">Book preview</p>
              <h2 id="pending-sample-title" className="mt-3 pr-8 font-serif text-2xl font-bold text-black">{slides[pendingSample].title} {slides[pendingSample].accent}</h2>
              <p className="mt-4 text-base leading-relaxed text-neutral-700">This book is available now. A reading excerpt can be added here once the sample text is provided.</p>
              <button type="button" onClick={() => setPendingSample(null)} className="mt-6 rounded-full bg-[#F4C542] px-6 py-3 text-sm font-semibold text-black">Close</button>
            </div>
          </div>
        )}
        {sampleOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) setSampleOpen(false) }}>
            <div role="dialog" aria-modal="true" aria-labelledby="sample-title" className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-10">
              <button type="button" onClick={() => setSampleOpen(false)} aria-label="Close book sample" className="absolute right-4 top-4 rounded-full p-2 text-black hover:bg-neutral-100"><X className="h-6 w-6" /></button>
              <p className="text-xs font-bold uppercase tracking-widest text-[#B88400]">A peek inside the book</p>
              <h2 id="sample-title" className="mt-3 pr-8 font-serif text-3xl font-bold text-black">The Breeze of the Forest</h2>
              <p className="mt-2 text-sm text-neutral-500">Sample story · Mani’s Family and Ntumi the Snake</p>
              <div className="mt-6 space-y-4 border-y border-neutral-200 py-6 font-serif text-lg leading-8 text-neutral-800">
                <h3 className="text-2xl font-semibold text-black">Mani’s Family and Ntumi the Snake</h3>
                <h4 className="text-xl font-semibold text-black">Mani, the Brave!</h4>
                <p>Every morning was busy in Mani’s family. Her mother and older siblings each had their daily responsibilities, but Mani was still too young to fly. She stayed behind to watch over their nest, wishing she could go with the others and discover the world beyond the branches.</p>
                <p>Mani lived with her mother, her sister Nini, and another sibling. Their feathers were bright blue, with a white stripe across their backs. Her father had been away for so long that Mani had never met him. Although she loved her family, there was something she found difficult to tell them.</p>
                <p>Each day, Mani was expected to walk to the river to bathe. Sometimes she told her mother she had already washed, even when she had not. Her mother could see the truth by looking at the white stripe on Mani’s back. After this happened several times, her mother began to question Mani even when she was telling the truth.</p>
                <p>Mani felt sad. She wanted her mother to trust her again, so she turned to Nini, her quiet but courageous older sister, for advice.</p>
                <p>“What can I do to make Mum trust me again?” Mani asked. Nini explained that honesty was important in both small and big things. She then asked Mani why she had been avoiding the river.</p>
                <p>At last, Mani admitted what was troubling her. The river was far away, and she could not yet fly. Walking there alone frightened her, especially when other young birds laughed at her for being unable to fly with them.</p>
                <p>Nini listened carefully. She reassured Mani that every bird had once needed to learn to fly, and that their mother had good reasons for encouraging them to walk. Nini also promised to accompany her little sister to the river so she would no longer have to face the journey alone.</p>
                <p>But Mani had another question: why did birds need strong legs when they were supposed to fly? Nini thought it was a wonderful question and suggested they ask their mother together.</p>
                <p>Their mother explained that birds needed strong legs to land safely on branches and nests, to take off, and to search for food. Mani began to understand that the walks she disliked were helping her grow stronger.</p>
                <p>Feeling braver, Mani told her mother why she had lied about bathing. Her mother was proud that she had finally spoken honestly and reminded her that she could always talk about her fears. Mani and Nini returned to their games feeling happy and relieved.</p>
                <h4 className="text-xl font-semibold text-black">The Beginning of Troubles</h4>
                <p>The next morning, Mani’s family rose early to sing with the other birds and gently wake the forest. The rainy season had returned after a long, hot drought, and the trees were becoming green again. Food was easier to find, and Mani’s feathers and wings were growing.</p>
                <p>One evening, Mani refused the fruit her mother brought because she wanted her favourite beetles instead. Nini helped her understand why different foods mattered for growing strong and healthy. Mani apologised, learning another important lesson from her family.</p>
                <p>Yet Mani’s greatest adventure was still ahead. One day, while her mother was away and Nini went exploring with a friend, dark clouds began gathering above the forest. Mani was alone in the nest, and the sound of distant thunder filled her with fear. Would she find the courage to face what came next?</p>
                <p className="text-sm italic text-neutral-500">Preview adapted from the opening chapters of the supplied manuscript. The full book continues the story of Mani and the animals of the forest.</p>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a href="/payment" className="inline-flex items-center gap-2 rounded-full bg-[#F4C542] px-6 py-3 text-sm font-bold text-black hover:bg-[#EABF32]">Order the Book <ArrowUpRight className="h-4 w-4" /></a>
                <button type="button" onClick={() => setSampleOpen(false)} className="rounded-full border border-neutral-300 px-6 py-3 text-sm font-semibold text-black">Close Preview</button>
              </div>
            </div>
          </div>
        )}
    </section>
  )
}
