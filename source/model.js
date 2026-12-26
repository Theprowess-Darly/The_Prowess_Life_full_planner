import { stamp } from "./storage";
export const today = () =>
  new Date(Date.now() + 3600000).toISOString().slice(0, 10);
export const day = (d) => new Date(d + "T12:00:00Z");
export const shift = (d, n) =>
  new Date(+day(d) + 86400000 * n).toISOString().slice(0, 10);
export const weekday = (d) => (day(d).getUTCDay() + 6) % 7;
export const verses = [
  [
    "Je puis tout par celui qui me fortifie.",
    "Philippiens 4:13",
    "I can do all things through Christ which strengtheneth me.",
    "Philippians 4:13",
  ],
  [
    "Toutes vos œuvres se fassent avec charité !",
    "1 Corinthiens 16:14",
    "Let all your things be done with charity.",
    "1 Corinthians 16:14",
  ],
  [
    "Ta parole est une lampe à mes pieds, et une lumière sur mon sentier.",
    "Psaume 119:105",
    "Thy word is a lamp unto my feet, and a light unto my path.",
    "Psalm 119:105",
  ],
  [
    "Car nous marchons par la foi et non par la vue,",
    "2 Corinthiens 5:7",
    "(For we walk by faith, not by sight:)",
    "2 Corinthians 5:7",
  ],
  [
    "Recommande à l’Éternel tes œuvres, et tes projets réussiront.",
    "Proverbes 16:3",
    "Commit thy works unto the LORD, and thy thoughts shall be established.",
    "Proverbs 16:3",
  ],
  [
    "L’Éternel est mon berger : je ne manquerai de rien.",
    "Psaume 23:1",
    "The LORD is my shepherd; I shall not want.",
    "Psalm 23:1",
  ],
  [
    "Soyez toujours joyeux.",
    "1 Thessaloniciens 5:16",
    "Rejoice evermore.",
    "1 Thessalonians 5:16",
  ],
];
export function initial() {
  const date = today(),
    rows = [];
  function add(kind, pair, extra = {}) {
    const [title, en] = pair.split("|"),
      r = stamp({ kind, title, en, date, ...extra });
    rows.push(r);
    return r.id;
  }
  const cats = [
    "Foi|Faith",
    "Famille|Family",
    "Études|Studies",
    "Informatique|Technology",
    "Carrière|Career",
    "Entreprise|Business",
    "Contenu|Content",
    "Finances|Finance",
    "Santé|Health",
    "Développement personnel|Growth",
  ].map((s, i) =>
    add("category", s, {
      color: [
        "#9970c2",
        "#cb8194",
        "#698cbb",
        "#76539b",
        "#a599ca",
        "#ce9947",
        "#bd758b",
        "#75a889",
        "#75a58b",
        "#ce8d68",
      ][i],
    }),
  );
  [
    "Réveil à l’heure|Wake up on time",
    "Prière et méditation|Prayer and meditation",
    "Planifier ma journée|Plan my day",
    "Études et révisions|Study and review",
    "Pratiquer le code|Practice coding",
    "Action commerciale|Business outreach",
    "Création de contenu|Create content",
    "Activité physique|Exercise",
    "Temps en famille|Family time",
    "Limiter les distractions|Limit distractions",
    "Noter les dépenses|Log expenses",
    "Bilan quotidien|Daily review",
    "Coucher à l’heure|Bedtime",
    "Repos intentionnel|Intentional rest",
  ].forEach((s, i) =>
    add("habit", s, {
      order: i,
      days: [
        ...([3, 5].includes(i)
          ? "01234"
          : i === 4
            ? "0123"
            : i === 6
              ? "25"
              : i === 7
                ? "024"
                : i === 10
                  ? ""
                  : "0123456"),
      ].map(Number),
      routine: i < 3 ? 1 : i > 10 ? 2 : 0,
    }),
  );
  const demo = { demo: true };
  let parent = "";
  [
    "Valider mon année|Pass my year",
    "Réussir mes examens|Pass exams",
    "Maîtriser les algorithmes|Master algorithms",
    "Réviser le tri|Review sorting",
  ].forEach(
    (s, level) =>
      (parent = add("goal", s, { ...demo, parent, level, cat: cats[2] })),
  );
  for (let i = 0; i < 7; i++) {
    const task = (s, time, c, type = 0, rank = 0) =>
      add("task", s, {
        ...demo,
        date: shift(date, i),
        time,
        cat: cats[c],
        type,
        rank,
        minutes: 30,
        goal: c === 2 ? parent : "",
      });
    task("Prière et lecture biblique|Prayer and Bible reading", "07:00", 0, 2);
    task("Réviser les algorithmes|Review algorithms", "09:00", 2, 2, 1);
    task("Rendez-vous client|Client meeting", "11:30", 5, 1);
    task("Pause déjeuner|Lunch break", "12:30", 8, 3);
    task("Finaliser mon portfolio|Finish my portfolio", "15:00", 3, 2, 2);
    task(
      "Préparer la méditation de dimanche|Prepare Sunday devotional",
      "",
      6,
      0,
      3,
    );
  }
  add("idea", "Série sur la gratitude|Series on gratitude", demo);
  add("money", "Prestation web|Web services", {
    ...demo,
    type: 1,
    amount: 75000,
    pro: true,
  });
  add("money", "Courses|Groceries", { ...demo, type: 0, amount: 12500 });
  return stamp({
    version: 1,
    rows,
    seconds: 1500,
    duration: 1500,
    end: 0,
    theme: 0,
  });
}
