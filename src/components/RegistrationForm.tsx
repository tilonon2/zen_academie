import Link from 'next/link';

export default function RegistrationForm() {
  return (
    <section id="registration" style={{
      padding: 'clamp(4rem, 8vw, 8rem) 0',
      background: 'linear-gradient(180deg, var(--background) 0%, var(--background-light) 100%)',
      position: 'relative'
    }}>
      {/* Cyan glow */}
      <div style={{
        position: 'absolute',
        top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '600px', height: '600px',
        background: 'radial-gradient(circle, rgba(0,188,212,0.06) 0%, transparent 70%)',
        borderRadius: '50%',
        pointerEvents: 'none'
      }} />

      <div className="container" style={{ position: 'relative', textAlign: 'center' }}>
        <div className="section-title">
          <h2>REJOINDRE LE CLUB</h2>
          <p>Inscrivez votre enfant à la ZEN ACADÉMIE et offrez-lui la meilleure formation football.</p>
          <div className="cyan-bar" />
        </div>

        <div style={{
          display: 'inline-flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.5rem',
          marginTop: '1rem',
          background: 'var(--background-card)',
          padding: 'clamp(2rem, 5vw, 3.5rem) clamp(2rem, 6vw, 5rem)',
          borderRadius: '24px',
          border: '1px solid rgba(0,188,212,0.12)',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
        }}>
          <p style={{ fontSize: 'clamp(0.9rem, 2vw, 1.05rem)', maxWidth: '420px' }}>
            Accédez à notre fiche d&apos;inscription complète, remplissez-la et imprimez-la pour finaliser votre inscription au club.
          </p>
          <Link href="/inscription" className="btn btn-orange" style={{
            fontSize: 'clamp(0.85rem, 2vw, 1rem)',
            padding: 'clamp(0.9rem, 2vw, 1.2rem) clamp(1.5rem, 4vw, 3rem)'
          }}>
            📋 ACCÉDER À LA FICHE D&apos;INSCRIPTION
          </Link>
          <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.3)', marginTop: '-0.5rem' }}>
            * Le règlement s&apos;effectue exclusivement en espèces lors du dépôt de la fiche.
          </p>
        </div>
      </div>
    </section>
  );
}
