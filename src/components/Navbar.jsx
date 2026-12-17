import { useEffect, useState } from 'react'

function Navbar() {
    const [isOpen, setIsOpen] = useState(false)

    const closeSidebar = () => {
        setIsOpen(false)
    }

    useEffect(() => {
        if (!isOpen) return

        const previousOverflow = document.body.style.overflow

        document.body.style.overflow = 'hidden'

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                closeSidebar()
            }
        }

        const handleResize = () => {
            if (window.innerWidth >= 1024) {
                closeSidebar()
            }
        }

        window.addEventListener('keydown', handleKeyDown)
        window.addEventListener('resize', handleResize)

        return () => {
            document.body.style.overflow = previousOverflow
            window.removeEventListener('keydown', handleKeyDown)
            window.removeEventListener('resize', handleResize)
        }
    }, [isOpen])

    const navLinks = [
        { name: 'Home', href: '/', number: '01' },
        { name: 'Explore', href: '#explore', number: '02' },
        { name: 'Plan a Trip', href: '#plan', number: '03' },
        { name: 'About', href: '#about', number: '04' },
    ]

    const logoClasses =
        "shrink-0 font-['Instrument_Serif',serif] text-[40px] leading-none tracking-[-1px] text-[#202c35] no-underline max-[600px]:text-[36px]"

    const ctaClasses =
        "inline-flex min-h-[54px] items-center justify-between gap-[22px] whitespace-nowrap rounded-[9px] border border-[#315c75] bg-[#315c75] py-2 pl-[22px] pr-[10px] font-['Manrope',sans-serif] text-[12px] font-bold text-white no-underline transition-[background,transform] duration-300 hover:-translate-y-0.5 hover:border-[#202c35] hover:bg-[#202c35]"

    const iconClasses =
        "flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] bg-white/[0.16] text-[17px] text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"

    return (
        <>
            {/* NAVBAR */}

            <nav className="sticky top-0 z-[100] w-full border-b border-[#d9e4e9] bg-[rgba(244,248,250,0.95)] backdrop-blur-[16px]">

                <div className="mx-auto flex h-[88px] w-full max-w-[1440px] items-center justify-between px-[60px] max-[1023px]:h-20 max-[1023px]:px-[35px] max-[600px]:h-[74px] max-[600px]:px-[21px]">

                    {/* LOGO */}

                    <a href="/" className={logoClasses}>
                        Tripora<span className="text-[#315c75]">.</span>
                    </a>

                    {/* DESKTOP LINKS */}

                    <ul className="m-0 flex list-none items-center gap-[42px] p-0 max-[1023px]:hidden">

                        {navLinks.map((link, index) => (
                            <li key={link.name}>
                                <a
                                    href={link.href}
                                    className={`relative inline-block py-3 font-['Manrope',sans-serif] text-[13px] font-semibold no-underline transition-colors duration-300 ${
                                        index === 0
                                            ? 'text-[#315c75] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-[#315c75] after:content-[""]'
                                            : 'text-[#71818b] hover:text-[#315c75]'
                                    }`}
                                >
                                    {link.name}
                                </a>
                            </li>
                        ))}

                    </ul>

                    {/* DESKTOP CTA */}

                    <a
                        href="#plan"
                        className={`group max-[1023px]:hidden ${ctaClasses}`}
                    >
                        <span>Plan Your Journey</span>
                        <span className={iconClasses}>↗</span>
                    </a>

                    {/* MOBILE MENU BUTTON */}

                    <button
                        type="button"
                        onClick={() => setIsOpen(true)}
                        aria-label="Open navigation"
                        aria-expanded={isOpen}
                        className={`hidden h-[46px] w-[46px] flex-col items-center justify-center gap-[7px] rounded-[9px] border border-[#d9e4e9] bg-transparent transition-all duration-200 hover:bg-[#dce8ed] max-[1023px]:flex max-[600px]:h-[44px] max-[600px]:w-[44px] ${
                            isOpen
                                ? 'pointer-events-none opacity-0'
                                : 'opacity-100'
                        }`}
                    >
                        <span className="h-[2px] w-5 rounded-[2px] bg-[#202c35]" />
                        <span className="h-[2px] w-5 rounded-[2px] bg-[#202c35]" />
                    </button>

                </div>
            </nav>

            {/* MOBILE OVERLAY */}

            <button
                type="button"
                onClick={closeSidebar}
                aria-label="Close menu"
                tabIndex={isOpen ? 0 : -1}
                className={`fixed inset-0 z-[200] h-full w-full border-0 bg-[rgba(16,24,32,0.48)] p-0 backdrop-blur-[4px] transition-[opacity,visibility] duration-[350ms] ${
                    isOpen
                        ? 'visible pointer-events-auto opacity-100'
                        : 'invisible pointer-events-none opacity-0'
                }`}
            />

            {/* MOBILE SIDEBAR */}

            <aside
                aria-hidden={!isOpen}
                inert={!isOpen}
                className={`fixed right-0 top-0 z-[201] flex h-screen h-[100dvh] w-[min(420px,88vw)] flex-col overflow-y-auto border-l border-[#d9e4e9] bg-[#f4f8fa] p-[34px] shadow-[-15px_0_50px_rgba(32,44,53,0.12)] transition-transform duration-[400ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none max-[600px]:px-[22px] max-[600px]:py-[26px] ${
                    isOpen
                        ? 'visible translate-x-0'
                        : 'invisible translate-x-[105%]'
                }`}
            >

                {/* SIDEBAR HEADER */}

                <div className="flex shrink-0 items-center justify-between">

                    <a
                        href="/"
                        onClick={closeSidebar}
                        className="font-['Instrument_Serif',serif] text-[39px] leading-none tracking-[-1px] text-[#202c35] no-underline"
                    >
                        Tripora<span className="text-[#315c75]">.</span>
                    </a>

                    <button
                        type="button"
                        onClick={closeSidebar}
                        aria-label="Close navigation"
                        className="flex h-11 w-11 items-center justify-center rounded-[9px] border border-[#d9e4e9] bg-transparent text-[28px] leading-none text-[#202c35] transition-colors duration-300 hover:bg-[#dce8ed]"
                    >
                        ×
                    </button>

                </div>

                {/* SIDEBAR NAVIGATION */}

                <div className="mt-[65px] max-[600px]:mt-12 max-[650px]:mt-[30px]">

                    <p className="mb-[22px] font-['Manrope',sans-serif] text-[10px] font-extrabold tracking-[2px] text-[#71818b]">
                        NAVIGATION
                    </p>

                    <ul className="m-0 flex list-none flex-col gap-3 p-0 max-[600px]:gap-[10px] max-[650px]:gap-[7px]">

                        {navLinks.map((link, index) => (
                            <li key={link.name}>

                                <a
                                    href={link.href}
                                    onClick={closeSidebar}
                                    className={`flex min-h-[68px] items-center justify-between gap-[18px] rounded-[10px] border px-[17px] py-[14px] font-['Instrument_Serif',serif] text-[28px] text-[#202c35] no-underline transition-colors duration-300 max-[600px]:min-h-[62px] max-[600px]:text-[26px] max-[650px]:min-h-[54px] max-[650px]:px-[15px] max-[650px]:py-[10px] ${
                                        index === 0
                                            ? 'border-[#9bbbc9] bg-[#eaf2f5] text-[#315c75]'
                                            : 'border-[#d9e4e9] bg-white hover:border-[#9bbbc9] hover:bg-[#eaf2f5] hover:text-[#315c75]'
                                    }`}
                                >

                                    <span>{link.name}</span>

                                    <span className="font-['Manrope',sans-serif] text-[11px] font-semibold tracking-[1px] text-[#71818b]">
                                        {link.number}
                                    </span>

                                </a>

                            </li>
                        ))}

                    </ul>

                </div>

                {/* SIDEBAR BOTTOM */}

                <div className="mt-auto border-t border-[#d9e4e9] pt-[30px] max-[650px]:pt-[18px]">

                    <p className="mb-5 font-['Manrope',sans-serif] text-[10px] font-extrabold leading-[1.8] tracking-[1.5px] text-[#71818b]">
                        YOUR NEXT ADVENTURE STARTS HERE.
                    </p>

                    <a
                        href="#plan"
                        onClick={closeSidebar}
                        className={`group min-h-[62px] w-full gap-5 py-[10px] pl-5 pr-3 max-[650px]:min-h-[54px] ${ctaClasses}`}
                    >
                        <span>Plan Your Journey</span>
                        <span className={iconClasses}>↗</span>
                    </a>

                    <p className="mt-[30px] font-['Manrope',sans-serif] text-[10px] font-semibold tracking-[1.5px] text-[#71818b] max-[650px]:mt-4">
                        TRIPORA © 2026
                    </p>

                </div>

            </aside>
        </>
    )
}

export default Navbar