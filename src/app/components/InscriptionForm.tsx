'use client';

import { useState, useRef } from 'react';
import styles from './InscriptionForm.module.css';

interface FormState {
  nom: string;
  prenom: string;
  genre: string;
  nationalite: string;
  dateNaissance: string;
  age: string;
  adresse: string;
  codePostal: string;
  ville: string;
  pays: string;
  mobile: string;
  email: string;
  nomPere: string;
  prenomPere: string;
  telPere: string;
  vitAvecPere: string;
  emailPere: string;
  nomMere: string;
  prenomMere: string;
  telMere: string;
  vitAvecMere: string;
  emailMere: string;
  profession: string;
  urgence: string;
  niveauFr: string;
  niveauEn: string;
  classe2024: string;
  classe2025: string;
  diplome: string;
  diplomeLieu: string;
  coursFr: boolean;
  coursEn: boolean;
}

const INIT: FormState = {
  nom: '', prenom: '', genre: '',
  nationalite: '', dateNaissance: '', age: '',
  adresse: '', codePostal: '', ville: '', pays: '',
  mobile: '', email: '',
  nomPere: '', prenomPere: '', telPere: '', vitAvecPere: '', emailPere: '',
  nomMere: '', prenomMere: '', telMere: '', vitAvecMere: '', emailMere: '',
  profession: '', urgence: '',
  niveauFr: '', niveauEn: '',
  classe2024: '', classe2025: '',
  diplome: '', diplomeLieu: '',
  coursFr: false, coursEn: false,
};

function Line({ value, flex = 1 }: { value: string; flex?: number }) {
  return (
    <span className={styles.line} style={{ flex }}>
      {value || ' '}
    </span>
  );
}

function Dot() {
  return <span className={styles.dot}>……………………………………………………………………………………………………………………………</span>;
}

export default function InscriptionForm() {
  const [form, setForm] = useState<FormState>(INIT);
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const photoInputRef = useRef<HTMLInputElement>(null);

  function set(key: keyof FormState) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const val = e.target.type === 'checkbox'
        ? (e.target as HTMLInputElement).checked
        : e.target.value;
      setForm(prev => ({ ...prev, [key]: val }));
    };
  }

  function handlePhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) setPhotoUrl(URL.createObjectURL(file));
  }

  return (
    <section className={styles.wrapper}>

      {/* ═══════════════ FORMULAIRE ÉCRAN ═══════════════ */}
      <div className={styles.screenForm}>
        <h2 className={styles.screenTitle}>Fiche d&apos;inscription — ZEN ACADÉMIE</h2>

        {/* ── Joueur ── */}
        <fieldset className={styles.fieldset}>
          <legend className={styles.legend}>Informations sur le joueur</legend>

          {/* Photo */}
          <div className={styles.photoRow}>
            <div className={styles.photoBox} onClick={() => photoInputRef.current?.click()}>
              {photoUrl
                ? <img src={photoUrl} alt="Photo" className={styles.photoPreview} />
                : <span className={styles.photoPlaceholder}>📷<br />Ajouter<br />une photo</span>
              }
            </div>
            <input
              ref={photoInputRef}
              type="file"
              accept="image/*"
              style={{ display: 'none' }}
              onChange={handlePhoto}
            />
          </div>

          <div className={styles.row}>
            <label className={styles.field}>
              <span>Nom de famille</span>
              <input value={form.nom} onChange={set('nom')} />
            </label>
            <label className={styles.field}>
              <span>Prénom</span>
              <input value={form.prenom} onChange={set('prenom')} />
            </label>
            <label className={styles.fieldSmall}>
              <span>Genre</span>
              <select value={form.genre} onChange={set('genre')}>
                <option value="">—</option>
                <option value="M">Masculin</option>
                <option value="F">Féminin</option>
              </select>
            </label>
          </div>

          <div className={styles.row}>
            <label className={styles.field}>
              <span>Nationalité</span>
              <input value={form.nationalite} onChange={set('nationalite')} />
            </label>
            <label className={styles.field}>
              <span>Date de naissance</span>
              <input type="date" value={form.dateNaissance} onChange={set('dateNaissance')} />
            </label>
            <label className={styles.fieldSmall}>
              <span>Âge</span>
              <input value={form.age} onChange={set('age')} />
            </label>
          </div>

          <div className={styles.row}>
            <label className={`${styles.field} ${styles.grow2}`}>
              <span>Adresse</span>
              <input value={form.adresse} onChange={set('adresse')} />
            </label>
            <label className={styles.fieldSmall}>
              <span>Code postal</span>
              <input value={form.codePostal} onChange={set('codePostal')} />
            </label>
            <label className={styles.field}>
              <span>Ville</span>
              <input value={form.ville} onChange={set('ville')} />
            </label>
            <label className={styles.field}>
              <span>Pays</span>
              <input value={form.pays} onChange={set('pays')} />
            </label>
          </div>

          <div className={styles.row}>
            <label className={styles.field}>
              <span>Mobile</span>
              <input value={form.mobile} onChange={set('mobile')} />
            </label>
            <label className={`${styles.field} ${styles.grow2}`}>
              <span>E-mail</span>
              <input type="email" value={form.email} onChange={set('email')} />
            </label>
          </div>
        </fieldset>

        {/* ── Parents ── */}
        <fieldset className={styles.fieldset}>
          <legend className={styles.legend}>Informations sur les parents</legend>

          <p className={styles.parentLabel}>Père</p>
          <div className={styles.row}>
            <label className={styles.field}>
              <span>Nom</span>
              <input value={form.nomPere} onChange={set('nomPere')} />
            </label>
            <label className={styles.field}>
              <span>Prénom</span>
              <input value={form.prenomPere} onChange={set('prenomPere')} />
            </label>
          </div>
          <div className={styles.row}>
            <label className={styles.field}>
              <span>Téléphone mobile</span>
              <input value={form.telPere} onChange={set('telPere')} />
            </label>
            <label className={styles.fieldInline}>
              <span>Vit avec l&apos;enfant</span>
              <div className={styles.radioGroup}>
                <label><input type="radio" name="vitPere" value="oui" checked={form.vitAvecPere === 'oui'} onChange={set('vitAvecPere')} /> Oui</label>
                <label><input type="radio" name="vitPere" value="non" checked={form.vitAvecPere === 'non'} onChange={set('vitAvecPere')} /> Non</label>
              </div>
            </label>
          </div>
          <div className={styles.row}>
            <label className={`${styles.field} ${styles.grow2}`}>
              <span>Adresse E-mail</span>
              <input type="email" value={form.emailPere} onChange={set('emailPere')} />
            </label>
          </div>

          <p className={styles.parentLabel}>Mère</p>
          <div className={styles.row}>
            <label className={styles.field}>
              <span>Nom</span>
              <input value={form.nomMere} onChange={set('nomMere')} />
            </label>
            <label className={styles.field}>
              <span>Prénom</span>
              <input value={form.prenomMere} onChange={set('prenomMere')} />
            </label>
          </div>
          <div className={styles.row}>
            <label className={styles.field}>
              <span>Téléphone mobile</span>
              <input value={form.telMere} onChange={set('telMere')} />
            </label>
            <label className={styles.fieldInline}>
              <span>Vit avec l&apos;enfant</span>
              <div className={styles.radioGroup}>
                <label><input type="radio" name="vitMere" value="oui" checked={form.vitAvecMere === 'oui'} onChange={set('vitAvecMere')} /> Oui</label>
                <label><input type="radio" name="vitMere" value="non" checked={form.vitAvecMere === 'non'} onChange={set('vitAvecMere')} /> Non</label>
              </div>
            </label>
          </div>
          <div className={styles.row}>
            <label className={`${styles.field} ${styles.grow2}`}>
              <span>Adresse E-mail</span>
              <input type="email" value={form.emailMere} onChange={set('emailMere')} />
            </label>
          </div>

          <div className={styles.row}>
            <label className={`${styles.field} ${styles.grow2}`}>
              <span>Profession d&apos;un des parents</span>
              <input value={form.profession} onChange={set('profession')} />
            </label>
          </div>
          <div className={styles.row}>
            <label className={`${styles.field} ${styles.grow2}`}>
              <span>Contact en cas d&apos;urgence (nom et téléphone)</span>
              <input value={form.urgence} onChange={set('urgence')} />
            </label>
          </div>
        </fieldset>

        {/* ── Scolarité ── */}
        <fieldset className={styles.fieldset}>
          <legend className={styles.legend}>Scolarité</legend>

          <div className={styles.row}>
            <label className={styles.fieldInline}>
              <span>Niveau en français</span>
              <div className={styles.radioGroup}>
                {['courant', 'intermediaire', 'debutant'].map(v => (
                  <label key={v}><input type="radio" name="niveauFr" value={v} checked={form.niveauFr === v} onChange={set('niveauFr')} /> {v.charAt(0).toUpperCase() + v.slice(1)}</label>
                ))}
              </div>
            </label>
            <label className={styles.fieldInline}>
              <span>Niveau en anglais</span>
              <div className={styles.radioGroup}>
                {['courant', 'intermediaire', 'debutant'].map(v => (
                  <label key={v}><input type="radio" name="niveauEn" value={v} checked={form.niveauEn === v} onChange={set('niveauEn')} /> {v.charAt(0).toUpperCase() + v.slice(1)}</label>
                ))}
              </div>
            </label>
          </div>

          <div className={styles.row}>
            <label className={styles.field}>
              <span>Classe suivie en 2024-2025</span>
              <input value={form.classe2024} onChange={set('classe2024')} />
            </label>
            <label className={styles.field}>
              <span>Classe suivie en 2025-2026</span>
              <input value={form.classe2025} onChange={set('classe2025')} />
            </label>
          </div>

          <div className={styles.row}>
            <label className={`${styles.field} ${styles.grow2}`}>
              <span>Dernier diplôme scolaire validé</span>
              <input value={form.diplome} onChange={set('diplome')} />
            </label>
            <label className={styles.field}>
              <span>Où</span>
              <input value={form.diplomeLieu} onChange={set('diplomeLieu')} />
            </label>
          </div>

          <div className={styles.checkGroup}>
            <p>Cours que votre enfant suivra à l&apos;Académie :</p>
            <label>
              <input type="checkbox" checked={form.coursFr} onChange={set('coursFr')} />
              Cours de français, 5 heures par semaine
            </label>
            <label>
              <input type="checkbox" checked={form.coursEn} onChange={set('coursEn')} />
              Cours d&apos;anglais, 2 heures par semaine
            </label>
          </div>
        </fieldset>

        <div className={styles.actions}>
          <button className={styles.printBtn} onClick={() => window.print()}>
            🖨 Imprimer
          </button>
        </div>
      </div>

      {/* ═══════════════ DOCUMENT IMPRESSION ═══════════════ */}
      <div id="inscription-print-doc" className={styles.printDoc} aria-hidden="true">

        {/* En-tête */}
        <div className={styles.printHeader}>
          <div className={styles.printLogoArea}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logo_club_sans_fond.png" alt="Logo ZEN ACADÉMIE" className={styles.printLogo} />
          </div>
          <div className={styles.printTitles}>
            <p className={styles.printMainTitle}>ZEN ACADÉMIE</p>
            <p className={styles.printSubTitle}>NOUS FORMONS LES STARS DE DEMAIN</p>
            <p className={styles.printMotto}>TRAVAIL - FORCE - PUISSANCE - TECHNIQUE</p>
          </div>
        </div>

        <div className={styles.printFormTitle}>
          FORMULAIRE D&apos;INSCRIPTION D&apos;ACCES AU CENTRE
        </div>

        <div className={styles.printInstructions}>
          <p>Enregistrez le formulaire avant de le remplir, ou imprimez-le si vous souhaitez le remplir sous forme manuscrite.</p>
          <p>Les 3 pages du formulaire d&apos;inscription doivent être <u>remplies et signées par les parents</u> (ou par 1 parent).</p>
          <p>Le renvoyer au responsable du centre</p>
          <p>Contacts : +225 07 12 04 62 22 / +225 07 47 19 88 19</p>
          <p>Responsable : Coach <strong>YOBOU THOME DILANE</strong></p>
        </div>

        {/* Section joueur */}
        <div className={styles.printSection}>
          <div className={styles.printSectionTitle}><em>Informations sur le <u>joueur</u></em></div>

          <div className={styles.printJoueurContent}>
            <div className={styles.printJoueurFields}>
              <div className={styles.printRow}>
                <span className={styles.printLabel}>Nom de famille :</span>
                <Line value={form.nom} flex={2} />
                <span className={styles.printLabel}>Prénom :</span>
                <Line value={form.prenom} flex={2} />
                <span className={styles.printLabel}>Masculin</span>
                <span className={styles.printCheck}>{form.genre === 'M' ? '☑' : '☐'}</span>
                <span className={styles.printLabel}>Féminin</span>
                <span className={styles.printCheck}>{form.genre === 'F' ? '☑' : '☐'}</span>
              </div>

              <div className={styles.printRow}>
                <span className={styles.printLabel}>Nationalité :</span>
                <Line value={form.nationalite} flex={2} />
                <span className={styles.printLabel}>Date de naissance :</span>
                <Line value={form.dateNaissance} flex={1.5} />
                <span className={styles.printLabel}>Age du joueur :</span>
                <Line value={form.age} flex={1} />
              </div>

              <div className={styles.printRow}>
                <span className={styles.printLabel}>Adresse :</span>
                <Line value={form.adresse} flex={2} />
                <span className={styles.printLabel}>Code postal :</span>
                <Line value={form.codePostal} flex={1} />
                <span className={styles.printLabel}>Ville :</span>
                <Line value={form.ville} flex={1.5} />
                <span className={styles.printLabel}>Pays :</span>
                <Line value={form.pays} flex={1.5} />
              </div>

              <div className={styles.printRow}>
                <span className={styles.printLabel}>Mobile :</span>
                <Line value={form.mobile} flex={2} />
                <span className={styles.printLabel}>E-mail :</span>
                <Line value={form.email} flex={3} />
              </div>
            </div>

            <div className={styles.printPhoto}>
              <div className={styles.printPhotoBox}>
                {photoUrl
                  ? <img src={photoUrl} alt="Photo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  : 'Photo'
                }
              </div>
            </div>
          </div>
        </div>

        {/* Section parents */}
        <div className={styles.printSection}>
          <div className={styles.printSectionTitle}><em>Informations sur les <u>parents</u></em></div>

          {/* Père */}
          <div className={styles.printParentRow}>
            <div className={styles.printParentFields}>
              <div className={styles.printRow}>
                <span className={styles.printLabel}>Nom du père :</span>
                <Line value={form.nomPere} flex={2} />
                <span className={styles.printLabel}>Prénom :</span>
                <Line value={form.prenomPere} flex={2} />
              </div>
              <div className={styles.printRow}>
                <span className={styles.printLabel}>Téléphone mobile :</span>
                <Line value={form.telPere} flex={3} />
                <span className={styles.printLabel}>Vit avec l&apos;enfant :</span>
                <span className={styles.printLabel}>oui</span>
                <span className={styles.printCheck}>{form.vitAvecPere === 'oui' ? '☑' : '☐'}</span>
                <span className={styles.printLabel}>non</span>
                <span className={styles.printCheck}>{form.vitAvecPere === 'non' ? '☑' : '☐'}</span>
              </div>
              <div className={styles.printRow}>
                <span className={styles.printLabel}>Adresse E-mail :</span>
                <Line value={form.emailPere} flex={4} />
                <span className={styles.printLabel}><strong>Signature :</strong></span>
              </div>
            </div>
            <div className={styles.printSigBox} />
          </div>

          {/* Mère */}
          <div className={styles.printParentRow}>
            <div className={styles.printParentFields}>
              <div className={styles.printRow}>
                <span className={styles.printLabel}>Nom de la mère :</span>
                <Line value={form.nomMere} flex={2} />
                <span className={styles.printLabel}>Prénom :</span>
                <Line value={form.prenomMere} flex={2} />
              </div>
              <div className={styles.printRow}>
                <span className={styles.printLabel}>Téléphone mobile :</span>
                <Line value={form.telMere} flex={3} />
                <span className={styles.printLabel}>Vit avec l&apos;enfant :</span>
                <span className={styles.printLabel}>oui</span>
                <span className={styles.printCheck}>{form.vitAvecMere === 'oui' ? '☑' : '☐'}</span>
                <span className={styles.printLabel}>non</span>
                <span className={styles.printCheck}>{form.vitAvecMere === 'non' ? '☑' : '☐'}</span>
              </div>
              <div className={styles.printRow}>
                <span className={styles.printLabel}>Adresse E-mail :</span>
                <Line value={form.emailMere} flex={4} />
                <span className={styles.printLabel}><strong>Signature :</strong></span>
              </div>
            </div>
            <div className={styles.printSigBox} />
          </div>

          <div className={styles.printRow} style={{ marginTop: '6pt' }}>
            <span className={styles.printLabel}><em><strong>Profession d&apos;un des parents</strong> :</em></span>
            <Dot />
            <Line value={form.profession} flex={4} />
          </div>

          <div className={styles.printRow} style={{ marginTop: '4pt' }}>
            <span className={styles.printLabel}><em><strong>Contact en cas d&apos;urgence :</strong></em> Nom et téléphone :</span>
            <Line value={form.urgence} flex={4} />
          </div>
        </div>

        {/* Section scolarité */}
        <div className={styles.printSection}>
          <div className={styles.printSectionTitle}><em>Scolarité</em></div>

          <div className={styles.printRow}>
            <span className={styles.printLabel}>Niveau en français :</span>
            <span className={styles.printCheck}>{form.niveauFr === 'courant' ? '☑' : '☐'}</span>
            <span className={styles.printLabel}>Courant</span>
            <span className={styles.printCheck}>{form.niveauFr === 'intermediaire' ? '☑' : '☐'}</span>
            <span className={styles.printLabel}>Intermédiaire</span>
            <span className={styles.printCheck}>{form.niveauFr === 'debutant' ? '☑' : '☐'}</span>
            <span className={styles.printLabel}>Débutant</span>
          </div>
          <div className={styles.printRow}>
            <span className={styles.printLabel}>Niveau en anglais :</span>
            <span className={styles.printCheck}>{form.niveauEn === 'courant' ? '☑' : '☐'}</span>
            <span className={styles.printLabel}>Courant</span>
            <span className={styles.printCheck}>{form.niveauEn === 'intermediaire' ? '☑' : '☐'}</span>
            <span className={styles.printLabel}>Intermédiaire</span>
            <span className={styles.printCheck}>{form.niveauEn === 'debutant' ? '☑' : '☐'}</span>
            <span className={styles.printLabel}>Débutant</span>
          </div>

          <div className={styles.printRow} style={{ marginTop: '6pt' }}>
            <span className={styles.printLabel}>Classe suivie en 2024-2025 :</span>
            <Line value={form.classe2024} flex={2} />
            <span className={styles.printLabel}>Classe qui sera suivie en 2025-2026 :</span>
            <Line value={form.classe2025} flex={2} />
          </div>

          <div className={styles.printRow} style={{ marginTop: '6pt' }}>
            <span className={styles.printLabel}>Dernier diplôme scolaire validé :</span>
            <Line value={form.diplome} flex={3} />
            <span className={styles.printLabel}>Où.</span>
            <Line value={form.diplomeLieu} flex={2} />
          </div>

          <div className={styles.printCours}>
            <p>Cours que votre enfant suivra à l&apos;Académie :</p>
            <p><span className={styles.printCheck}>{form.coursFr ? '☑' : '☐'}</span> Cours de français, 5 heures par semaine</p>
            <p><span className={styles.printCheck}>{form.coursEn ? '☑' : '☐'}</span> Cours d&apos;anglais, 2 heures par semaine</p>
          </div>
        </div>

        <div className={styles.printFooter}>
          ZEN ACADÉMIE — Marcory Zone 4, Rue Ministre, Complexe Temple du Foot, Abidjan.
        </div>
      </div>
    </section>
  );
}
