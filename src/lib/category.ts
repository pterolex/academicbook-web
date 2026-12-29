import type { Category } from "@/lib/api";

export interface CategoryLink {
  name: string;
  slug: string;
}

export interface CategoryGroup {
  categories: CategoryLink[];
  title: string;
}

// Names the import stores in lower case, where a capital first letter is not enough.
const NAMES: Record<string, string> = {
  "knyhy-pro-kyiv": "Книги про Київ",
};

const OTHER = "Інше";

// Sections come from the price list, more than fifty in one flat list. This
// groups them by slug; a slug that is not here goes to "Інше".
const GROUPS: Array<{ slugs: string[]; title: string }> = [
  {
    title: "Математика, фізика, астрономія",
    slugs: ["matematyka", "fizyka", "astronomiia"],
  },
  {
    title: "Природничі науки",
    slugs: ["biolohiia", "heohrafiia", "medytsyna", "khimiia"],
  },
  {
    title: "Техніка та інформатика",
    slugs: [
      "informatyka",
      "kompiuterna-literatura",
      "nanotekhnolohii",
      "prohramuvannia",
      "tekhnika",
    ],
  },
  {
    title: "Історія та суспільство",
    slugs: [
      "arkheolohiia",
      "ekonomika",
      "etnohrafiia",
      "zhurnalistyka",
      "istoriia",
      "istoriia-nauky",
      "krainoznavstvo",
      "politolohiia",
      "publitsystyka",
      "sotsiolohiia",
      "iurydychna-literatura",
    ],
  },
  {
    title: "Філософія, психологія, релігія",
    slugs: [
      "ezoteryka",
      "etyka",
      "mifolohiia",
      "pedahohika",
      "psykholohiia",
      "relihiia",
      "filosofiya",
    ],
  },
  {
    title: "Мова та культура",
    slugs: [
      "inozemni-movy",
      "kulturolohiia",
      "linhvistyka",
      "literaturoznavstvo",
      "movoznavstvo",
      "slovnyky",
    ],
  },
  {
    title: "Мистецтво",
    slugs: ["arkhitektura", "kino", "mystetstvo", "muzyka", "teatr"],
  },
  {
    title: "Художня література та біографії",
    slugs: [
      "biohrafii",
      "dytiacha-literatura",
      "memuary",
      "memuari",
      "khudozhnia-literatura",
    ],
  },
  {
    title: "Київ, подорожі, дозвілля",
    slugs: ["vydannia-dlia-dozvillia", "knyhy-pro-kyiv", "turyzm"],
  },
];

export function categoryName({
  nameUa,
  slug,
}: Pick<Category, "nameUa" | "slug">): string {
  return NAMES[slug] ?? nameUa.charAt(0).toUpperCase() + nameUa.slice(1);
}

// Keeps the order of the categories inside each group. Leaves out empty groups.
export function groupCategories(categories: Category[]): CategoryGroup[] {
  const titleBySlug = new Map(
    GROUPS.flatMap(({ slugs, title }) => slugs.map((slug) => [slug, title]))
  );
  return [...GROUPS.map(({ title }) => title), OTHER]
    .map((title) => ({
      title,
      categories: categories
        .filter(({ slug }) => (titleBySlug.get(slug) ?? OTHER) === title)
        .map((c) => ({ slug: c.slug, name: categoryName(c) })),
    }))
    .filter((group) => group.categories.length > 0);
}
