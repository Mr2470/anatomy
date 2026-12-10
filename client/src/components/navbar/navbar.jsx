
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './navbar.css'

const LINKS = [
    { label: 'Home', to: '/' },
    { label: 'About Creators', to: '/about' },
]

function NavBar() {
    const [scrolled, setScrolled] = useState(false)
    const [open, setOpen] = useState(false)

    const location = useLocation()

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8)

        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })

        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    useEffect(() => {
        const onKeyDown = (event) => {
            if (event.key === 'Escape') setOpen(false)
        }

        if (!open) return

        window.addEventListener('keydown', onKeyDown)

        return () => window.removeEventListener('keydown', onKeyDown)
    }, [open])

    const select = () => {
        setOpen(false)
    }

    return (
        <header
            className={
                'navBarContainer' +
                (scrolled ? ' isScrolled' : '') +
                (open ? ' isOpen' : '')
            }
        >
            <nav className='navBar' aria-label='Main'>
                <Link
                    className='navBarBrand'
                    to='/'
                    onClick={select}
                >
                    <h1 className='navBarName'>Anatomica</h1>
                </Link>

                <button
                    type='button'
                    className='navBarToggle'
                    aria-label='Menu'
                    aria-expanded={open}
                    aria-controls='navBarPanel'
                    onClick={() => setOpen((value) => !value)}
                >
                    <span />
                    <span />
                </button>

                <div className='navBarPanel' id='navBarPanel'>
                    <ul className='navBarLinks'>
                        {LINKS.map((link, index) => (
                            <li key={link.label} style={{ '--i': index }}>
                                <Link
                                    className={
                                        'navBarLink' +
                                        (location.pathname === link.to ? ' isActive' : '')
                                    }
                                    to={link.to}
                                    aria-current={
                                        location.pathname === link.to ? 'page' : undefined
                                    }
                                    onClick={select}
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <ul className='authNavBar'>
                        <li style={{ '--i': LINKS.length }}>
                            <Link
                                className={
                                    'navBarAuth' +
                                    (location.pathname === '/authentication' ? ' isActive' : '')
                                }
                                to='/authentication'
                                aria-current={
                                    location.pathname === '/authentication' ? 'page' : undefined
                                }
                                onClick={select}
                            >
                                Authentication
                            </Link>
                        </li>
                    </ul>
                </div>
            </nav>
        </header>
    )
}

export default NavBar
