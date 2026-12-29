'use client'

import Image from 'next/image'
import { Reveal } from './reveal'
import { useEffect, useState } from 'react'

export function About() {
  const [copy, setCopy] = useState<Record<string, string>>({})
  useEffect(() => {
    fetch('/api/home-content', { cache: 'no-store' })
      .then((response) => response.json())
      .then((data) => setCopy(Object.fromEntries((data.content || []).filter((item: { content_key: string; value?: string }) => item.value).map((item: { content_key: string; value: string }) => [item.content_key, item.value]))))
      .catch(() => {})
  }, [])
  return (
    <section id="about" aria-labelledby="about-heading" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_0.95fr] lg:gap-16">
        <Reveal>
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9d7210]">About Sage Publishers</p>
            <h2 id="about-heading" className="mt-4 text-[clamp(2.2rem,4vw,3.4rem)] font-extrabold leading-[1.07] tracking-[-0.045em] text-black">
              {copy.about_title || <>Little stories.<br /><span className="text-black">Big imagination.</span></>}
            </h2>
            <p className="mt-6 max-w-lg text-base leading-7 text-[#625d54] sm:text-[17px]">
              {copy.about_description || 'At Sage Publishers, we believe every child deserves a story worth remembering. We publish engaging, beautifully illustrated books that make reading enjoyable and help young readers discover new ideas, build confidence, and develop a lifelong love of books.'}
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="relative isolate mx-auto w-full max-w-xl overflow-hidden rounded-[24px] border border-[#28251e]/10 bg-[#29261f] text-[#fffdf6] shadow-[0_18px_45px_rgba(38,32,21,.12)]">
            <div className="relative aspect-[16/7] overflow-hidden bg-[#e8e0cc]">
              <Image src="/forest-nest-family.jpg" alt="An illustration from The Breeze of the Forest showing a bird family in their nest" fill sizes="(max-width: 1023px) 90vw, 550px" className="object-cover object-center" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#29261f] via-transparent to-transparent" />
            </div>
            <div className="relative -mt-3 px-6 pb-7 sm:px-8 sm:pb-9">
            <h3 className="font-serif text-2xl font-semibold leading-snug sm:text-[1.8rem]">
              Stories that stay with you.
            </h3>
            <p className="mt-3 text-[14px] leading-7 text-[#ede6d8]">
              Our books bring imagination and learning together through memorable characters, thoughtful storytelling, and illustrations that invite children to explore. Created for families, classrooms, and curious young minds, each story encourages kindness, courage, friendship, and the joy of discovering something new.
            </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
