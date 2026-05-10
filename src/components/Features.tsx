import Image from 'next/image';

export default function Features() {
  const features = [
    {
      title: "Tranche d'âge",
      desc: "Nous accueillons les jeunes passionnés de 2 à 17 ans, répartis en catégories adaptées.",
      icon: "⚽",
      color: '#00bcd4'
    },
    {
      title: "Formation Technique",
      desc: "Apprentissage technique, motricité et tactique adaptés à chaque étape de croissance.",
      icon: "🏆",
      color: '#ff6d00'
    },
    {
      title: "Valeurs Sportives",
      desc: "Discipline, esprit d'équipe, confiance en soi et autonomie sont au cœur de notre pédagogie.",
      icon: "🌟",
      color: '#29b6f6'
    }
  ];

  return (
    <section id="about" style={{ 
      padding: 'clamp(4rem, 8vw, 8rem) 0', 
      background: 'var(--background)',
      position: 'relative'
    }}>
      {/* Subtle dot pattern */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundImage: 'radial-gradient(rgba(0,188,212,0.04) 1px, transparent 1px)',
        backgroundSize: '30px 30px',
        pointerEvents: 'none'
      }} />

      <div className="container" style={{ position: 'relative' }}>
        <div className="section-title">
          <h2>POURQUOI NOUS REJOINDRE ?</h2>
          <p>Nous accueillons les jeunes passionnés de football pour une formation adaptée à chaque étape de leur croissance.</p>
          <div className="cyan-bar" />
        </div>

        {/* Feature cards - responsive grid */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
          gap: '1.5rem' 
        }}>
          {features.map((f, i) => (
            <div key={i} className="reveal" style={{
              padding: 'clamp(1.5rem, 3vw, 2.5rem) clamp(1.2rem, 2.5vw, 2rem)',
              borderRadius: '24px',
              background: 'var(--background-card)',
              border: '1px solid rgba(255,255,255,0.05)',
              textAlign: 'center',
              transition: 'var(--transition)',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <div style={{
                position: 'absolute',
                top: 0,
                left: '50%',
                transform: 'translateX(-50%)',
                width: '120px',
                height: '2px',
                background: `linear-gradient(90deg, transparent, ${f.color}, transparent)`
              }} />
              <div style={{ 
                fontSize: 'clamp(2rem, 4vw, 3rem)', 
                marginBottom: '1.2rem',
                filter: 'drop-shadow(0 0 10px rgba(255,255,255,0.1))'
              }}>{f.icon}</div>
              <h3 style={{ marginBottom: '0.8rem', color: f.color, fontSize: 'clamp(1rem, 2vw, 1.2rem)' }}>{f.title}</h3>
              <p style={{ fontSize: 'clamp(0.85rem, 1.8vw, 0.95rem)' }}>{f.desc}</p>
            </div>
          ))}
        </div>

        {/* About Section with images - responsive */}
        <div style={{ 
          marginTop: 'clamp(4rem, 8vw, 8rem)', 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))', 
          gap: 'clamp(2rem, 4vw, 4rem)', 
          alignItems: 'center' 
        }}>
          <div className="reveal-left">
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.4rem 1rem',
              background: 'rgba(0,188,212,0.1)',
              border: '1px solid rgba(0,188,212,0.2)',
              borderRadius: '50px',
              marginBottom: '1.5rem',
              fontSize: '0.8rem',
              color: '#00bcd4',
              fontWeight: 600,
              letterSpacing: '1px',
              textTransform: 'uppercase'
            }}>
              NOTRE MISSION
            </div>
            <h2 style={{ marginBottom: '1.5rem', fontSize: 'clamp(1.6rem, 3.5vw, 2.2rem)' }}>
              BÂTIR L&apos;AVENIR DU{' '}
              <span style={{ 
                background: 'linear-gradient(135deg, #00bcd4, #29b6f6)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>FOOTBALL</span>
            </h2>
            <p style={{ marginBottom: '1.5rem', fontSize: 'clamp(0.9rem, 2vw, 1.05rem)' }}>
              La ZEN ACADÉMIE n&apos;est pas qu&apos;un simple club de football. C&apos;est un lieu où nous cultivons le talent brut pour en faire l&apos;excellence de demain. 
              Grâce à nos coachs certifiés et nos installations de qualité au Temple du Foot, nous offrons un environnement sain et compétitif.
            </p>
            <p style={{ fontSize: 'clamp(0.9rem, 2vw, 1.05rem)' }}>
              Chaque session est conçue pour améliorer non seulement les compétences techniques, mais aussi la confiance en soi et l&apos;autonomie de l&apos;enfant.
            </p>
            <a href="#registration" className="btn btn-secondary" style={{ marginTop: '2rem' }}>
              INSCRIVEZ VOTRE ENFANT
            </a>
          </div>

          {/* Image mosaic - 2x2 on desktop, 2 cols on mobile */}
          <div className="reveal-right" style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr 1fr', 
            gap: '0.8rem' 
          }}>
            <div style={{ 
              position: 'relative', 
              height: 'clamp(150px, 20vw, 260px)', 
              borderRadius: '16px', 
              overflow: 'hidden',
              border: '1px solid rgba(0,188,212,0.1)'
            }}>
              <Image src="/images/IMG-20260428-WA0002.jpg.jpeg" alt="Entraînement" fill style={{ objectFit: 'cover' }} />
            </div>
            <div style={{ 
              position: 'relative', 
              height: 'clamp(150px, 20vw, 260px)', 
              borderRadius: '16px', 
              overflow: 'hidden',
              marginTop: '1.5rem',
              border: '1px solid rgba(0,188,212,0.1)'
            }}>
              <Image src="/images/IMG-20260428-WA0003.jpg.jpeg" alt="Formation" fill style={{ objectFit: 'cover' }} />
            </div>
            <div style={{ 
              position: 'relative', 
              height: 'clamp(150px, 20vw, 260px)', 
              borderRadius: '16px', 
              overflow: 'hidden',
              marginTop: '-1.5rem',
              border: '1px solid rgba(0,188,212,0.1)'
            }}>
              <Image src="/images/IMG-20260428-WA0006.jpg.jpeg" alt="Esprit d'équipe" fill style={{ objectFit: 'cover' }} />
            </div>
            <div style={{ 
              position: 'relative', 
              height: 'clamp(150px, 20vw, 260px)', 
              borderRadius: '16px', 
              overflow: 'hidden',
              border: '1px solid rgba(0,188,212,0.1)'
            }}>
              <Image src="/images/IMG-20260428-WA0007.jpg.jpeg" alt="Compétition" fill style={{ objectFit: 'cover' }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
