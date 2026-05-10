'use client';

import Image from 'next/image';
import { useState } from 'react';

const images = [
  { src: '/images/IMG-20260428-WA0001.jpg.jpeg', alt: 'Action sur le terrain', span: 'big' },
  { src: '/images/IMG-20260428-WA0008.jpg.jpeg', alt: 'Moment de jeu', span: 'small' },
  { src: '/images/IMG_3324 copie.jpg.jpeg', alt: 'Photo de groupe', span: 'small' },
  { src: '/images/IMG_3446 copie.jpg.jpeg', alt: 'Entraînement collectif', span: 'wide' },
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  const open = (i: number) => setLightbox(i);
  const close = () => setLightbox(null);
  const prev = () => setLightbox(i => i !== null ? (i - 1 + images.length) % images.length : null);
  const next = () => setLightbox(i => i !== null ? (i + 1) % images.length : null);

  return (
    <section id="galerie" style={{
      padding: 'clamp(4rem, 8vw, 8rem) 0',
      background: 'linear-gradient(180deg, var(--background-card) 0%, var(--background) 100%)',
      position: 'relative'
    }}>
      <div className="container">
        <div className="section-title">
          <h2>NOS MOMENTS FORTS</h2>
          <p>Revivez les temps forts de nos entraînements, matchs et sessions de formation.</p>
          <div className="cyan-bar" />
        </div>

        <div className="gallery-grid">
          {/* Large featured image */}
          <div
            className="gallery-item-big reveal"
            onClick={() => open(0)}
          >
            <Image src={images[0].src} alt={images[0].alt} fill style={{ objectFit: 'cover', transition: 'transform 0.4s ease' }}
              className="gallery-img" />
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0,
              padding: 'clamp(1rem, 2vw, 2rem)',
              background: 'linear-gradient(to top, rgba(6,14,46,0.9), transparent)'
            }}>
              <p style={{ color: 'white', fontWeight: 600 }}>{images[0].alt}</p>
            </div>
            <div className="gallery-overlay" />
          </div>

          {/* Two smaller images */}
          {[1, 2].map((idx) => (
            <div
              key={idx}
              className={`gallery-item-sm${idx} reveal`}
              onClick={() => open(idx)}
            >
              <Image src={images[idx].src} alt={images[idx].alt} fill style={{ objectFit: 'cover' }} />
              <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1rem',
                background: 'linear-gradient(to top, rgba(6,14,46,0.9), transparent)'
              }}>
                <p style={{ color: 'white', fontWeight: 600, fontSize: '0.9rem' }}>{images[idx].alt}</p>
              </div>
              <div className="gallery-overlay" />
            </div>
          ))}

          {/* Wide image */}
          <div
            className="gallery-item-wide reveal"
            onClick={() => open(3)}
          >
            <Image src={images[3].src} alt={images[3].alt} fill style={{ objectFit: 'cover' }} />
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0,
              padding: 'clamp(1rem, 2vw, 1.5rem)',
              background: 'linear-gradient(to top, rgba(6,14,46,0.9), transparent)'
            }}>
              <p style={{ color: 'white', fontWeight: 600, fontSize: '0.9rem' }}>{images[3].alt}</p>
            </div>
            <div className="gallery-overlay" />
          </div>
        </div>

        {/* Lightbox */}
        {lightbox !== null && (
          <div
            onClick={close}
            style={{
              position: 'fixed', inset: 0, zIndex: 9999,
              background: 'rgba(0,0,0,0.92)',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}
          >
            {/* Image */}
            <div
              onClick={e => e.stopPropagation()}
              style={{ position: 'relative', width: '90vw', maxWidth: '1100px', height: '80vh' }}
            >
              <Image
                src={images[lightbox].src}
                alt={images[lightbox].alt}
                fill
                style={{ objectFit: 'contain' }}
                priority
              />
            </div>

            {/* Légende */}
            <p style={{
              position: 'fixed', bottom: '2rem', left: '50%', transform: 'translateX(-50%)',
              color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', fontWeight: 600,
              textAlign: 'center', pointerEvents: 'none'
            }}>
              {images[lightbox].alt} ({lightbox + 1} / {images.length})
            </p>

            {/* Fermer */}
            <button
              onClick={close}
              style={{
                position: 'fixed', top: '1.5rem', right: '1.5rem',
                background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)',
                color: 'white', width: '44px', height: '44px', borderRadius: '50%',
                fontSize: '1.3rem', cursor: 'pointer', display: 'flex',
                alignItems: 'center', justifyContent: 'center'
              }}
            >×</button>

            {/* Précédent */}
            <button
              onClick={e => { e.stopPropagation(); prev(); }}
              style={{
                position: 'fixed', left: '1.5rem', top: '50%', transform: 'translateY(-50%)',
                background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)',
                color: 'white', width: '44px', height: '44px', borderRadius: '50%',
                fontSize: '1.3rem', cursor: 'pointer', display: 'flex',
                alignItems: 'center', justifyContent: 'center'
              }}
            >‹</button>

            {/* Suivant */}
            <button
              onClick={e => { e.stopPropagation(); next(); }}
              style={{
                position: 'fixed', right: '1.5rem', top: '50%', transform: 'translateY(-50%)',
                background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)',
                color: 'white', width: '44px', height: '44px', borderRadius: '50%',
                fontSize: '1.3rem', cursor: 'pointer', display: 'flex',
                alignItems: 'center', justifyContent: 'center'
              }}
            >›</button>
          </div>
        )}

      </div>
    </section>
  );
}
