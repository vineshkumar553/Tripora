import { useEffect, useState } from 'react'
import './Navbar.css'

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

    return (
        <>
            <nav className="tripora-navbar">
                <div className="nav-container">

                    {/* Logo */}
                    <a href="/" className="nav-logo">
                        Tripora<span>.</span>
                    </a>

                    {/* Desktop Navigation */}
                    <ul className="nav-links">
                        {navLinks.map((link, index) => (
                            <li key={link.name}>
                                <a
                                    href={link.href}
                                    className={index === 0 ? 'active' : ''}
                                >
                                    {link.name}
                                </a>
                            </li>
                        ))}
                    </ul>

                    {/* Desktop CTA */}
                    <a href="#plan" className="nav-cta desktop-cta">
                        <span>Plan Your Journey</span>
                        <span className="nav-cta-icon">↗</span>
                    </a>

                    {/* Mobile Menu Button */}
                    <button
                        type="button"
                        className={`menu-toggle ${isOpen ? 'menu-hidden' : ''}`}
                        onClick={() => setIsOpen(true)}
                        aria-label="Open navigation"
                        aria-expanded={isOpen}
                    >
                        <span></span>
                        <span></span>
                    </button>

                </div>
            </nav>

            {/* Mobile Overlay */}
            <button
                type="button"
                className={`nav-overlay ${isOpen ? 'overlay-active' : ''}`}
                onClick={closeSidebar}
                aria-label="Close menu"
                tabIndex={isOpen ? 0 : -1}
            />

            {/* Mobile Sidebar */}
            <aside
                className={`mobile-sidebar ${isOpen ? 'sidebar-open' : ''}`}
                aria-hidden={!isOpen}
                inert={!isOpen}
            >

                {/* Sidebar Header */}
                <div className="sidebar-header">

                    <a href="/" className="nav-logo" onClick={closeSidebar}>
                        Tripora<span>.</span>
                    </a>

                    <button
                        type="button"
                        className="sidebar-close"
                        onClick={closeSidebar}
                        aria-label="Close navigation"
                    >
                        ×
                    </button>

                </div>

                {/* Sidebar Navigation */}
                <div className="sidebar-navigation">

                    <p className="sidebar-label">NAVIGATION</p>

                    <ul className="sidebar-links">
                        {navLinks.map((link, index) => (
                            <li key={link.name}>
                                <a
                                    href={link.href}
                                    onClick={closeSidebar}
                                    className={index === 0 ? 'active' : ''}
                                >
                                    <span>{link.name}</span>
                                    <span className="sidebar-number">
                                        {link.number}
                                    </span>
                                </a>
                            </li>
                        ))}
                    </ul>

                </div>

                {/* Sidebar Bottom */}
                <div className="sidebar-bottom">

                    <p className="sidebar-caption">
                        YOUR NEXT ADVENTURE STARTS HERE.
                    </p>

                    <a
                        href="#plan"
                        className="nav-cta sidebar-cta"
                        onClick={closeSidebar}
                    >
                        <span>Plan Your Journey</span>
                        <span className="nav-cta-icon">↗</span>
                    </a>

                    <p className="sidebar-copyright">
                        TRIPORA © 2026
                    </p>

                </div>

            </aside>
        </>
    )
}

export default Navbar