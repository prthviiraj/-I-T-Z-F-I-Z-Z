import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const SERVICES = [
    { title: 'Brand Strategy', desc: 'Crafting unique narratives that define market presence.' },
    { title: 'Visual Identity', desc: 'Designing timeless aesthetic systems for modern brands.' },
    { title: 'Digital Products', desc: 'Building high-performance ecosystems for scale.' },
    { title: 'Motion Systems', desc: 'Creating emotive experiences through movement.' },
]

const WORK = [
    { year: '2024', title: 'AETHER SYSTEM', tag: 'Identity & Web', image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800' },
    { year: '2024', title: 'HYPER OBJECTS', tag: 'Mobile UX', image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800' },
    { year: '2023', title: 'KINETIC FORM', tag: 'Motion Design', image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800' },
]

export default function ContentSection() {
    const sectionRef = useRef(null)
    const headingRef = useRef(null)
    const serviceItemsRef = useRef([])
    const workItemsRef = useRef([])

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Heading Reveal
            gsap.fromTo(headingRef.current,
                { y: 60, opacity: 0 },
                {
                    y: 0, opacity: 1, duration: 1.2, ease: 'power4.out',
                    scrollTrigger: { trigger: headingRef.current, start: 'top 85%' }
                })

            // Services stagger
            gsap.fromTo(serviceItemsRef.current,
                { y: 30, opacity: 0 },
                {
                    y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
                    scrollTrigger: { trigger: serviceItemsRef.current[0], start: 'top 90%' }
                })

            // Work items reveal
            workItemsRef.current.forEach((el, i) => {
                if (!el) return
                gsap.fromTo(el,
                    { y: 60, opacity: 0 },
                    {
                        y: 0, opacity: 1, duration: 1, ease: 'power3.out',
                        scrollTrigger: { trigger: el, start: 'top 85%' }
                    })
            })
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section
            ref={sectionRef}
            className="py-40 px-12 md:px-24"
            style={{ background: '#080808', position: 'relative' }}
        >
            {/* ── Services Section ──────────────────────────────────────────────── */}
            <div className="max-w-7xl mx-auto mb-52">
                <div className="flex flex-col md:flex-row gap-16 md:gap-32">
                    <div className="md:w-1/3">
                        <div className="flex items-center gap-4 mb-8">
                            <div style={{ width: 16, height: 16, border: '1px solid rgba(255,255,255,0.2)' }} />
                            <span className="text-[10px] font-bold tracking-[0.3em] text-white/40 uppercase">
                                What we do
                            </span>
                        </div>
                        <h2 ref={headingRef} className="text-4xl md:text-5xl font-light text-white leading-[1.1]">
                            Pushing the boundaries of <span className="text-white/30 italic">digital craft.</span>
                        </h2>
                    </div>

                    <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-12 md:gap-x-16 md:gap-y-24">
                        {SERVICES.map((service, i) => (
                            <div
                                key={service.title}
                                ref={el => serviceItemsRef.current[i] = el}
                                className="group"
                            >
                                <span className="text-[10px] font-medium text-white/20 mb-4 block">0{i + 1}</span>
                                <h3 className="text-lg font-medium text-white mb-3 group-hover:text-white/60 transition-colors">
                                    {service.title}
                                </h3>
                                <p className="text-xs text-white/40 leading-relaxed font-light">
                                    {service.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── Featured Work ─────────────────────────────────────────────────── */}
            <div className="max-w-7xl mx-auto">
                <div className="flex items-center justify-between mb-20">
                    <span className="text-[10px] font-bold tracking-[0.3em] text-white/40 uppercase">
                        Selected Projects
                    </span>
                    <button className="text-[10px] font-bold tracking-[0.2em] text-white/60 hover:text-white transition-colors border-b border-white/10 pb-1">
                        VIEW ALL WORK
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
                    {WORK.map((item, i) => (
                        <div
                            key={item.title}
                            ref={el => workItemsRef.current[i] = el}
                            className={`group flex flex-col ${i === 1 ? 'md:mt-32' : ''}`}
                        >
                            <div className="relative aspect-[4/5] overflow-hidden bg-white/5 mb-8">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            </div>
                            <div className="flex items-center justify-between px-2">
                                <div>
                                    <span className="text-[10px] font-medium text-white/20 uppercase tracking-widest mb-1 block">
                                        {item.tag}
                                    </span>
                                    <h4 className="text-2xl font-light text-white tracking-tight">
                                        {item.title}
                                    </h4>
                                </div>
                                <span className="text-[10px] font-medium text-white/40 tabular-nums">
                                    {item.year}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* ── Contact Section ───────────────────────────────────────────────── */}
            <div className="max-w-7xl mx-auto mt-60 mb-20 pb-20 border-t border-white/5 pt-32 text-center">
                <h3 className="text-5xl md:text-8xl font-thin text-white tracking-tighter mb-12">
                    Let's create <br /> the <span className="italic text-white/20">future.</span>
                </h3>
                <a
                    href="mailto:hello@itzfizz.com"
                    className="inline-block px-12 py-5 rounded-full border border-white/10 text-xs font-bold tracking-[0.3em] text-white hover:bg-white hover:text-black transition-all duration-500 uppercase"
                >
                    Get in touch
                </a>
            </div>
        </section>
    )
}

