// Contenu du site DCG. Chaque semaine ajoutée par Claude vient compléter WEEKS et CONTENT.
window.DCG = {
  start: "2026-12-21",
  programme: "https://claude.ai/artifact/EuMCxS2bhmQFdGKo9e72p2",
  subjects: [
    { id: "compta", ue: "UE 9", name: "Comptabilité", color: "#2459d6", doc: "https://claude.ai/artifact/D58gvh5Hxj2gWw2ymH6d8U" },
    { id: "droit", ue: "UE 1", name: "Droit", color: "#7b3fc6", doc: "https://claude.ai/artifact/H1JSzCvQFhig6eWaBYnD7i" },
    { id: "eco", ue: "UE 5", name: "Économie", color: "#e0701d", doc: "https://claude.ai/artifact/8GyULx91jESCBK2qBeYaD2" },
    { id: "anglais", ue: "UE 12", name: "Anglais", color: "#d1335b", doc: "https://claude.ai/artifact/2TE3h5Ce3xWkP3SwfQ9XSy" }
  ],

  weeks: {
    1: {
      title: "Les bases : bilan, sources du droit, PIB et vocabulaire",
      note: "Semaine des fêtes : si tu manques de temps, garde en priorité la comptabilité.",
      days: [
        { d: "Lundi", tasks: [{ id: "w1-lun", s: "compta", label: "Cours : l'entreprise et ses comptes", min: 90, tab: "cours" }] },
        { d: "Mardi", tasks: [{ id: "w1-mar", s: "droit", label: "Cours + méthode du cas pratique", min: 90, tab: "cours" }] },
        { d: "Mercredi", tasks: [{ id: "w1-mer", s: "compta", label: "Exercices 1, 2 et 3", min: 90, tab: "exercices" }] },
        { d: "Jeudi", tasks: [{ id: "w1-jeu", s: "eco", label: "Cours PIB, inflation, chômage + exercices", min: 90, tab: "cours" }] },
        { d: "Vendredi", tasks: [{ id: "w1-ven", s: "anglais", label: "Test de niveau, vocabulaire, reading, writing", min: 90, tab: "cours" }] },
        { d: "Samedi", tasks: [
          { id: "w1-sam-a", s: "compta", label: "Cas complet : le studio Pixel", min: 90, tab: "exercices" },
          { id: "w1-sam-b", s: "droit", label: "Exercices et cas pratiques", min: 90, tab: "exercices" }
        ] },
        { d: "Dimanche", tasks: [
          { id: "w1-dim-a", s: "compta", label: "Fiche + QCM + acquis", min: 30, tab: "tests" },
          { id: "w1-dim-b", s: "droit", label: "Fiche + QCM + acquis", min: 20, tab: "tests" },
          { id: "w1-dim-c", s: "eco", label: "Fiche + QCM + acquis", min: 20, tab: "tests" },
          { id: "w1-dim-d", s: "anglais", label: "Flashcards + QCM", min: 20, tab: "tests" }
        ] }
      ]
    }
  },

  content: {
    compta: {
      1: {
        cours: `## L'entreprise et ses comptes

### 1. À quoi sert la comptabilité

La comptabilité enregistre toutes les opérations d'une entreprise pour produire chaque année des comptes fiables. Elle sert trois publics :

- **les dirigeants**, pour savoir si l'entreprise gagne de l'argent et piloter ;
- **les tiers** (associés, banques, fournisseurs), pour juger de sa solidité ;
- **l'État**, car le bénéfice sert de base au calcul de l'impôt.

### 2. Les flux de l'entreprise

Chaque échange crée deux flux de sens opposés :

- un **flux réel** : un bien ou un service qui entre ou qui sort ;
- un **flux financier** : de l'argent qui sort ou qui entre, en sens inverse.

Exemple : l'entreprise achète pour 1 000 € de marchandises. Les marchandises entrent, l'argent sort.

Le flux financier peut être **immédiat** (paiement comptant) ou **différé** (paiement à 30 jours) : dans ce cas, il crée une dette ou une créance. Cette logique « à deux côtés » fonde la partie double, vue en semaine 2.

### 3. Le bilan : une photographie

Le bilan montre ce que l'entreprise possède et ce qu'elle doit, **à une date précise**.

**L'actif** : ce que l'entreprise possède et utilise.

- **Actif immobilisé** : biens durables. Incorporels (logiciel, marque), corporels (local, machine, véhicule), financiers (titres à long terme, dépôts de garantie).
- **Actif circulant** : stocks, créances clients, disponibilités (banque, caisse).

**Le passif** : d'où vient l'argent qui a financé l'actif.

- **Capitaux propres** : capital apporté par les associés + résultat de l'exercice.
- **Dettes** : emprunts, dettes fournisseurs, dettes fiscales et sociales.

Règle d'or : **Total actif = Total passif**.

| Actif | Montant | Passif | Montant |
| --- | --- | --- | --- |
| Camionnette | 20 000 € | Capital | 10 000 € |
| Banque | 5 000 € | Emprunt | 15 000 € |
| **Total** | **25 000 €** | **Total** | **25 000 €** |

### 4. Le compte de résultat : un film

Il montre ce que l'entreprise a dépensé et gagné **pendant l'exercice**.

- **Charges** : achats, loyers, salaires, impôts et taxes, intérêts, dotations aux amortissements.
- **Produits** : ventes, prestations de services, intérêts reçus.

**Résultat = Produits − Charges** : bénéfice s'il est positif, perte s'il est négatif.

Trois niveaux :

1. **Exploitation** : l'activité normale.
2. **Financier** : les intérêts.
3. **Exceptionnel** : depuis 2025, réservé aux événements majeurs et inhabituels.

### 5. Le lien entre les deux

Le résultat du compte de résultat apparaît aussi au passif du bilan, dans les capitaux propres.

> Le bilan dit où en est l'entreprise à une date ; le compte de résultat dit comment elle a gagné ou perdu de l'argent pendant l'année.`,
        exercices: [
          {
            id: "c1-e1", titre: "Exercice 1 — Ranger chaque élément", duree: "30 min",
            enonce: `Indique pour chaque élément s'il s'agit d'un actif, d'un passif, d'une charge ou d'un produit, puis sa catégorie (actif immobilisé, actif circulant, capitaux propres, dettes, exploitation, financier).

1. Un camion de livraison
2. Le stock de marchandises
3. Un emprunt bancaire
4. La facture d'électricité de l'année
5. Les ventes de marchandises
6. Les salaires versés
7. Le capital apporté par les associés
8. Une somme qu'un client doit encore
9. Une somme due à un fournisseur
10. L'argent sur le compte bancaire
11. Un logiciel de gestion acheté pour plusieurs années
12. Les intérêts payés sur l'emprunt
13. Le loyer du local
14. Les intérêts reçus sur un placement`,
            corrige: `| Élément | Nature | Catégorie |
| --- | --- | --- |
| 1. Camion | Actif | Immobilisé (corporel) |
| 2. Stock | Actif | Circulant |
| 3. Emprunt | Passif | Dettes |
| 4. Électricité | Charge | Exploitation |
| 5. Ventes | Produit | Exploitation |
| 6. Salaires | Charge | Exploitation |
| 7. Capital | Passif | Capitaux propres |
| 8. Client | Actif | Circulant (créance) |
| 9. Fournisseur | Passif | Dettes |
| 10. Banque | Actif | Circulant (disponibilités) |
| 11. Logiciel | Actif | Immobilisé (incorporel) |
| 12. Intérêts payés | Charge | Financier |
| 13. Loyer | Charge | Exploitation |
| 14. Intérêts reçus | Produit | Financier |

Erreur fréquente : classer le camion en charge. Il sert plusieurs années, donc c'est un actif ; son usure deviendra une charge (l'amortissement, mois 4).`
          },
          {
            id: "c1-e2", titre: "Exercice 2 — Analyser les flux", duree: "20 min",
            enonce: `Pour chaque opération, indique le flux réel et le flux financier, et si le flux financier est immédiat ou différé.

1. Achat de marchandises pour 2 000 €, payé immédiatement par virement.
2. Vente de marchandises pour 3 500 €, payable dans 30 jours.
3. Paiement du loyer du mois : 800 €.
4. La banque accorde un emprunt de 20 000 €, versé sur le compte.
5. Paiement des salaires du mois : 4 000 €.

Piège : une opération n'a pas de flux réel. Laquelle ?`,
            corrige: `| Opération | Flux réel | Flux financier |
| --- | --- | --- |
| 1. Achat | Entrée de marchandises | Sortie d'argent, immédiate |
| 2. Vente à 30 jours | Sortie de marchandises | Entrée d'argent, différée |
| 3. Loyer | Entrée d'un service | Sortie d'argent, immédiate |
| 4. Emprunt | Aucun | Entrée d'argent contre une dette |
| 5. Salaires | Entrée d'un service (travail) | Sortie d'argent, immédiate |

L'emprunt est un échange purement financier : aucun bien ni service ne circule.`
          },
          {
            id: "c1-e3", titre: "Exercice 3 — Construire un bilan", duree: "40 min",
            enonce: `Boulangerie « Au Bon Pain » au 31 décembre 2026 :

- Local commercial : 120 000 €
- Fours et matériel : 45 000 €
- Stock de farine et d'ingrédients : 3 000 €
- Sommes dues par les clients : 1 500 €
- Compte bancaire : 8 500 €
- Emprunt bancaire : 90 000 €
- Dettes fournisseurs : 4 000 €
- Dettes fiscales et sociales : 6 000 €
- Résultat de l'exercice (bénéfice) : 18 000 €
- Capital : inconnu

1. Présente le bilan en séparant actif immobilisé, actif circulant, capitaux propres et dettes.
2. Calcule le capital.
3. Quelle part de l'actif est financée par des dettes ?`,
            corrige: `| Actif | Montant | Passif | Montant |
| --- | --- | --- | --- |
| Local | 120 000 € | Capital | **60 000 €** |
| Matériel | 45 000 € | Résultat | 18 000 € |
| Stock | 3 000 € | Emprunt | 90 000 € |
| Clients | 1 500 € | Fournisseurs | 4 000 € |
| Banque | 8 500 € | Dettes fiscales et sociales | 6 000 € |
| **Total** | **178 000 €** | **Total** | **178 000 €** |

- Actif immobilisé : 165 000 € ; actif circulant : 13 000 €.
- Capital : 178 000 − 18 000 − 100 000 = **60 000 €**.
- Part financée par des dettes : 100 000 ÷ 178 000 ≈ **56 %**.`
          },
          {
            id: "c1-e4", titre: "Cas du samedi — Le studio Pixel", duree: "1 h 30",
            enonce: `Opérations 2026 du studio de design Pixel :

- Prestations de services facturées : 85 000 €
- Fournitures de bureau : 2 500 €
- Loyer : 9 600 €
- Abonnements logiciels : 3 400 €
- Salaires bruts : 28 000 €
- Charges sociales patronales : 12 000 €
- Impôts et taxes : 1 200 €
- Dotations aux amortissements : 3 000 €
- Intérêts payés sur l'emprunt : 800 €
- Intérêts reçus sur un compte d'épargne : 150 €

**Partie 1.** Classe chaque ligne, puis calcule le résultat d'exploitation, le résultat financier et le résultat de l'exercice (sans impôt).

**Partie 2.** Bilan au 31/12/2026 : matériel informatique 12 000 €, logiciels 4 000 €, clients 9 000 €, banque 21 650 €, capital 10 000 €, emprunt 8 000 €, fournisseurs 2 400 €, dettes fiscales et sociales 1 600 €, résultat à trouver.

5. Présente le bilan et déduis-en le résultat.
6. Compare avec la partie 1. Pourquoi est-ce logique ?
7. Un bénéfice veut-il dire autant d'argent en plus sur le compte bancaire ?`,
            corrige: `- Charges d'exploitation : 2 500 + 9 600 + 3 400 + 28 000 + 12 000 + 1 200 + 3 000 = **59 700 €**
- Résultat d'exploitation : 85 000 − 59 700 = **25 300 €**
- Résultat financier : 150 − 800 = **−650 €**
- Résultat de l'exercice : **24 650 €**

Bilan : actif = 12 000 + 4 000 + 9 000 + 21 650 = **46 650 €**. Passif hors résultat = 10 000 + 8 000 + 2 400 + 1 600 = 22 000 €. Résultat = 46 650 − 22 000 = **24 650 €**.

6. Même résultat : le bénéfice de l'année s'ajoute aux capitaux propres.

7. Non. 9 000 € de ventes ne sont pas encore encaissées, les amortissements ne font sortir aucun argent, et rembourser un emprunt ou acheter du matériel fait sortir de l'argent sans être une charge.`
          }
        ],
        fiche: `| Notion | À retenir |
| --- | --- |
| Flux | Chaque opération = un flux réel et un flux financier en sens inverse. |
| Bilan | Photographie à une date : actif (emplois) = passif (ressources). |
| Actif | Immobilisé (durable) + circulant (stocks, créances, banque). |
| Passif | Capitaux propres (capital + résultat) + dettes. |
| Compte de résultat | Film d'une période : résultat = produits − charges. |
| Niveaux | Exploitation, financier, exceptionnel (événement majeur et inhabituel). |
| Lien | Le résultat se retrouve dans les capitaux propres. |`,
        acquis: [
          { id: "c1-a1", label: "Je sais expliquer la différence entre bilan et compte de résultat (photo / film)." },
          { id: "c1-a2", label: "Je sais dire si un ordinateur est un actif ou une charge, et pourquoi." },
          { id: "c1-a3", label: "Je sais citer les deux grandes parties de l'actif et du passif." },
          { id: "c1-a4", label: "Je sais expliquer pourquoi total actif = total passif." },
          { id: "c1-a5", label: "Je sais expliquer pourquoi un bénéfice n'est pas de l'argent en banque." }
        ],
        qcm: [
          { id: "c1-q1", tag: "Bilan", q: "Le bilan représente…", o: ["L'activité de l'année", "Le patrimoine de l'entreprise à une date précise", "La trésorerie du mois"], a: 1, e: "Le bilan est une photographie à une date ; le compte de résultat est le film de l'année." },
          { id: "c1-q2", tag: "Actif immobilisé", q: "Un ordinateur acheté pour être utilisé 3 ans est…", o: ["Une charge", "Un actif circulant", "Un actif immobilisé"], a: 2, e: "Il reste durablement dans l'entreprise : c'est une immobilisation corporelle." },
          { id: "c1-q3", tag: "Passif", q: "Les sommes dues aux fournisseurs figurent…", o: ["À l'actif", "Au passif, dans les dettes", "Dans les charges"], a: 1, e: "C'est une dette de l'entreprise envers un tiers." },
          { id: "c1-q4", tag: "Compte de résultat", q: "Le résultat de l'exercice est égal à…", o: ["Produits − Charges", "Actif − Passif", "Ventes − Achats"], a: 0, e: "Résultat = Produits − Charges ; il apparaît ensuite dans les capitaux propres." },
          { id: "c1-q5", tag: "Compte de résultat", q: "Les intérêts payés sur un emprunt sont…", o: ["Une charge d'exploitation", "Une charge financière", "Une dette"], a: 1, e: "Tout ce qui touche au coût de l'argent emprunté est financier." },
          { id: "c1-q6", tag: "Résultat et trésorerie", q: "Un bénéfice de 10 000 € signifie que le compte bancaire a augmenté de 10 000 €.", o: ["Vrai", "Faux, pas forcément"], a: 1, e: "Ventes non encaissées, amortissements, remboursements d'emprunt : bénéfice et trésorerie diffèrent." },
          { id: "c1-q7", tag: "Compte de résultat", q: "Depuis 2025, le résultat exceptionnel regroupe…", o: ["Toutes les ventes de matériel", "Les charges et produits liés à un événement majeur et inhabituel", "Toutes les amendes"], a: 1, e: "La nouvelle définition du plan comptable réserve l'exceptionnel aux événements majeurs et inhabituels." }
        ],
        cartes: [
          ["Bilan", "Photographie du patrimoine à une date : actif = passif."],
          ["Compte de résultat", "Film de l'exercice : résultat = produits − charges."],
          ["Actif immobilisé", "Biens durables : incorporels, corporels, financiers."],
          ["Actif circulant", "Stocks, créances clients, disponibilités."],
          ["Capitaux propres", "Capital apporté + résultat de l'exercice."],
          ["Flux réel / flux financier", "Un bien ou service d'un côté, de l'argent en sens inverse."],
          ["Créance", "Somme qu'un tiers (souvent un client) doit à l'entreprise."],
          ["Résultat exceptionnel (depuis 2025)", "Charges et produits liés à un événement majeur et inhabituel."]
        ]
      }
    },

    droit: {
      1: {
        cours: `## Le droit, ses sources et ses juges

### 1. La règle de droit

Elle a trois caractères :

- **générale et impersonnelle** : elle vise tout le monde ou une catégorie, jamais une personne nommée ;
- **obligatoire** : chacun doit la respecter ;
- **coercitive** : l'État peut imposer son respect par une sanction.

C'est la sanction étatique qui la distingue de la morale.

- **Droit objectif** : l'ensemble des règles.
- **Droits subjectifs** : les prérogatives qu'une personne en tire (ton droit de propriété).

### 2. Les branches du droit

- **Droit public** : relations avec l'État ou une personne publique (constitutionnel, administratif, fiscal).
- **Droit privé** : relations entre particuliers ou entreprises (civil, affaires, travail).

### 3. Les sources du droit

- **La Constitution de 1958** et le bloc de constitutionnalité (DDHC de 1789, Préambule de 1946, Charte de l'environnement de 2004).
- **Les traités et le droit de l'Union européenne** : supérieurs aux lois (article 55 de la Constitution).
- **La loi** : votée par le Parlement.
- **Les règlements** : décrets, puis arrêtés (ministres, préfets, maires).
- **La jurisprudence** : les décisions des juges, surtout de la Cour de cassation et du Conseil d'État.
- **La coutume** : usage répété et ressenti comme obligatoire, rare aujourd'hui.

### 4. La hiérarchie des normes

1. Bloc de constitutionnalité
2. Traités et droit de l'Union européenne
3. Lois
4. Règlements (décrets, puis arrêtés)

- **Conseil constitutionnel** : vérifie qu'une loi respecte la Constitution, avant promulgation ou par une **QPC** soulevée lors d'un procès (filtre par la Cour de cassation ou le Conseil d'État ; une loi jugée contraire est abrogée).
- **Juges ordinaires** : écartent une loi contraire à un traité.
- **Juge administratif** : annule un règlement contraire à la loi.

### 5. Les tribunaux

**Ordre judiciaire** (litiges privés et infractions) :

- tribunal judiciaire : litiges civils ;
- tribunal de commerce : litiges entre commerçants ou sociétés commerciales ;
- conseil de prud'hommes : salarié contre employeur ;
- tribunal de police, tribunal correctionnel, cour d'assises : contraventions, délits, crimes.

**Ordre administratif** : tribunal administratif → cour administrative d'appel → Conseil d'État.

**Recours** : la cour d'appel rejuge les faits et le droit ; la Cour de cassation vérifie seulement l'application du droit.

### Méthode du cas pratique

1. **Faits qualifiés** juridiquement.
2. **Problème de droit** : question générale, sans prénoms.
3. **Règle de droit** (la majeure).
4. **Application** aux faits (la mineure).
5. **Conclusion** claire.`,
        exercices: [
          {
            id: "d1-e1", titre: "Exercice 1 — Remettre en ordre", duree: "10 min",
            enonce: `Classe du plus haut au plus bas : un arrêté du maire de Bordeaux, la DDHC de 1789, un règlement de l'Union européenne, une loi sur le commerce électronique, un décret d'application de cette loi.`,
            corrige: `1. DDHC de 1789 (bloc de constitutionnalité)
2. Règlement de l'Union européenne
3. Loi
4. Décret d'application
5. Arrêté du maire`
          },
          {
            id: "d1-e2", titre: "Exercice 2 — Quel tribunal ?", duree: "20 min",
            enonce: `Donne la juridiction compétente et son ordre.

1. Ines conteste son licenciement.
2. Deux sociétés commerciales se disputent une facture.
3. Thomas conteste le refus de son permis de construire.
4. Une voisine réclame des dommages et intérêts à Marc, dont l'arbre est tombé sur sa voiture.
5. L'employeur d'Ines perd et veut que l'affaire soit rejugée.`,
            corrige: `| Situation | Juridiction | Ordre |
| --- | --- | --- |
| 1 | Conseil de prud'hommes | Judiciaire |
| 2 | Tribunal de commerce | Judiciaire |
| 3 | Tribunal administratif | Administratif |
| 4 | Tribunal judiciaire | Judiciaire |
| 5 | Cour d'appel | Judiciaire |`
          },
          {
            id: "d1-e3", titre: "Cas pratique A — Le décret contraire à la loi", duree: "30 min",
            enonce: `Une loi permet aux commerces de vendre en ligne sans autorisation préalable. Plus tard, un décret impose une autorisation préalable pour toute vente en ligne. Léna, qui vend des bijoux sur internet, se demande si ce décret s'impose à elle. Rédige en 5 temps.`,
            corrige: `**Problème de droit.** Un décret peut-il imposer une règle contraire à une loi ?

**Règle.** Un règlement doit respecter la loi, qui lui est supérieure ; s'il la contredit, il est illégal et peut être annulé par le juge administratif.

**Application.** Le décret rétablit une autorisation que la loi a supprimée : il la contredit.

**Conclusion.** Le décret est illégal. Léna peut en demander l'annulation au Conseil d'État, en principe dans les deux mois suivant sa publication.`
          },
          {
            id: "d1-e4", titre: "Cas pratique B — Contester une loi pendant un procès", duree: "30 min",
            enonce: `Hugo est poursuivi devant le tribunal correctionnel sur le fondement d'une loi récente qu'il estime contraire à la liberté d'entreprendre, protégée par la Constitution. Que peut-il faire ? Rédige en 5 temps.`,
            corrige: `**Problème de droit.** Un justiciable peut-il contester la conformité d'une loi à la Constitution au cours d'un procès ?

**Règle.** La QPC permet à une partie à un procès de soutenir qu'une loi applicable au litige porte atteinte aux droits et libertés garantis par la Constitution. La Cour de cassation ou le Conseil d'État filtre la question ; le Conseil constitutionnel tranche et peut abroger la loi.

**Application.** Hugo est partie à un procès, la loi s'applique à son affaire et il invoque une liberté constitutionnelle.

**Conclusion.** Hugo peut soulever une QPC devant le tribunal correctionnel.`
          }
        ],
        fiche: `| Notion | À retenir |
| --- | --- |
| Règle de droit | Générale, obligatoire, coercitive. |
| Hiérarchie | Constitution > traités et droit UE > lois > décrets > arrêtés. |
| QPC | Contester une loi pendant un procès ; décision du Conseil constitutionnel. |
| Ordre judiciaire | Tribunal judiciaire, commerce, prud'hommes, pénal → appel → cassation. |
| Ordre administratif | Tribunal administratif → CAA → Conseil d'État. |
| Cour de cassation | Juge le droit, pas les faits. |
| Cas pratique | Faits → problème → règle → application → conclusion. |`,
        acquis: [
          { id: "d1-a1", label: "Je sais donner les 3 caractères d'une règle de droit." },
          { id: "d1-a2", label: "Je sais dessiner la pyramide des normes de mémoire." },
          { id: "d1-a3", label: "Je sais dire quel tribunal juge un licenciement, un litige entre sociétés et un litige avec la mairie." },
          { id: "d1-a4", label: "Je sais expliquer ce qu'est une QPC en deux phrases." },
          { id: "d1-a5", label: "Je sais rédiger un cas pratique en 5 temps." }
        ],
        qcm: [
          { id: "d1-q1", tag: "Règle de droit", q: "Quel caractère distingue la règle de droit d'une règle morale ?", o: ["Elle est générale", "Elle est sanctionnée par l'État", "Elle est écrite"], a: 1, e: "Le caractère coercitif : l'État peut imposer son respect par une sanction." },
          { id: "d1-q2", tag: "Hiérarchie des normes", q: "Lequel de ces textes est supérieur à la loi ?", o: ["Un traité international ratifié", "Un décret", "Un arrêté ministériel"], a: 0, e: "Article 55 de la Constitution : les traités ratifiés ont une autorité supérieure aux lois." },
          { id: "d1-q3", tag: "Tribunaux", q: "Un salarié conteste son licenciement devant…", o: ["Le tribunal de commerce", "Le conseil de prud'hommes", "Le tribunal administratif"], a: 1, e: "Les prud'hommes jugent les litiges nés du contrat de travail." },
          { id: "d1-q4", tag: "Tribunaux", q: "La Cour de cassation…", o: ["Rejuge les faits de l'affaire", "Vérifie que le droit a été bien appliqué", "Juge les litiges avec l'administration"], a: 1, e: "Elle juge le droit, pas les faits." },
          { id: "d1-q5", tag: "QPC", q: "La QPC permet…", o: ["De contester un décret", "De faire appel d'un jugement", "De contester la constitutionnalité d'une loi lors d'un procès"], a: 2, e: "Question prioritaire de constitutionnalité, tranchée par le Conseil constitutionnel." },
          { id: "d1-q6", tag: "Tribunaux", q: "Un refus de permis de construire se conteste devant…", o: ["Le tribunal administratif", "Le tribunal judiciaire", "Le Conseil constitutionnel"], a: 0, e: "Litige avec l'administration : ordre administratif." }
        ],
        cartes: [
          ["3 caractères de la règle de droit", "Générale et impersonnelle, obligatoire, coercitive."],
          ["Bloc de constitutionnalité", "Constitution 1958, DDHC 1789, Préambule 1946, Charte de l'environnement 2004."],
          ["Article 55 de la Constitution", "Les traités ratifiés sont supérieurs aux lois."],
          ["QPC", "Question prioritaire de constitutionnalité : contester une loi lors d'un procès."],
          ["Cour de cassation", "Sommet de l'ordre judiciaire, juge le droit et non les faits."],
          ["Conseil d'État", "Sommet de l'ordre administratif."],
          ["Conseil de prud'hommes", "Litiges entre salarié et employeur."],
          ["Syllogisme juridique", "Majeure (règle) + mineure (faits) → conclusion."]
        ]
      }
    },

    eco: {
      1: {
        cours: `## Mesurer l'économie

### 1. Le PIB et la croissance

Le **PIB** mesure la richesse produite sur le territoire pendant une année. Trois calculs, un même résultat :

- **production** : somme des valeurs ajoutées (VA = production − consommations intermédiaires) ;
- **dépense** : consommation + investissement + variation des stocks + exportations − importations ;
- **revenus** : salaires + profits + impôts liés à la production.

- **PIB nominal (en valeur)** : aux prix de l'année.
- **PIB réel (en volume)** : à prix constants.

La **croissance** est la hausse du PIB en volume. Taux de variation = (arrivée − départ) ÷ départ × 100.

Limites : ni travail domestique, ni bénévolat, ni inégalités, ni dégâts environnementaux.

### 2. L'inflation

Hausse **générale et durable** des prix, mesurée par l'**indice des prix à la consommation** de l'Insee. Elle réduit le **pouvoir d'achat** si les revenus augmentent moins vite.

Repère : croissance réelle ≈ croissance nominale − inflation.

### 3. Le chômage

Au sens du BIT, un chômeur (15 ans ou plus) :

1. n'a pas travaillé, même une heure, pendant la semaine de référence ;
2. est disponible sous 15 jours ;
3. a cherché activement un emploi dans le mois précédent.

**Population active** = personnes en emploi + chômeurs. Les autres sont inactifs.

**Taux de chômage** = chômeurs ÷ population active × 100.`,
        exercices: [
          { id: "e1-e1", titre: "Valeur ajoutée", duree: "5 min", enonce: `Une boulangerie vend 200 000 € de pain. Elle a acheté 80 000 € de farine et d'ingrédients et 10 000 € d'électricité. Calcule sa valeur ajoutée.`, corrige: `200 000 − (80 000 + 10 000) = **110 000 €**.` },
          { id: "e1-e2", titre: "Croissance", duree: "5 min", enonce: `Le PIB en volume passe de 2 500 à 2 530 milliards d'euros. Calcule le taux de croissance.`, corrige: `(2 530 − 2 500) ÷ 2 500 × 100 = **1,2 %**.` },
          { id: "e1-e3", titre: "Nominal ou réel ?", duree: "5 min", enonce: `Le PIB en valeur augmente de 3 % et les prix de 2 %. De combien a augmenté la production réelle ?`, corrige: `Environ **1 %**. Calcul exact : 1,03 ÷ 1,02 − 1 ≈ 0,98 %.` },
          { id: "e1-e4", titre: "Taux de chômage", duree: "5 min", enonce: `31 millions d'actifs, dont 2,3 millions de chômeurs. Calcule le taux de chômage.`, corrige: `2,3 ÷ 31 × 100 ≈ **7,4 %**.` },
          { id: "e1-e5", titre: "Actif, chômeur ou inactif ?", duree: "10 min", enonce: `1. Clara, étudiante, ne cherche pas de travail.
2. Yanis a travaillé 2 heures la semaine dernière.
3. Sophie a perdu son emploi, postule chaque semaine et peut commencer lundi.
4. Jean, 68 ans, est retraité.
5. Malik est sans emploi mais ne cherche plus depuis six mois.`, corrige: `1. Inactive. 2. Actif occupé (une heure suffit). 3. Chômeuse. 4. Inactif. 5. Inactif : il fait partie du « halo autour du chômage ».` }
        ],
        fiche: `| Notion | À retenir |
| --- | --- |
| PIB | Somme des valeurs ajoutées produites sur le territoire en un an. |
| Valeur ajoutée | Production − consommations intermédiaires. |
| Nominal / réel | Prix courants / prix constants. |
| Inflation | Hausse générale et durable des prix (IPC de l'Insee). |
| Chômeur (BIT) | Sans emploi + disponible sous 15 jours + recherche active. |
| Taux de chômage | Chômeurs ÷ population active × 100. |`,
        acquis: [
          { id: "e1-a1", label: "Je sais calculer une valeur ajoutée." },
          { id: "e1-a2", label: "Je sais expliquer la différence entre PIB nominal et PIB réel." },
          { id: "e1-a3", label: "Je sais citer les 3 conditions pour être chômeur au sens du BIT." }
        ],
        qcm: [
          { id: "e1-q1", tag: "PIB", q: "La valeur ajoutée est égale à…", o: ["Production − consommations intermédiaires", "Chiffre d'affaires − salaires", "Production − impôts"], a: 0, e: "On retire ce qui a été acheté à d'autres et transformé." },
          { id: "e1-q2", tag: "PIB", q: "Le PIB réel est calculé…", o: ["Aux prix de l'année", "À prix constants", "En dollars"], a: 1, e: "À prix constants, pour retirer l'effet de la hausse des prix." },
          { id: "e1-q3", tag: "Croissance", q: "Le PIB passe de 200 à 206. Le taux de croissance est de…", o: ["6 %", "0,3 %", "3 %"], a: 2, e: "(206 − 200) ÷ 200 × 100 = 3 %." },
          { id: "e1-q4", tag: "Chômage", q: "Un étudiant qui ne cherche pas d'emploi est…", o: ["Chômeur", "Inactif", "Actif occupé"], a: 1, e: "Il ne cherche pas d'emploi : il est hors de la population active." },
          { id: "e1-q5", tag: "Chômage", q: "Le taux de chômage se calcule en divisant les chômeurs par…", o: ["La population active", "La population totale", "Les 15-64 ans"], a: 0, e: "Population active = en emploi + chômeurs." },
          { id: "e1-q6", tag: "Inflation", q: "L'inflation, c'est…", o: ["La hausse du prix d'un produit", "Une hausse générale et durable des prix", "Une baisse des salaires"], a: 1, e: "Un seul produit qui augmente n'est pas de l'inflation." }
        ],
        cartes: [
          ["PIB", "Richesse produite sur le territoire en un an."],
          ["Valeur ajoutée", "Production − consommations intermédiaires."],
          ["Croissance économique", "Hausse du PIB en volume."],
          ["IPC", "Indice des prix à la consommation, mesure l'inflation (Insee)."],
          ["Pouvoir d'achat", "Quantité de biens qu'on peut acheter avec son revenu."],
          ["Population active", "Personnes en emploi + chômeurs."],
          ["Halo autour du chômage", "Personnes sans emploi qui veulent travailler mais ne sont pas comptées comme chômeurs."]
        ]
      }
    },

    anglais: {
      1: {
        cours: `## Point de départ et vocabulaire de l'entreprise

### Test de niveau (30 min)

Passe un test gratuit en ligne, par exemple l'EF SET (efset.org). Note ton score : on refera le test au mois 6.

### Vocabulaire (30 min)

| English | Français |
| --- | --- |
| balance sheet | bilan |
| income statement | compte de résultat |
| assets | actif |
| liabilities | dettes (passif) |
| equity | capitaux propres |
| revenue / sales | chiffre d'affaires |
| expenses | charges |
| profit / loss | bénéfice / perte |
| invoice | facture |
| supplier | fournisseur |
| loan | emprunt |
| cash | trésorerie |
| payroll | paie |
| VAT | TVA |
| due date | date d'échéance |
| to be overdue | être en retard (paiement) |
| shareholder | actionnaire, associé |
| headquarters | siège social |

Faux amis : *actual* = réel, *eventually* = finalement.`,
        exercices: [
          {
            id: "a1-e1", titre: "Reading — Overdue invoice", duree: "15 min",
            enonce: `> **Subject:** Overdue invoice no. 2026-118
>
> Dear Mr Laurent,
>
> I hope this message finds you well. According to our records, invoice no. 2026-118, issued on 15 October for the design of your new website, has not yet been paid. The amount of €4,200 was due on 14 November.
>
> We understand that delays can happen. Could you please let us know when we can expect the payment? If you have already sent it, please disregard this email and accept our thanks.
>
> Kind regards, Emma Collins, Accounts Department, Brightline Studio

1. Why is Emma writing to Mr Laurent?
2. What was the invoice for?
3. How much money is involved, and when should it have been paid?
4. What does Emma ask him to do?
5. Find the phrase meaning « si vous avez déjà payé, ne tenez pas compte de ce message ».`,
            corrige: `1. Because an invoice has not been paid on time.
2. The design of his new website.
3. €4,200, due on 14 November.
4. To say when the payment will be made.
5. « If you have already sent it, please disregard this email. »`
          },
          {
            id: "a1-e2", titre: "Writing — Reply to Emma", duree: "15 min",
            enonce: `Tu es Mr Laurent. Réponds en 60 à 80 mots : excuse-toi, explique que la facture a été perdue lors d'un changement de logiciel comptable, annonce un virement avant vendredi, termine poliment.`,
            corrige: `> Dear Ms Collins,
>
> Thank you for your message, and please accept my apologies for the delay. Your invoice was unfortunately lost when we changed our accounting software last month. I have now found it, and the payment of €4,200 will be made by bank transfer before Friday.
>
> Thank you for your patience and understanding.
>
> Best regards, Paul Laurent`
          }
        ],
        fiche: `| Expression | Sens |
| --- | --- |
| please accept my apologies for | veuillez accepter mes excuses pour |
| according to our records | d'après nos registres |
| please disregard this email | ne tenez pas compte de cet email |
| by bank transfer | par virement |
| thank you for your patience | merci pour votre patience |`,
        acquis: [
          { id: "a1-a1", label: "J'ai passé le test de niveau et noté mon score." },
          { id: "a1-a2", label: "Je connais les 18 mots de vocabulaire de la semaine." },
          { id: "a1-a3", label: "Je sais écrire un email court pour m'excuser d'un retard de paiement." }
        ],
        qcm: [
          { id: "a1-q1", tag: "Vocabulaire", q: "« Balance sheet » se traduit par…", o: ["Compte de résultat", "Bilan", "Balance comptable"], a: 1, e: "Income statement = compte de résultat." },
          { id: "a1-q2", tag: "Vocabulaire", q: "« Liabilities » désigne…", o: ["Les dettes", "Les actifs", "Les capitaux propres"], a: 0, e: "Assets = actif, equity = capitaux propres." },
          { id: "a1-q3", tag: "Vocabulaire", q: "« Invoice » signifie…", o: ["Devis", "Commande", "Facture"], a: 2, e: "Un devis se dit quote ou estimate." },
          { id: "a1-q4", tag: "Expressions", q: "« The payment is overdue » veut dire…", o: ["Le paiement est en retard", "Le paiement est fait d'avance", "Le paiement est annulé"], a: 0, e: "Overdue = dépassé, en retard." },
          { id: "a1-q5", tag: "Faux amis", q: "« Eventually » signifie…", o: ["Éventuellement", "Finalement", "Immédiatement"], a: 1, e: "Éventuellement se dit possibly." },
          { id: "a1-q6", tag: "Vocabulaire", q: "« Supplier » désigne…", o: ["Un client", "Un actionnaire", "Un fournisseur"], a: 2, e: "Customer = client, shareholder = actionnaire." }
        ],
        cartes: [
          ["balance sheet", "bilan"], ["income statement", "compte de résultat"], ["assets", "actif"],
          ["liabilities", "dettes (passif)"], ["equity", "capitaux propres"], ["invoice", "facture"],
          ["supplier", "fournisseur"], ["loan", "emprunt"], ["payroll", "paie"], ["to be overdue", "être en retard (paiement)"],
          ["eventually", "finalement (faux ami)"], ["shareholder", "actionnaire, associé"]
        ]
      }
    }
  }
};
