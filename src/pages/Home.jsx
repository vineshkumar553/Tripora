import Navbar from "../components/Navbar"

function Home() {
    return (
        <>
            <Navbar />

            <main>
                {/* Hero Section */}

                <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-[88px]">

                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{
                            backgroundImage: "url('/images/home/hero.jpg')"
                        }}
                    />

                    <div className="absolute inset-0 bg-black/40" />

                    <div className="page-container relative z-10 flex flex-col items-center text-center text-white">

                        <span className="mb-6 flex items-center gap-3 text-xs font-bold tracking-[5px] text-accent">
                            <span className="h-[7px] w-[7px] rounded-full bg-accent shadow-[0_0_12px_#C7F464]" />
                            EXPLORE BEYOND
                        </span>

                        <h1 className="max-w-4xl text-6xl leading-[1.05] md:text-8xl">
                            The world is yours
                            <br />
                            to discover
                        </h1>

                        <p className="mt-7 max-w-lg text-sm leading-7 text-white/80 md:text-base">
                            Discover extraordinary destinations and
                            experience the beauty of travelling beyond
                            the ordinary.
                        </p>

                        <a
                            href="#explore"
                            className="group mt-9 inline-flex items-center gap-5 rounded-full border border-accent bg-accent px-8 py-4 text-sm font-extrabold text-text transition-all duration-300 hover:-translate-y-1 hover:border-accent-dark hover:bg-accent-dark"
                        >
                            <span>Explore Destinations</span>
                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-text text-lg text-accent transition-transform duration-300 group-hover:translate-x-1">
                                ↗
                            </span>
                        </a>

                    </div>

                    <div className="absolute bottom-8 left-0 right-0 z-10">
                        <div className="page-container flex items-center justify-between text-xs tracking-wider text-white/80">

                            <span>
                                <span className="text-accent">01</span> — DISCOVER THE WORLD
                            </span>

                            <span className="flex items-center gap-2">
                                SCROLL TO EXPLORE
                                <span className="text-accent">↓</span>
                            </span>

                        </div>
                    </div>

                </section>

                {/* Featured Destinations */}

                <section id="explore" className="bg-background py-24 md:py-32">

                    <div className="page-container">

                        <div className="mb-14 flex flex-col justify-between gap-7 md:mb-16 md:flex-row md:items-end">

                            <div>
                                <span className="mb-5 flex items-center gap-3 text-[10px] font-extrabold tracking-[4px] text-primary">

                                    <span className="h-[7px] w-[7px] rounded-full bg-accent" />

                                    CURATED DESTINATIONS

                                </span>

                                <h2 className="max-w-xl text-5xl leading-[1.05] text-text md:text-6xl">
                                    Places that stay with you<span className="text-primary">.</span>
                                </h2>
                            </div>

                            <div className="max-w-sm">
                                <p className="text-sm leading-7 text-muted">
                                    From breathtaking coastlines to timeless cities,
                                    discover places that inspire unforgettable journeys.
                                </p>
                            </div>

                        </div>

                        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">

                            {/* Amalfi Coast */}

                            <article className="group">

                                <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-secondary">

                                    <img
                                        src="/images/home/amalfi.webp"
                                        alt="Amalfi Coast, Italy"
                                        width="900"
                                        height="1125"
                                        loading="eager"
                                        fetchPriority="high"
                                        decoding="async"
                                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />

                                    <span className="absolute left-5 top-5 rounded-full border border-white/40 bg-black/20 px-4 py-2 text-[10px] font-semibold tracking-[2px] text-white backdrop-blur-md">
                                        ITALY
                                    </span>

                                </div>

                                <div className="flex items-center justify-between pt-5">

                                    <div>
                                        <h3 className="text-3xl text-text">
                                            Amalfi Coast
                                        </h3>

                                        <p className="mt-1 text-xs text-muted">
                                            Coastal escapes · Southern Italy
                                        </p>
                                    </div>

                                    <a
                                        href="#"
                                        aria-label="Explore Amalfi Coast"
                                        className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-lg text-text transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-text group-hover:shadow-[0_4px_16px_rgba(199,244,100,0.35)]"
                                    >
                                        ↗
                                    </a>

                                </div>

                            </article>

                            {/* Kyoto */}

                            <article className="group">

                                <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-secondary">

                                    <img
                                        src="/images/home/kyoto.webp"
                                        alt="Kyoto, Japan"
                                        width="900"
                                        height="1125"
                                        loading="lazy"
                                        fetchPriority="auto"
                                        decoding="async"
                                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />

                                    <span className="absolute left-5 top-5 rounded-full border border-white/40 bg-black/20 px-4 py-2 text-[10px] font-semibold tracking-[2px] text-white backdrop-blur-md">
                                        JAPAN
                                    </span>

                                </div>

                                <div className="flex items-center justify-between pt-5">

                                    <div>
                                        <h3 className="text-3xl text-text">
                                            Kyoto
                                        </h3>

                                        <p className="mt-1 text-xs text-muted">
                                            Culture & heritage · Japan
                                        </p>
                                    </div>

                                    <a
                                        href="#"
                                        aria-label="Explore Kyoto"
                                        className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-lg text-text transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-text group-hover:shadow-[0_4px_16px_rgba(199,244,100,0.35)]"
                                    >
                                        ↗
                                    </a>

                                </div>

                            </article>

                            {/* Cappadocia */}

                            <article className="group">

                                <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-secondary">

                                    <img
                                        src="/images/home/cappadocia.webp"
                                        alt="Cappadocia, Türkiye"
                                        width="900"
                                        height="1125"
                                        loading="lazy"
                                        fetchPriority="auto"
                                        decoding="async"
                                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />

                                    <span className="absolute left-5 top-5 rounded-full border border-white/40 bg-black/20 px-4 py-2 text-[10px] font-semibold tracking-[2px] text-white backdrop-blur-md">
                                        TÜRKIYE
                                    </span>

                                </div>

                                <div className="flex items-center justify-between pt-5">

                                    <div>
                                        <h3 className="text-3xl text-text">
                                            Cappadocia
                                        </h3>

                                        <p className="mt-1 text-xs text-muted">
                                            Scenic adventures · Türkiye
                                        </p>
                                    </div>

                                    <a
                                        href="#"
                                        aria-label="Explore Cappadocia"
                                        className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-lg text-text transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-text group-hover:shadow-[0_4px_16px_rgba(199,244,100,0.35)]"
                                    >
                                        ↗
                                    </a>

                                </div>

                            </article>

                        </div>

                        {/* Section Footer */}

                        <div className="mt-16 flex flex-col justify-between gap-5 border-t border-border pt-7 sm:flex-row sm:items-center">

                            <p className="flex items-center gap-3 text-[10px] font-bold tracking-[3px] text-muted">

                                <span className="h-[7px] w-[7px] rounded-full bg-accent" />

                                YOUR NEXT ADVENTURE STARTS HERE.

                            </p>

                            <a
                                href="#"
                                className="group inline-flex items-center gap-2 text-xs font-extrabold text-primary transition-colors hover:text-text"
                            >
                                Discover all destinations

                                <span className="text-accent transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                                    ↗
                                </span>
                            </a>

                        </div>

                    </div>

                </section>

            </main>
        </>
    )
}

export default Home