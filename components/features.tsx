'use client'

import { motion } from 'motion/react'
import { Reveal } from './reveal'

const features = [
  { title: 'Bravery', text: 'Characters face their fears and discover the confidence to move forward.' },
  { title: 'Kindness', text: 'Warm stories that encourage compassion, care and empathy.' },
  { title: 'Friendship', text: 'Meaningful tales about loyalty, trust and growing together.' },
  { title: 'Imagination', text: 'Vivid worlds that invite children to wonder, dream and create.' },
  { title: 'Educational Stories', text: 'Gentle, relatable lessons that help young readers learn through story.' },
  { title: 'Coloring Activities', text: 'Illustrations children can enjoy creatively with adult supervision.' },
  { title: 'Bedtime Reading', text: 'Calm, engaging stories made for peaceful family reading at night.' },
  { title: 'Family Bonding', text: 'Shared reading moments that bring parents and children closer.' },
]

export function Features() {
  return (
    <section id="features" className="relative overflow-hidden bg-white py-16 text-black sm:py-20 lg:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#fbfaf7] to-white" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="font-[cursive] text-2xl font-bold normal-case tracking-normal text-[#D4A017] sm:text-3xl">Why It Matters</span>
            <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight tracking-tight text-balance text-black sm:text-4xl lg:text-5xl">
              Stories that grow with your child
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-neutral-600">
              Thoughtful stories that entertain, inspire curiosity and introduce values children can carry into everyday life.
            </p>
          </div>
        </Reveal>

        <div className="mx-auto mt-12 grid max-w-6xl gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {features.map((feature, i) => {
            return (
              <Reveal key={feature.title} delay={(i % 4) * 0.06}>
                <motion.article
                  whileHover={{ y: -3 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                  className={`group relative isolate flex h-full min-h-[210px] flex-col overflow-hidden rounded-2xl p-6 transition-all duration-300 ${[1,3,4,6].includes(i) ? 'bg-[#2E2921] text-[#fffdf6]' : 'bg-[#f8f5eb] text-[#211e19]'}`}
                >
                  <span aria-hidden="true" className={`pointer-events-none absolute -right-12 -top-14 -z-10 h-32 w-32 rounded-full border-[18px] ${[1,3,4,6].includes(i) ? 'border-[#F4C542]/20' : 'border-[#F5DD82]/70'}`} />
                  <h3 className="font-serif text-xl font-semibold leading-snug tracking-tight">{feature.title}</h3>
                  <p className={`mt-2 text-sm leading-6 ${[1,3,4,6].includes(i) ? 'text-[#ede6d8]' : 'text-[#504b43]'}`}>{feature.text}</p>
                </motion.article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
