'use client';

import Image from 'next/image';

export default function Footer() {
  return (
    <footer id="contact" className="no-print" style={{
      background: 'linear-gradient(180deg, var(--background-light) 0%, #030820 100%)',
      color: 'var(--white)',
      padding: 'clamp(3rem, 6vw, 6rem) 0 2rem 0',
      position: 'relative'
    }}>
      {/* Top decorative line */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '200px',
        height: '2px',
        background: 'linear-gradient(90deg, transparent, #00bcd4, transparent)'
      }} />

      <div className="container">
        <div className="footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.2rem' }}>
              <Image src="/images/logo_club_sans_fond.png" alt="Logo" width={40} height={40} />
              <h3 style={{
                margin: 0,
                fontSize: 'clamp(1rem, 2.5vw, 1.3rem)',
                background: 'linear-gradient(135deg, #00bcd4, #29b6f6)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>ZEN ACADÉMIE</h3>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.5)', lineHeight: 1.8, fontSize: 'clamp(0.85rem, 1.8vw, 0.95rem)' }}>
              Cultiver le talent, bâtir l&apos;avenir.{' '}
              L&apos;excellence sportive au service de la jeunesse ivoirienne.
            </p>
          </div>

          <div>
            <h4 style={{
              marginBottom: '1.2rem',
              color: '#00bcd4',
              fontSize: 'clamp(0.8rem, 1.5vw, 0.9rem)',
              letterSpacing: '2px'
            }}>📍 NOUS TROUVER</h4>
            <p style={{ color: 'rgba(255,255,255,0.5)', lineHeight: '2', fontSize: 'clamp(0.85rem, 1.8vw, 0.95rem)' }}>
              Marcory Zone 4<br />
              Rue Ministre<br />
              Complexe Temple du Foot<br />
              Abidjan, Côte d&apos;Ivoire
            </p>
          </div>

          <div>
            <h4 style={{
              marginBottom: '1.2rem',
              color: '#ff6d00',
              fontSize: 'clamp(0.8rem, 1.5vw, 0.9rem)',
              letterSpacing: '2px'
            }}>📞 CONTACTS</h4>
            <ul style={{ listStyle: 'none', color: 'rgba(255,255,255,0.5)', lineHeight: '2.2', fontSize: 'clamp(0.85rem, 1.8vw, 0.95rem)' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ color: '#00bcd4' }}>•</span> +225 07 59 37 37 69
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ color: '#00bcd4' }}>•</span> +225 05 07 20 46 20
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ color: '#00bcd4' }}>•</span> +225 01 51 72 34 07
              </li>
            </ul>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.06)',
          paddingTop: '1.5rem',
          textAlign: 'center',
          fontSize: 'clamp(0.7rem, 1.5vw, 0.8rem)',
          color: 'rgba(255,255,255,0.25)'
        }}>
          <p style={{ color: 'rgba(255,255,255,0.25)' }}>
            © {new Date().getFullYear()} ZEN ACADÉMIE. Tous droits réservés. — Cultiver le talent, bâtir l&apos;avenir.
          </p>
        </div>

      </div>
    </footer>
  );
}
