import type { Game, GameItem } from "@/types/domain";

export const games: Game[] = [
  {
    id: "game-administrations",
    slug: "administrations",
    title: "Cartographie des administrations publiques",
    description: "Classez les organismes entre APUC, APUL et ASSO.",
    masteryScore: 5,
    maxScore: 5,
    difficulty: "facile",
    icon: "Network",
    accent: "green",
    isActive: true
  },
  {
    id: "game-chronology",
    slug: "chronology",
    title: "La chronologie des finances publiques",
    description: "Replacez les grandes étapes françaises sur la frise.",
    masteryScore: 7,
    maxScore: 7,
    difficulty: "intermediaire",
    icon: "Clock3",
    accent: "blue",
    isActive: true
  },
  {
    id: "game-budget-principles",
    slug: "budget-principles",
    title: "Les cinq principes budgétaires",
    description: "Associez chaque affirmation au bon principe budgétaire.",
    masteryScore: 9,
    maxScore: 10,
    difficulty: "intermediaire",
    icon: "Scale",
    accent: "violet",
    isActive: true
  }
];

const adminExplanation: Record<string, string> = {
  APUC: "Les administrations publiques centrales regroupent l'Etat et des organismes nationaux.",
  APUL: "Les administrations publiques locales relèvent des collectivités et de leurs organismes.",
  ASSO: "Les administrations de sécurité sociale couvrent les organismes sociaux et les hôpitaux publics."
};

export const administrationItems: GameItem[] = [
  ["ministere-economie", "Ministère de l'Economie", "APUC"],
  ["etat", "Etat", "APUC"],
  ["cnrs", "CNRS", "APUC"],
  ["cea", "CEA", "APUC"],
  ["universite-publique", "Université publique", "APUC"],
  ["musee-national", "Musée national", "APUC"],
  ["region", "Région", "APUL"],
  ["departement", "Département", "APUL"],
  ["commune", "Commune", "APUL"],
  ["chambre-commerce", "Chambre de commerce et d'industrie", "APUL"],
  ["lycee-public", "Lycée public", "APUL"],
  ["college-public", "Collège public", "APUL"],
  ["cpam", "Caisse primaire d'assurance maladie", "ASSO"],
  ["regime-general", "Régime général de la sécurité sociale", "ASSO"],
  ["hopital-public", "Hôpital public", "ASSO"]
].map(([key, title, answer], index) => ({
  id: `admin-${index + 1}`,
  gameSlug: "administrations",
  itemKey: key,
  title,
  content: `Classez : ${title}`,
  correctAnswer: answer,
  explanation: adminExplanation[answer],
  difficulty: index % 5 === 0 ? "intermediaire" : "facile",
  metadata: { categoryLabel: answer },
  isActive: true
}));

export const chronologyItems: GameItem[] = [
  {
    key: "ordonnance-1959",
    title: "Ordonnance de 1959",
    year: 1959,
    decade: "1950",
    explanation: "Le budget est alors largement piloté par l'exécutif, avec un pouvoir parlementaire réduit."
  },
  {
    key: "maastricht-1992",
    title: "Traité de Maastricht et Pacte de stabilité",
    year: 1992,
    decade: "1990",
    explanation: "Ils introduisent les repères de 3 % de déficit public et 60 % de dette publique."
  },
  {
    key: "lolf-2001",
    title: "LOLF",
    year: 2001,
    decade: "2000",
    explanation: "La LOLF renforce l'information du Parlement, la performance et la comptabilité publique."
  },
  {
    key: "autonomie-2003",
    title: "Autonomie financière des collectivités",
    year: 2003,
    decade: "2000",
    explanation: "L'article 72-2 fonde l'autonomie financière des collectivités territoriales."
  },
  {
    key: "gbcp-2012",
    title: "Décret GBCP",
    year: 2012,
    decade: "2010",
    explanation: "Il précise l'organisation de la dépense et de la gestion budgétaire et comptable publique."
  },
  {
    key: "contractualisation-2018",
    title: "Contractualisation Etat-collectivités",
    year: 2018,
    decade: "2010",
    explanation: "Elle encadre l'évolution des dépenses de fonctionnement des grandes collectivités."
  },
  {
    key: "revision-gbcp-2018",
    title: "Révision du décret GBCP",
    year: 2018,
    decade: "2010",
    explanation: "Elle allège certains contrôles et rend la chaîne de dépense plus intégrée."
  }
].map((item, index) => ({
  id: `chrono-${index + 1}`,
  gameSlug: "chronology" as const,
  itemKey: item.key,
  title: item.title,
  content: item.title,
  correctAnswer: item.decade,
  explanation: item.explanation,
  difficulty: "intermediaire" as const,
  metadata: { year: item.year, decade: item.decade, expectedOrder: index + 1 },
  isActive: true
}));

const concepts = [
  ["unite-document", "Toutes les recettes et dépenses sont présentées dans un document unique", "unité", "Le principe d'unité concentre l'autorisation budgétaire dans un document lisible."],
  ["unite-controle", "Faciliter le contrôle du Parlement", "unité", "L'unité facilite la vision d'ensemble et le contrôle parlementaire."],
  ["unite-autorisation", "Toutes les recettes et toutes les dépenses doivent être autorisées par le budget", "unité", "Cette autorisation globale renvoie au document budgétaire unique."],
  ["unite-lecture", "Rendre la lecture du budget plus directe", "unité", "Un document unique améliore la lisibilité budgétaire."],
  ["universalite-non-contraction", "Une dépense de 100 et une recette de 20 sont présentées séparément", "universalité", "La règle de non-contraction interdit de masquer les flux derrière un solde."],
  ["universalite-non-affectation", "Les recettes ne sont pas affectées à des dépenses particulières", "universalité", "La non-affectation est une composante du principe d'universalité."],
  ["universalite-fonds-concours", "Les fonds de concours constituent une exception", "universalité", "Les fonds de concours dérogent à la non-affectation des recettes."],
  ["universalite-budget-annexe", "Les budgets annexes font partie des exceptions possibles", "universalité", "Ils peuvent organiser une affectation encadrée."],
  ["specialite-missions", "Les crédits sont regroupés par missions et programmes", "spécialité", "La spécialité encadre l'usage des crédits par destination."],
  ["specialite-categorie", "Un crédit ne peut être utilisé pour une autre catégorie de dépenses", "spécialité", "Les crédits sont affectés à une catégorie déterminée."],
  ["specialite-programme", "La destination des crédits est précisée par programme", "spécialité", "Le programme est l'unité de spécialisation des crédits."],
  ["specialite-affectation", "Les autorisations de dépense sont données pour des objets déterminés", "spécialité", "La dépense doit respecter l'objet autorisé."],
  ["annualite-annee-civile", "Le budget est voté pour une année civile", "annualité", "Les prévisions et autorisations sont annuelles."],
  ["annualite-recettes", "Les autorisations de percevoir les recettes sont renouvelées chaque année", "annualité", "La perception des recettes repose sur une autorisation annuelle."],
  ["annualite-automne", "La loi de finances de l'année suivante est votée chaque automne", "annualité", "Le cycle budgétaire prépare l'exercice suivant."],
  ["annualite-validite", "Les crédits ont en principe une validité limitée à l'exercice", "annualité", "Le principe limite la portée temporelle des crédits."],
  ["sincerite-exactitude", "Les informations financières doivent être exactes et cohérentes", "sincérité", "La sincérité impose une information exhaustive, cohérente et exacte."],
  ["sincerite-lolf", "La LOLF consacre une exigence de transparence des prévisions", "sincérité", "La sincérité est consacrée par la LOLF."],
  ["sincerite-previsionnel", "La loi de finances conserve un caractère prévisionnel", "sincérité", "La sincérité s'apprécie au regard de la nature prévisionnelle du budget."],
  ["sincerite-transparence", "La transparence de la gestion publique est renforcée", "sincérité", "La sincérité vise une information financière fiable et transparente."],
  ["universalite-comptes-speciaux", "Les comptes spéciaux peuvent déroger à la non-affectation", "universalité", "Ils font partie des exceptions encadrées."],
  ["specialite-responsabilite", "Les gestionnaires répondent de l'emploi des crédits d'un programme", "spécialité", "La spécialité rattache les moyens à des finalités identifiées."]
];

export const principleItems: GameItem[] = concepts.map(([key, title, answer, explanation], index) => ({
  id: `principle-${index + 1}`,
  gameSlug: "budget-principles",
  itemKey: key,
  title,
  content: title,
  correctAnswer: answer,
  explanation,
  difficulty: index % 4 === 0 ? "intermediaire" : "facile",
  metadata: { principle: answer },
  isActive: true
}));

export const gameItems: GameItem[] = [...administrationItems, ...chronologyItems, ...principleItems];

export const decades = ["1950", "1960", "1970", "1980", "1990", "2000", "2010", "2020"];
export const decadePeriods = decades.map((decade) => ({
  value: decade,
  label: `${decade} à ${Number(decade) + 9}`
}));
export const adminChoices = ["APUC", "APUL", "ASSO"];
export const principleChoices = ["unité", "universalité", "spécialité", "annualité", "sincérité"];
