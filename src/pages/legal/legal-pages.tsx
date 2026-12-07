import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import logoCMMB from "@/assets/logo-cmmb.png.jpeg";

/* Informations de la CMMB (reprises des reçus de l'application) */
const CMMB = {
  nom: "Caisse du Mouvement Mutualiste Béninois (CMMB)",
  adresse: "C/718 Gbégamey, 02 BP 948 Cotonou, Bénin",
  tel: "+229 01 56 35 19 95",
  email: "contact@cmmb.bj",
  agrement: "n° L.02.0011.A du 04/01/2002",
};

/* Élément à compléter : visible en jaune pour ne pas être oublié */
function Todo({ children }: { children: ReactNode }) {
  return (
    <mark className="bg-yellow-200 text-gray-900 px-1 rounded">
      [À COMPLÉTER : {children}]
    </mark>
  );
}

function Section({ titre, children }: { titre: string; children: ReactNode }) {
  return (
    <section className="space-y-2">
      <h2 className="text-lg font-semibold text-green-800">{titre}</h2>
      <div className="space-y-2 text-sm leading-relaxed text-gray-700">{children}</div>
    </section>
  );
}

function LegalLayout({ titre, children }: { titre: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-3xl px-4 py-8 space-y-6">
        <div className="flex items-center justify-between">
          <img src={logoCMMB} alt="CMMB" className="h-12 w-auto" />
          <Link to="/login" className="text-sm text-green-700 hover:underline">
            ← Retour à la connexion
          </Link>
        </div>
        <h1 className="text-2xl font-bold text-gray-900">{titre}</h1>
        <div className="space-y-6 rounded-lg bg-white p-6 shadow-sm">{children}</div>
        <p className="text-center text-xs text-gray-500">
          <Link to="/mentions-legales" className="hover:underline">Mentions légales</Link>
          {" · "}
          <Link to="/confidentialite" className="hover:underline">Politique de confidentialité</Link>
        </p>
      </div>
    </div>
  );
}

/* ------------------------------ Mentions légales ------------------------------ */
export function MentionsLegalesPage() {
  return (
    <LegalLayout titre="Mentions légales">
      <Section titre="Éditeur de l'application">
        <p>
          {CMMB.nom}, institution mutualiste d'épargne et de crédit agréée sous le {CMMB.agrement}.
        </p>
        <p>Adresse : {CMMB.adresse}</p>
        <p>Téléphone : {CMMB.tel}</p>
        <p>Email : {CMMB.email}</p>
        <p>Forme juridique et numéro d'immatriculation : <Todo>forme juridique, RCCM et IFU de la CMMB</Todo></p>
      </Section>

      <Section titre="Responsable de la publication">
        <p><Todo>nom et fonction du responsable de la publication</Todo></p>
      </Section>

      <Section titre="Conception et développement">
        <p>Application conçue et développée par Hugues Akpado Tchede, développeur indépendant.</p>
        <p>Contact : <Todo>email ou téléphone du développeur</Todo></p>
      </Section>

      <Section titre="Hébergement">
        <p>Interface web : Vercel Inc. (États-Unis).</p>
        <p>Serveur de l'application : Render Services, Inc. (États-Unis).</p>
        <p>Base de données : <Todo>nom et pays du fournisseur de la base de données</Todo></p>
      </Section>

      <Section titre="Accès à l'application">
        <p>
          Cette application est réservée aux agents autorisés de la CMMB. Chaque agent dispose d'un
          compte personnel et de droits d'accès adaptés à sa fonction. Toute utilisation non
          autorisée est interdite.
        </p>
      </Section>

      <Section titre="Propriété intellectuelle">
        <p>
          Le nom, le logo et la marque CMMB appartiennent à la CMMB. L'application et son code sont
          la propriété de leurs titulaires respectifs, selon les conditions convenues entre la CMMB et
          le développeur : <Todo>précision sur la propriété et la licence du logiciel</Todo>.
        </p>
      </Section>

      <Section titre="Données personnelles">
        <p>
          Le traitement des données personnelles est décrit dans la{" "}
          <Link to="/confidentialite" className="text-green-700 underline">politique de confidentialité</Link>.
        </p>
      </Section>

      <Section titre="Droit applicable">
        <p>Les présentes mentions sont soumises au droit béninois.</p>
      </Section>
    </LegalLayout>
  );
}

/* ------------------------- Politique de confidentialité ------------------------- */
export function ConfidentialitePage() {
  return (
    <LegalLayout titre="Politique de confidentialité">
      <Section titre="1. Qui est responsable de vos données ?">
        <p>
          Le responsable du traitement est la {CMMB.nom}, {CMMB.adresse}. Contact : {CMMB.email} —
          {" "}{CMMB.tel}.
        </p>
        <p>
          Le développeur de l'application intervient comme prestataire technique, pour le compte de la
          CMMB.
        </p>
      </Section>

      <Section titre="2. Quelles données sont collectées ?">
        <p><strong>Pour les membres :</strong></p>
        <ul className="list-disc space-y-1 pl-5">
          <li>identité : nom, prénom, date de naissance, sexe, photo ;</li>
          <li>coordonnées : adresse, quartier, arrondissement, ville, numéros de téléphone ;</li>
          <li>profession ;</li>
          <li>pièce d'identité : type et numéro ;</li>
          <li>numéro de membre et date d'adhésion ;</li>
          <li>comptes d'épargne et opérations : dépôts, retraits, soldes, numéros de transaction.</li>
        </ul>
        <p><strong>Pour les agents de la CMMB :</strong> nom, prénom, adresse email, rôle, mot de passe
          (conservé sous forme chiffrée) et journal des actions effectuées dans l'application.</p>
      </Section>

      <Section titre="3. Pourquoi ces données sont-elles utilisées ?">
        <ul className="list-disc space-y-1 pl-5">
          <li>gérer les membres et leurs comptes d'épargne ;</li>
          <li>enregistrer les dépôts et les retraits, et éditer les reçus ;</li>
          <li>produire les rapports et le suivi de l'activité ;</li>
          <li>assurer la sécurité de l'application et la traçabilité des actions ;</li>
          <li>respecter les obligations légales et réglementaires de la CMMB.</li>
        </ul>
        <p>Fondement juridique retenu par la CMMB : <Todo>fondement juridique du traitement</Todo></p>
      </Section>

      <Section titre="4. Qui peut accéder à ces données ?">
        <p>
          Seuls les agents autorisés de la CMMB, selon leur rôle (administrateur, chargé d'épargne,
          caissier). Les données peuvent aussi être communiquées aux autorités habilitées, dans les cas
          prévus par la loi, et aux prestataires techniques qui hébergent l'application.
        </p>
      </Section>

      <Section titre="5. Où sont hébergées les données ?">
        <p>
          L'application est hébergée chez Vercel (interface), Render (serveur) et{" "}
          <Todo>fournisseur de la base de données</Todo>. Ces serveurs peuvent se trouver hors de la
          CEDEAO. Le transfert de données vers un pays tiers est soumis à l'autorisation de l'Autorité
          de Protection des Données Personnelles (APDP).
        </p>
        <p>Référence de l'autorisation de transfert : <Todo>numéro et date, ou mention « en cours »</Todo></p>
      </Section>

      <Section titre="6. Combien de temps les données sont-elles conservées ?">
        <p><Todo>durée de conservation décidée par la CMMB, par catégorie de données</Todo></p>
      </Section>

      <Section titre="7. Comment les données sont-elles protégées ?">
        <ul className="list-disc space-y-1 pl-5">
          <li>accès par compte personnel, avec des droits limités selon le rôle ;</li>
          <li>mots de passe conservés sous forme chiffrée ;</li>
          <li>sessions de connexion limitées à 12 heures ;</li>
          <li>connexion sécurisée (HTTPS) ;</li>
          <li>journal des actions effectuées dans l'application.</li>
        </ul>
        <p>
          En cas de violation de données, la CMMB informe l'APDP et les personnes concernées dans les
          conditions prévues par la loi.
        </p>
      </Section>

      <Section titre="8. Quels sont vos droits ?">
        <p>
          Vous pouvez demander l'accès à vos données, leur rectification ou leur suppression, dans les
          conditions prévues par la loi. Pour cela, contactez la CMMB : {CMMB.email} ou {CMMB.tel}.
        </p>
        <p>
          Si vous estimez que vos droits ne sont pas respectés, vous pouvez adresser une réclamation à
          l'Autorité de Protection des Données Personnelles (APDP) du Bénin : apdp.bj.
        </p>
      </Section>

      <Section titre="9. Formalités auprès de l'APDP">
        <p>
          Les traitements de données personnelles réalisés par cette application relèvent du Code du
          numérique de la République du Bénin (loi n° 2017-20 du 20 avril 2018, modifiée).
        </p>
        <p>Déclaration ou autorisation auprès de l'APDP : <Todo>numéro, date et nature (déclaration ou autorisation), ou mention « en cours »</Todo></p>
      </Section>

      <Section titre="10. Mise à jour">
        <p>Dernière mise à jour : <Todo>date</Todo></p>
      </Section>
    </LegalLayout>
  );
}