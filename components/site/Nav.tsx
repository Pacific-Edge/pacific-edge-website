"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import Logo from "./Logo"
import { getLenis } from "@/lib/lenis"
import { NAV_CATEGORIES } from "@/lib/nav"

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openCat, setOpenCat] = useState<string | null>(null)
  const [hidden, setHidden] = useState(false)
  const pathname = usePathname()

  // Close the mobile drawer whenever the route changes
  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  // Collapse any expanded category when the drawer closes
  useEffect(() => {
    if (!menuOpen) setOpenCat(null)
  }, [menuOpen])

  // Hide-on-scroll
  useEffect(() => {
    let last = 0
    const onScroll = () => {
      const s = window.scrollY
      setHidden(s > last && s > 80)
      last = s
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Lock body scroll + pause Lenis while the drawer is open; Escape closes it
  useEffect(() => {
    if (!menuOpen) return
    const lenis = getLenis()
    document.body.classList.add("menu-open")
    lenis?.stop()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false)
    }
    document.addEventListener("keydown", onKey)
    return () => {
      document.body.classList.remove("menu-open")
      lenis?.start()
      document.removeEventListener("keydown", onKey)
    }
  }, [menuOpen])

  return (
    <nav id="siteNav" className={hidden ? "hide" : ""}>
      <Logo href="/" />
      <ul className={`nav-links ${menuOpen ? "open" : ""}`} id="navLinks" data-lenis-prevent>
        {NAV_CATEGORIES.map((cat) => (
          <li className="nav-dd" key={cat.key}>
            <Link href={cat.items[0].href} className="nav-dd-trigger">
              {cat.label}
              <svg
                className="nav-chev"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </Link>
            <div className="nav-dd-panel">
              {cat.items.map((i) => (
                <Link
                  key={i.href + i.name}
                  href={i.href}
                  className={`nav-dd-item ${i.comingSoon ? "nav-dd-item-soon" : ""}`}
                  aria-disabled={i.comingSoon || undefined}
                >
                  <span>
                    <span className="nav-dd-name">{i.name}</span>
                    <span className="nav-dd-desc">{i.desc}</span>
                  </span>
                </Link>
              ))}
              <div className="nav-dd-foot">
                <span>{cat.footLabel}</span>
                <Link href={cat.footHref}>{cat.footText}</Link>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <div className="nav-actions">
        <a href="/login" className="nav-login">Client Login</a>
        <a
          href="https://cal.com/pacificedge"
          target="_blank"
          rel="noopener"
          className="btn-mint nav-cta"
        >
          Book a Demo
          <svg
            className="nav-cta-arr"
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>
      </div>
      <button
        className={`nav-burger ${menuOpen ? "open" : ""}`}
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
        aria-controls="navMobile"
        onClick={() => setMenuOpen((v) => !v)}
      >
        <span />
        <span />
        <span />
      </button>

      {/* Mobile drawer — fresh accordion, shown ≤960px only (CSS-gated). */}
      <div className={`nav-mobile ${menuOpen ? "open" : ""}`} id="navMobile">
        <div className="nav-mobile-scroll" data-lenis-prevent>
          {NAV_CATEGORIES.map((cat) => {
            const isOpen = openCat === cat.key
            return (
              <div className={`nav-m-cat ${isOpen ? "open" : ""}`} key={cat.key}>
                <button
                  type="button"
                  className="nav-m-cat-head"
                  aria-expanded={isOpen}
                  aria-controls={`nav-m-panel-${cat.key}`}
                  onClick={() => setOpenCat((k) => (k === cat.key ? null : cat.key))}
                >
                  {cat.label}
                  <svg
                    className="nav-m-chev"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>
                <div className="nav-m-panel" id={`nav-m-panel-${cat.key}`} role="region">
                  <div className="nav-m-panel-inner">
                    {cat.items.map((i) => (
                      <Link
                        key={i.href + i.name}
                        href={i.href}
                        className={`nav-m-item ${i.comingSoon ? "is-soon" : ""}`}
                        aria-disabled={i.comingSoon || undefined}
                      >
                        <span className="nav-m-item-name">{i.name}</span>
                        <span className="nav-m-item-desc">{i.desc}</span>
                      </Link>
                    ))}
                    <Link href={cat.footHref} className="nav-m-viewall">
                      {cat.footText}
                    </Link>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
        <div className="nav-mobile-cta">
          <a
            href="https://cal.com/pacificedge"
            target="_blank"
            rel="noopener"
            className="btn-mint nav-nolift nav-m-book"
          >
            Book a Demo
          </a>
          <a href="/login" className="nav-m-login">
            Client Login
          </a>
        </div>
      </div>
    </nav>
  )
}
