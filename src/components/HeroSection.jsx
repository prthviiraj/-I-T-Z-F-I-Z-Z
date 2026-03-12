import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Split headline into individual characters — spaces become non-breaking
const HEADLINE_RAW = 'W E L C O M E   I T Z F I Z Z'
const CHARS = HEADLINE_RAW.split('')

const STATS = [
    { value: '250+', label: 'Projects Delivered' },
    { value: '200+', label: 'Clients Worldwide' },
    { value: '5★', label: 'Average Rating' },
]

/* ─── Hero Section ───────────────────────────────────────────────────────── */
export default function HeroSection() {
    const sectionRef = useRef(null)
    const navRef = useRef(null)
    const headlineRef = useRef(null)
    const lettersRef = useRef([])
    const subtitleRef = useRef(null)
    const statsRef = useRef(null)
    const statItemsRef = useRef([])
    const scrollRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {

            /* ── 1. LOAD ANIMATION ─────────────────────────────────────────────── */
            const intro = gsap.timeline({ defaults: { ease: 'power4.out' } })

            // Nav
            intro.fromTo(navRef.current,
                { y: -24, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8 })

            // Headline letters — stagger upward reveal
            intro.fromTo(
                lettersRef.current.filter(Boolean),
                { y: 90, opacity: 0, rotateX: -45, transformOrigin: 'bottom center' },
                { y: 0, opacity: 1, rotateX: 0, duration: 1, stagger: 0.03 },
                '-=0.45'
            )

            // Subtitle
            intro.fromTo(subtitleRef.current,
                { y: 16, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6 },
                '-=0.4'
            )

            // Stats — sequential
            intro.fromTo(
                statItemsRef.current.filter(Boolean),
                { y: 32, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.65, stagger: 0.14 },
                '-=0.7'
            )

            // Scroll hint
            intro.fromTo(scrollRef.current,
                { opacity: 0 },
                { opacity: 1, duration: 0.6 },
                '-=0.3'
            )

            /* ── 2. SCROLL-DRIVEN TRANSFORMS ─────────────────────────────────────
                Headline: scale 1→0.9,  opacity 1→0.6
                Stats:    translateY 0→40px, opacity 1→0
            ────────────────────────────────────────────────────────────────────── */

            const st = {
                trigger: sectionRef.current,
                start: 'top top',
                end: 'bottom top',
                scrub: 1.4,
            }

            gsap.to(headlineRef.current, {
                scale: 0.9, opacity: 0.6, ease: 'none',
                scrollTrigger: { ...st, end: '65% top' },
            })

            gsap.to(statsRef.current, {
                y: 40, opacity: 0, ease: 'none',
                scrollTrigger: { ...st, end: '55% top' },
            })

        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section
            ref={sectionRef}
            className="relative flex flex-col"
            style={{ height: '100vh', minHeight: 680, background: '#080808', overflow: 'hidden' }}
        >
            {/* Ambient radial background */}
            <div
                className="pointer-events-none absolute"
                style={{
                    width: 900, height: 900, borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(255,255,255,0.018) 0%, transparent 65%)',
                    top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
                }}
            />

            {/* ── Navigation ──────────────────────────────────────────────────── */}
            <nav
                ref={navRef}
                className="relative z-20 flex items-center justify-between px-12 md:px-24 pt-16"
                style={{ opacity: 0 }}
            >
                <span
                    className="text-white font-black text-xl"
                    style={{ letterSpacing: '0.18em' }}
                >
                    ITZFIZZ
                </span>

                <div className="hidden md:flex items-center gap-10">
                    {['Work', 'Services', 'About', 'Contact'].map((item) => (
                        <a
                            key={item}
                            href="#"
                            className="text-xs font-semibold text-white/35 hover:text-white/80 transition-colors duration-300"
                            style={{ letterSpacing: '0.16em' }}
                        >
                            {item.toUpperCase()}
                        </a>
                    ))}
                </div>

                <button
                    className="text-xs font-semibold px-6 py-2.5 rounded-full text-white/60 hover:text-black hover:bg-white transition-all duration-300"
                    style={{ letterSpacing: '0.14em', border: '1px solid rgba(255,255,255,0.18)' }}
                >
                    HIRE US
                </button>
            </nav>

            {/* ── Main content ────────────────────────────────────────────────── */}
            <div className="relative z-10 flex flex-col items-center justify-center flex-1 px-12 md:px-24 gap-6 md:gap-8">

                {/* Headline */}
                <div
                    ref={headlineRef}
                    className="flex flex-col items-center gap-3"
                    style={{ transformOrigin: 'center 60%', perspective: '1000px' }}
                >
                    {/* Character row */}
                    <div className="flex flex-wrap justify-center" style={{ gap: '0.08em' }} aria-label="Welcome ItzFizz">
                        {CHARS.map((ch, i) => (
                            <span
                                key={i}
                                ref={(el) => (lettersRef.current[i] = el)}
                                className="inline-block text-white"
                                style={{
                                    fontSize: 'clamp(1.4rem, 3.8vw, 4.6rem)',
                                    fontWeight: 200,
                                    letterSpacing: ch === ' ' ? '0.55em' : '0.06em',
                                    minWidth: ch === ' ' ? '0.55em' : 'auto',
                                    opacity: 0,
                                    transformOrigin: 'bottom center',
                                }}
                            >
                                {ch === ' ' ? '\u00A0' : ch}
                            </span>
                        ))}
                    </div>

                    {/* Subtitle */}
                    <p
                        ref={subtitleRef}
                        className="text-xs md:text-sm font-light"
                        style={{ color: 'rgba(255,255,255,0.26)', letterSpacing: '0.36em', opacity: 0 }}
                    >
                        DIGITAL CREATIVE STUDIO
                    </p>
                </div>

                {/* Stats */}
                <div
                    ref={statsRef}
                    className="flex items-start gap-10 md:gap-20"
                >
                    {STATS.map(({ value, label }, i) => (
                        <div
                            key={label}
                            ref={(el) => (statItemsRef.current[i] = el)}
                            className="flex flex-col items-center text-center"
                            style={{ opacity: 0 }}
                        >
                            <span
                                className="font-black text-white leading-none"
                                style={{ fontSize: 'clamp(1.8rem, 2.8vw, 2.8rem)', letterSpacing: '-0.02em' }}
                            >
                                {value}
                            </span>
                            <span
                                className="mt-1.5 text-xs font-medium uppercase"
                                style={{ color: 'rgba(255,255,255,0.3)', letterSpacing: '0.18em' }}
                            >
                                {label}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* ── Scroll hint ─────────────────────────────────────────────────── */}
            <div ref={scrollRef} className="relative z-10 flex justify-center pb-8" style={{ opacity: 0 }}>
                <div className="flex flex-col items-center gap-2">
                    <span className="text-xs font-medium" style={{ color: 'rgba(255,255,255,0.18)', letterSpacing: '0.24em' }}>
                        SCROLL
                    </span>
                    <div style={{ width: 1, height: 40, background: 'linear-gradient(to bottom, rgba(255,255,255,0.3), rgba(255,255,255,0))' }} />
                </div>
            </div>

            {/* Bottom fade */}
            <div
                className="absolute bottom-0 left-0 right-0 pointer-events-none"
                style={{ height: 120, background: 'linear-gradient(to top, #080808, transparent)' }}
            />
        </section>
    )
}
