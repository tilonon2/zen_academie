import Navbar from '@/components/Navbar';
import InscriptionForm from '../components/InscriptionForm';

export const metadata = {
  title: "Fiche d'inscription — ZEN ACADÉMIE",
};

export default function InscriptionPage() {
  return (
    <>
      <Navbar />
      <div style={{ paddingTop: '80px', minHeight: '100vh', background: 'var(--background)' }}>
        <InscriptionForm />
      </div>
    </>
  );
}
