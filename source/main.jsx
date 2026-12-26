import React, { useState as state, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  Crown,
  LayoutGrid,
  CalendarDays,
  Target,
  Leaf,
  Wallet,
  BookOpen,
  Settings,
  Plus,
  Moon,
  Sun,
  Heart,
  ArrowRight,
  Play,
  Pause,
  RotateCcw,
  Check,
  ChevronLeft,
  ChevronRight,
  Pencil,
  Star,
  Timer,
  X,
  Lightbulb,
  CloudOff,
  Monitor,
  Ellipsis,
  Flower2,
  Sunrise,
} from "lucide-react";
import "@fontsource-variable/manrope";
import "@fontsource/lora/latin-500.css";
import "./style.css";
import Landscape from "./Landscape";
import { repository, stamp, validate } from "./storage";
import { today, day, shift, weekday, verses, initial } from "./model";
function download(name, data) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([data]));
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 3000);
}
function App({ start }) {
  const [db, set] = state(start),
    [date, D] = state(today()),
    [page, P] = state(0),
    [modal, M] = state(""),
    [edit, E] = state({}),
    [now, N] = state(Date.now()),
    [error, err] = state(false),
    [view, V] = state(0),
    [pro, B] = state(false),
    [step, S] = state(0);
  const en = db.en,
    t = (a, b) => (en ? b : a),
    name = (r) => (en && r?.en ? r.en : r?.title || ""),
    locale = t("fr-FR", "en-US");
  const fmt = (
    d,
    opt = { weekday: "long", day: "numeric", month: "long", year: "numeric" },
  ) => day(d).toLocaleDateString(locale, { ...opt, timeZone: "UTC" });
  const hour = (h) =>
    en && typeof h === "string" && h
      ? new Date("2020-01-01T" + h).toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
        })
      : h;
  useEffect(() => {
    const id = setInterval(() => N(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  useEffect(() => {
    document.documentElement.lang = t("fr", "en");
    repository
      .save(db)
      .then(() => err(false))
      .catch(() => err(true));
  }, [db]);
  useEffect(() => {
    if (page === 0 && date !== today()) D(today());
  }, [now, page]);
  const change = (o) => set((prev) => stamp({ ...prev, ...o }));
  const rows = db.rows.filter((r) => !r.deleted),
    all = (k) => rows.filter((r) => r.kind === k),
    get = (id) => rows.find((r) => r.id === id);
  function save(...items) {
    const updated = items.map((r) => stamp({ ...r, demo: false }));
    set((prev) =>
      stamp({
        ...prev,
        rows: [
          ...prev.rows.filter((r) => !updated.some((u) => u.id === r.id)),
          ...updated,
        ],
      }),
    );
  }
  const info = all("day").find((r) => r.date === date) || {
      kind: "day",
      title: "",
      date,
    },
    easy = info.easy;
  const tasks = (d) =>
    all("task")
      .filter((r) => r.date === d)
      .sort((a, b) => (a.time || "99").localeCompare(b.time || "99"));
  const priority = (d) =>
    tasks(d)
      .filter((r) => r.rank)
      .sort((a, b) => a.rank - b.rank);
  const list = tasks(date),
    scheduled = list.filter(
      (r) =>
        r.time &&
        (!easy || [1, 3].includes(r.type) || priority(date)[0]?.id === r.id),
    );
  const habits = all("habit").sort(
      (a, b) =>
        [1, 0, 2].indexOf(a.routine) - [1, 0, 2].indexOf(b.routine) ||
        (a.order ?? 99) - (b.order ?? 99),
    ),
    due = habits.filter((r) => r.days.includes(weekday(date)));
  const cats = all("category"),
    goals = all("goal");
  const nav = [
    t("Aujourd’hui", "Today"),
    t("Agenda", "Schedule"),
    t("Objectifs", "Goals"),
    t("Habitudes", "Habits"),
    t("Finances", "Finances"),
    t("Bilan", "Review"),
    t("Paramètres", "Settings"),
  ];
  const kinds = {
    task: t("Tâche", "Task"),
    goal: t("Objectif", "Goal"),
    habit: t("Habitude", "Habit"),
    idea: t("Idée", "Idea"),
    money: t("Transaction", "Transaction"),
    content: t("Contenu", "Content"),
    category: t("Catégorie", "Category"),
  };
  const types = [
    kinds.task,
    t("Rendez-vous", "Appointment"),
    t("Bloc flexible", "Flexible block"),
    t("Repos", "Rest"),
  ];
  const levels = [
    t("Vision annuelle", "Annual vision"),
    "90 " + t("jours", "days"),
    t("Mois", "Month"),
    t("Semaine", "Week"),
    t("Réserve", "Backlog"),
  ];
  const statuses = [
    t("À faire", "To do"),
    t("En cours", "In progress"),
    t("Terminée", "Done"),
    t("Minimum réalisé", "Minimum done"),
    t("Ignorée", "Skipped"),
  ];
  const stage = [
    kinds.idea,
    "Script",
    t("En production", "In production"),
    t("Prêt", "Ready"),
    t("Programmé", "Scheduled"),
    t("Publié", "Published"),
  ];
  const moneyTypes = [
    t("Dépense", "Expense"),
    t("Revenu", "Income"),
    t("Transfert", "Transfer"),
  ];
  const routines = [
    t("Libre", "Anytime"),
    t("Matin", "Morning"),
    t("Soir", "Evening"),
  ];
  const add = t("Ajouter", "Add"),
    close = t("Fermer", "Close");
  function open(kind = "task", props = {}) {
    E({
      title: "",
      date,
      kind,
      type: 0,
      days: [0, 1, 2, 3, 4, 5, 6],
      level: 0,
      pro,
      proIndex: +pro,
      ...props,
    });
    M("edit");
  }
  function modify(r) {
    E({ ...r, proIndex: +!!r.pro, title: name(r) });
    M("edit");
  }
  function go(i) {
    P(i);
    M("");
    V(0);
    S(0);
    if (!i) D(today());
    window.scrollTo(0, 0);
  }
  const remaining = db.end
    ? Math.max(0, Math.ceil((db.end - now) / 1000))
    : db.seconds;
  const clock = [Math.floor(remaining / 60), remaining % 60]
    .map((x) => String(x).padStart(2, "0"))
    .join(":");
  const focus = get(db.focus);
  useEffect(() => {
    if (db.end && !remaining) {
      save({
        kind: "session",
        date: today(),
        title: name(focus),
        elapsed: db.duration,
      });
      change({ end: 0, seconds: 0 });
    }
  }, [db.end, remaining]);
  function launch(r, quick = false) {
    if (
      db.end &&
      remaining &&
      r?.id !== db.focus &&
      !confirm(t("Remplacer la session en cours ?", "Replace current session?"))
    )
      return;
    if (quick || r?.id !== db.focus)
      change({
        focus: r?.id,
        duration: quick ? 300 : db.duration,
        seconds: quick ? 300 : db.duration,
        end: quick ? Date.now() + 300000 : 0,
      });
    M("focus");
  }
  function toggle(r) {
    if (
      r.kind === "goal" &&
      r.done &&
      r.level === 1 &&
      goals.filter((x) => x.level === 1 && !x.done).length >= 3
    )
      return alert(
        t("Trois objectifs actifs maximum.", "Maximum three active goals."),
      );
    if (r.kind === "habit") {
      const done = new Set(r.checked || []);
      done.has(date) ? done.delete(date) : done.add(date);
      save({ ...r, checked: [...done] });
    } else save({ ...r, done: !r.done, status: r.done ? 0 : 2 });
  }
  function line(r, mode = "") {
    const h = r.kind === "habit",
      checked = h ? r.checked?.includes(date) : r.done,
      c = get(r.cat);
    return (
      <div key={r.id} className="line">
        {mode === "agenda" && (
          <>
            <strong>{hour(r.time) || "—"}</strong>
            <i style={{ background: c?.color || "#bca7d8" }} />
          </>
        )}
        {["task", "habit", "goal"].includes(r.kind) && (
          <button
            aria-label={t("Cocher", "Check") + " " + name(r)}
            className={"box " + (checked ? "checked" : "")}
            onClick={() => toggle(r)}
          >
            {checked && <Check />}
          </button>
        )}
        <button className="grow text-left" onClick={() => modify(r)}>
          <span className={checked ? "line-through opacity-60" : ""}>
            {easy && page === 0 && r.minimum ? r.minimum : name(r)}
          </span>
          {h && [0, 12].includes(r.order) && (
            <small>{hour(r.order === 0 ? db.wake : db.bed)}</small>
          )}
          {mode === "priority" && c && (
            <small style={{ "--dot": c.color }} className="cat">
              {name(c)}
            </small>
          )}
          {page !== 0 && (
            <small>
              {[
                r.kind === "task" && types[r.type],
                r.kind === "task" && r.deadline && fmt(r.deadline),
                r.kind === "task" && name(get(r.goal)),
                r.kind === "content" && stage[r.type],
                h &&
                  r.days
                    .map((n) =>
                      fmt(shift("2024-01-01", n), { weekday: "short" }),
                    )
                    .join(" "),
                c && name(c),
                r.status ? statuses[r.status] : "",
                r.demo && t("Exemple", "Example"),
              ]
                .filter(Boolean)
                .join(" · ")}
            </small>
          )}
        </button>
        {mode === "priority" ? (
          <button className="round" title="Focus" onClick={() => launch(r)}>
            <Play size={15} />
          </button>
        ) : r.kind === "task" && page === 1 ? (
          <button className="pill" onClick={() => launch(r, true)}>
            ▶ 5 min
          </button>
        ) : mode === "agenda" ? (
          <small>{r.minutes && r.minutes + " min"}</small>
        ) : (
          <button onClick={() => modify(r)}>
            <Ellipsis />
          </button>
        )}
        {r.kind === "money" && (
          <b>
            {["−", "+", "↔"][r.type]} {Number(r.amount).toLocaleString(locale)}
          </b>
        )}
      </div>
    );
  }
  const head = (Icon, label, action) => (
    <div className="head">
      <Icon />
      <h2>{label}</h2>
      {action}
    </div>
  );
  const plus = (kind, extra) => (
    <button
      aria-label={add + " " + kinds[kind]}
      onClick={() => open(kind, extra)}
    >
      <Plus />
    </button>
  );
  function priorities(d) {
    const a = priority(d),
      slots = easy && d === date ? 1 : 3;
    return (
      <section>
        {head(
          Target,
          slots === 1
            ? t("Mon essentiel", "My essential")
            : t("Mes 3 priorités", "My 3 priorities"),
          <span className="pill">
            {a.slice(0, slots).filter((r) => r.done).length} / {slots}
          </span>,
        )}
        {Array.from({ length: slots }, (_, i) =>
          a[i] ? (
            line(a[i], "priority")
          ) : (
            <button
              key={i}
              className="line muted"
              onClick={() =>
                open("task", {
                  date: d,
                  rank: [1, 2, 3].find((n) => !a.some((r) => r.rank === n)),
                })
              }
            >
              <Plus />
              {t("Ajouter une priorité", "Add priority")}
            </button>
          ),
        )}
      </section>
    );
  }
  const v = verses[Math.floor(+day(date) / 86400000) % verses.length];
  const verse = (
    <article>
      <Landscape />
      <div>
        <b>
          <BookOpen />
          {t("Verset du jour", "Verse of the day")}
        </b>
        <h2>« {info.quote || v[en ? 2 : 0]} »</h2>
        <span>— {info.ref || (info.quote ? "" : v[en ? 3 : 1])}</span>
      </div>
      <button
        aria-label={t("Modifier le verset", "Edit verse")}
        onClick={() => modify(info)}
      >
        <Pencil size={16} />
      </button>
    </article>
  );
  const currentTime = new Date(now + 3600000).toISOString().slice(11, 16);
  const next = scheduled.find(
    (r) => r.status !== 4 && !r.done && r.time >= currentTime,
  );
  const unscheduled = list.filter((r) => !r.time && !r.rank);
  const program = (
    <section>
      {head(
        CalendarDays,
        t("Mon programme", "My schedule"),
        <button className="link" onClick={() => go(1)}>
          {t("Agenda", "Schedule")} <ArrowRight size={15} />
        </button>,
      )}
      {next && (
        <small>
          {t("À suivre", "Up next")} · {hour(next.time)} · {name(next)}
        </small>
      )}
      {!scheduled.length && (
        <button className="line" onClick={() => open("task", { type: 1 })}>
          <Plus />
          {types[1]}
        </button>
      )}
      {scheduled.map((r) => (
        <div key={r.id} className={next === r ? "next" : ""}>
          {line(r, "agenda")}
        </div>
      ))}
    </section>
  );
  const first =
    (easy ? priority(date).slice(0, 1) : priority(date)).find(
      (r) => !r.done && r.status !== 4,
    ) || (easy ? scheduled : list).find((r) => !r.done && r.status !== 4);
  const timer = (
    <div className="flex gap-2 items-center justify-center">
      <button
        className="primary"
        onClick={() =>
          change(
            db.end && remaining
              ? { seconds: remaining, end: 0 }
              : { end: Date.now() + (remaining || db.duration) * 1000 },
          )
        }
      >
        {db.end && remaining ? <Pause /> : <Play />}
        {db.end && remaining
          ? "Pause"
          : remaining && remaining < db.duration
            ? t("Reprendre", "Resume")
            : t("Démarrer", "Start")}
      </button>
      <button
        aria-label="Reset"
        onClick={() => change({ end: 0, seconds: db.duration })}
      >
        <RotateCcw />
      </button>
    </div>
  );
  const morning = [
    verse,
    priorities(date),
    program,
    <section>
      <h2>{name(first) || t("Une petite action", "One small action")}</h2>
    </section>,
  ];
  const home = step ? (
    <div className="grid gap-4">
      {step} / 4{morning[step - 1]}
      <div className="flex gap-3">
        <button onClick={() => S(step - 1)}>
          <ChevronLeft />
          {t("Retour", "Back")}
        </button>
        <button
          className="primary"
          onClick={() => {
            if (step === 4) {
              S(0);
              launch(first, true);
            } else S(step + 1);
          }}
        >
          {step === 4 ? "Focus · 5 min" : t("Continuer", "Continue")}
          <ArrowRight />
        </button>
      </div>
    </div>
  ) : (
    <>
      {verse}
      {easy && (
        <section>
          {t(
            "Un petit pas suffit. Prenez le temps de souffler. Les autres tâches restent dans l’agenda.",
            "One small step is enough. Take a break. Other tasks stay in your schedule.",
          )}
          <button
            className="link"
            onClick={() =>
              open("task", {
                type: 3,
                time: currentTime,
                minutes: 20,
                title: types[3],
              })
            }
          >
            + {types[3]}
          </button>
        </section>
      )}
      <div className="columns">
        <div>
          {priorities(date)}
          <section>
            {head(
              Leaf,
              nav[3],
              <button className="link" onClick={() => go(3)}>
                {due.filter((r) => r.checked?.includes(date)).length} /{" "}
                {due.length}
                <ArrowRight />
              </button>,
            )}
            {due.map((r) => line(r))}
            {!due.length && plus("habit")}
          </section>
        </div>
        <div>
          {program}
          {!easy && unscheduled.length > 0 && (
            <section>
              {head(Check, t("Sans horaire", "Anytime"), plus("task"))}
              {unscheduled.map((r) => line(r))}
            </section>
          )}
          <section>
            {head(
              BookOpen,
              nav[5],
              <button onClick={() => go(5)}>
                <ArrowRight />
              </button>,
            )}
          </section>
        </div>
      </div>
    </>
  );
  const from = shift(date, -weekday(date));
  const tabs = (labels) => (
    <div className="tabs">
      {labels.map((s, i) => (
        <button
          key={s}
          className={view === i ? "active" : ""}
          onClick={() => V(i)}
        >
          {s}
        </button>
      ))}
    </div>
  );
  const agenda = (
    <>
      {tabs([
        t("Jour", "Day"),
        levels[3],
        levels[2],
        t("Idées", "Ideas"),
        kinds.content,
      ])}
      {view === 2 ? (
        <section className="month">
          {Array.from({ length: 32 }, (_, i) => {
            const d = shift(date.slice(0, 8) + "01", i);
            return (
              d.slice(0, 7) === date.slice(0, 7) && (
                <button
                  key={d}
                  className={date === d ? "active" : ""}
                  style={{ gridColumn: weekday(d) + 1 }}
                  onClick={() => {
                    D(d);
                    V(0);
                  }}
                >
                  {fmt(d, { weekday: "short" })}
                  <br />
                  {i + 1}
                  <small>{tasks(d).length || "–"}</small>
                </button>
              )
            );
          })}
        </section>
      ) : view >= 3 ? (
        <section>
          {head(
            Lightbulb,
            view === 3 ? t("Boîte à idées", "Inbox") : kinds.content,
            plus(view === 3 ? "idea" : "content"),
          )}
          {all(view === 3 ? "idea" : "content").map((r) => (
            <div key={r.id}>
              {r.kind === "content" && fmt(r.date)}
              {line(r)}
            </div>
          ))}
        </section>
      ) : (
        Array.from({ length: view ? 7 : 1 }, (_, i) => {
          const d = view ? shift(from, i) : date;
          return (
            <section key={d}>
              {head(
                CalendarDays,
                view ? fmt(d) : nav[1],
                plus("task", { date: d }),
              )}
              {tasks(d).map((r) => line(r, "agenda"))}
              {!tasks(d).length && (
                <button onClick={() => open("task", { date: d })}>
                  + {add}
                </button>
              )}
            </section>
          );
        })
      )}
    </>
  );
  const field = (
    label,
    key,
    type = "text",
    obj = edit,
    write = (o) => E({ ...edit, ...o }),
  ) => (
    <label>
      {label}
      {type === "area" ? (
        <textarea
          value={obj[key] || ""}
          onChange={(e) => write({ [key]: e.target.value })}
        />
      ) : (
        <input
          type={type}
          required={
            ["title", "amount", "date"].includes(key) ||
            (key === "time" && edit.type === 1)
          }
          min={type === "number" ? 1 : undefined}
          value={obj[key] ?? ""}
          onChange={(e) => write({ [key]: e.target.value })}
        />
      )}
    </label>
  );
  const select = (label, key, options, objects = false) => (
    <label>
      {label}
      <select
        value={edit[key] ?? (objects ? "" : 0)}
        onChange={(e) =>
          E({ ...edit, [key]: objects ? e.target.value : +e.target.value })
        }
      >
        {objects && <option value="">—</option>}
        {options.map((o, i) => (
          <option value={objects ? o.id : i} key={i}>
            {objects ? name(o) : o}
          </option>
        ))}
      </select>
    </label>
  );
  const kind = edit.kind,
    task = kind === "task",
    habit = kind === "habit",
    money = kind === "money";
  function submit(e) {
    e.preventDefault();
    if (!edit.title.trim() && kind !== "day") return;
    const r = { ...edit, title: edit.title.trim(), en: null };
    if (money) r.pro = !!r.proIndex;
    if (task) {
      r.done = [2, 3].includes(r.status);
      if (
        r.rank &&
        priority(r.date).some((x) => x.rank === r.rank && x.id !== r.id)
      )
        return alert(
          t(
            "Cette place est prise. Choisissez une autre priorité.",
            "This slot is taken. Choose another rank.",
          ),
        );
    }
    if (
      kind === "goal" &&
      r.level === 1 &&
      !r.done &&
      goals.filter((x) => x.level === 1 && !x.done && x.id !== r.id).length >= 3
    )
      return alert(
        t("Trois objectifs actifs maximum.", "Maximum three active goals."),
      );
    if (task && r.repeat && !r.id)
      save(
        ...Array.from({ length: r.repeat === 1 ? 7 : 4 }, (_, i) => ({
          ...r,
          date: shift(r.date, i * (r.repeat === 1 ? 1 : 7)),
          rank: i ? 0 : r.rank,
          repeat: 0,
        })),
      );
    else save(r);
    M("");
  }
  const form = (
    <form onSubmit={submit} className="grid gap-3">
      {kind === "day" ? (
        <>
          {field(t("Verset ou pensée", "Verse or thought"), "quote", "area")}
          {field(t("Référence", "Reference"), "ref")}
        </>
      ) : (
        <>
          {field(t("Titre", "Title"), "title")}
          {task && select("Type", "type", types)}
          {money && (
            <>
              {select("Type", "type", moneyTypes)}
              {field("FCFA", "amount", "number")}
              {select(t("Activité", "Activity"), "proIndex", [
                t("Personnel", "Personal"),
                t("Professionnel", "Business"),
              ])}
              {field(t("Compte", "Account"), "account")}
              {edit.type === 2 &&
                field(t("Vers le compte", "To account"), "to")}
            </>
          )}
          {kind === "category" &&
            field(t("Couleur", "Color"), "color", "color")}
          {kind === "content" && (
            <>
              {field(t("Plateforme", "Platform"), "platform")}
              {select(t("Statut", "Status"), "type", stage)}
            </>
          )}
          {!["category", "habit", "idea"].includes(kind) &&
            field(
              kind === "goal" ? t("Cible", "Target") : "Date",
              "date",
              "date",
            )}
          {task && (
            <>
              <div className="grid grid-cols-2 gap-3">
                {field(t("Heure", "Time"), "time", "time")}
                {field("Minutes", "minutes", "number")}
              </div>
              {select(t("Priorité", "Priority"), "rank", ["—", "1", "2", "3"])}
              {select(t("Statut", "Status"), "status", statuses)}
            </>
          )}
          {habit && (
            <>
              {select(t("Routine", "Routine"), "routine", routines)}
              <div className="flex justify-between">
                {Array.from({ length: 7 }, (_, i) => (
                  <button
                    key={i}
                    type="button"
                    className={edit.days.includes(i) ? "active" : ""}
                    onClick={() =>
                      E({
                        ...edit,
                        days: edit.days.includes(i)
                          ? edit.days.filter((x) => x !== i)
                          : [...edit.days, i].sort(),
                      })
                    }
                  >
                    {fmt(shift("2024-01-01", i), { weekday: "short" }).slice(
                      0,
                      2,
                    )}
                  </button>
                ))}
              </div>
            </>
          )}
          {kind === "goal" && (
            <>
              {select(t("Horizon", "Horizon"), "level", levels)}
              {select(
                t("Objectif parent", "Parent goal"),
                "parent",
                goals.filter((r) => r.level < edit.level),
                true,
              )}
            </>
          )}
          {!["category", "idea"].includes(kind) &&
            select(kinds.category, "cat", cats, true)}
          {task && (
            <details>
              <summary>{t("Plus d’options", "More options")}</summary>
              {field(t("Échéance", "Deadline"), "deadline", "date")}
              {select(kinds.goal, "goal", goals, true)}
              {!edit.id &&
                select(t("Répéter", "Repeat"), "repeat", [
                  "—",
                  t("7 jours", "7 days"),
                  t("4 semaines", "4 weeks"),
                ])}
              {field(
                t("Sous-tâches · une par ligne", "Steps · one per line"),
                "steps",
                "area",
              )}
            </details>
          )}
          {(habit || task) &&
            field(t("Version minimale", "Minimum version"), "minimum")}
          {kind !== "category" && field("Notes", "notes", "area")}
        </>
      )}
      <button className="primary">{t("Enregistrer", "Save")}</button>
      {task && edit.id && (
        <button
          type="button"
          onClick={() => {
            M("");
            launch(get(edit.id), true);
          }}
        >
          ▶ Focus · 5 min
        </button>
      )}
      {task && edit.id && (
        <button
          type="button"
          onClick={() => {
            save({ ...get(edit.id), date: shift(edit.date, 1), rank: 0 });
            M("");
          }}
        >
          {t(
            "Reporter au lendemain sans priorité",
            "Move to next day without priority",
          )}
        </button>
      )}
      {kind === "idea" && edit.id && (
        <button
          type="button"
          onClick={() => E({ ...edit, kind: "task", date })}
        >
          {t("Transformer en tâche", "Turn into task")}
        </button>
      )}
      {edit.id && kind !== "day" && (
        <button
          type="button"
          onClick={() => {
            if (confirm(t("Supprimer cet élément ?", "Delete this item?"))) {
              save({ ...edit, deleted: true });
              M("");
            }
          }}
        >
          {t("Supprimer", "Delete")}
        </button>
      )}
    </form>
  );
  const month = all("money").filter(
    (r) => r.date.startsWith(date.slice(0, 7)) && !!r.pro === pro,
  );
  const total = (i) =>
    month.filter((r) => r.type === i).reduce((s, r) => s + Number(r.amount), 0);
  const finance = (
    <section>
      {head(
        Wallet,
        fmt(date, { month: "long", year: "numeric" }),
        plus("money", { proIndex: +pro }),
      )}
      <div className="tabs">
        {[t("Personnel", "Personal"), t("Professionnel", "Business")].map(
          (s, i) => (
            <button
              key={i}
              className={pro === !!i ? "active" : ""}
              onClick={() => B(!!i)}
            >
              {s}
            </button>
          ),
        )}
      </div>
      {[1, 0, 3].map((i) => (
        <div className="line" key={i}>
          {moneyTypes[i] || t("Résultat mensuel", "Monthly net")}
          <b className="ml-auto">
            {(i === 3 ? total(1) - total(0) : total(i)).toLocaleString(locale)}{" "}
            FCFA
          </b>
        </div>
      ))}
      {month.map((r) => line(r))}
      <button
        className="link"
        onClick={() =>
          download(
            "transactions.csv",
            "\ufeff" +
              [
                [
                  "Date",
                  t("Titre", "Title"),
                  "Type",
                  "XAF",
                  kinds.category,
                  t("Compte", "Account"),
                  t("Destination", "Destination"),
                  "Pro",
                  "Notes",
                ],
                ...all("money").map((r) => [
                  r.date,
                  name(r),
                  moneyTypes[r.type],
                  r.amount,
                  name(get(r.cat)),
                  r.account,
                  r.to,
                  +!!r.pro,
                  r.notes,
                ]),
              ]
                .map((a) =>
                  a
                    .map(
                      (x) =>
                        '"' +
                        String(x ?? "")
                          .replace(/^[=+@-]/, "'$&")
                          .replaceAll('"', '""') +
                        '"',
                    )
                    .join(";"),
                )
                .join("\n"),
          )
        }
      >
        {t("Tout exporter", "Export all")} · CSV
      </button>
    </section>
  );
  const inPeriod = (d) =>
    view === 0
      ? d === date
      : view === 1
        ? d >= from && d <= shift(from, 6)
        : d.startsWith(date.slice(0, 7));
  const review = (
    <>
      <section>
        {head(BookOpen, nav[5])}
        {field(
          t("Qu’ai-je accompli aujourd’hui ?", "What did I accomplish today?"),
          "win",
          "area",
          info,
          (o) => save({ ...info, ...o }),
        )}
        {field(
          t("Qu’est-ce qui m’a freinée ?", "What held me back?"),
          "thanks",
          "area",
          info,
          (o) => save({ ...info, ...o }),
        )}
        {field(
          t(
            "Quelle amélioration pour demain ?",
            "What can I improve tomorrow?",
          ),
          "next",
          "area",
          info,
          (o) => save({ ...info, ...o }),
        )}
      </section>
      <section>
        {tabs([nav[0], levels[3], levels[2]])}
        <div className="line">
          {nav[3]} ·{" "}
          {habits.reduce(
            (sum, h) => sum + (h.checked || []).filter(inPeriod).length,
            0,
          )}
        </div>
        {["task", "session"].map((k) => (
          <div className="line" key={k}>
            {k === "task" ? t("Tâches terminées", "Tasks completed") : "Focus"}{" "}
            ·{" "}
            {
              all(k).filter(
                (r) =>
                  (k === "session" || r.done) &&
                  (view === 0
                    ? r.date === date
                    : view === 1
                      ? r.date >= from && r.date <= shift(from, 6)
                      : r.date.startsWith(date.slice(0, 7))),
              ).length
            }
          </div>
        ))}
      </section>
      <h2>{t("Préparer demain", "Prepare tomorrow")}</h2>
      {priorities(shift(date, 1))}
    </>
  );
  const backup = () =>
    download("Prowess-" + today() + ".json", JSON.stringify(db));
  async function restore(e) {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    try {
      const data = validate(JSON.parse(await file.text()));
      if (
        confirm(
          t(
            "Remplacer toutes les données ? Une copie actuelle sera téléchargée.",
            "Replace all data? Current data will download first.",
          ),
        )
      ) {
        backup();
        set(data);
        go(0);
      }
    } catch {
      alert(t("Sauvegarde invalide", "Invalid backup"));
    }
  }
  const themes = [
    t("Clair", "Light"),
    t("Sombre", "Dark"),
    t("Système", "System"),
  ];
  const settings = (
    <>
      <section>
        {field(t("Prénom", "First name"), "user", "text", db, change)}
        {field(
          t("Nom du tableau", "Dashboard name"),
          "brand",
          "text",
          db,
          change,
        )}
        <div className="grid grid-cols-2 gap-3">
          {field(t("Réveil", "Wake up"), "wake", "time", db, change)}
          {field(t("Coucher", "Bedtime"), "bed", "time", db, change)}
        </div>
        {null}
        <div className="tabs">
          {themes.map((s, i) => (
            <button
              key={i}
              className={db.theme === i ? "active" : ""}
              onClick={() => change({ theme: i })}
            >
              {s}
            </button>
          ))}
        </div>
        <button onClick={backup}>{t("Exporter", "Export")} JSON</button>
        <label>
          {t("Restaurer", "Restore")} JSON
          <input type="file" accept=".json" onChange={restore} />
        </label>
        {rows.some((r) => r.demo) && (
          <button
            onClick={() => {
              if (
                confirm(
                  t(
                    "Effacer uniquement les exemples non modifiés ?",
                    "Remove only unchanged examples?",
                  ),
                )
              )
                change({ rows: db.rows.filter((r) => !r.demo) });
            }}
          >
            {t("Effacer les exemples", "Remove examples")}
          </button>
        )}
      </section>
      <section>
        {head(Leaf, kinds.category, plus("category", { color: "#76539b" }))}
        {cats.map((r) => line(r))}
      </section>
    </>
  );
  const pages = [
    home,
    agenda,
    <>
      {levels.map((s, i) => (
        <section key={i}>
          {head(Target, s, plus("goal", { level: i }))}
          {goals
            .filter((r) => r.level === i)
            .map((r) => {
              const a = all("task").filter((x) => x.goal === r.id);
              return (
                <div key={r.id}>
                  {line(r)}
                  <small>
                    {name(get(r.parent))} · {a.filter((x) => x.done).length}/
                    {a.length} actions
                  </small>
                </div>
              );
            })}
        </section>
      ))}
    </>,
    <>
      {routines.map((s, i) => (
        <section key={i}>
          {head(Leaf, s, plus("habit", { routine: i }))}
          {habits
            .filter((r) => r.routine === i)
            .map((r) =>
              r.days.includes(weekday(date)) ? (
                line(r)
              ) : (
                <button
                  className="line opacity-60"
                  key={r.id}
                  onClick={() => modify(r)}
                >
                  {name(r)} · {t("Non prévue", "Off today")}
                </button>
              ),
            )}
        </section>
      ))}
    </>,
    finance,
    review,
    settings,
  ];
  const Theme = [Moon, Sun, Monitor][db.theme];
  const navButton = (Icon, i) => (
    <button
      key={i}
      className={page === i ? "active" : ""}
      onClick={() => go(i)}
    >
      <Icon />
      {nav[i]}
    </button>
  );
  return (
    <div
      className={
        db.theme === 1 ||
        (db.theme === 2 && matchMedia("(prefers-color-scheme: dark)").matches)
          ? "app dark"
          : "app"
      }
    >
      <aside>
        <header>
          <Crown />
          {db.brand || "The Prowess Life"}
        </header>
        <nav>
          {[LayoutGrid, CalendarDays, Target, Leaf, Wallet, BookOpen].map(
            navButton,
          )}
        </nav>
        <div className="focusCard">
          <button onClick={() => M("focus")}>
            <Timer />
            {t("Mode Focus", "Focus mode")}
            <ArrowRight />
          </button>
          <h1>{clock}</h1>
          {timer}
        </div>
        <footer>
          {navButton(Settings, 6)}
          <small>
            {t(
              "Foi. Discipline. Équilibre. Croissance.",
              "Faith. Discipline. Balance. Growth.",
            )}
          </small>
        </footer>
      </aside>
      <main>
        <div className="bar">
          {page === 0 ? (
            <>
              <CalendarDays />
              <strong className="date">{fmt(date)}</strong>
            </>
          ) : (
            <h2>{nav[page]}</h2>
          )}
          <div className="grow" />
          <button onClick={() => change({ en: !en })}>
            {en ? "EN" : "FR"}
          </button>
          <button
            title={themes[db.theme]}
            onClick={() => change({ theme: (db.theme + 1) % 3 })}
          >
            <Theme />
          </button>
          <button className="mobile" onClick={() => go(6)}>
            <Settings />
          </button>
          <button className="mobile" onClick={() => M("focus")}>
            <Timer />
            {db.end ? clock : ""}
          </button>
          <button className="primary" onClick={() => M("add")}>
            <Plus />
            {add}
          </button>
        </div>
        {error && (
          <section role="alert">
            {t("Échec de sauvegarde", "Save failed")}{" "}
            <button onClick={backup}>Export JSON</button>
          </section>
        )}
        {!page ? (
          <div className="welcome">
            <div>
              <h1>
                {t("Bonjour", "Hello")}
                {db.user ? ", " + db.user : ""} <Sunrise />
              </h1>
              <p>
                {rows.some((r) => r.demo) ? (
                  <button onClick={() => go(6)}>
                    {t(
                      "Exemples inclus · Personnaliser",
                      "Examples included · Customize",
                    )}
                    <ChevronRight size={14} />
                  </button>
                ) : (
                  t("Une chose à la fois.", "One thing at a time.")
                )}
              </p>
            </div>
            <button
              className={"soft " + (easy ? "active" : "")}
              onClick={() => save({ ...info, easy: !easy })}
            >
              <Heart />
              {easy
                ? t("Journée normale", "Normal day")
                : t("Journée difficile", "Difficult day")}
            </button>
            <button className="primary" onClick={() => S(1)}>
              {t("Commencer ma journée", "Start my day")}
              <ArrowRight />
            </button>
          </div>
        ) : (
          page !== 6 && (
            <div className="picker">
              <button onClick={() => D(shift(date, -1))}>
                <ChevronLeft />
              </button>
              <input
                type="date"
                value={date}
                onChange={(e) => e.target.value && D(e.target.value)}
              />
              <button onClick={() => D(shift(date, 1))}>
                <ChevronRight />
              </button>
              <button onClick={() => D(today())}>{nav[0]}</button>
            </div>
          )
        )}
        <div className="grid gap-5">{pages[page]}</div>
      </main>
      {modal && (
        <div className={"overlay " + (modal === "focus" ? "full" : "")}>
          <section role="dialog">
            <div className="head">
              <h2>
                {modal === "add"
                  ? add
                  : modal === "focus"
                    ? "Focus"
                    : kinds[kind] || t("Verset", "Verse")}
              </h2>
              <button aria-label={close} onClick={() => M("")}>
                <X />
              </button>
            </div>
            {modal === "edit" ? (
              form
            ) : modal === "add" ? (
              <div className="grid gap-2">
                {Object.keys(kinds)
                  .slice(0, -1)
                  .map((k) => (
                    <React.Fragment key={k}>
                      <button className="soft" onClick={() => open(k)}>
                        {kinds[k]}
                      </button>
                      {k === "task" && (
                        <button
                          className="soft"
                          onClick={() => open(k, { type: 1 })}
                        >
                          {types[1]}
                        </button>
                      )}
                    </React.Fragment>
                  ))}
              </div>
            ) : (
              <div className="focus">
                <select
                  value={focus?.id || ""}
                  onChange={(e) => launch(get(e.target.value))}
                >
                  <option value="">{t("Focus libre", "Free focus")}</option>
                  {[...new Set([focus, ...list])].filter(Boolean).map((r) => (
                    <option key={r.id} value={r.id}>
                      {name(r)}
                    </option>
                  ))}
                </select>
                <p>{focus?.minimum || focus?.notes}</p>
                {focus?.steps?.split("\n").map((s, i) => (
                  <button
                    key={i}
                    className="line"
                    onClick={() =>
                      save({
                        ...focus,
                        checks: { ...focus.checks, [i]: !focus.checks?.[i] },
                      })
                    }
                  >
                    {focus.checks?.[i] ? "☑" : "☐"} {s}
                  </button>
                ))}
                <h1>{clock}</h1>
                {!remaining && t("Session terminée", "Session complete")}
                <div className="tabs">
                  {[5, 15, 25, 45, 60].map((n) => (
                    <button
                      key={n}
                      className={n * 60 === db.duration ? "active" : ""}
                      onClick={() =>
                        change({ seconds: n * 60, duration: n * 60, end: 0 })
                      }
                    >
                      {n}
                    </button>
                  ))}
                  <input
                    aria-label="Minutes"
                    type="number"
                    min="1"
                    max="999"
                    placeholder="min"
                    onChange={(e) => {
                      let n = Number(e.target.value);
                      if (Number.isInteger(n) && n >= 1 && n <= 999)
                        change({ seconds: n * 60, duration: n * 60, end: 0 });
                    }}
                  />
                </div>
                {timer}
                <button
                  onClick={() => {
                    if (db.end || (remaining > 0 && remaining < db.duration))
                      save({
                        kind: "session",
                        date: today(),
                        title: name(focus),
                        elapsed: db.duration - remaining,
                      });
                    change({ end: 0, seconds: db.duration });
                    M("");
                  }}
                >
                  {t("Terminer", "Finish")}
                </button>
                <button onClick={() => open("idea")}>
                  <Lightbulb />
                  {kinds.idea}
                </button>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
const root = createRoot(document.querySelector("#root"));
repository
  .load()
  .then((d) => root.render(<App start={d ? validate(d) : initial()} />))
  .catch(() =>
    root.render(
      "Stockage indisponible. Autorisez IndexedDB ou ouvrez le fichier avec Edge ou Chrome. / Storage unavailable. Allow IndexedDB or open in Edge or Chrome.",
    ),
  );
