'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const isInscription = pathname === '/inscription';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
    <nav className="no-print" style={{
      position: 'fixed',
      top: 0,
      width: '100%',
      zIndex: 1000,
      background: scrolled ? 'rgba(6, 14, 46, 0.97)' : 'rgba(6, 14, 46, 0.6)',
      backdropFilter: 'blur(16px)',
      borderBottom: scrolled ? '1px solid rgba(0,188,212,0.15)' : '1px solid rgba(0,188,212,0.05)',
      padding: '0.8rem 0',
      transition: 'all 0.4s ease'
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
          <Image
            src="/images/logo_club_sans_fond.png"
            alt="ZEN ACADÉMIE Logo"
            width={45}
            height={45}
            style={{ objectFit: 'contain' }}
          />
          <span style={{
            fontWeight: 800,
            fontSize: '1.1rem',
            color: '#00bcd4',
            letterSpacing: '2px',
            textTransform: 'uppercase'
          }}>
            ZEN ACADÉMIE
          </span>
        </Link>

        {/* Desktop menu */}
        <div className="desktop-nav" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          {isInscription ? (
            <Link href="/" style={{
              fontWeight: 600,
              fontSize: '0.85rem',
              color: 'rgba(255,255,255,0.8)',
              letterSpacing: '1px'
            }}>ACCUEIL</Link>
          ) : (
            <>
              <Link href="#about" style={{
                fontWeight: 600,
                fontSize: '0.85rem',
                color: 'rgba(255,255,255,0.8)',
                letterSpacing: '1px'
              }}>L&apos;ACADÉMIE</Link>
              <Link href="#galerie" style={{
                fontWeight: 600,
                fontSize: '0.85rem',
                color: 'rgba(255,255,255,0.8)',
                letterSpacing: '1px'
              }}>GALERIE</Link>
              <Link href="#contact" style={{
                fontWeight: 600,
                fontSize: '0.85rem',
                color: 'rgba(255,255,255,0.8)',
                letterSpacing: '1px'
              }}>CONTACT</Link>
              <Link href="/inscription" className="btn btn-secondary" style={{ padding: '0.55rem 1.3rem', fontSize: '0.8rem' }}>
                S&apos;INSCRIRE
              </Link>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span style={{
            display: 'block',
            width: '24px',
            height: '2px',
            background: '#00bcd4',
            transition: 'all 0.3s ease',
            transform: menuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none'
          }} />
          <span style={{
            display: 'block',
            width: '24px',
            height: '2px',
            background: '#00bcd4',
            transition: 'all 0.3s ease',
            opacity: menuOpen ? 0 : 1
          }} />
          <span style={{
            display: 'block',
            width: '24px',
            height: '2px',
            background: '#00bcd4',
            transition: 'all 0.3s ease',
            transform: menuOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none'
          }} />
        </button>

      </div>
    </nav>

    {/* Menu mobile — hors du <nav> pour éviter le containment du backdrop-filter */}
    {menuOpen && (
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(6, 14, 46, 0.98)',
        backdropFilter: 'blur(20px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '2.5rem',
        zIndex: 1100,
      }}>
        {/* Bouton fermer */}
        <button
          onClick={() => setMenuOpen(false)}
          style={{
            position: 'absolute', top: '1.5rem', right: '1.5rem',
            background: 'none', border: 'none', color: '#00bcd4',
            fontSize: '2rem', cursor: 'pointer', lineHeight: 1,
          }}
          aria-label="Fermer le menu"
        >×</button>

        {/* Logo */}
        <Link href="/" onClick={() => setMenuOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1rem' }}>
          <Image src="/images/logo_club_sans_fond.png" alt="Logo" width={40} height={40} style={{ objectFit: 'contain' }} />
          <span style={{ fontWeight: 800, fontSize: '1.1rem', color: '#00bcd4', letterSpacing: '2px' }}>ZEN ACADÉMIE</span>
        </Link>

        {isInscription ? (
          <Link href="/" onClick={() => setMenuOpen(false)} style={{ fontWeight: 700, fontSize: '1.3rem', color: 'white', letterSpacing: '2px' }}>
            ACCUEIL
          </Link>
        ) : (
          <>
            <Link href="#about" onClick={() => setMenuOpen(false)} style={{ fontWeight: 700, fontSize: '1.3rem', color: 'white', letterSpacing: '2px' }}>
              L&apos;ACADÉMIE
            </Link>
            <Link href="#galerie" onClick={() => setMenuOpen(false)} style={{ fontWeight: 700, fontSize: '1.3rem', color: 'white', letterSpacing: '2px' }}>
              GALERIE
            </Link>
            <Link href="#contact" onClick={() => setMenuOpen(false)} style={{ fontWeight: 700, fontSize: '1.3rem', color: 'white', letterSpacing: '2px' }}>
              CONTACT
            </Link>
            <Link href="/inscription" onClick={() => setMenuOpen(false)} className="btn btn-secondary" style={{ marginTop: '0.5rem', padding: '1rem 3rem', fontSize: '1rem' }}>
              S&apos;INSCRIRE
            </Link>
          </>
        )}
      </div>
    )}
    </>
  );
}
