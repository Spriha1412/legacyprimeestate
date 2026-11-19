import { ChevronDown, Menu, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { mainNav } from '../../data/site.ts'
import type { NavItem } from '../../data/site.ts'
import { Container } from './Container.tsx'
import { Logo } from './Logo.tsx'

const linkBase =
  'relative py-2 text-[11px] font-semibold uppercase tracking-[0.18em] whitespace-nowrap transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:bg-gold after:transition-transform after:duration-300'

/** Property detail pages open on content rather than a photo, so the header starts solid there. */
function startsOnPhoto(pathname: string) {
  return !/^\/properties\/[^/]+\/[^/]+/.test(pathname)
}

export function Header() {
  const location = useLocation()
  const reduce = useReducedMotion()
  const [scrollY, setScrollY] = useState(() => window.scrollY)
  const [menuOpen, setMenuOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [route, setRoute] = useState(location.pathname)
  const menuButton = useRef<HTMLButtonElement>(null)
  const dropdown = useRef<HTMLDivElement>(null)
  const closeTimer = useRef<number | null>(null)

  if (route !== location.pathname) {
    setRoute(location.pathname)
    setMenuOpen(false)
    setDropdownOpen(false)
  }

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => () => {
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)
    if (!menuOpen && !dropdownOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      if (menuOpen) {
        setMenuOpen(false)
        menuButton.current?.focus()
      }
      setDropdownOpen(false)
    }
    const onClick = (event: MouseEvent) => {
      if (dropdown.current && !dropdown.current.contains(event.target as Node)) setDropdownOpen(false)
    }
    window.addEventListener('keydown', onKey)
    document.addEventListener('click', onClick)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('click', onClick)
    }
  }, [menuOpen, dropdownOpen])

  const scrolled = scrollY > 20
  const solid = scrolled || menuOpen || !startsOnPhoto(location.pathname)

  function isActive(item: NavItem) {
    if (item.to === '/') return location.pathname === '/'
    return location.pathname === item.to || location.pathname.startsWith(`${item.to}/`)
  }

  function linkTone(active: boolean) {
    if (active) return `${solid ? 'text-navy' : 'text-ivory'} after:scale-x-100`
    return `${solid ? 'text-navy/70 hover:text-navy' : 'text-ivory/80 hover:text-ivory'} after:scale-x-0 hover:after:scale-x-100`
  }

  function openProperties() {
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current)
    setDropdownOpen(true)
  }

  function closePropertiesSoon() {
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => setDropdownOpen(false), 140)
  }

  function submenuTone(active: boolean) {
    const rule =
      'relative block px-4 py-2 text-center text-[11px] font-semibold tracking-[0.22em] text-ivory uppercase whitespace-nowrap transition-colors duration-300 hover:bg-[linear-gradient(90deg,rgba(182,155,105,0)_0%,rgba(182,155,105,0.38)_50%,rgba(182,155,105,0)_100%)] after:absolute after:bottom-1 after:left-4 after:h-px after:w-[calc(100%-2rem)] after:origin-left after:bg-gold after:transition-transform after:duration-300'
    return `${rule} ${active ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'}`
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow] duration-300 ${
        solid ? 'bg-ivory shadow-[0_8px_28px_rgba(20,35,56,0.08)]' : 'bg-transparent'
      }`}
    >
      <Container className="flex h-[var(--header-h)] max-w-[1400px] items-center justify-between gap-6">
        <Link to="/" className="relative z-10 shrink-0 self-start pt-3 min-[1180px]:pt-3.5" aria-label="Legacy Prime Estate, home">
          <Logo tone={solid ? 'dark' : 'light'} className="h-[64px] w-auto min-[1180px]:h-[76px]" />
        </Link>

        <nav aria-label="Primary" className="hidden h-full flex-1 justify-end min-[1180px]:flex">
          <ul className="flex h-full items-center gap-7 xl:gap-9">
            {mainNav.map((item) =>
              item.children ? (
                <li key={item.to} className="flex h-full items-center" onMouseEnter={openProperties} onMouseLeave={closePropertiesSoon}>
                  <div
                    ref={dropdown}
                    className="relative"
                    onBlur={(event) => {
                      if (!event.currentTarget.contains(event.relatedTarget)) setDropdownOpen(false)
                    }}
                  >
                    <button
                      type="button"
                      aria-expanded={dropdownOpen}
                      aria-controls="properties-menu"
                      onClick={() => setDropdownOpen((open) => !open)}
                      className={`${linkBase} inline-flex items-center gap-1.5 ${linkTone(isActive(item))}`}
                    >
                      {item.label}
                      <ChevronDown
                        size={13}
                        strokeWidth={1.5}
                        aria-hidden="true"
                        className={`transition-transform duration-300 ${dropdownOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                    <AnimatePresence>
                      {dropdownOpen ? (
                        <motion.ul
                          id="properties-menu"
                          className="absolute top-full left-1/2 z-30 flex min-w-[12.5rem] -translate-x-1/2 flex-col border-t border-gold/80 bg-[linear-gradient(165deg,rgba(13,24,40,0.78)_0%,rgba(13,24,40,0.94)_48%,rgba(20,35,56,0.96)_100%)] px-2 pt-5 pb-3 shadow-[0_22px_36px_rgba(13,24,40,0.28)]"
                          initial={reduce ? false : { opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={reduce ? { opacity: 1 } : { opacity: 0, y: -6 }}
                          transition={{ duration: 0.18 }}
                          onMouseEnter={openProperties}
                        >
                          {item.children.map((child, i) => (
                            <motion.li
                              key={child.to}
                              initial={reduce ? false : { opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.2, delay: reduce ? 0 : 0.04 + i * 0.045 }}
                            >
                              <NavLink
                                to={child.to}
                                end={child.to === item.to}
                                className={({ isActive: active }) => submenuTone(active)}
                              >
                                {child.label}
                              </NavLink>
                            </motion.li>
                          ))}
                        </motion.ul>
                      ) : null}
                    </AnimatePresence>
                  </div>
                </li>
              ) : (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    aria-current={isActive(item) ? 'page' : undefined}
                    className={`${linkBase} ${linkTone(isActive(item))}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <button
          ref={menuButton}
          type="button"
          className={`relative z-10 inline-flex h-11 w-11 items-center justify-center border transition-colors min-[1180px]:hidden ${
            solid ? 'border-navy/20 text-navy' : 'border-ivory/40 text-ivory'
          }`}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
          {menuOpen ? <X size={20} strokeWidth={1.25} aria-hidden="true" /> : <Menu size={20} strokeWidth={1.25} aria-hidden="true" />}
        </button>
      </Container>

      <AnimatePresence>
        {menuOpen ? (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            className="fixed inset-x-0 top-[var(--header-h)] bottom-0 overflow-y-auto border-t border-gold/30 bg-ivory min-[1180px]:hidden"
            initial={reduce ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 1 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
          >
            <Container className="flex flex-col pt-4 pb-10">
              <ul>
                {mainNav.map((item) => (
                  <li key={item.to} className="border-b border-gold/25 py-4">
                    {item.children ? (
                      <>
                        <span className={`font-serif text-[1.75rem] ${isActive(item) ? 'text-gold-ink' : 'text-navy'}`}>{item.label}</span>
                        <ul className="mt-3 flex flex-col">
                          {item.children.map((child) => (
                            <li key={child.to}>
                              <NavLink
                                to={child.to}
                                end={child.to === item.to}
                                className={({ isActive: active }) =>
                                  `block py-1.5 text-[11px] font-semibold tracking-[0.2em] uppercase ${active ? 'text-gold-ink' : 'text-navy/75'}`
                                }
                              >
                                {child.label}
                              </NavLink>
                            </li>
                          ))}
                        </ul>
                      </>
                    ) : (
                      <Link
                        to={item.to}
                        aria-current={isActive(item) ? 'page' : undefined}
                        className={`font-serif text-[1.75rem] ${isActive(item) ? 'text-gold-ink' : 'text-navy'}`}
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </Container>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
