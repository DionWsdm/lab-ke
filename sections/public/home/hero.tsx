import Link from "next/link";
import { ArrowDownRight, ArrowRight, BatteryCharging, CircuitBoard, SolarPanel, Zap } from "lucide-react";
import styles from "./hero.module.css";

export default function Hero()
{
    return (
        <section aria-labelledby="hero-title" className={`${styles.hero} relative mt-5 overflow-hidden rounded-3xl border border-[#8b1a1a]/10 sm:mt-8`}>
            <div aria-hidden="true" className={`${styles.grid} pointer-events-none absolute inset-0 -z-10`} />
            <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-0 -z-10 h-[600px] w-[600px] rounded-full bg-[#e8a48c]/15 blur-3xl" />

            <div className="grid items-center gap-2 px-6 pb-7 pt-10 sm:px-10 sm:pt-14 lg:min-h-[600px] lg:grid-cols-[1.15fr_1fr] lg:gap-0 lg:px-12 lg:py-14 xl:px-16">
                <div className="relative z-10 min-w-0">
                    <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#8b1a1a]/15 bg-white/70 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7d0000] sm:text-xs">
                        <Zap className="h-3.5 w-3.5" aria-hidden="true" /> Ideas into energy. Energy into impact.
                    </p>
                    <h1 id="hero-title" className="text-[clamp(2.15rem,5.3vw,4.7rem)] font-black leading-[1.04] tracking-[-0.055em] text-[#281b1a]">
                        Electric Energy<br />
                        <span className="text-[#970d1d]">Conversion</span><br />
                        Laboratory<span className="text-[#970d1d]">.</span>
                    </h1>
                    <p className="mt-6 max-w-md text-sm leading-7 text-[#725853] sm:text-base">
                        Advancing the way we generate, convert, and use electricity.
                        Discover the research and people shaping the future of power systems.
                    </p>
                    <div className="mt-8 flex flex-col gap-3 min-[400px]:flex-row">
                        <Link href="/our-works" className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-[#970d1d] px-5 text-sm font-semibold text-white shadow-[0_8px_24px_#970d1d24] transition hover:-translate-y-0.5 hover:bg-[#7d0000] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#970d1d] motion-reduce:transform-none">
                            Explore Research <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" aria-hidden="true" />
                        </Link>
                        <Link href="/training" className="inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-[#8b1a1a]/20 bg-white/60 px-5 text-sm font-semibold text-[#622b2b] transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#970d1d]">
                            Discover Training <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                    </div>
                    <Link href="/who-are-we" className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-[#725853] underline decoration-[#8b1a1a]/25 underline-offset-4 transition hover:text-[#970d1d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#970d1d]">Meet the people behind the power <ArrowRight className="h-3 w-3" aria-hidden="true" /></Link>
                </div>

                <div aria-hidden="true" className="pointer-events-none relative mx-auto -mb-2 mt-3 w-full max-w-[440px] lg:mb-0 lg:mt-0 lg:w-[115%] lg:max-w-none">
                    <svg viewBox="0 0 520 520" fill="none" className={`${styles.art} mx-auto h-auto w-full max-w-[300px] sm:max-w-[380px] lg:max-w-none`}>
                        <defs>
                            <radialGradient id="hero-energy-halo"><stop stopColor="#C74B43" stopOpacity="0.2" /><stop offset="1" stopColor="#C74B43" stopOpacity="0" /></radialGradient>
                            <linearGradient id="hero-core" x1="190" y1="185" x2="330" y2="330" gradientUnits="userSpaceOnUse"><stop stopColor="white" stopOpacity="0.95" /><stop offset="1" stopColor="#F3D7D0" stopOpacity="0.5" /></linearGradient>
                            <linearGradient id="hero-trace" x1="60" y1="80" x2="460" y2="440" gradientUnits="userSpaceOnUse"><stop stopColor="#B44B4B" stopOpacity="0.12" /><stop offset="0.5" stopColor="#A90000" stopOpacity="0.6" /><stop offset="1" stopColor="#B44B4B" stopOpacity="0.12" /></linearGradient>
                        </defs>
                        <circle cx="260" cy="260" r="250" fill="url(#hero-energy-halo)" />
                        <g stroke="url(#hero-trace)" strokeWidth="1.2">
                            <path d="M0 150H80L145 215H205M520 115H419L334 200H312M15 378H110L202 286M520 390H412L316 294M260 0V105L290 135V192M260 520V410L230 380V324" />
                            <path d="M20 225H95L140 270H195M500 278H420L365 223H324M85 50V95L192 202M445 480V400L330 285" strokeOpacity="0.4" />
                            <circle cx="260" cy="260" r="190" strokeDasharray="3 9" />
                            <circle cx="260" cy="260" r="150" strokeOpacity="0.35" />
                            <ellipse cx="260" cy="260" rx="218" ry="104" transform="rotate(-35 260 260)" />
                            <ellipse cx="260" cy="260" rx="218" ry="104" transform="rotate(35 260 260)" strokeOpacity="0.3" />
                        </g>
                        <g className={styles.current} stroke="#A90000" strokeOpacity="0.5" strokeWidth="2"><path d="M0 150H80L145 215H205M520 390H412L316 294M260 0V105L290 135V192" /></g>
                        <g className={styles.orbit}><circle cx="260" cy="260" r="190" stroke="#A90000" strokeOpacity="0.12" /><circle cx="260" cy="70" r="5" fill="#A90000" fillOpacity="0.7" /><circle cx="260" cy="450" r="3" fill="#A90000" fillOpacity="0.4" /></g>
                        <circle className={styles.core} cx="260" cy="260" r="90" fill="#C74B43" fillOpacity="0.08" />
                        <rect x="192" y="192" width="136" height="136" rx="35" fill="url(#hero-core)" stroke="white" strokeOpacity="0.9" transform="rotate(-10 260 260)" />
                        <rect x="202" y="202" width="116" height="116" rx="26" stroke="#A90000" strokeOpacity="0.12" transform="rotate(-10 260 260)" />
                        <path d="M270 218L232 268H259L249 304L289 253H262L270 218Z" fill="#970D1D" fillOpacity="0.85" />
                        <g fill="#FFF9F6" stroke="#D8AAA4"><circle cx="80" cy="150" r="5" /><circle cx="419" cy="115" r="5" /><circle cx="412" cy="390" r="5" /><circle cx="110" cy="378" r="5" /></g>
                        <g stroke="#A90000" strokeOpacity="0.4" strokeWidth="1.2"><path d="M48 340V326H98V340M60 326V320H86V326M55 332H91M73 326V340" /><path d="M406 191L413 177L426 198L439 170L448 191" /></g>
                    </svg>
                    <p className="-mt-4 text-center text-[9px] font-semibold uppercase tracking-[0.3em] text-[#906F6A] sm:text-[10px]">The possibilities are electric.</p>
                </div>
            </div>

            <div className="relative grid grid-cols-1 gap-3 border-t border-[#8b1a1a]/10 bg-white/35 px-6 py-5 text-xs font-medium text-[#725853] sm:grid-cols-3 sm:px-10 lg:px-12 xl:px-16">
                {[{ icon: CircuitBoard, text: "Power Electronics" }, { icon: SolarPanel, text: "Renewable Energy" }, { icon: BatteryCharging, text: "Energy Conversion" }].map(({ icon: Icon, text }) => <span key={text} className="flex items-center gap-2.5"><Icon className="h-4 w-4 text-[#970d1d]" aria-hidden="true" />{text}</span>)}
            </div>
        </section>
    );
}
