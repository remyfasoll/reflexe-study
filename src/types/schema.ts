/**
 * Contrat pédagogique — Schéma des cours, chapitres, exercices (mondes),
 * scènes de contexte animées et fiches Réflexe.
 */

export type CardKind = 'calcul' | 'equation' | 'reflexe' | 'cas-reel';

export interface DataPill {
  label: string;
  value: string;
  highlight?: boolean;
}

export interface GlossaryEntry {
  term: string;
  shortDef: string; // ≤ 20 mots, clair pour un étudiant qui n'a pas lu le cours
}

export interface FormulaVariable {
  symbol: string; // LaTeX, ex: "P_0"
  meaning: string; // ex: "Cours initial (avec droit)"
}

export interface CardHelp {
  /** Formule principale en LaTeX (rendue via KaTeX en mode display) */
  formula?: string;
  /** Légende ultra-courte des variables de la formule */
  variables?: FormulaVariable[];
  /** L'intuition / méthode en 1 phrase simple et imagée */
  intuition: string;
  /** Coup de pouce optionnel replié (si l'étudiant bloque encore) */
  hint?: string;
}

export interface CharacterDialogue {
  speaker: 'pdg' | 'actionnaire' | 'investisseur' | 'daf';
  name: string;
  quote: string;
}

export interface ChoiceOption {
  id: 'A' | 'B' | 'C' | 'D';
  /** Texte de la réponse (supporte $LaTeX$ inline) */
  label: string;
  isCorrect: boolean;
  /** Explication ciblée si l'étudiant choisit CETTE option */
  feedback: string;
}

export interface CardExplanation {
  /** 2 à 4 étapes courtes, chacune pouvant contenir du $LaTeX$ inline */
  steps: string[];
  /** 1 phrase flash "Le réflexe à retenir" */
  reflex: string;
}

export type ExerciseSceneId = 'td1-capital-raise' | 'td2-ramsay';

export interface StudyCard {
  id: string;
  /** Identifiant de l'exercice/monde auquel appartient cette fiche */
  exerciseId: string;
  /** Référence exacte au TD ou au cours, ex: "TD 1.1 · Question 1a" */
  sourceRef: string;
  /** Titre court de la micro-notion (affiché aussi sur la roadmap) */
  title: string;
  kind: CardKind;
  /** Contexte chiffré épinglé en badges en haut de la fiche */
  caseName?: string;
  dataPills?: DataPill[];
  /** Bulle de personnage optionnelle pour incarner la situation */
  dialogue?: CharacterDialogue;
  /**
   * Énoncé court (2–3 lignes max).
   * Supporte $LaTeX$ inline et {{clé}} pour les infobulles du glossaire.
   */
  question: string;
  /** Bloc Aide (formule + intuition + définitions) */
  help: CardHelp;
  /** 4 choix multiples */
  choices: ChoiceOption[];
  /** Bloc Fiche Réponse */
  explanation: CardExplanation;
}

export interface ExerciseGroup {
  id: string;
  badge: string; // ex: "TD 1.1"
  title: string;
  subtitle: string;
  sceneId: ExerciseSceneId;
}

export interface ChapterFormulaSummary {
  name: string;
  latex: string;
  whenToUse: string;
}

export interface Chapter {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  status: 'ready' | 'coming-soon';
  sources: string[];
  /** Groupes d'exercices avec leur scène de contexte animée */
  exercises: ExerciseGroup[];
  /** Glossaire du chapitre : clé -> { term, shortDef } utilisé par {{clé}} */
  glossary: Record<string, GlossaryEntry>;
  /** Synthèse des formules affichée en fin de session */
  formulaSheet: ChapterFormulaSummary[];
  cards: StudyCard[];
}

export interface Course {
  id: string;
  title: string;
  level: string;
  professor?: string;
  description: string;
  chapters: Chapter[];
}

export type StudyMode = 'apprentissage' | 'entrainement';

export interface ChapterProgress {
  completedIds: string[];
  correctIds: string[];
  wrongIds: string[];
  lastScore?: number;
  lastTotal?: number;
  lastPlayedAt?: string;
}
