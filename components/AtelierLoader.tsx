'use client'

import { useEffect, useState } from 'react'

const LOADING_NOTES = [
  'DRAPING UNISEX DRESS SILHOUETTES',
  'STITCHING ATELIER CREST & FORMS',
  'TAILORING BEYOND BOUNDARIES'
]

export function AtelierLoader({
  leaving = false,
  label
}: {
  leaving?: boolean
  label?: string
}) {
  const [noteIndex, setNoteIndex] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => {
      setNoteIndex(prev => (prev + 1) % LOADING_NOTES.length)
    }, 650)
    return () => window.clearInterval(id)
  }, [])

  const wordmark = ['A', 'U', 'R', 'E', 'L', 'L', 'E']

  return (
    <div
      className={`atelier-loader ${leaving ? 'is-leaving' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading Aurelle Unisex Atelier"
    >
      <div className="atelier-curtain atelier-curtain-left" />
      <div className="atelier-curtain atelier-curtain-right" />

      <div className="atelier-loader-core">
        {/* Combined Atelier Crest, Orbiting Ring & Unisex Dresses Stage */}
        <div className="atelier-dresses-stage" aria-hidden="true">
          <svg
            className="atelier-dresses-svg"
            viewBox="0 0 380 176"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Existing Orbiting Ring & Diamond Crest Framing Center Dress */}
            <g className="atelier-crest-backdrop">
              <circle
                className="atelier-ring-outer"
                cx="190"
                cy="88"
                r="66"
                stroke="rgba(196, 167, 125, 0.28)"
                strokeWidth="1"
                strokeDasharray="4 6"
              />
              <circle
                cx="190"
                cy="88"
                r="54"
                stroke="rgba(248, 246, 241, 0.08)"
                strokeWidth="0.9"
              />
              <polygon
                className="atelier-diamond-path"
                points="190,14 264,88 190,162 116,88"
                stroke="#c4a77d"
                strokeWidth="1.2"
              />
              {/* Subtle Stitched 'A' Monogram Crest Watermark */}
              <path
                className="atelier-monogram-path"
                d="M174 114 L190 66 L206 114 M179 98 H201"
                stroke="rgba(196, 167, 125, 0.24)"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle
                className="atelier-needle-spark-orbit"
                cx="190"
                cy="22"
                r="2.6"
                fill="#c4a77d"
              />
            </g>

            {/* Continuous Golden Thread Connecting the Three Unisex Silhouettes */}
            <path
              className="atelier-thread-wave"
              d="M14 138 Q 96 118 190 136 T 366 128"
              stroke="rgba(196, 167, 125, 0.52)"
              strokeWidth="1"
              strokeDasharray="4 4"
            />

            {/* 01: Left — Draped Unisex Kaftan Dress */}
            <g className="atelier-dress-item atelier-dress-left">
              <path
                className="atelier-dress-fill"
                d="M66 42 L54 46 L34 72 L46 80 L56 68 L50 134 Q68 140 86 134 L80 68 L90 80 L102 72 L82 46 L70 42 Q68 48 66 42 Z"
                fill="rgba(196, 167, 125, 0.09)"
              />
              <path
                className="atelier-dress-outline"
                d="M62 34 H74 M68 34 V40 M64 41 L48 46 L32 72 L45 81 L56 67 L50 134 Q68 140 86 134 L80 67 L91 81 L104 72 L88 46 L72 41 Q68 51 64 41 Z"
                stroke="#c4a77d"
                strokeWidth="1.35"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                className="atelier-dress-pleat"
                d="M68 53 V132 M61 78 L57 131 M75 78 L79 131"
                stroke="rgba(248, 246, 241, 0.36)"
                strokeWidth="0.9"
                strokeLinecap="round"
              />
            </g>

            {/* 02: Center Hero — Unisex Tailored Column Dress Inside Diamond Crest */}
            <g className="atelier-dress-item atelier-dress-center">
              <ellipse
                cx="190"
                cy="144"
                rx="32"
                ry="4"
                fill="rgba(196, 167, 125, 0.18)"
              />
              <path
                className="atelier-dress-fill"
                d="M180 34 L163 42 L157 76 L169 78 L172 62 L166 136 Q190 143 214 136 L208 62 L211 78 L223 76 L217 42 L200 34 L190 50 Z"
                fill="rgba(248, 246, 241, 0.1)"
              />
              <path
                className="atelier-dress-outline hero-dress"
                d="M182 24 H198 M190 24 V32 M180 34 L163 42 L156 76 L169 78 L172 60 L165 136 Q190 144 215 136 L208 60 L211 78 L224 76 L217 42 L200 34 M180 34 L190 53 L200 34"
                stroke="#f8f6f1"
                strokeWidth="1.65"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                className="atelier-dress-pleat"
                d="M172 72 Q190 77 208 72 M185 75 L180 135 M195 75 L200 135 M190 55 V137"
                stroke="#c4a77d"
                strokeWidth="1.05"
                strokeLinecap="round"
              />
              <circle
                className="atelier-needle-spark"
                cx="190"
                cy="24"
                r="2.4"
                fill="#c4a77d"
              />
            </g>

            {/* 03: Right — Unisex Oversized Shirt-Dress */}
            <g className="atelier-dress-item atelier-dress-right">
              <path
                className="atelier-dress-fill"
                d="M304 41 L288 47 L276 76 L287 81 L294 66 L288 132 Q312 139 336 132 L330 66 L337 81 L348 76 L336 47 L320 41 L312 52 Z"
                fill="rgba(196, 167, 125, 0.09)"
              />
              <path
                className="atelier-dress-outline"
                d="M306 34 H318 M312 34 V40 M304 41 L288 47 L276 76 L287 81 L294 66 L288 132 Q312 139 336 132 L330 66 L337 81 L348 76 L336 47 L320 41 M304 41 L312 53 L320 41"
                stroke="#c4a77d"
                strokeWidth="1.35"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                className="atelier-dress-pleat"
                d="M293 77 H331 M312 54 V133 M302 82 L299 130 M322 82 L325 130"
                stroke="rgba(248, 246, 241, 0.36)"
                strokeWidth="0.9"
                strokeLinecap="round"
              />
            </g>
          </svg>
        </div>

        {/* Staggered Letter Reveal */}
        <div className="atelier-wordmark" aria-label="AURELLE">
          {wordmark.map((char, idx) => (
            <span
              key={char + idx}
              className="atelier-letter"
              style={{ animationDelay: `${idx * 65}ms` }}
            >
              {char}
            </span>
          ))}
          <span className="atelier-reg" style={{ animationDelay: '480ms' }}>
            ®
          </span>
        </div>

        <p className="atelier-tagline">
          {label || LOADING_NOTES[noteIndex]}
        </p>

        {/* Woven Loom Progress Thread */}
        <div className="atelier-loom-track" aria-hidden="true">
          <div className="atelier-loom-thread" />
        </div>
      </div>
    </div>
  )
}
