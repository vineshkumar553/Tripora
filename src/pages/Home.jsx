import Navbar from "../components/Navbar"

function Home() {
    return (
        <>
            <Navbar />

            <main>
                <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-[88px]">

                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{
                            backgroundImage: "url('/images/home/hero.jpg')"
                        }}
                    />

                    <div className="absolute inset-0 bg-black/40" />

                    <div className="page-container relative z-10 flex flex-col items-center text-center text-white">

                        <span className="mb-6 text-xs font-semibold tracking-[5px]">
                            EXPLORE BEYOND
                        </span>

                        <h1 className="max-w-4xl text-6xl leading-[1.05] md:text-8xl">
                            The world is yours
                            <br />
                            to discover.
                        </h1>

                        <p className="mt-7 max-w-lg text-sm leading-7 text-white/80 md:text-base">
                            Discover extraordinary destinations and
                            experience the beauty of travelling beyond
                            the ordinary.
                        </p>

                        <a
                            href="#explore"
                            className="mt-9 rounded-full bg-white px-9 py-4 text-sm font-bold text-text transition hover:bg-secondary"
                        >
                            Explore Destinations ↗
                        </a>

                    </div>

                    <div className="absolute bottom-8 left-0 right-0 z-10">
                        <div className="page-container flex items-center justify-between text-xs tracking-wider text-white/80">
                            <span>01 — DISCOVER THE WORLD</span>
                            <span>SCROLL TO EXPLORE ↓</span>
                        </div>
                    </div>

                </section>

                <section id="explore" className="bg-background py-24 md:py-32">

                    <div className="page-container">

                        <div className="mb-14 flex flex-col justify-between gap-7 md:mb-16 md:flex-row md:items-end">

                            <div>
                                <span className="mb-5 block text-[10px] font-bold tracking-[4px] text-primary">
                                    CURATED DESTINATIONS
                                </span>

                                <h2 className="max-w-xl text-5xl leading-[1.05] text-text md:text-6xl">
                                    Places that stay with you.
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

                            <article className="group">

                                <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-secondary">
                                    <img
                                        src="/images/home/amalfi.jpg"
                                        alt="Amalfi Coast, Italy"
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
                                        className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-lg text-text transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white"
                                    >
                                        ↗
                                    </a>
                                </div>

                            </article>

                            <article className="group">

                                <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-secondary">
                                    <img
                                        src="/images/home/kyoto.jpg"
                                        alt="Kyoto, Japan"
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
                                        className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-lg text-text transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white"
                                    >
                                        ↗
                                    </a>
                                </div>

                            </article>

                            <article className="group">

                                <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-secondary">
                                    <img
                                        src="/images/home/cappadocia.jpg"
                                        alt="Cappadocia, Türkiye"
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
                                        className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-lg text-text transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white"
                                    >
                                        ↗
                                    </a>
                                </div>

                            </article>

                        </div>

                        <div className="mt-16 flex flex-col justify-between gap-5 border-t border-border pt-7 sm:flex-row sm:items-center">

                            <p className="text-[10px] font-bold tracking-[3px] text-muted">
                                YOUR NEXT ADVENTURE STARTS HERE.
                            </p>

                            <a
                                href="#"
                                className="text-xs font-bold text-primary transition-colors hover:text-text"
                            >
                                Discover all destinations ↗
                            </a>

                        </div>

                    </div>

                </section>

            </main>
        </>
    )
}

export default Home