'use client'

import { motion } from 'motion/react'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export function BackButton() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="mb-3"
    >
      <Link
        href="/"
        className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#e5dfd2] bg-white px-4 py-2 text-[#29261f] transition-colors hover:bg-[#faf7ef] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A017]"
      >
        <ArrowLeft className="w-4 h-4" />
        <span className="text-sm font-medium">Back to Home</span>
      </Link>
    </motion.div>
  )
}
