import Image from 'next/image';

export default function Hero() {
  return (
    <section className="hero" style={{
      position: 'relative',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      color: 'var(--white)',
      overflow: 'hidden'
    }}>
      {/* Background Image */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0
      }}>
        <Image
          src="/images/IMG_3189.JPG.jpeg"
          alt="Zen Académie Football"
          fill
          style={{ objectFit: 'cover' }}
          priority
        />
        {/* Multi-layer gradient overlay with navy blue */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: `
            linear-gradient(135deg, rgba(6,14,46,0.95) 0%, rgba(6,14,46,0.75) 40%, rgba(6,14,46,0.4) 100%),
            linear-gradient(to top, rgba(6,14,46,1) 0%, transparent 40%)
          `
        }} />
        {/* Cyan accent glow */}
        <div style={{
          position: 'absolute',
          bottom: '-20%',
          right: '10%',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(0,188,212,0.1) 0%, transparent 70%)',
          borderRadius: '50%'
        }} />
        {/* Orange accent glow */}
        <div style={{
          position: 'absolute',
          top: '20%',
          left: '-5%',
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, rgba(255,109,0,0.06) 0%, transparent 70%)',
          borderRadius: '50%'
        }} />
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="reveal" style={{ maxWidth: '750px' }}>
          {/* Badge */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.5rem 1.2rem',
            background: 'rgba(0,188,212,0.12)',
            border: '1px solid rgba(0,188,212,0.3)',
            borderRadius: '50px',
            marginBottom: '2rem',
            fontSize: 'clamp(0.7rem, 2vw, 0.85rem)',
            color: '#00bcd4',
            fontWeight: 600,
            letterSpacing: '1px',
            textTransform: 'uppercase'
          }}>
            ⚽ La prochaine génération de champions
          </div>

          <h1 style={{ 
            fontSize: 'clamp(2.2rem, 6vw, 4.5rem)', 
            marginBottom: '1.5rem',
            lineHeight: 1.05
          }}>
            REJOIGNEZ LA{' '}
            <span style={{ 
              background: 'linear-gradient(135deg, #00bcd4, #29b6f6, #4dd0e1)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              ZEN ACADÉMIE
            </span>
          </h1>

          <p style={{ 
            fontSize: 'clamp(0.95rem, 2.5vw, 1.2rem)', 
            color: 'rgba(255,255,255,0.75)', 
            marginBottom: '2.5rem',
            lineHeight: 1.7,
            maxWidth: '600px'
          }}>
            L&apos;excellence dès le plus jeune âge ! Offrez à votre enfant l&apos;opportunité de développer son talent, sa discipline et son esprit d&apos;équipe dans un cadre structuré et passionnant.
          </p>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a href="#registration" className="btn btn-orange" style={{ fontSize: 'clamp(0.8rem, 2vw, 0.95rem)' }}>
              REJOINDRE L&apos;AVENTURE
            </a>
            <a href="#about" className="btn btn-outline">
              EN SAVOIR PLUS
            </a>
          </div>

          {/* Stats bar */}
          <div className="hero-stats" style={{
            display: 'flex',
            gap: 'clamp(1.5rem, 4vw, 3rem)',
            marginTop: '3rem',
            paddingTop: '2rem',
            borderTop: '1px solid rgba(255,255,255,0.1)'
          }}>
            {[
              { value: '2-17', label: 'ans' },
              { value: '4', label: 'catégories' },
              { value: '100%', label: 'passion' }
            ].map((s, i) => (
              <div key={i}>
                <div style={{ 
                  fontSize: 'clamp(1.5rem, 3vw, 2rem)', 
                  fontWeight: 900, 
                  color: '#00bcd4',
                  lineHeight: 1
                }}>{s.value}</div>
                <div style={{ 
                  fontSize: 'clamp(0.7rem, 1.5vw, 0.85rem)', 
                  color: 'rgba(255,255,255,0.5)',
                  marginTop: '0.3rem',
                  textTransform: 'uppercase',
                  letterSpacing: '1px'
                }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
