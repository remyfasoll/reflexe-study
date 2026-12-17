import type { Course } from '../types/schema';

export const ingenierieFinanciereCourse: Course = {
  id: 'ingenierie-financiere',
  title: 'Ingénierie financière',
  level: 'M2 MFCA · Université de Lille',
  professor: 'Lin Ma',
  description: 'Comprends les mécanismes en images, puis verrouille tous les réflexes de TD.',
  chapters: [
    {
      id: 'ch1-augmentation-capital',
      number: 1,
      title: 'Augmentation de capital en numéraire',
      subtitle: 'Cours ex-droit, DPS, dilutions apparente/réelle, BPA, capitaux propres et cas Ramsay.',
      estimatedMinutes: 15,
      status: 'ready',
      sources: ['Chapitre_1_M2_MFCA.pdf', 'augmentation_exercice.pdf (TD 1.1 & 1.2)'],
      exercises: [
        {
          id: 'td1',
          badge: 'TD 1.1',
          title: 'La levée de fonds de 100 M€',
          subtitle: 'Comprendre le DPS, la dilution, les actions gratuites, le BPA et les CP (11 étapes)',
          sceneId: 'td1-capital-raise',
        },
        {
          id: 'td2',
          badge: 'TD 1.2',
          title: 'Cas réel · Ramsay Générale de Santé',
          subtitle: 'Appliquer tous tes réflexes sur une vraie opération boursière d’avril 2019 (3 étapes)',
          sceneId: 'td2-ramsay',
        },
      ],
      glossary: {
        dps: {
          term: 'DPS (Droit Préférentiel de Souscription)',
          shortDef:
            'Ticket VIP donné à chaque action ancienne : il permet d’acheter les nouvelles actions à prix réduit ou d’être revendu.',
        },
        ex_droit: {
          term: 'Cours théorique ex-droit',
          shortDef:
            'Nouveau prix logique de l’action juste après le mélange entre anciennes actions (chères) et nouvelles actions (moins chères).',
        },
        dilution_apparente: {
          term: 'Dilution apparente',
          shortDef:
            'Baisse de ta part du gâteau (en % de votes) si tu n’achètes pas de nouvelles actions : n / (N + n).',
        },
        dilution_reelle: {
          term: 'Dilution réelle',
          shortDef:
            'Part de valeur réellement cédée aux nouveaux euros apportés, sans compter l’effet « actions gratuites » : E / (V₀ + E).',
        },
        decote: {
          term: 'Décote d’émission',
          shortDef:
            'Réduction sur le prix de vente des nouvelles actions (K < P₀) pour motiver les investisseurs à participer.',
        },
        bpa: {
          term: 'BPA (Bénéfice Par Action)',
          shortDef:
            'Combien d’euros de bénéfice net annuel reviennent à chaque action : Bénéfice total / Nombre d’actions.',
        },
        cp: {
          term: 'CP (Capitaux Propres comptables)',
          shortDef:
            'Valeur comptable appartenant aux actionnaires au bilan (distincte du prix en bourse).',
        },
        relution: {
          term: 'Relution',
          shortDef:
            'Bonne nouvelle : un indicateur par action (BPA ou CP/action) augmente après l’opération. L’inverse de la dilution.',
        },
        capitalisation: {
          term: 'Capitalisation boursière',
          shortDef:
            'Prix total de l’entreprise en bourse si tu voulais racheter toutes ses actions : Nombre d’actions × Cours.',
        },
        operation_blanche: {
          term: 'Opération blanche',
          shortDef:
            'Astuce à 0 € : tu vends une partie de tes DPS pour payer l’achat de nouvelles actions avec tes DPS restants.',
        },
      },
      formulaSheet: [
        {
          name: 'Cours théorique ex-droit',
          latex: 'P_{\\text{ex}} = \\frac{N P_0 + n K}{N + n}',
          whenToUse: 'Moyenne pondérée entre anciennes actions (à P₀) et nouvelles (à K).',
        },
        {
          name: 'Valeur théorique du DPS',
          latex: 'd = P_0 - P_{\\text{ex}} = \\frac{n}{N + n}(P_0 - K)',
          whenToUse: 'Compense exactement la baisse mécanique du cours au détachement.',
        },
        {
          name: 'Dilution apparente vs réelle',
          latex: 'D_{\\text{app}} = \\frac{n}{N + n}, \\quad D_{\\text{réelle}} = \\frac{E}{V_0 + E}',
          whenToUse: 'Apparente = baisse de contrôle ; Réelle = part des nouveaux fonds (E = nK).',
        },
        {
          name: 'Seuil de relution du BPA',
          latex: '\\text{BPA}_1 = \\frac{B + r\\,nK}{N + n} \\;\\Rightarrow\\; r > \\frac{\\text{BPA}_0}{K}',
          whenToUse: 'Le BPA augmente uniquement si les fonds levés rapportent plus que BPA₀ / K.',
        },
        {
          name: 'Capitaux propres par action',
          latex: '\\text{VC}_1 = \\frac{C + nK}{N + n} \\;\\Rightarrow\\; \\text{hausse si } K > \\text{VC}_0',
          whenToUse: 'Les CP totaux montent toujours, mais les CP/action baissent si K < VC₀.',
        },
        {
          name: 'Neutralité patrimoniale (vente DPS)',
          latex: 'm P_{\\text{ex}} + m d = m P_0',
          whenToUse: 'Vendre ses DPS préserve la richesse ; les laisser expirer fait perdre m × d.',
        },
      ],
      cards: [
        // ------------------------------------------------------------------
        // TD 1.1 — Q1a : Nombre d'actions nouvelles & Cours ex-droit
        // ------------------------------------------------------------------
        {
          id: 'ch1-td1-q1a',
          exerciseId: 'td1',
          sourceRef: 'TD 1.1 · Question 1a',
          title: 'Le nouveau prix moyen (cours ex-droit)',
          kind: 'equation',
          caseName: 'TD 1.1 — La levée de 25 M€',
          dataPills: [
            { label: 'Valeur V₀', value: '100 M€' },
            { label: 'Actions N', value: '1 M' },
            { label: 'Cours P₀', value: '100 €' },
            { label: 'Levée E (25%)', value: '25 M€', highlight: true },
            { label: 'Prix K', value: '75 €', highlight: true },
          ],
          dialogue: {
            speaker: 'actionnaire',
            name: 'L’actionnaire curieux',
            quote:
              'On mélange 1 million d’actions à 100 € avec de nouvelles actions à 75 €. À quel prix va s’équilibrer l’action juste après ?',
          },
          question:
            'Quelle expression donne le {{ex_droit|cours théorique ex-droit}} $P_{\\text{ex}}$ après l’arrivée des $+25\\text{ M€}$ ?',
          help: {
            formula: 'P_{\\text{ex}} = \\frac{N P_0 + n K}{N + n}',
            variables: [
              { symbol: 'N P_0', meaning: 'valeur de départ (100 M€)' },
              { symbol: 'n K', meaning: 'cash ajouté E (25 M€)' },
              { symbol: 'n', meaning: 'nb de nouvelles actions = E / K' },
            ],
            intuition:
              'Pense à une moyenne pondérée : on prend la **nouvelle valeur totale** de la boîte ($100 + 25 = 125\\text{ M€}$) et on divise par le **nouveau nombre total de parts** ($N + n$).',
            hint: 'Combien de billets à $75\\text{ €}$ faut-il pour récolter $25\\text{ M€}$ ? $n = \\frac{25\\text{ M}}{75} = \\frac{1}{3}\\text{ M}$ (soit 1 nouvelle pour 3 anciennes).',
          },
          choices: [
            {
              id: 'A',
              label: '$\\frac{100 + 25}{1 + 1/3} = 93{,}75\\text{ €}$',
              isCorrect: true,
              feedback:
                'Pile dans le mille ! La boîte vaut désormais 125 M€, partagée en $4/3$ million de parts → chaque action vaut $93{,}75\\text{ €}$.',
            },
            {
              id: 'B',
              label: '$\\frac{100 + 75}{2} = 87{,}50\\text{ €}$',
              isCorrect: false,
              feedback:
                'Attention : tu as fait comme s’il y avait autant de nouvelles actions que d’anciennes ! En réalité, il y a **3 fois plus** d’anciennes ($1\\text{ M}$) que de nouvelles ($1/3\\text{ M}$).',
            },
            {
              id: 'C',
              label: '$\\frac{100 + 25}{1 + 0{,}25} = 100\\text{ €}$',
              isCorrect: false,
              feedback:
                'Piège classique : on lève bien $25\\%$ de cash en plus, mais comme on vend à prix bradé ($75\\text{ €}$), il faut imprimer **$33{,}3\\%$** d’actions en plus (pas $25\\%$).',
            },
            {
              id: 'D',
              label: '$\\frac{100 + 25}{1} = 125\\text{ €}$',
              isCorrect: false,
              feedback:
                'Oups ! Si tu ne divises que par $1\\text{ M}$, tu oublies les nouvelles actions créées : l’action ne peut pas monter à $125\\text{ €}$ en vendant à $75\\text{ €}$ !',
            },
          ],
          explanation: {
            steps: [
              'Nombre d’actions créées : $n = \\frac{25\\text{ M€}}{75\\text{ €}} = \\frac{1}{3}\\text{ M} \\approx 333\\,333$ (1 nouvelle pour 3 anciennes).',
              'Nouvelle valeur totale : $100 + 25 = 125\\text{ M€}$.',
              'Prix par action après mélange : $P_{\\text{ex}} = \\frac{125}{1 + 1/3} = \\frac{125 \\times 3}{4} = 93{,}75\\text{ €}$.',
            ],
            reflex:
              'Réflexe n°1 : toujours calculer $n = E / K$ d’abord, puis diviser la nouvelle valeur totale par le nouveau nombre total de parts.',
          },
        },

        // ------------------------------------------------------------------
        // TD 1.1 — Q1b : Valeur du DPS
        // ------------------------------------------------------------------
        {
          id: 'ch1-td1-q1b',
          exerciseId: 'td1',
          sourceRef: 'TD 1.1 · Question 1b',
          title: 'Combien vaut le ticket VIP (DPS) ?',
          kind: 'calcul',
          caseName: 'TD 1.1 — Suite',
          dataPills: [
            { label: 'Cours avant P₀', value: '100 €' },
            { label: 'Cours ex-droit', value: '93,75 €', highlight: true },
            { label: 'Prix K', value: '75 €' },
            { label: 'Parité', value: '3 DPS → 1 nouv.' },
          ],
          dialogue: {
            speaker: 'actionnaire',
            name: 'L’actionnaire historique',
            quote:
              'Mon action passe mécaniquement de 100 € à 93,75 €… Mon ticket DPS doit donc valoir combien pour que je ne perde pas 1 centime ?',
          },
          question: 'Quelle est la valeur théorique d’un {{dps|droit de souscription}} ($d$) ?',
          help: {
            formula: 'd = P_0 - P_{\\text{ex}}',
            variables: [
              { symbol: 'P_0', meaning: 'prix avant (100 €)' },
              { symbol: 'P_{\\text{ex}}', meaning: 'prix après (93,75 €)' },
            ],
            intuition:
              'C’est tout simple : le {{dps|DPS}} vaut **exactement la chute du cours** de l’action quand il se détache.',
            hint: 'Tu peux aussi vérifier à l’envers : acheter 3 DPS + payer $75\\text{ €}$ doit donner exactement $93{,}75\\text{ €}$.',
          },
          choices: [
            {
              id: 'A',
              label: '$25{,}00\\text{ €}$',
              isCorrect: false,
              feedback:
                '$25\\text{ €}$ ($100 - 75$), c’est le rabais total sur une action nouvelle, pas la valeur d’un seul ticket DPS.',
            },
            {
              id: 'B',
              label: '$18{,}75\\text{ €}$',
              isCorrect: false,
              feedback:
                'Presque ! $18{,}75\\text{ €}$ ($93{,}75 - 75$), c’est le prix d’un pack de **3 DPS** (pour acheter 1 nouvelle action). Divise par 3 !',
            },
            {
              id: 'C',
              label: '$6{,}25\\text{ €}$',
              isCorrect: true,
              feedback:
                'Bingo ! Ton action baisse de $6{,}25\\text{ €}$, et ton ticket DPS vaut pile $6{,}25\\text{ €}$. Zéro perte !',
            },
            {
              id: 'D',
              label: '$8{,}33\\text{ €}$',
              isCorrect: false,
              feedback:
                'Tu as divisé la décote ($25\\text{ €}$) par 3 au lieu de diviser par $3 + 1 = 4$.',
            },
          ],
          explanation: {
            steps: [
              'Baisse du cours = valeur du ticket : $d = 100 - 93{,}75 = 6{,}25\\text{ €}$.',
              'Vérification pour un acheteur externe : 3 DPS ($3 \\times 6{,}25 = 18{,}75\\text{ €}$) + prix $K$ ($75\\text{ €}$) = $93{,}75\\text{ €} = P_{\\text{ex}}$. Aucun arbitrage possible !',
            ],
            reflex:
              'Un DPS = la baisse exacte du cours ($P_0 - P_{\\text{ex}}$). Vérifie toujours que $K + (N/n)\\,d = P_{\\text{ex}}$.',
          },
        },

        // ------------------------------------------------------------------
        // TD 1.1 — Q1c : Dilution apparente vs Dilution réelle
        // ------------------------------------------------------------------
        {
          id: 'ch1-td1-q1c',
          exerciseId: 'td1',
          sourceRef: 'TD 1.1 · Question 1c',
          title: 'Dilution apparente vs réelle',
          kind: 'calcul',
          caseName: 'TD 1.1 — Suite',
          dataPills: [
            { label: 'V₀', value: '100 M€' },
            { label: 'Levée E', value: '25 M€' },
            { label: 'N', value: '1 M' },
            { label: 'n', value: '1/3 M', highlight: true },
          ],
          dialogue: {
            speaker: 'pdg',
            name: 'Le PDG',
            quote:
              'Attention à ne pas confondre : la baisse en nombre d’actions (apparente) est toujours plus impressionnante que la vraie baisse économique (réelle) !',
          },
          question:
            'Quelles sont respectivement la {{dilution_apparente}} et la {{dilution_reelle}} de cette opération ?',
          help: {
            formula: 'D_{\\text{app}} = \\frac{n}{N + n}, \\qquad D_{\\text{réelle}} = \\frac{E}{V_0 + E}',
            variables: [
              { symbol: 'D_{\\text{app}}', meaning: 'part des nouvelles actions dans le total' },
              { symbol: 'D_{\\text{réelle}}', meaning: 'part du nouveau cash dans la valeur totale' },
            ],
            intuition:
              'Imagine une pizza : la {{dilution_apparente}} regarde le **nombre de nouvelles parts**, la {{dilution_reelle}} regarde le **poids de la nouvelle pâte ajoutée**.',
            hint: '$D_{\\text{app}} = \\frac{1/3}{4/3}$ et $D_{\\text{réelle}} = \\frac{25}{100 + 25}$.',
          },
          choices: [
            {
              id: 'A',
              label: 'Apparente : **25%** · Réelle : **20%**',
              isCorrect: true,
              feedback:
                'Top ! $1/4 = 25\\%$ en nombre de parts, mais seulement $25/125 = 20\\%$ en vraie valeur économique. Les 5% d’écart, c’est l’effet de la décote.',
            },
            {
              id: 'B',
              label: 'Apparente : **33,3%** · Réelle : **25%**',
              isCorrect: false,
              feedback:
                'Piège n°1 des partiels ! Tu as divisé par le total **avant** ($N$ et $V_0$). Une dilution se calcule toujours sur le total **après** ($N+n$ et $V_0+E$).',
            },
            {
              id: 'C',
              label: 'Apparente : **20%** · Réelle : **25%**',
              isCorrect: false,
              feedback:
                'Inversé ! Comme on vend à prix réduit ($75\\text{ €} < 100\\text{ €}$), on imprime plus d’actions → l’apparente est toujours **plus grande** que la réelle.',
            },
            {
              id: 'D',
              label: 'Apparente : **25%** · Réelle : **25%**',
              isCorrect: false,
              feedback:
                'Elles ne sont égales que s’il n’y a aucune décote ($K = P_0$).',
            },
          ],
          explanation: {
            steps: [
              'Dilution apparente (en nombre de titres) : $\\frac{1/3}{1 + 1/3} = \\frac{1}{4} = 25\\%$.',
              'Dilution réelle (en euros) : $\\frac{25}{100 + 25} = \\frac{25}{125} = 20\\%$.',
              'Sans décote (à $100\\text{ €}$), on n’aurait émis que $0{,}25\\text{ M}$ actions → dilution unique de $20\\%$.',
            ],
            reflex:
              'Toujours diviser par le total APRÈS ($N+n$ ou $V_0+E$), et vérifier que $D_{\\text{app}} > D_{\\text{réelle}}$ dès qu’il y a une décote.',
          },
        },

        // ------------------------------------------------------------------
        // TD 1.1 — Q2 : Actionnaire avec 90 actions & actions gratuites
        // ------------------------------------------------------------------
        {
          id: 'ch1-td1-q2',
          exerciseId: 'td1',
          sourceRef: 'TD 1.1 · Question 2',
          title: 'L’astuce des « actions gratuites »',
          kind: 'calcul',
          caseName: 'TD 1.1 — Actionnaire avec m = 90 actions',
          dataPills: [
            { label: 'Tes actions m', value: '90', highlight: true },
            { label: 'Parité', value: '3 DPS → 1 nouv.' },
            { label: 'Prix K', value: '75 €' },
            { label: 'Cours ex-droit', value: '93,75 €' },
            { label: 'DPS d', value: '6,25 €' },
          ],
          dialogue: {
            speaker: 'actionnaire',
            name: 'L’actionnaire (90 actions)',
            quote:
              'Avec mes 90 DPS, je peux acheter 30 actions à 75 € (soit 2 250 €). Mais au fond, n’y a-t-il pas des actions « offertes » dans le lot ?',
          },
          question:
            'Comment décomposer ces 30 actions nouvelles (au cours ex-droit de $93{,}75\\text{ €}$) pour révéler la **distribution d’actions gratuites** ?',
          help: {
            formula: '\\text{Actions gratuites} = \\frac{m \\times d}{P_{\\text{ex}}}',
            variables: [
              { symbol: 'm \\times d', meaning: 'valeur de tes 90 DPS (562,50 €)' },
              { symbol: 'P_{\\text{ex}}', meaning: 'valeur d’une action après (93,75 €)' },
            ],
            intuition:
              'Même avec **0 € en poche**, tu peux faire une {{operation_blanche}} : la valeur de tes 90 DPS ($562{,}50\\text{ €}$) te paie des actions gratuites !',
            hint: 'Avec $2\\,250\\text{ €}$, tu achètes $2\\,250 / 93{,}75 = 24$ actions au prix normal. Et les autres ?',
          },
          choices: [
            {
              id: 'A',
              label: '**24 actions payantes** (à $93{,}75\\text{ €}$) + **6 actions gratuites**',
              isCorrect: true,
              feedback:
                'Exactement ! Tes $2\\,250\\text{ €}$ paient 24 actions au juste prix, et tes 90 DPS ($562{,}50\\text{ €}$) t’offrent littéralement 6 actions gratuites.',
            },
            {
              id: 'B',
              label: '**20 actions payantes** + **10 actions gratuites**',
              isCorrect: false,
              feedback:
                'Vérifie : $20 \\times 93{,}75 = 1\\,875\\text{ €}$, alors que l’actionnaire sort bien $2\\,250\\text{ €}$.',
            },
            {
              id: 'C',
              label: '**25 actions payantes** + **5 actions gratuites**',
              isCorrect: false,
              feedback:
                'Presque ! Mais $2\\,250 / 93{,}75$ tombe juste sur $24$ (et $562{,}50 / 93{,}75 = 6$).',
            },
            {
              id: 'D',
              label: '**30 actions payantes** et **0 action gratuite**',
              isCorrect: false,
              feedback:
                'Il paie $75\\text{ €}$ pour un titre qui en vaut $93{,}75\\text{ €}$ : ce rabais équivaut mathématiquement à une distribution d’actions gratuites !',
            },
          ],
          explanation: {
            steps: [
              'L’actionnaire paie $30 \\times 75 = 2\\,250\\text{ €}$, ce qui achète $2\\,250 / 93{,}75 = 24$ actions au cours ex-droit.',
              'Les $30 - 24 = 6$ actions restantes valent $6 \\times 93{,}75 = 562{,}50\\text{ €}$, soit pile ses 90 DPS ($90 \\times 6{,}25\\text{ €}$).',
              'En vrai : s’il vend 72 DPS ($450\\text{ €}$) et utilise les 18 restants pour acheter 6 actions à $75\\text{ €}$ ($450\\text{ €}$), il repart avec **6 actions gratuites** sans sortir un euro !',
            ],
            reflex:
              'Émission avec décote = émission au juste prix + actions gratuites cachées (accessibles à 0 € via opération blanche).',
          },
        },

        // ------------------------------------------------------------------
        // TD 1.1 — Q3 : Nouveau % de contrôle sans suivre
        // ------------------------------------------------------------------
        {
          id: 'ch1-td1-q3',
          exerciseId: 'td1',
          sourceRef: 'TD 1.1 · Question 3',
          title: 'Si je ne participe pas : mon % de vote',
          kind: 'calcul',
          caseName: 'TD 1.1 — Actionnaire avec m = 90 actions',
          dataPills: [
            { label: 'Tes actions m', value: '90' },
            { label: 'Part avant', value: '0,009 %' },
            { label: 'Total N + n', value: '1,333 M', highlight: true },
            { label: 'Dilution app.', value: '25 %' },
          ],
          dialogue: {
            speaker: 'actionnaire',
            name: 'L’actionnaire (90 actions)',
            quote:
              'Bon, je ne veux pas remettre d’argent dans la boîte. Que devient mon poids dans les votes en assemblée générale ?',
          },
          question:
            'Si cet actionnaire **ne suit pas** l’opération, quel est son nouveau pourcentage de contrôle ?',
          help: {
            formula: '\\text{Part}_{\\text{après}} = \\frac{m}{N + n} = \\text{Part}_{\\text{avant}} \\times (1 - D_{\\text{app}})',
            variables: [
              { symbol: 'm', meaning: '90 actions (ne bouge pas)' },
              { symbol: 'D_{\\text{app}}', meaning: 'dilution apparente (25%)' },
            ],
            intuition:
              'Sans acheter de nouvelles actions, ton % de vote fond exactement de la {{dilution_apparente}} ($-25\\%$).',
          },
          choices: [
            {
              id: 'A',
              label: '$0{,}0072\\%$ (baisse de 20%)',
              isCorrect: false,
              feedback:
                'Attention : $20\\%$ c’est la dilution **réelle**. En assemblée générale, 1 action = 1 vote → c’est toujours la dilution **apparente** ($25\\%$) qui s’applique !',
            },
            {
              id: 'B',
              label: '$0{,}00675\\%$ (baisse de 25%)',
              isCorrect: true,
              feedback:
                'Exact ! $0{,}009\\% \\times 0{,}75 = 0{,}00675\\%$ (ou directement $90 / 1\\,333\\,333$).',
            },
            {
              id: 'C',
              label: '$0{,}009\\%$ (inchangé s’il vend ses DPS)',
              isCorrect: false,
              feedback:
                'Vendre tes DPS protège ton **porte-monnaie**, mais pas ton **pouvoir de vote** : tu as toujours 90 voix sur un total plus grand.',
            },
            {
              id: 'D',
              label: '$0{,}006\\%$ (baisse d’un tiers)',
              isCorrect: false,
              feedback:
                'Le gâteau passe de $3$ à $4$ parts ($+1/3$), donc ta part est multipliée par $3/4 = 0{,}75$ (baisse de $25\\%$, pas $33\\%$).',
            },
          ],
          explanation: {
            steps: [
              'Part de départ : $90 / 1\\,000\\,000 = 0{,}009\\%$.',
              'Part finale : $90 / (4/3 \\times 10^6) = 0{,}009\\% \\times \\frac{3}{4} = 0{,}00675\\%$.',
            ],
            reflex:
              'Pouvoir de vote sans souscription = Part avant × $(1 - D_{\\text{app}})$.',
          },
        },

        // ------------------------------------------------------------------
        // Cours Slide 5 — Effet patrimonial : vendre vs laisser expirer
        // ------------------------------------------------------------------
        {
          id: 'ch1-cours-patrimoine',
          exerciseId: 'td1',
          sourceRef: 'Cours · Slide 5',
          title: 'Vendre ses DPS ou les oublier ?',
          kind: 'reflexe',
          caseName: 'TD 1.1 — Actionnaire avec m = 90 actions',
          dataPills: [
            { label: 'Richesse avant', value: '9 000 €' },
            { label: 'Cours ex-droit', value: '93,75 €' },
            { label: 'DPS d', value: '6,25 €', highlight: true },
          ],
          dialogue: {
            speaker: 'actionnaire',
            name: 'L’actionnaire (90 actions)',
            quote:
              'Je pars en vacances sans regarder mon compte-titres… Est-ce grave si j’oublie de vendre mes 90 DPS avant la fin ?',
          },
          question:
            'Quelle est la différence sur son patrimoine entre **vendre ses 90 DPS** et **les laisser expirer** ?',
          help: {
            formula: 'm P_{\\text{ex}} + m d = m P_0',
            variables: [
              { symbol: 'm P_{\\text{ex}}', meaning: 'actions après (8 437,50 €)' },
              { symbol: 'm d', meaning: 'vente des 90 DPS (562,50 €)' },
            ],
            intuition:
              'Vendre ses {{dps|DPS}}, c’est encaisser un chèque de compensation. Les laisser expirer, c’est littéralement **déchirer le chèque** !',
          },
          choices: [
            {
              id: 'A',
              label: 'Vendre garde ses **9 000 €** intacts ; oublier lui fait perdre **562,50 €** cash',
              isCorrect: true,
              feedback:
                'Exact ! $8\\,437{,}50\\text{ €}$ d’actions + $562{,}50\\text{ €}$ de vente DPS = $9\\,000\\text{ €}$. S’il oublie, les $562{,}50\\text{ €}$ partent en fumée.',
            },
            {
              id: 'B',
              label: 'Dans les deux cas il perd **562,50 €** à cause de la dilution',
              isCorrect: false,
              feedback:
                'Faux ! La dilution de vote ne veut pas dire perte d’argent : la vente des DPS compense au centime près.',
            },
            {
              id: 'C',
              label: 'Vendre lui fait gagner **562,50 €** de bonus par rapport à avant',
              isCorrect: false,
              feedback:
                'Pas de repas gratuit en finance : les $562{,}50\\text{ €}$ reçus compensent exactement la baisse de ses 90 actions.',
            },
            {
              id: 'D',
              label: 'Oublier ne change rien : le DPS non utilisé retourne dans l’action',
              isCorrect: false,
              feedback:
                'Jamais ! Un DPS expiré vaut $0\\text{ €}$, c’est une perte sèche définitive.',
            },
          ],
          explanation: {
            steps: [
              'Après détachement, ses 90 actions valent $90 \\times 93{,}75 = 8\\,437{,}50\\text{ €}$ ($-562{,}50\\text{ €}$).',
              'S’il vend ses 90 DPS : $+90 \\times 6{,}25 = +562{,}50\\text{ €}$ → richesse totale intacte à $9\\,000\\text{ €}$.',
              'S’il les laisse expirer : $0\\text{ €}$ reçu → il a offert $562{,}50\\text{ €}$ au marché !',
            ],
            reflex:
              'Exercer ou vendre ses DPS = patrimoine neutre ; les laisser expirer = perte sèche de $m \\times d$.',
          },
        },

        // ------------------------------------------------------------------
        // TD 1.1 — Q4 : Neutralité du prix K si tous suivent
        // ------------------------------------------------------------------
        {
          id: 'ch1-td1-q4',
          exerciseId: 'td1',
          sourceRef: 'TD 1.1 · Question 4',
          title: 'Si tout le monde suit, le prix K compte-t-il ?',
          kind: 'reflexe',
          caseName: 'TD 1.1 — 100% des actionnaires souscrivent',
          dataPills: [
            { label: 'Levée fixée E', value: '25 M€', highlight: true },
            { label: 'Hypothèse', value: 'Tous suivent au prorata' },
          ],
          dialogue: {
            speaker: 'pdg',
            name: 'Le PDG',
            quote:
              'Supposons que TOUS mes actionnaires participent au prorata pour apporter 25 M€. Que je fixe le prix à 75 €, 50 € ou 100 €, ça change quelque chose pour eux ?',
          },
          question:
            'Pourquoi le choix du prix d’émission $K$ a-t-il **peu d’importance** si tous les actionnaires suivent l’opération ?',
          help: {
            intuition:
              'Regarde deux choses : combien chaque actionnaire sort de sa poche, et quelle % de la boîte il possède à la fin. Est-ce que $K$ change l’un des deux ?',
          },
          choices: [
            {
              id: 'A',
              label: 'Chacun paie exactement la même somme $(m/N)\\,E$ et garde la même part $m/N$ : seul le nombre de tickets change',
              isCorrect: true,
              feedback:
                'Parfait ! C’est comme couper la même pizza en 8 ou en 16 parts : la taille de ta portion ne bouge pas d’un millimètre.',
            },
            {
              id: 'B',
              label: 'Parce que le DPS vaut $0\\text{ €}$ quand tout le monde suit',
              isCorrect: false,
              feedback:
                'Le DPS a bien une valeur positive dès que $K < P_0$, mais comme personne ne le vend à l’extérieur, il n’y a aucun transfert de richesse.',
            },
            {
              id: 'C',
              label: 'Parce que plus $K$ est bas, plus les actionnaires font une bonne affaire',
              isCorrect: false,
              feedback:
                'Illusion d’optique ! Tu ne t’enrichis pas en te vendant des actions au rabais à toi-même : $P_{\\text{ex}}$ baisse d’autant.',
            },
            {
              id: 'D',
              label: 'Parce que baisser $K$ réduit le montant total que l’entreprise lève',
              isCorrect: false,
              feedback:
                'Non, ici l’objectif de levée $E = 25\\text{ M€}$ est fixé : baisser $K$ augmente juste le nombre d’actions imprimées.',
            },
          ],
          explanation: {
            steps: [
              'Avec 90 actions ($0{,}009\\%$), tu verses toujours $0{,}009\\% \\times 25\\text{ M€} = 2\\,250\\text{ €}$, que $K$ vaille $50\\text{ €}$, $75\\text{ €}$ ou $100\\text{ €}$.',
              'À la fin, tu possèdes toujours $0{,}009\\%$ d’une entreprise de $125\\text{ M€}$ (soit $11\\,250\\text{ €}$).',
              'Baisser $K$ ne fait que découper ta part en plus de petits titres (comme un *stock split*).',
            ],
            reflex:
              'Quand 100% des actionnaires suivent, le prix $K$ est purement cosmétique (simple effet de découpage).',
          },
        },

        // ------------------------------------------------------------------
        // TD 1.1 — Q5 : Nouveau BPA
        // ------------------------------------------------------------------
        {
          id: 'ch1-td1-q5',
          exerciseId: 'td1',
          sourceRef: 'TD 1.1 · Question 5',
          title: 'Ce qui arrive au bénéfice par action (BPA)',
          kind: 'calcul',
          caseName: 'TD 1.1 — Résultat par action',
          dataPills: [
            { label: 'Ancien BPA₀', value: '10 €', highlight: true },
            { label: 'Actions N', value: '1 M' },
            { label: 'Total N + n', value: '4/3 M' },
            { label: 'Rendement immédiat r', value: '0 %' },
          ],
          dialogue: {
            speaker: 'actionnaire',
            name: 'L’analyste financier',
            quote:
              'Les 25 M€ viennent d’arriver sur le compte en banque et n’ont pas encore produit de bénéfice… Que devient le BPA de 10 € ?',
          },
          question:
            'Quel est le nouveau {{bpa|BPA}} à court terme (à bénéfice inchangé) si l’ancien était de $10\\text{ €}$ ?',
          help: {
            formula: '\\text{BPA}_1 = \\frac{B + r\\,nK}{N + n}',
            variables: [
              { symbol: 'B', meaning: 'bénéfice total initial (10 M€)' },
              { symbol: 'r', meaning: 'rendement du nouveau cash (0 ici)' },
            ],
            intuition:
              'Le gâteau du bénéfice ($10\\text{ M€}$) n’a pas encore grossi, mais il y a $33{,}3\\%$ de convives en plus à table !',
          },
          choices: [
            {
              id: 'A',
              label: '$8{,}00\\text{ €}$ (baisse de 20%)',
              isCorrect: false,
              feedback:
                'Piège : $20\\%$ c’est la dilution réelle. Le BPA divise par le **vrai nombre de titres** $N+n$, donc il baisse de la dilution **apparente** ($25\\%$).',
            },
            {
              id: 'B',
              label: '$7{,}50\\text{ €}$ (baisse de 25%)',
              isCorrect: true,
              feedback:
                'Exact ! $10\\text{ M€}$ partagés entre $4/3\\text{ M}$ actions = $7{,}50\\text{ €}$ par action.',
            },
            {
              id: 'C',
              label: '$10{,}00\\text{ €}$ (inchangé)',
              isCorrect: false,
              feedback:
                'Tant que le nouveau cash ne rapporte rien, plus d’actions pour le même bénéfice = BPA qui baisse mécaniquement.',
            },
            {
              id: 'D',
              label: '$6{,}67\\text{ €}$ (baisse d’un tiers)',
              isCorrect: false,
              feedback:
                'Diviser par $4/3$, c’est multiplier par $3/4 = 0{,}75$ ($7{,}50\\text{ €}$), pas par $2/3$.',
            },
          ],
          explanation: {
            steps: [
              'Bénéfice initial : $B = 1\\text{ M} \\times 10\\text{ €} = 10\\text{ M€}$.',
              'Nouveau BPA immédiat : $\\text{BPA}_1 = \\frac{10}{4/3} = 7{,}50\\text{ €}$ ($-25\\%$).',
              'Astuce IAS 33 (cours slide 7) : pour ne pas tromper les investisseurs, les comptes publiés ajustent l’ancien BPA par $P_0 / P_{\\text{ex}}$.',
            ],
            reflex:
              'À bénéfice constant, le BPA suit la dilution apparente : $\\text{BPA}_1 = \\text{BPA}_0 \\times (1 - D_{\\text{app}})$.',
          },
        },

        // ------------------------------------------------------------------
        // Cours Slide 6 — Seuil de relution du BPA
        // ------------------------------------------------------------------
        {
          id: 'ch1-cours-relution-bpa',
          exerciseId: 'td1',
          sourceRef: 'Cours · Slide 6',
          title: 'Quand le BPA remonte-t-il ? (Seuil de relution)',
          kind: 'equation',
          caseName: 'TD 1.1 — Investissement des 25 M€',
          dataPills: [
            { label: 'BPA₀', value: '10 €' },
            { label: 'Cours P₀', value: '100 €' },
            { label: 'Prix K', value: '75 €', highlight: true },
          ],
          dialogue: {
            speaker: 'pdg',
            name: 'Le PDG',
            quote:
              'Je vais investir ces 25 M€ dans de nouvelles usines. À partir de quelle rentabilité nette $r$ le BPA dépassera-t-il les 10 € d’avant ?',
          },
          question:
            'Quel rendement net annuel minimal $r$ sur les fonds levés rend l’opération **relutive** ({{relution}}) sur le {{bpa|BPA}} ?',
          help: {
            formula: '\\Delta \\text{BPA} > 0 \\iff r > \\frac{\\text{BPA}_0}{K}',
            variables: [
              { symbol: 'r', meaning: 'bénéfice net par euro investi' },
              { symbol: 'K', meaning: 'cash encaissé par action nouvelle (75 €)' },
            ],
            intuition:
              'Chaque nouvelle action vendue $75\\text{ €}$ doit rapporter **plus de $10\\text{ €}$** de bénéfice pour faire monter la moyenne !',
          },
          choices: [
            {
              id: 'A',
              label: '$r > \\frac{10}{100} = 10{,}0\\%$ ($1/\\text{PER}$)',
              isCorrect: false,
              feedback:
                '$10/100 = 10\\%$ ne marche que sans décote ($K = P_0$). Ici l’entreprise n’a encaissé que $75\\text{ €}$ par nouvelle action, donc la barre est plus haute !',
            },
            {
              id: 'B',
              label: '$r > \\frac{10}{75} \\approx 13{,}33\\%$',
              isCorrect: true,
              feedback:
                'Bravo ! Pour qu’une action vendue $75\\text{ €}$ génère plus de $10\\text{ €}$ de profit, il faut un rendement supérieur à $10/75 = 13{,}33\\%$.',
            },
            {
              id: 'C',
              label: '$r > \\frac{10}{93{,}75} \\approx 10{,}67\\%$',
              isCorrect: false,
              feedback:
                'Ce qui compte, c’est le cash réellement encaissé par action nouvelle ($K = 75\\text{ €}$), pas le cours ex-droit.',
            },
            {
              id: 'D',
              label: '$r > 25\\%$ (la dilution apparente)',
              isCorrect: false,
              feedback:
                'Le seuil ne dépend pas du montant levé, uniquement de $\\text{BPA}_0 / K$.',
            },
          ],
          explanation: {
            steps: [
              'Une nouvelle action rapporte $r \\times K$ de bénéfice. Pour monter le BPA, il faut $r K > \\text{BPA}_0$.',
              'Donc $r > \\frac{10}{75} = 13{,}33\\%$ net par an.',
              'Vérif : à $13{,}33\\%$, les $25\\text{ M€}$ rapportent $+3{,}33\\text{ M€}$ → $\\text{BPA}_1 = \\frac{10 + 3{,}33}{4/3} = 10\\text{ €}$ pile.',
            ],
            reflex:
              'Seuil de relution du BPA = $\\text{BPA}_0 / K$. Plus la décote est forte, plus la barre à franchir est haute.',
          },
        },

        // ------------------------------------------------------------------
        // TD 1.1 — Q6 : Capitaux propres totaux vs CP par action
        // ------------------------------------------------------------------
        {
          id: 'ch1-td1-q6',
          exerciseId: 'td1',
          sourceRef: 'TD 1.1 · Question 6',
          title: 'Le paradoxe des capitaux propres',
          kind: 'calcul',
          caseName: 'TD 1.1 — Capitaux propres au bilan',
          dataPills: [
            { label: 'CP avant C₀', value: '80 M€', highlight: true },
            { label: 'Levée E', value: '25 M€' },
            { label: 'Prix K', value: '75 €', highlight: true },
            { label: 'Total N + n', value: '4/3 M' },
          ],
          dialogue: {
            speaker: 'actionnaire',
            name: 'L’actionnaire perplexe',
            quote:
              'Les capitaux propres totaux de l’entreprise bondissent de 80 M€ à 105 M€… Pourtant les CP par action baissent ! Comment est-ce possible ?',
          },
          question:
            'Calcule le **taux de croissance des {{cp|CP}} totaux** et la **nouvelle valeur des CP par action** (avant : $80\\text{ €}$/action).',
          help: {
            formula: '\\text{VC}_1 = \\frac{C_0 + nK}{N + n}, \\qquad \\Delta \\text{VC} = \\frac{n}{N+n}(K - \\text{VC}_0)',
            variables: [
              { symbol: 'C_0', meaning: 'CP bilan avant (80 M€)' },
              { symbol: '\\text{VC}_0', meaning: '80 € / action avant' },
            ],
            intuition:
              'Si la moyenne de la classe est de **80** et que tu ajoutes de nouveaux élèves qui ont **75**, la somme des notes monte mais la **moyenne baisse** !',
            hint: 'Compare $K = 75\\text{ €}$ à $\\text{VC}_0 = 80\\text{ €}$ : comme $75 < 80$, les CP/action doivent baisser !',
          },
          choices: [
            {
              id: 'A',
              label: 'CP totaux : **+31,25%** · CP/action : **78,75 €** (baisse)',
              isCorrect: true,
              feedback:
                'Bravo ! $+25\\text{ M€}$ sur $80\\text{ M€}$ = $+31{,}25\\%$, mais $105 / (4/3) = 78{,}75\\text{ €}$ car on fait entrer des actions à $75\\text{ €} < 80\\text{ €}$.',
            },
            {
              id: 'B',
              label: 'CP totaux : **+25,0%** · CP/action : **78,75 €**',
              isCorrect: false,
              feedback:
                'Attention à la base : $+25\\text{ M€}$ sur $80\\text{ M€}$ (et pas sur $100\\text{ M€}$) donne $25/80 = +31{,}25\\%$.',
            },
            {
              id: 'C',
              label: 'CP totaux : **+31,25%** · CP/action : **105,00 €** (hausse)',
              isCorrect: false,
              feedback:
                'Tu as oublié les nouvelles actions au dénominateur : il faut diviser $105\\text{ M€}$ par $4/3\\text{ M}$, pas par $1\\text{ M}$.',
            },
            {
              id: 'D',
              label: 'CP totaux : **+31,25%** · CP/action : **82,50 €** (hausse)',
              isCorrect: false,
              feedback:
                'Impossible de faire monter une moyenne de $80\\text{ €}$ en ajoutant des titres à $75\\text{ €}$ !',
            },
          ],
          explanation: {
            steps: [
              'Croissance des CP totaux : $+25 / 80 = +31{,}25\\%$ (de $80\\text{ M€}$ à $105\\text{ M€}$).',
              'CP par action avant : $80 / 1 = 80\\text{ €}$.',
              'CP par action après : $\\frac{105}{4/3} = 78{,}75\\text{ €}$ (en baisse car $K = 75 < 80$).',
            ],
            reflex:
              'Test éclair : si $K < \\text{VC}_0$, les CP/action BAISSENT ; si $K > \\text{VC}_0$, ils MONTENT.',
          },
        },

        // ------------------------------------------------------------------
        // TD 1.1 — Q7 : Fièvre des cours (V0 = 200M€, K = 150€)
        // ------------------------------------------------------------------
        {
          id: 'ch1-td1-q7',
          exerciseId: 'td1',
          sourceRef: 'TD 1.1 · Question 7',
          title: 'Plot twist : une « fièvre des cours » !',
          kind: 'calcul',
          caseName: 'TD 1.1 — La bourse s’envole (V₀ doublée)',
          dataPills: [
            { label: 'Nouvelle V₀', value: '200 M€', highlight: true },
            { label: 'Cours P₀', value: '200 €' },
            { label: 'Levée E', value: '25 M€ (pareil)' },
            { label: 'Nouveau K', value: '150 €', highlight: true },
            { label: 'CP avant C₀', value: '80 M€' },
          ],
          dialogue: {
            speaker: 'pdg',
            name: 'Le PDG ravi',
            quote:
              'Bonne nouvelle : notre action vient de doubler en bourse à 200 € ! On lève toujours 25 M€, mais cette fois à 150 € l’action. Regarde ce que ça change !',
          },
          question:
            'Avec $V_0 = 200\\text{ M€}$ et $K = 150\\text{ €}$ (pour la même levée de $25\\text{ M€}$), que deviennent les **dilutions** et les **CP par action** ?',
          help: {
            formula: 'n = \\frac{25}{150} = \\frac{1}{6}\\text{ M}, \\quad \\text{VC}_1 = \\frac{80 + 25}{1 + 1/6}',
            variables: [
              { symbol: 'n', meaning: '2× moins d’actions à imprimer !' },
              { symbol: 'K = 150\\text{ €}', meaning: 'très au-dessus de VC₀ = 80 €' },
            ],
            intuition:
              'Lever le même cash quand l’action est chère, c’est le jackpot : on crée **deux fois moins d’actions** et on fait exploser les CP par action à la hausse !',
            hint: '$D_{\\text{app}} = \\frac{1/6}{7/6} = 1/7$, $D_{\\text{réelle}} = \\frac{25}{225} = 1/9$, et $\\text{VC}_1 = \\frac{105 \\times 6}{7}$.',
          },
          choices: [
            {
              id: 'A',
              label: '$D_{\\text{app}} = 14{,}3\\%$ · $D_{\\text{réelle}} = 11{,}1\\%$ · CP/action = **90 €** (en hausse !)',
              isCorrect: true,
              feedback:
                'Carton plein ! La dilution est presque coupée en deux, et les CP/action grimpent de $80\\text{ €}$ à $90\\text{ €}$ ($K = 150 > 80$).',
            },
            {
              id: 'B',
              label: '$D_{\\text{app}} = 25\\%$ · $D_{\\text{réelle}} = 20\\%$ · CP/action = **78,75 €** (inchangé)',
              isCorrect: false,
              feedback:
                'Non ! Comme le besoin de cash ($25\\text{ M€}$) ne change pas mais que le prix $K$ double, on émet 2× moins d’actions.',
            },
            {
              id: 'C',
              label: '$D_{\\text{app}} = 16{,}7\\%$ · $D_{\\text{réelle}} = 12{,}5\\%$ · CP/action = **90 €**',
              isCorrect: false,
              feedback:
                'Vérifie les dénominateurs : $1/6$ sur $7/6$ fait $1/7 = 14{,}3\\%$ (pas $1/6$), et $25/225 = 11{,}1\\%$ (pas $25/200$).',
            },
            {
              id: 'D',
              label: '$D_{\\text{app}} = 14{,}3\\%$ · $D_{\\text{réelle}} = 11{,}1\\%$ · CP/action = **75 €** (en baisse)',
              isCorrect: false,
              feedback:
                'Ici $K = 150\\text{ €} > \\text{VC}_0 = 80\\text{ €}$, donc les CP/action doivent **monter**, pas baisser !',
            },
          ],
          explanation: {
            steps: [
              'Seulement $n = 25/150 = 1/6\\text{ M}$ d’actions créées → total $N+n = 7/6\\text{ M}$.',
              'Dilutions divisées presque par 2 : $D_{\\text{app}} = 1/7 \\approx 14{,}3\\%$ et $D_{\\text{réelle}} = 25/225 = 1/9 \\approx 11{,}1\\%$.',
              'CP par action : $\\text{VC}_1 = \\frac{105}{7/6} = 90\\text{ €}$ (en hausse de $+10\\text{ €}$ vs $80\\text{ €}$ !).',
            ],
            reflex:
              'Morale du TD 1.1 : les entreprises adorent lever des fonds quand leur cours flambe (peu de dilution + relution des CP/action).',
          },
        },

        // ------------------------------------------------------------------
        // TD 1.2 — Q1 : Cas Ramsay — Comparaison levée / CP / Cap. boursière
        // ------------------------------------------------------------------
        {
          id: 'ch1-td2-q1',
          exerciseId: 'td2',
          sourceRef: 'TD 1.2 · Question 1',
          title: 'Ramsay Santé — L’ampleur de la levée',
          kind: 'cas-reel',
          caseName: 'TD 1.2 — Ramsay Générale de Santé (avril 2019)',
          dataPills: [
            { label: 'Actions avant N', value: '75,958 M' },
            { label: 'Cours P₀', value: '21 €' },
            { label: 'Levée E', value: '625,1 M€', highlight: true },
            { label: 'CP bilan C₀', value: '470 M€', highlight: true },
          ],
          dialogue: {
            speaker: 'daf',
            name: 'Le DAF de Ramsay',
            quote:
              '625,1 M€ levés d’un coup… Pour situer le choc, compare ce montant à nos CP comptables (470 M€) et à notre valeur en bourse !',
          },
          question:
            'Que représente la levée ($625{,}1\\text{ M€}$) par rapport aux {{cp|CP comptables}} ($470\\text{ M€}$) et à la {{capitalisation|capitalisation boursière}} avant opération ?',
          help: {
            formula: 'V_0 = N \\times P_0, \\qquad \\frac{E}{C_0} \\;\\text{ et }\\; \\frac{E}{V_0}',
            variables: [
              { symbol: 'V_0', meaning: '75,958 M × 21 € ≈ 1 595,1 M€' },
              { symbol: 'E', meaning: 'produit brut = 625,1 M€' },
            ],
            intuition:
              'Ouvre la calculatrice rapide en haut à droite : tu vas voir que Ramsay lève **plus que la totalité** de ses capitaux propres comptables !',
          },
          choices: [
            {
              id: 'A',
              label: '**133%** des CP comptables et **39,2%** de la capitalisation boursière',
              isCorrect: true,
              feedback:
                'Exact ! $625{,}1 / 470 = 133\\%$ (ils font plus que doubler les CP !) et $625{,}1 / 1\\,595{,}1 = 39{,}2\\%$ de la capitalisation.',
            },
            {
              id: 'B',
              label: '**75,2%** des CP comptables et **39,2%** de la capitalisation boursière',
              isCorrect: false,
              feedback:
                'Premier ratio inversé ($470 / 625{,}1$). La levée ($625{,}1$) dépasse nettement les $470\\text{ M€}$ initiaux → c’est plus de $100\\%$ !',
            },
            {
              id: 'C',
              label: '**133%** des CP comptables et **50,0%** de la capitalisation boursière',
              isCorrect: false,
              feedback:
                '$50\\%$ c’est en **nombre d’actions** (1 nouvelle pour 2 anciennes). En euros, comme il y a une décote ($16{,}46\\text{ €}$ vs $21\\text{ €}$), c’est moins : $39{,}2\\%$.',
            },
            {
              id: 'D',
              label: '**57,1%** des CP comptables et **28,2%** de la capitalisation boursière',
              isCorrect: false,
              feedback:
                'Là tu as divisé par les totaux **après** opération : on voulait comparer aux montants **avant** opération.',
            },
          ],
          explanation: {
            steps: [
              'Capitalisation boursière avant : $V_0 = 75{,}958 \\times 21 \\approx 1\\,595{,}1\\text{ M€}$.',
              'Levée / CP comptables : $625{,}1 / 470 \\approx 133\\%$ (renforcement massif du bilan).',
              'Levée / Capitalisation : $625{,}1 / 1\\,595{,}1 \\approx 39{,}2\\%$.',
            ],
            reflex:
              'Sur un cas réel, calcule toujours $V_0 = N \\times P_0$ en premier pour comparer bourse vs comptabilité.',
          },
        },

        // ------------------------------------------------------------------
        // TD 1.2 — Q2 : Cas Ramsay — Dilution apparente & réelle
        // ------------------------------------------------------------------
        {
          id: 'ch1-td2-q2',
          exerciseId: 'td2',
          sourceRef: 'TD 1.2 · Question 2',
          title: 'Ramsay Santé — Dilutions (astuce de tête !)',
          kind: 'cas-reel',
          caseName: 'TD 1.2 — Ramsay Générale de Santé',
          dataPills: [
            { label: 'Parité', value: '1 nouv. pour 2 anc.', highlight: true },
            { label: 'V₀', value: '1 595,1 M€' },
            { label: 'Levée E', value: '625,1 M€', highlight: true },
            { label: 'K / P₀', value: '16,46 € / 21 €' },
          ],
          dialogue: {
            speaker: 'daf',
            name: 'Le DAF de Ramsay',
            quote:
              'On émet 1 action nouvelle pour 2 anciennes. Tu peux trouver la dilution apparente en 2 secondes chrono sans calculatrice !',
          },
          question:
            'Quelles sont la {{dilution_apparente}} et la {{dilution_reelle}} de l’opération Ramsay ?',
          help: {
            formula: 'D_{\\text{app}} = \\frac{n}{N + n}, \\qquad D_{\\text{réelle}} = \\frac{E}{V_0 + E}',
            variables: [
              { symbol: '1 \\text{ pour } 2', meaning: '1 nouvelle sur 3 actions au total' },
              { symbol: 'V_0 + E', meaning: '1 595,1 + 625,1 = 2 220,2 M€' },
            ],
            intuition:
              'Parité **1 pour 2** = 1 nouvelle action sur **3** actions au total → $1/3 = 33{,}3\\%$ de tête !',
          },
          choices: [
            {
              id: 'A',
              label: 'Apparente : **50,0%** · Réelle : **39,2%**',
              isCorrect: false,
              feedback:
                'Aïe, encore le piège du dénominateur avant opération ($n/N$ et $E/V_0$) ! Toujours diviser par le total **après**.',
            },
            {
              id: 'B',
              label: 'Apparente : **33,3%** · Réelle : **28,2%**',
              isCorrect: true,
              feedback:
                'Impeccable ! $1/(2+1) = 33{,}3\\%$ de tête, et $625{,}1 / 2\\,220{,}2 = 28{,}2\\%$ en réelle.',
            },
            {
              id: 'C',
              label: 'Apparente : **33,3%** · Réelle : **33,3%**',
              isCorrect: false,
              feedback:
                'Comme $K = 16{,}46\\text{ €} < 21\\text{ €}$, la dilution réelle est forcément plus faible que $33{,}3\\%$.',
            },
            {
              id: 'D',
              label: 'Apparente : **28,2%** · Réelle : **33,3%**',
              isCorrect: false,
              feedback:
                'Inversé : l’apparente est toujours la plus élevée dès qu’il y a une décote.',
            },
          ],
          explanation: {
            steps: [
              'Dilution apparente : 1 nouvelle pour 2 anciennes $\\Rightarrow \\frac{1}{2+1} = 33{,}33\\%$.',
              'Dilution réelle : $\\frac{625{,}1}{1\\,595{,}1 + 625{,}1} = \\frac{625{,}1}{2\\,220{,}2} \\approx 28{,}16\\%$.',
            ],
            reflex:
              'Parité « $a$ nouvelles pour $b$ anciennes » $\\Rightarrow$ Dilution apparente instantanée = $\\frac{a}{a + b}$.',
          },
        },

        // ------------------------------------------------------------------
        // TD 1.2 — Q3 : Cas Ramsay — Part dans le capital vs dans les CP
        // ------------------------------------------------------------------
        {
          id: 'ch1-td2-q3',
          exerciseId: 'td2',
          sourceRef: 'TD 1.2 · Question 3',
          title: 'Ramsay Santé — Qui paie quoi dans les CP ?',
          kind: 'cas-reel',
          caseName: 'TD 1.2 — Ramsay Générale de Santé',
          dataPills: [
            { label: 'Part en actions', value: '33,3 %' },
            { label: 'CP avant C₀', value: '470 M€' },
            { label: 'Apport E', value: '625,1 M€', highlight: true },
            { label: 'CP après C₁', value: '1 095,1 M€', highlight: true },
          ],
          dialogue: {
            speaker: 'investisseur',
            name: 'Le nouvel investisseur',
            quote:
              'J’apporte 625,1 M€ alors qu’il n’y avait que 470 M€ de capitaux propres avant moi… Je finance donc plus de la moitié du bilan, mais quelle part du capital je reçois ?',
          },
          question:
            'Quelle est la **part des nouveaux actionnaires dans le capital** ($N+n$), et quelle **part des capitaux propres comptables totaux** ($C_1$) ont-ils apportée ?',
          help: {
            formula: '\\text{Part capital} = \\frac{n}{N + n}, \\qquad \\text{Part financée des CP} = \\frac{E}{C_0 + E}',
            variables: [
              { symbol: 'C_0 + E', meaning: '470 + 625,1 = 1 095,1 M€' },
              { symbol: '\\text{VC}_0', meaning: '6,19 €/action (très en dessous de K = 16,46 €)' },
            ],
            intuition:
              'Les nouveaux paient $16{,}46\\text{ €}$ pour entrer dans un bilan qui ne valait que $6{,}19\\text{ €}$/action : ils financent une énorme part des CP, mais ne reçoivent qu’un tiers des actions !',
          },
          choices: [
            {
              id: 'A',
              label: '**33,3%** du capital · **57,1%** des capitaux propres apportés',
              isCorrect: true,
              feedback:
                'Bravo ! Ils financent $625{,}1 / 1\\,095{,}1 = 57{,}1\\%$ du nouveau bilan, mais ne possèdent que $33{,}3\\%$ du capital (les anciens voient leurs CP/action bondir de $6{,}19\\text{ €}$ à $9{,}61\\text{ €}$ !).',
            },
            {
              id: 'B',
              label: '**33,3%** du capital · **33,3%** des capitaux propres apportés',
              isCorrect: false,
              feedback:
                'Subtilité ! En **propriété**, ils détiennent bien $33{,}3\\%$ des CP finaux, mais en **financement**, ils ont apporté $625{,}1 / 1\\,095{,}1 = 57{,}1\\%$ !',
            },
            {
              id: 'C',
              label: '**28,2%** du capital · **57,1%** des capitaux propres apportés',
              isCorrect: false,
              feedback:
                '$28{,}2\\%$ c’est la dilution réelle en bourse, mais la part dans le capital social (nombre d’actions) est $1/3 = 33{,}3\\%$.',
            },
            {
              id: 'D',
              label: '**50,0%** du capital · **133%** des capitaux propres apportés',
              isCorrect: false,
              feedback:
                'Une part dans un total ne peut jamais dépasser $100\\%$ : divise bien par les totaux après opération.',
            },
          ],
          explanation: {
            steps: [
              'Part dans le capital (actions et droits de propriété sur les CP finaux) : $1/3 = 33{,}3\\%$.',
              'Part des capitaux propres comptables apportée par les nouveaux : $\\frac{625{,}1}{470 + 625{,}1} = 57{,}1\\%$.',
              'Effet relutif massif : les CP/action passent de $6{,}19\\text{ €}$ à $1\\,095{,}1 / 113{,}937 = 9{,}61\\text{ €}$ ($+55\\%$) car $K = 16{,}46\\text{ €} \\gg 6{,}19\\text{ €}$.',
            ],
            reflex:
              'Quand $K > \\text{VC}_0$, les nouveaux financent une plus grande part des CP que leur part du capital : gros cadeau comptable pour les anciens !',
          },
        },
      ],
    },

    // Upcoming chapters
    {
      id: 'ch2-titres-hybrides',
      number: 2,
      title: 'Titres hybrides',
      subtitle: 'Décomposition d’une obligation convertible, valeur nue et option de conversion.',
      estimatedMinutes: 15,
      status: 'coming-soon',
      sources: ['chap2.pdf', 'titre_hybride_exercice.pdf'],
      exercises: [],
      glossary: {},
      formulaSheet: [],
      cards: [],
    },
    {
      id: 'ch3-repo',
      number: 3,
      title: 'Repo (pension livrée)',
      subtitle: 'Taux repo, collatéral, décote initiale (haircut) et appels de marge.',
      estimatedMinutes: 12,
      status: 'coming-soon',
      sources: ['chap3.pdf', 'exercice_repo.pdf'],
      exercises: [],
      glossary: {},
      formulaSheet: [],
      cards: [],
    },
    {
      id: 'ch4-evaluation-cds',
      number: 4,
      title: 'Valorisation des CDS',
      subtitle: 'Probabilités de survie, taux de recouvrement, jambes de prime et de protection.',
      estimatedMinutes: 18,
      status: 'coming-soon',
      sources: ['chap4.pdf', 'evaluation_cds_exercice.pdf'],
      exercises: [],
      glossary: {},
      formulaSheet: [],
      cards: [],
    },
    {
      id: 'ch5-cdo',
      number: 5,
      title: 'CDO & titrisation',
      subtitle: 'Tranches (equity, mezzanine, senior), points d’attachement et pertes attendues.',
      estimatedMinutes: 18,
      status: 'coming-soon',
      sources: ['chap5.pdf', 'CDO_exercice.pdf'],
      exercises: [],
      glossary: {},
      formulaSheet: [],
      cards: [],
    },
    {
      id: 'ch6-produits-structures',
      number: 6,
      title: 'Produits structurés, Equity Swap & CFD',
      subtitle: 'Remboursement anticipé (autocall), barrières, scénarios de perte et réplication.',
      estimatedMinutes: 20,
      status: 'coming-soon',
      sources: ['chap6.pdf', 'exe_structure.pdf', 'equity_swap_CFD.pdf'],
      exercises: [],
      glossary: {},
      formulaSheet: [],
      cards: [],
    },
  ],
};
