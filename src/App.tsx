import { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  BrainCircuit,
  Check,
  ChevronRight,
  Code2,
  Flame,
  GitBranch,
  GraduationCap,
  Heart,
  Layers3,
  LayoutDashboard,
  Menu,
  RefreshCw,
  Search,
  Sparkles,
  Target,
  Trophy,
  X,
} from "lucide-react";
import { codeExamples, questions, skills, techLayers, terms } from "./data";
import { codeTasks, examQuestions, topics } from "./examData";
import { lessons } from "./lessons";
import { userMaterials } from "./userMaterials.generated";
import { correctedImageCode, corrections } from "./curatedCorrections";
import type { Question } from "./types";

const verifiedMaterials = userMaterials.map((item) => {
  const correction = corrections[item.id];
  return {
    ...item,
    originalAnswer: item.answer,
    answer: correction?.answer ?? item.answer,
    correctionNote: correction?.note,
    verifiedSource: correction?.source,
  };
});

const topicCategory: Record<string, Question["category"]> = {
  js: "JavaScript",
  ts: "TypeScript",
  react: "React",
  web: "HTML",
  css: "CSS",
};
const userTrainerQuestions: Question[] = verifiedMaterials.map((item) => ({
  id: item.id,
  category: topicCategory[item.topic] ?? "Architecture",
  level: "Оба",
  question: item.question,
  short: `Материал пользователя · ${item.source}`,
  answer: [
    ...item.answer,
    ...item.images
      .filter((image) => image.ocr)
      .map((image) => `Код/текст из изображения (OCR):\n${image.ocr}`),
  ],
  redFlags: ["Ответ без объяснения механизма", "Перечисление без практического примера"],
  keywords: item.question.split(/\s+/).slice(0, 5),
}));
const allTrainerQuestions = [...questions, ...userTrainerQuestions];

const userExamQuestions = verifiedMaterials.map((item, index) => {
  const same = verifiedMaterials.filter((x) => x.topic === item.topic && x.id !== item.id);
  const correct = item.answer[0] ?? item.images[0]?.ocr.split("\n")[0] ?? "Смотрите развёрнутый материал в учебнике.";
  const distractors = [1, 3, 5].map(
    (offset) => same[(index + offset) % Math.max(same.length, 1)]?.answer[0] ?? "Это утверждение относится к другой концепции.",
  );
  const options = [correct, ...distractors];
  const shift = index % 4;
  const rotated = [...options.slice(shift), ...options.slice(0, shift)];
  return {
    id: `material-${item.id}`,
    topic: item.topic === "web" ? "web" : item.topic,
    prompt: item.question,
    code: undefined,
    options: rotated,
    correct: rotated.indexOf(correct),
    explanation: [
      ...item.answer.slice(0, 5),
      ...item.images.slice(0, 2).map((image) => `Из изображения: ${image.ocr}`),
    ].join(" "),
    difficulty: "Senior" as const,
  };
});
const allExamQuestions = [...examQuestions, ...userExamQuestions];

type Page =
  | "dashboard"
  | "textbook"
  | "trainer"
  | "exam"
  | "lab"
  | "terms"
  | "skills"
  | "code"
  | "hierarchy"
  | "ats";
type Saved = {
  done: string[];
  favorites: string[];
  ratings: Record<string, number>;
  due: Record<string, string>;
  streak: number;
  lastDay: string;
};
const empty: Saved = {
  done: [],
  favorites: [],
  ratings: {},
  due: {},
  streak: 0,
  lastDay: "",
};
const cats = [
  "Все",
  "HR",
  "React",
  "JavaScript",
  "TypeScript",
  "HTML",
  "CSS",
  "Architecture",
  "Quality",
  "System Design",
  "Leadership",
] as const;
const nav = [
  ["dashboard", "Обзор", LayoutDashboard],
  ["textbook", "Учебник", BookOpen],
  ["trainer", "Ответы", BrainCircuit],
  ["exam", "Тестирование знаний", Target],
  ["lab", "Code Lab", Code2],
  ["code", "Примеры кода", Layers3],
  ["hierarchy", "Иерархия", GitBranch],
  ["terms", "Термины", BookOpen],
  ["skills", "Навыки", GraduationCap],
  ["ats", "ATS-резюме", Target],
] as const;
const cn = (...x: (string | false | undefined)[]) =>
  x.filter(Boolean).join(" ");
function load(): Saved {
  try {
    return {
      ...empty,
      ...JSON.parse(localStorage.getItem("career-gym") || "{}"),
    };
  } catch {
    return empty;
  }
}
function highlight(text: string) {
  const sorted = terms.map((t) => t.term).sort((a, b) => b.length - a.length);
  const re = new RegExp(
    `\\b(${sorted.map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\b`,
    "g",
  );
  return text.split(re).map((x, i) =>
    sorted.includes(x) ? (
      <span className="term" key={i}>
        {x}
      </span>
    ) : (
      x
    ),
  );
}
function Progress({ value }: { value: number }) {
  return (
    <div className="h-2 overflow-hidden rounded-full bg-slate-800">
      <div
        className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all"
        style={{ width: `${value}%` }}
      />
    </div>
  );
}
function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={cn("glass rounded-3xl", className)}>{children}</div>;
}
function App() {
  const [page, setPage] = useState<Page>("dashboard");
  const [saved, setSaved] = useState<Saved>(load);
  const [mobile, setMobile] = useState(false);
  useEffect(
    () => localStorage.setItem("career-gym", JSON.stringify(saved)),
    [saved],
  );
  useEffect(() => {
    const day = new Date().toISOString().slice(0, 10);
    if (saved.lastDay !== day) {
      const prev = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
      setSaved((s) => ({
        ...s,
        streak: s.lastDay === prev ? s.streak + 1 : 1,
        lastDay: day,
      }));
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const donePct = Math.round((saved.done.length / allTrainerQuestions.length) * 100);
  return (
    <div className="min-h-screen text-slate-200">
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-72 border-r border-white/8 bg-[#081523]/95 p-5 backdrop-blur-xl transition-transform lg:translate-x-0",
          mobile ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="mb-9 flex items-center gap-3 px-2">
          <div className="rounded-2xl bg-emerald-400 p-2.5 text-slate-950">
            <Code2 size={25} />
          </div>
          <div>
            <div className="text-lg font-black text-white">
              React Career Gym
            </div>
            <div className="text-xs text-slate-500">Middle+ / Senior</div>
          </div>
          <button
            onClick={() => setMobile(false)}
            className="ml-auto lg:hidden"
          >
            <X />
          </button>
        </div>
        <nav className="space-y-2">
          {nav.map(([id, label, Icon]) => (
            <button
              key={id}
              onClick={() => {
                setPage(id);
                setMobile(false);
              }}
              className={cn(
                "flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-bold transition",
                page === id
                  ? "bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/10"
                  : "text-slate-400 hover:bg-white/5 hover:text-white",
              )}
            >
              <Icon size={19} />
              {label}
              {id === "trainer" && (
                <span className="ml-auto rounded-full bg-black/15 px-2 py-0.5 text-[10px]">
                  {saved.done.length}/{allTrainerQuestions.length}
                </span>
              )}
            </button>
          ))}
        </nav>
        <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-emerald-300/10 bg-emerald-300/5 p-4">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="font-bold text-emerald-300">Общий прогресс</span>
            <span>{donePct}%</span>
          </div>
          <Progress value={donePct} />
          <div className="mt-3 flex items-center gap-2 text-xs text-slate-400">
            <Flame size={15} className="text-orange-400" />
            Серия: {saved.streak} дн.
          </div>
        </div>
      </aside>
      <main className="lg:pl-72">
        <header className="sticky top-0 z-30 flex h-20 items-center border-b border-white/7 bg-[#07111f]/80 px-5 backdrop-blur-xl md:px-9">
          <button onClick={() => setMobile(true)} className="mr-4 lg:hidden">
            <Menu />
          </button>
          <div>
            <div className="text-xs font-bold uppercase tracking-[.18em] text-emerald-400">
              Interview readiness
            </div>
            <h1 className="text-xl font-black text-white">
              {nav.find((x) => x[0] === page)?.[1]}
            </h1>
          </div>
          <div className="ml-auto hidden items-center gap-3 sm:flex">
            <div className="rounded-full border border-white/10 px-4 py-2 text-xs text-slate-400">
              Прогресс сохраняется локально
            </div>
          </div>
        </header>
        <div className="mx-auto max-w-7xl p-5 md:p-9">
          {page === "dashboard" && (
            <Dashboard saved={saved} setPage={setPage} />
          )}{" "}
          {page === "textbook" && <Textbook />}{" "}
          {page === "trainer" && <Trainer saved={saved} setSaved={setSaved} />}{" "}
          {page === "exam" && <Exam />} {page === "lab" && <CodeLab />}{" "}
          {page === "code" && <CodePractice />}{" "}
          {page === "hierarchy" && <Hierarchy />}{" "}
          {page === "terms" && <Terms />}{" "}
          {page === "skills" && <Skills saved={saved} />}{" "}
          {page === "ats" && <Ats />}
        </div>
      </main>
    </div>
  );
}
function Dashboard({
  saved,
  setPage,
}: {
  saved: Saved;
  setPage: (p: Page) => void;
}) {
  const pct = Math.round((saved.done.length / allTrainerQuestions.length) * 100);
  const stats = [
    {
      label: "Пройдено",
      val: `${saved.done.length}/${allTrainerQuestions.length}`,
      Icon: Check,
      style: "bg-emerald-400/10 text-emerald-300",
    },
    {
      label: "Уверенность",
      val: `${saved.done.length ? Math.round((Object.values(saved.ratings).reduce((a, b) => a + b, 0) / saved.done.length) * 20) : 0}%`,
      Icon: Trophy,
      style: "bg-amber-400/10 text-amber-300",
    },
    {
      label: "Терминов",
      val: String(terms.length),
      Icon: BookOpen,
      style: "bg-cyan-400/10 text-cyan-300",
    },
    {
      label: "Серия",
      val: `${saved.streak} дн.`,
      Icon: Flame,
      style: "bg-orange-400/10 text-orange-300",
    },
  ];
  return (
    <div className="fade space-y-7">
      <section className="relative overflow-hidden rounded-[2rem] border border-emerald-300/10 bg-gradient-to-br from-[#123754] via-[#102940] to-[#12352e] p-7 md:p-10">
        <div className="relative z-10 max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-xs font-bold text-emerald-300">
            <Sparkles size={14} />
            Персональный тренажёр
          </div>
          <h2 className="text-3xl font-black leading-tight text-white md:text-5xl">
            Готовьтесь отвечать
            <br />
            <span className="text-emerald-300">как senior-инженер</span>
          </h2>
          <p className="mt-4 max-w-xl text-slate-300">
            Практикуйте структуру ответа, проверяйте красные флаги и связывайте
            технические решения с продуктовым результатом.
          </p>
          <button
            onClick={() => setPage("trainer")}
            className="mt-7 inline-flex items-center gap-2 rounded-2xl bg-emerald-400 px-5 py-3 font-black text-slate-950 transition hover:bg-emerald-300"
          >
            Начать тренировку <ChevronRight size={18} />
          </button>
        </div>
        <BrainCircuit
          className="absolute -bottom-12 -right-6 text-white/5"
          size={280}
        />
      </section>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, val, Icon, style }) => (
          <Card key={label} className="p-5">
            <div className="flex items-center gap-4">
              <div className={cn("rounded-2xl p-3", style)}>
                <Icon size={23} />
              </div>
              <div>
                <div className="text-2xl font-black text-white">{val}</div>
                <div className="text-xs text-slate-500">{label}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.35fr_.65fr]">
        <Card className="p-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h3 className="font-black text-white">
                Готовность по направлениям
              </h3>
              <p className="text-xs text-slate-500">
                На основе отмеченных вопросов
              </p>
            </div>
            <span className="text-3xl font-black text-emerald-300">{pct}%</span>
          </div>
          <div className="space-y-4">
            {cats.slice(1).map((c) => {
              const qs = allTrainerQuestions.filter((q) => q.category === c),
                d = qs.filter((q) => saved.done.includes(q.id)).length,
                v = Math.round((d / qs.length) * 100);
              return (
                <div key={c}>
                  <div className="mb-1.5 flex justify-between text-xs">
                    <span>{c}</span>
                    <span className="text-slate-500">
                      {d}/{qs.length}
                    </span>
                  </div>
                  <Progress value={v} />
                </div>
              );
            })}
          </div>
        </Card>
        <Card className="p-6">
          <h3 className="font-black text-white">Формула сильного ответа</h3>
          <div className="mt-5 space-y-3">
            {[
              "Контекст и ограничения",
              "Варианты и trade-offs",
              "Ваш выбор и реализация",
              "Метрика и результат",
              "Вывод и следующий шаг",
            ].map((x, i) => (
              <div
                key={x}
                className="flex items-center gap-3 rounded-2xl bg-white/3 p-3"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-cyan-400/10 text-xs font-black text-cyan-300">
                  {i + 1}
                </span>
                <span className="text-sm">{x}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
function Trainer({
  saved,
  setSaved,
}: {
  saved: Saved;
  setSaved: React.Dispatch<React.SetStateAction<Saved>>;
}) {
  const [cat, setCat] = useState<(typeof cats)[number]>("Все");
  const [level, setLevel] = useState("Все");
  const [query, setQuery] = useState("");
  const [idx, setIdx] = useState(0);
  const [show, setShow] = useState(false);
  const [notes, setNotes] = useState("");
  const today = new Date().toISOString().slice(0, 10);
  const filtered = useMemo(
    () =>
      allTrainerQuestions.filter(
        (q) =>
          (cat === "Все" || q.category === cat) &&
          (level === "Все" || q.level === level || q.level === "Оба") &&
          (q.question + " " + q.keywords.join(" "))
            .toLowerCase()
            .includes(query.toLowerCase()),
      ),
    [cat, level, query],
  );
  const due = allTrainerQuestions.filter(
    (q) => !saved.due[q.id] || saved.due[q.id] <= today,
  );
  const q = filtered[idx % Math.max(filtered.length, 1)];
  useEffect(() => {
    setIdx(0);
    setShow(false);
  }, [cat, level, query]);
  if (!q) return <Empty />;
  const next = () => {
    setIdx((i) => (i + 1) % filtered.length);
    setShow(false);
    setNotes("");
  };
  const random = () => {
    setIdx(Math.floor(Math.random() * filtered.length));
    setShow(false);
    setNotes("");
  };
  const review = (rating: number, days: number) => {
    const d = new Date();
    d.setDate(d.getDate() + days);
    setSaved((s) => ({
      ...s,
      ratings: { ...s.ratings, [q.id]: rating },
      done: s.done.includes(q.id) ? s.done : [...s.done, q.id],
      due: { ...s.due, [q.id]: d.toISOString().slice(0, 10) },
    }));
    next();
  };
  return (
    <div className="fade space-y-6">
      <Card className="p-4">
        <div className="mb-3 flex items-center justify-between rounded-xl bg-amber-300/7 px-4 py-2 text-xs">
          <span className="font-bold text-amber-200">К повторению сегодня</span>
          <span>{due.length} вопросов</span>
        </div>
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
          <div className="relative flex-1">
            <Search
              className="absolute left-3 top-3 text-slate-500"
              size={18}
            />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Найти вопрос или термин…"
              className="w-full rounded-xl border border-white/8 bg-black/15 py-2.5 pl-10 pr-3 outline-none focus:border-emerald-400/50"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {["Все", "Middle+", "Senior", "Lead"].map((x) => (
              <button
                key={x}
                onClick={() => setLevel(x)}
                className={cn(
                  "rounded-xl px-3 py-2 text-xs font-bold",
                  level === x
                    ? "bg-cyan-400 text-slate-950"
                    : "bg-white/5 text-slate-400",
                )}
              >
                {x}
              </button>
            ))}
            <button
              onClick={random}
              className="rounded-xl bg-white/5 p-2.5 text-slate-300"
              title="Случайный вопрос"
            >
              <RefreshCw size={17} />
            </button>
          </div>
        </div>
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {cats.map((x) => (
            <button
              key={x}
              onClick={() => setCat(x)}
              className={cn(
                "shrink-0 rounded-xl px-3 py-2 text-xs font-bold",
                cat === x
                  ? "bg-emerald-400 text-slate-950"
                  : "bg-white/5 text-slate-400",
              )}
            >
              {x}
            </button>
          ))}
        </div>
      </Card>
      <div className="grid gap-6 xl:grid-cols-[1fr_300px]">
        <Card className="overflow-hidden">
          <div className="border-b border-white/7 p-6 md:p-8">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex gap-2">
                <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-bold text-cyan-300">
                  {q.category}
                </span>
                <span className="rounded-full bg-white/5 px-3 py-1 text-xs font-bold text-slate-400">
                  {q.level}
                </span>
              </div>
              <button
                onClick={() =>
                  setSaved((s) => ({
                    ...s,
                    favorites: s.favorites.includes(q.id)
                      ? s.favorites.filter((x) => x !== q.id)
                      : [...s.favorites, q.id],
                  }))
                }
              >
                <Heart
                  className={
                    saved.favorites.includes(q.id)
                      ? "fill-rose-400 text-rose-400"
                      : "text-slate-500"
                  }
                  size={20}
                />
              </button>
            </div>
            <h2 className="text-2xl font-black text-white md:text-3xl">
              {highlight(q.question)}
            </h2>
            <p className="mt-3 text-slate-400">{highlight(q.short)}</p>
          </div>
          <div className="p-6 md:p-8">
            <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">
              Ваш черновик ответа
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={5}
              placeholder="Сначала проговорите ответ без подсказки, затем кратко запишите структуру…"
              className="w-full resize-y rounded-2xl border border-white/8 bg-black/15 p-4 text-sm outline-none focus:border-emerald-400/50"
            />
            {!show ? (
              <button
                onClick={() => setShow(true)}
                className="mt-4 w-full rounded-2xl bg-emerald-400 py-3 font-black text-slate-950 hover:bg-emerald-300"
              >
                Сверить с эталоном
              </button>
            ) : (
              <div className="fade mt-6 space-y-5">
                <div>
                  <h3 className="mb-3 flex items-center gap-2 font-black text-white">
                    <Sparkles size={18} className="text-emerald-300" />
                    Каркас сильного ответа
                  </h3>
                  <ol className="space-y-3">
                    {q.answer.map((x, i) => (
                      <li
                        key={x}
                        className="flex gap-3 rounded-2xl bg-emerald-300/5 p-3 text-sm"
                      >
                        <span className="font-black text-emerald-300">
                          {i + 1}
                        </span>
                        <span>{highlight(x)}</span>
                      </li>
                    ))}
                  </ol>
                </div>
                <div>
                  <h3 className="mb-2 font-black text-rose-300">
                    Красные флаги
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {q.redFlags.map((x) => (
                      <span
                        key={x}
                        className="rounded-full border border-rose-400/15 bg-rose-400/7 px-3 py-1.5 text-xs text-rose-200"
                      >
                        {x}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="mb-2 text-xs font-bold text-slate-500">
                    КОГДА ПОВТОРИТЬ?
                  </div>
                  <div className="grid gap-2 sm:grid-cols-3">
                    <button
                      onClick={() => review(1, 0)}
                      className="rounded-xl bg-rose-400/12 px-3 py-3 text-xs font-bold text-rose-200"
                    >
                      Не помню · сегодня
                    </button>
                    <button
                      onClick={() => review(3, 2)}
                      className="rounded-xl bg-amber-400/12 px-3 py-3 text-xs font-bold text-amber-200"
                    >
                      Сложно · через 2 дня
                    </button>
                    <button
                      onClick={() => review(5, 7)}
                      className="rounded-xl bg-emerald-400/12 px-3 py-3 text-xs font-bold text-emerald-200"
                    >
                      Знаю · через 7 дней
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Card>
        <aside className="space-y-5">
          <Card className="p-5">
            <div className="flex justify-between text-sm">
              <b className="text-white">Вопрос</b>
              <span>
                {idx + 1} / {filtered.length}
              </span>
            </div>
            <div className="mt-3">
              <Progress value={((idx + 1) / filtered.length) * 100} />
            </div>
          </Card>
          {q.mnemonic && (
            <Card className="p-5">
              <h3 className="text-xs font-black uppercase tracking-wider text-amber-300">
                Мнемоника
              </h3>
              <p className="mt-2 text-sm font-bold leading-relaxed text-white">
                {q.mnemonic}
              </p>
            </Card>
          )}
          <Card className="p-5">
            <h3 className="font-black text-white">Ключевые слова</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {q.keywords.map((x) => (
                <span
                  key={x}
                  className="rounded-lg bg-white/5 px-2.5 py-1.5 text-xs text-emerald-300"
                >
                  {x}
                </span>
              ))}
            </div>
          </Card>
          <Card className="p-5">
            <h3 className="font-black text-white">Правило Senior / Lead</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Не называйте инструмент без контекста. Объясните{" "}
              <b className="text-slate-200">почему</b>, альтернативы,
              ограничения, влияние на людей и способ проверить результат.
            </p>
          </Card>
        </aside>
      </div>
    </div>
  );
}
function Terms() {
  const [q, setQ] = useState("");
  const [group, setGroup] = useState("Все");
  const groups = ["Все", ...new Set(terms.map((x) => x.group))];
  const found = terms.filter(
    (x) =>
      (group === "Все" || x.group === group) &&
      Object.values(x).join(" ").toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <div className="fade space-y-6">
      <Card className="p-6">
        <h2 className="text-2xl font-black text-white">Глоссарий инженера</h2>
        <p className="mt-2 text-sm text-slate-400">
          Англоязычные названия выделены зелёным. Каждая карточка содержит
          полную расшифровку, смысл и пример.
        </p>
        <div className="relative mt-5">
          <Search
            className="absolute left-4 top-3.5 text-slate-500"
            size={19}
          />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Например: SSR, безопасность, метрика…"
            className="w-full rounded-2xl border border-white/8 bg-black/15 py-3 pl-12 pr-4 outline-none focus:border-emerald-400/50"
          />
        </div>
        <div className="mt-4 flex gap-2 overflow-auto pb-1">
          {groups.map((x) => (
            <button
              key={x}
              onClick={() => setGroup(x)}
              className={cn(
                "shrink-0 rounded-xl px-3 py-2 text-xs font-bold",
                group === x
                  ? "bg-emerald-400 text-slate-950"
                  : "bg-white/5 text-slate-400",
              )}
            >
              {x}
            </button>
          ))}
        </div>
      </Card>
      <div className="grid gap-4 lg:grid-cols-2">
        {found.map((t) => (
          <Card
            key={t.term}
            className="group p-6 transition hover:-translate-y-0.5 hover:border-emerald-300/25"
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="text-2xl font-black text-emerald-300">
                  {t.term}
                </div>
                <div className="mt-1 font-bold text-white">{t.full}</div>
                <div className="text-xs text-slate-500">{t.ru}</div>
              </div>
              <span className="rounded-full bg-cyan-400/8 px-3 py-1 text-[10px] font-bold text-cyan-300">
                {t.group}
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {highlight(t.explanation)}
            </p>
            <div className="mt-4 rounded-2xl border border-white/6 bg-black/15 p-4">
              <div className="mb-1 text-[10px] font-black uppercase tracking-wider text-slate-500">
                Пример
              </div>
              <p className="text-sm text-slate-300">{highlight(t.example)}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
export function TextbookLegacy() {
  const [topicId, setTopicId] = useState(topics[0].id);
  const topic = topics.find((t) => t.id === topicId)!;
  return (
    <div className="fade space-y-6">
      <Card className="overflow-hidden bg-gradient-to-br from-[#123754] to-[#10251f] p-7">
        <div className="max-w-3xl">
          <div className="text-xs font-black uppercase tracking-[.18em] text-emerald-300">
            Учебная программа Middle+ → Lead
          </div>
          <h2 className="mt-3 text-3xl font-black text-white">
            Учебник по Frontend-разработке
          </h2>
          <p className="mt-3 text-slate-300">
            Читайте главу, перескажите определения без подсказки, разберите
            пример, затем пройдите 20 билетов и решите задачу в Code Lab.
            Переходите дальше при результате от 80%.
          </p>
        </div>
      </Card>
      <div className="grid gap-6 xl:grid-cols-[280px_1fr]">
        <Card className="h-fit p-3">
          <div className="px-3 py-2 text-xs font-black uppercase tracking-wider text-slate-500">
            21 глава · порядок изучения
          </div>
          {topics.map((t, i) => (
            <button
              key={t.id}
              onClick={() => setTopicId(t.id)}
              className={cn(
                "mt-1 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm",
                topicId === t.id
                  ? "bg-emerald-400 text-slate-950 font-bold"
                  : "text-slate-400 hover:bg-white/4",
              )}
            >
              <span className="w-6 text-xs opacity-60">
                {String(i + 1).padStart(2, "0")}
              </span>
              {t.title}
            </button>
          ))}
        </Card>
        <div className="space-y-5">
          <Card className="p-7">
            <div className="text-xs font-bold text-cyan-300">
              ГЛАВА {topics.findIndex((t) => t.id === topicId) + 1}
            </div>
            <h3 className="mt-2 text-3xl font-black text-white">
              {topic.title}
            </h3>
            <p className="mt-2 text-slate-400">{topic.description}</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl bg-white/4 p-4">
                <b className="text-white">1. Понять</b>
                <p className="mt-1 text-xs text-slate-500">
                  8 ключевых концепций
                </p>
              </div>
              <div className="rounded-2xl bg-white/4 p-4">
                <b className="text-white">2. Проверить</b>
                <p className="mt-1 text-xs text-slate-500">
                  80 билетов по теме
                </p>
              </div>
              <div className="rounded-2xl bg-white/4 p-4">
                <b className="text-white">3. Применить</b>
                <p className="mt-1 text-xs text-slate-500">
                  Код и архитектурный пример
                </p>
              </div>
            </div>
          </Card>
          {topic.concepts.map((x, i) => (
            <Card key={x.name} className="overflow-hidden">
              <div className="border-b border-white/7 p-5">
                <div className="text-xs font-black text-emerald-300">
                  {i + 1}. КЛЮЧЕВОЕ ПОНЯТИЕ
                </div>
                <h4 className="mt-1 text-xl font-black text-white">{x.name}</h4>
              </div>
              <div className="grid gap-0 md:grid-cols-2">
                <div className="p-5">
                  <div className="text-xs font-black uppercase tracking-wider text-cyan-300">
                    Точная формулировка
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200">
                    {highlight(x.truth)}
                  </p>
                  <div className="mt-4 rounded-2xl bg-emerald-400/7 p-4">
                    <div className="text-xs font-black text-emerald-300">
                      ПРИМЕР РАБОТЫ
                    </div>
                    <p className="mt-2 text-sm text-slate-300">
                      {highlight(x.example)}
                    </p>
                  </div>
                </div>
                <div className="border-t border-white/7 p-5 md:border-l md:border-t-0">
                  <div className="text-xs font-black uppercase tracking-wider text-rose-300">
                    Типичная ошибка
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-rose-100">
                    {highlight(x.myth)}
                  </p>
                  <div className="mt-4 rounded-2xl bg-amber-300/6 p-4 text-sm text-amber-100">
                    <b>Как запомнить:</b> объясните различие между точной
                    формулировкой и ошибкой своими словами, затем приведите
                    пример без подсказки.
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
function Textbook() {
  const [topicId, setTopicId] = useState(topics[0].id);
  const topic = topics.find((t) => t.id === topicId)!;
  const lesson = lessons[topicId];
  const [code, setCode] = useState(lesson.lab.code);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [openConcept, setOpenConcept] = useState(0);
  const [openMaterial, setOpenMaterial] = useState<number | null>(0);
  const userChapter = verifiedMaterials.filter((item) => item.topic === topicId);

  useEffect(() => {
    setCode(lesson.lab.code);
    setOutput("");
    setError("");
    setOpenConcept(0);
    setOpenMaterial(0);
  }, [lesson]);

  const runLesson = async () => {
    const lines: string[] = [];
    setError("");
    try {
      const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
      await new AsyncFunction(
        "console",
        `"use strict";\n${code}`,
      )({
        log: (...args: unknown[]) =>
          lines.push(
            args
              .map((x) =>
                typeof x === "string" ? x : JSON.stringify(x),
              )
              .join(" "),
          ),
      });
      setOutput(lines.join("\n") || "Код выполнен без вывода.");
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    }
  };

  return (
    <div className="fade space-y-6">
      <Card className="overflow-hidden bg-gradient-to-br from-[#123754] to-[#10251f] p-7 md:p-9">
        <div className="max-w-4xl">
          <div className="text-xs font-black uppercase tracking-[.18em] text-emerald-300">
            Полный курс Middle+ → Senior → Lead
          </div>
          <h2 className="mt-3 text-3xl font-black text-white md:text-4xl">
            Учебник с интерактивными примерами
          </h2>
          <p className="mt-4 leading-relaxed text-slate-300">
            В каждой главе: назначение технологии, ментальная модель, механизм
            работы, сценарии применения, компромиссы, формулировка для интервью
            и изменяемый пример кода с результатом прямо в браузере.
          </p>
        </div>
      </Card>

      <div className="grid gap-6 xl:grid-cols-[290px_1fr]">
        <Card className="h-fit max-h-[78vh] overflow-y-auto p-3 xl:sticky xl:top-24">
          <div className="px-3 py-2 text-xs font-black uppercase tracking-wider text-slate-500">
            {topics.length} глава · порядок изучения
          </div>
          {topics.map((t, i) => (
            <button
              key={t.id}
              onClick={() => setTopicId(t.id)}
              className={cn(
                "mt-1 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm",
                topicId === t.id
                  ? "bg-emerald-400 font-bold text-slate-950"
                  : "text-slate-400 hover:bg-white/4",
              )}
            >
              <span className="w-6 text-xs opacity-60">
                {String(i + 1).padStart(2, "0")}
              </span>
              {t.title}
            </button>
          ))}
        </Card>

        <div className="space-y-6">
          <Card className="p-7">
            <div className="text-xs font-bold text-cyan-300">
              ГЛАВА {topics.findIndex((t) => t.id === topicId) + 1}
            </div>
            <h3 className="mt-2 text-3xl font-black text-white">{topic.title}</h3>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              {lesson.purpose}
            </p>
          </Card>

          <div className="grid gap-5 lg:grid-cols-2">
            <Card className="p-6">
              <div className="text-xs font-black uppercase tracking-wider text-emerald-300">
                Ментальная модель
              </div>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                {highlight(lesson.mental)}
              </p>
            </Card>
            <Card className="p-6">
              <div className="text-xs font-black uppercase tracking-wider text-cyan-300">
                Ответ на интервью
              </div>
              <p className="mt-3 text-sm leading-7 text-slate-200">
                {highlight(lesson.interview)}
              </p>
            </Card>
          </div>

          <Card className="p-6">
            <h4 className="text-xl font-black text-white">Как это работает</h4>
            <div className="mt-5 space-y-3">
              {lesson.mechanics.map((item, i) => (
                <div key={item} className="flex gap-4 rounded-2xl bg-white/3 p-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-400/10 text-sm font-black text-emerald-300">
                    {i + 1}
                  </span>
                  <p className="text-sm leading-6 text-slate-300">
                    {highlight(item)}
                  </p>
                </div>
              ))}
            </div>
          </Card>

          <div className="grid gap-5 lg:grid-cols-2">
            <Card className="p-6">
              <h4 className="font-black text-white">Когда применять</h4>
              <ul className="mt-4 space-y-3">
                {lesson.when.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-6 text-slate-300">
                    <Check className="mt-1 shrink-0 text-emerald-300" size={16} />
                    <span>{highlight(item)}</span>
                  </li>
                ))}
              </ul>
            </Card>
            <Card className="p-6">
              <h4 className="font-black text-white">Ограничения и компромиссы</h4>
              <ul className="mt-4 space-y-3">
                {lesson.tradeoffs.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-6 text-slate-300">
                    <span className="mt-1 text-amber-300">◆</span>
                    <span>{highlight(item)}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          <Card className="overflow-hidden">
            <div className="border-b border-white/7 p-6">
              <div className="text-xs font-black uppercase tracking-wider text-emerald-300">
                Интерактивный пример
              </div>
              <h4 className="mt-2 text-xl font-black text-white">
                {lesson.lab.title}
              </h4>
              <p className="mt-2 text-sm text-slate-400">{lesson.lab.intro}</p>
            </div>
            <div className="grid xl:grid-cols-[1fr_300px]">
              <div>
                <textarea
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  spellCheck={false}
                  className="min-h-[330px] w-full resize-y bg-[#050d17] p-5 font-mono text-[13px] leading-6 text-slate-200 outline-none"
                />
                <div className="flex gap-3 border-t border-white/7 p-4">
                  <button
                    onClick={runLesson}
                    className="rounded-xl bg-emerald-400 px-5 py-2.5 text-sm font-black text-slate-950"
                  >
                    Запустить в браузере
                  </button>
                  <button
                    onClick={() => {
                      setCode(lesson.lab.code);
                      setOutput("");
                      setError("");
                    }}
                    className="rounded-xl bg-white/6 px-4 py-2.5 text-sm font-bold text-slate-300"
                  >
                    Сбросить
                  </button>
                </div>
              </div>
              <div className="border-t border-white/7 p-5 xl:border-l xl:border-t-0">
                <div className="text-xs font-black uppercase tracking-wider text-slate-500">
                  Ожидаемый результат
                </div>
                <pre className="mt-3 whitespace-pre-wrap rounded-xl bg-black/20 p-4 text-xs leading-6 text-cyan-200">
                  {lesson.lab.expected}
                </pre>
                {(output || error) && (
                  <div className="fade mt-5">
                    <div className={cn("text-xs font-black uppercase tracking-wider", error ? "text-rose-300" : "text-emerald-300")}>
                      {error ? "Ошибка выполнения" : "Фактический результат"}
                    </div>
                    <pre className={cn("mt-3 whitespace-pre-wrap break-words rounded-xl p-4 text-xs leading-6", error ? "bg-rose-400/8 text-rose-200" : "bg-emerald-400/8 text-emerald-200")}>
                      {error || output}
                    </pre>
                  </div>
                )}
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h4 className="text-xl font-black text-white">Ключевые понятия главы</h4>
            <p className="mt-2 text-sm text-slate-400">
              Раскрывайте по одному. Перед открытием сформулируйте определение и пример самостоятельно.
            </p>
            <div className="mt-5 space-y-3">
              {topic.concepts.map((concept, i) => (
                <div key={concept.name} className="overflow-hidden rounded-2xl border border-white/7">
                  <button
                    onClick={() => setOpenConcept(openConcept === i ? -1 : i)}
                    className="flex w-full items-center justify-between bg-white/3 p-4 text-left"
                  >
                    <span className="font-bold text-white">{i + 1}. {concept.name}</span>
                    <ChevronRight className={cn("transition", openConcept === i && "rotate-90")} size={18} />
                  </button>
                  {openConcept === i && (
                    <div className="fade grid gap-4 p-5 md:grid-cols-3">
                      <div><div className="text-xs font-black text-emerald-300">ОПРЕДЕЛЕНИЕ</div><p className="mt-2 text-sm leading-6 text-slate-300">{highlight(concept.truth)}</p></div>
                      <div><div className="text-xs font-black text-cyan-300">ПРИМЕР</div><p className="mt-2 text-sm leading-6 text-slate-300">{highlight(concept.example)}</p></div>
                      <div><div className="text-xs font-black text-rose-300">ОШИБКА</div><p className="mt-2 text-sm leading-6 text-slate-300">{highlight(concept.myth)}</p></div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Card>

          {userChapter.length > 0 && (
            <Card className="p-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <div className="text-xs font-black uppercase tracking-wider text-amber-300">
                    Материалы из ваших документов
                  </div>
                  <h4 className="mt-2 text-xl font-black text-white">
                    Дополнительные вопросы и развёрнутые ответы
                  </h4>
                  <p className="mt-2 text-sm text-slate-400">
                    Импортировано {userChapter.length} блоков. Эти же вопросы добавлены в тренажёр формулировок и тестирование знаний.
                  </p>
                </div>
              </div>
              <div className="mt-5 space-y-3">
                {userChapter.map((item, i) => (
                  <div key={item.id} className="overflow-hidden rounded-2xl border border-amber-300/10">
                    <button
                      onClick={() => setOpenMaterial(openMaterial === i ? null : i)}
                      className="flex w-full items-center justify-between bg-amber-300/5 p-4 text-left"
                    >
                      <span className="pr-4 text-sm font-bold text-white">{i + 1}. {item.question}</span>
                      <ChevronRight className={cn("shrink-0 transition", openMaterial === i && "rotate-90")} size={18} />
                    </button>
                    {openMaterial === i && (
                      <div className="fade p-5">
                        {item.correctionNote && (
                          <div className="mb-5 rounded-2xl border border-emerald-300/15 bg-emerald-300/7 p-4">
                            <div className="text-[10px] font-black uppercase tracking-wider text-emerald-300">
                              ✓ Технически проверено и исправлено
                            </div>
                            <p className="mt-2 text-sm leading-6 text-emerald-100">{item.correctionNote}</p>
                            {item.verifiedSource && <a href={item.verifiedSource} target="_blank" rel="noreferrer" className="mt-2 inline-block text-xs text-cyan-300 underline">Официальный источник</a>}
                          </div>
                        )}
                        <div className="mb-3 text-[10px] font-black uppercase tracking-wider text-emerald-300">
                          Развёрнутый ответ
                        </div>
                        <div className="space-y-3">
                          {item.answer.map((line, lineIndex) => (
                            <p key={lineIndex} className="text-sm leading-7 text-slate-300">
                              {highlight(line)}
                            </p>
                          ))}
                        </div>
                        {item.images.length > 0 && (
                          <div className="mt-6 space-y-5">
                            <div className="text-[10px] font-black uppercase tracking-wider text-cyan-300">
                              Примеры из изображений · оригинал + OCR
                            </div>
                            {item.images.map((image, imageIndex) => (
                              <div key={image.path} className="overflow-hidden rounded-2xl border border-white/8 bg-black/15">
                                <div className="border-b border-white/7 p-3 text-xs text-slate-500">
                                  Изображение {imageIndex + 1}
                                </div>
                                <div className="grid lg:grid-cols-2">
                                  <div className="bg-white p-3">
                                    <img
                                      src={image.path}
                                      alt={`Пример к вопросу: ${item.question}`}
                                      className="mx-auto max-h-[520px] w-auto max-w-full object-contain"
                                      loading="lazy"
                                    />
                                  </div>
                                  <div className="border-t border-white/7 p-4 lg:border-l lg:border-t-0">
                                    <div className="mb-2 text-[10px] font-black uppercase tracking-wider text-emerald-300">
                                      Распознанный текст и код
                                    </div>
                                    <pre className="max-h-[520px] overflow-auto whitespace-pre-wrap font-mono text-xs leading-6 text-slate-300">
                                      {image.ocr || "OCR не смог надёжно распознать содержимое; используйте оригинал слева."}
                                    </pre>
                                    {correctedImageCode[image.path] && (
                                      <div className="mt-5 border-t border-white/8 pt-4">
                                        <div className="mb-2 text-[10px] font-black uppercase tracking-wider text-cyan-300">Вручную исправленный код</div>
                                        <pre className="whitespace-pre-wrap font-mono text-xs leading-6 text-cyan-100">{correctedImageCode[image.path]}</pre>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                        <div className="mt-4 text-xs text-slate-600">Источник: {item.source}</div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

function Exam() {
  const SESSION = 20;
  const [topic, setTopic] = useState(topics[0].id);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [wrong, setWrong] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("exam-wrong") || "[]");
    } catch {
      return [];
    }
  });
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [finished, setFinished] = useState(false);
  const pool = useMemo(
    () => allExamQuestions.filter((q) => q.topic === topic),
    [topic],
  );
  const q = pool[index % pool.length];
  const reset = () => {
    setIndex(0);
    setPicked(null);
    setScore(0);
    setAnswered(0);
    setFinished(false);
  };
  const choose = (n: number) => {
    if (picked !== null) return;
    setPicked(n);
    setAnswered((a) => a + 1);
    if (n === q.correct) setScore((s) => s + 1);
    else {
      const next = [...new Set([...wrong, q.id])];
      setWrong(next);
      localStorage.setItem("exam-wrong", JSON.stringify(next));
    }
  };
  const next = () => {
    if (answered >= SESSION) {
      setFinished(true);
      return;
    }
    setIndex((i) => (i + 1) % pool.length);
    setPicked(null);
  };
  const retryWrong = () => {
    const first = allExamQuestions.find((x) => wrong.includes(x.id));
    if (first) {
      setTopic(first.topic);
      setIndex(
        allExamQuestions
          .filter((x) => x.topic === first.topic)
          .findIndex((x) => x.id === first.id),
      );
      setPicked(null);
      setFinished(false);
    }
  };
  const percent = Math.round((score / Math.max(answered, 1)) * 100);
  return (
    <div className="fade space-y-6">
      <Card className="p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-2xl font-black text-white">
              Тестирование знаний
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              {allExamQuestions.length} заданий · 80+ в каждой теме · результат
              после {SESSION} ответов
            </p>
          </div>
          <div className="ml-auto flex flex-wrap gap-2">
            <span className="rounded-xl bg-emerald-400/10 px-3 py-2 text-xs text-emerald-300">
              Верно: {score}/{answered}
            </span>
            <button
              onClick={retryWrong}
              className="rounded-xl bg-rose-400/10 px-3 py-2 text-xs font-bold text-rose-200"
            >
              База ошибок: {wrong.length}
            </button>
          </div>
        </div>
        <div className="mt-5 flex gap-2 overflow-x-auto pb-2">
          {topics.map((t) => (
            <button
              key={t.id}
              onClick={() => {
                setTopic(t.id);
                reset();
              }}
              className={cn(
                "shrink-0 rounded-xl px-3 py-2 text-xs font-bold",
                topic === t.id
                  ? "bg-cyan-400 text-slate-950"
                  : "bg-white/5 text-slate-400",
              )}
            >
                {t.title} · {allExamQuestions.filter((q) => q.topic === t.id).length}
            </button>
          ))}
        </div>
      </Card>
      {finished ? (
        <Card className="p-8 text-center">
          <div
            className={cn(
              "mx-auto flex h-24 w-24 items-center justify-center rounded-full text-3xl font-black",
              percent >= 80
                ? "bg-emerald-400 text-slate-950"
                : percent >= 60
                  ? "bg-amber-300 text-slate-950"
                  : "bg-rose-400 text-white",
            )}
          >
            {percent}%
          </div>
          <h3 className="mt-5 text-2xl font-black text-white">
            {percent >= 80
              ? "Тема усвоена"
              : percent >= 60
                ? "Нужно закрепить"
                : "Вернитесь к учебнику"}
          </h3>
          <div className="mx-auto mt-5 grid max-w-xl grid-cols-3 gap-3">
            <div className="rounded-2xl bg-white/4 p-4">
              <b className="text-2xl text-emerald-300">{score}</b>
              <div className="text-xs text-slate-500">верно</div>
            </div>
            <div className="rounded-2xl bg-white/4 p-4">
              <b className="text-2xl text-rose-300">{answered - score}</b>
              <div className="text-xs text-slate-500">ошибок</div>
            </div>
            <div className="rounded-2xl bg-white/4 p-4">
              <b className="text-2xl text-cyan-300">{SESSION}</b>
              <div className="text-xs text-slate-500">вопросов</div>
            </div>
          </div>
          <button
            onClick={reset}
            className="mt-6 rounded-xl bg-cyan-400 px-5 py-3 font-black text-slate-950"
          >
            Пройти ещё раз
          </button>
        </Card>
      ) : (
        <div className="grid gap-6 xl:grid-cols-[1fr_280px]">
          <Card className="overflow-hidden">
            <div className="border-b border-white/7 p-6 md:p-8">
              <div className="mb-3 flex items-center justify-between text-xs">
                <span className="font-bold text-cyan-300">
                  Вопрос {answered + 1} из {SESSION}
                </span>
                <span className="rounded-full bg-white/5 px-3 py-1 text-slate-400">
                  {q.difficulty}
                </span>
              </div>
              <h3 className="text-xl font-black leading-relaxed text-white md:text-2xl">
                {highlight(q.prompt)}
              </h3>
              {q.code && (
                <pre className="mt-4 overflow-x-auto rounded-2xl bg-[#050d17] p-4 text-sm">
                  <code>{q.code}</code>
                </pre>
              )}
            </div>
            <div className="space-y-3 p-6 md:p-8">
              {q.options.map((o, i) => {
                const state =
                  picked === null
                    ? "idle"
                    : i === q.correct
                      ? "correct"
                      : i === picked
                        ? "wrong"
                        : "muted";
                return (
                  <button
                    key={i}
                    onClick={() => choose(i)}
                    className={cn(
                      "flex w-full items-start gap-3 rounded-2xl border p-4 text-left text-sm transition",
                      state === "idle" &&
                        "border-white/8 bg-white/3 hover:border-cyan-300/30 hover:bg-cyan-300/5",
                      state === "correct" &&
                        "border-emerald-400/60 bg-emerald-400/15 text-emerald-100 ring-1 ring-emerald-300/20",
                      state === "wrong" &&
                        "border-rose-400/60 bg-rose-400/15 text-rose-100 ring-1 ring-rose-300/20",
                      state === "muted" && "border-white/5 opacity-35",
                    )}
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-black/20 font-black">
                      {state === "correct"
                        ? "✓"
                        : state === "wrong"
                          ? "✕"
                          : String.fromCharCode(65 + i)}
                    </span>
                    <span>{highlight(o)}</span>
                  </button>
                );
              })}
              {picked !== null && (
                <div className="fade mt-5 rounded-2xl border border-cyan-300/12 bg-cyan-300/6 p-5">
                  <div
                    className={cn(
                      "font-black",
                      picked === q.correct
                        ? "text-emerald-300"
                        : "text-rose-300",
                    )}
                  >
                    {picked === q.correct
                      ? "Правильно"
                      : "Неправильно — правильный вариант подсвечен зелёным"}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {highlight(q.explanation)}
                  </p>
                  <button
                    onClick={next}
                    className="mt-4 inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-2 text-sm font-black text-slate-950"
                  >
                    {answered >= SESSION
                      ? "Показать результат"
                      : "Следующий вопрос"}{" "}
                    <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </div>
          </Card>
          <aside className="space-y-4">
            <Card className="p-5">
              <h3 className="font-black text-white">Тема</h3>
              <p className="mt-2 text-sm text-slate-400">
                {topics.find((t) => t.id === topic)?.description}
              </p>
              <div className="mt-4">
                <Progress value={(answered / SESSION) * 100} />
              </div>
            </Card>
            <Card className="p-5 text-sm text-slate-400">
              <b className="text-amber-200">Порог:</b> 80%. После ошибки
              прочитайте объяснение и сформулируйте правильный тезис вслух.
            </Card>
          </aside>
        </div>
      )}
    </div>
  );
}
function CodeLab() {
  const [taskId, setTaskId] = useState(codeTasks[0].id);
  const task = codeTasks.find((x) => x.id === taskId)!;
  const [code, setCode] = useState(task.starter);
  const [result, setResult] = useState<{ ok: boolean; lines: string[] } | null>(
    null,
  );
  useEffect(() => {
    setCode(task.starter);
    setResult(null);
  }, [taskId]);
  const run = async () => {
    const lines: string[] = [];
    let all = true;
    for (const test of task.tests) {
      try {
        const AsyncFunction = Object.getPrototypeOf(
          async function () {},
        ).constructor;
        const value = await new AsyncFunction(
          `${code}; return await (${test.input});`,
        )();
        const actual = JSON.stringify(value);
        const ok = actual === test.expected;
        all &&= ok;
        lines.push(
          `${ok ? "✓" : "✗"} ${test.input} → ${actual}; ожидалось ${test.expected}`,
        );
      } catch (e) {
        all = false;
        lines.push(`✗ ${e instanceof Error ? e.message : String(e)}`);
      }
    }
    setResult({ ok: all, lines });
  };
  return (
    <div className="fade space-y-6">
      <Card className="p-6">
        <h2 className="text-2xl font-black text-white">Code Lab</h2>
        <p className="mt-1 text-sm text-slate-400">
          Напишите решение и запустите автоматические тесты. Код выполняется
          локально в вашем браузере — не вставляйте неизвестный код.
        </p>
        <div className="mt-4 flex gap-2 overflow-auto pb-1">
          {codeTasks.map((x) => (
            <button
              key={x.id}
              onClick={() => setTaskId(x.id)}
              className={cn(
                "shrink-0 rounded-xl px-3 py-2 text-xs font-bold",
                taskId === x.id
                  ? "bg-emerald-400 text-slate-950"
                  : "bg-white/5 text-slate-400",
              )}
            >
              {x.title}
            </button>
          ))}
        </div>
      </Card>
      <div className="grid gap-6 xl:grid-cols-[1fr_330px]">
        <Card className="overflow-hidden">
          <div className="border-b border-white/7 p-5">
            <div className="text-xs font-bold text-emerald-300">
              {task.topic}
            </div>
            <h3 className="mt-1 text-xl font-black text-white">{task.title}</h3>
            <p className="mt-2 text-sm text-slate-400">{task.description}</p>
          </div>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            spellCheck={false}
            className="min-h-[360px] w-full resize-y bg-[#050d17] p-5 font-mono text-sm leading-6 text-slate-200 outline-none"
          />
          <div className="flex flex-wrap gap-3 border-t border-white/7 p-4">
            <button
              onClick={run}
              className="rounded-xl bg-emerald-400 px-5 py-2.5 text-sm font-black text-slate-950"
            >
              Запустить тесты
            </button>
            <button
              onClick={() => setCode(task.solution)}
              className="rounded-xl bg-white/6 px-4 py-2.5 text-sm font-bold text-slate-300"
            >
              Показать решение
            </button>
            <button
              onClick={() => setCode(task.starter)}
              className="rounded-xl bg-white/6 px-4 py-2.5 text-sm font-bold text-slate-300"
            >
              Сбросить
            </button>
          </div>
        </Card>
        <aside className="space-y-4">
          <Card className="p-5">
            <div className="text-xs font-black uppercase tracking-wider text-amber-300">
              Подсказка
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {task.hint}
            </p>
          </Card>
          <Card className="p-5">
            <div className="font-black text-white">Тесты</div>
            <div className="mt-3 space-y-2">
              {task.tests.map((t) => (
                <code
                  key={t.input}
                  className="block rounded-xl bg-black/20 p-3 text-xs text-cyan-200"
                >
                  {t.input} → {t.expected}
                </code>
              ))}
            </div>
          </Card>
          {result && (
            <Card
              className={cn(
                "p-5",
                result.ok ? "border-emerald-400/30" : "border-rose-400/30",
              )}
            >
              <div
                className={cn(
                  "font-black",
                  result.ok ? "text-emerald-300" : "text-rose-300",
                )}
              >
                {result.ok ? "Все тесты пройдены" : "Есть ошибки"}
              </div>
              <div className="mt-3 space-y-2">
                {result.lines.map((x, i) => (
                  <div
                    key={i}
                    className="break-all font-mono text-xs text-slate-300"
                  >
                    {x}
                  </div>
                ))}
              </div>
            </Card>
          )}
        </aside>
      </div>
    </div>
  );
}
function CodePractice() {
  const [group, setGroup] = useState("Все");
  const imageMaterials = verifiedMaterials.filter((item) => item.images.length > 0);
  const groups = ["Все", "Ваши документы", ...new Set(codeExamples.map((x) => x.group))];
  const found = codeExamples.filter(
    (x) => group === "Все" || x.group === group,
  );
  return (
    <div className="fade space-y-6">
      <Card className="p-7">
        <div className="flex items-start gap-4">
          <div className="rounded-2xl bg-emerald-400/10 p-3 text-emerald-300">
            <Code2 />
          </div>
          <div>
            <h2 className="text-2xl font-black text-white">
              Практические паттерны кода
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Читайте в порядке: проблема → код → ограничения. На интервью
              объясните паттерн без IDE, затем напишите минимальную версию.
            </p>
          </div>
        </div>
        <div className="mt-5 flex gap-2 overflow-auto pb-1">
          {groups.map((x) => (
            <button
              key={x}
              onClick={() => setGroup(x)}
              className={cn(
                "shrink-0 rounded-xl px-3 py-2 text-xs font-bold",
                group === x
                  ? "bg-emerald-400 text-slate-950"
                  : "bg-white/5 text-slate-400",
              )}
            >
              {x}
            </button>
          ))}
        </div>
      </Card>
      <div className="space-y-5">
        {(group === "Все" || group === "Ваши документы") &&
          imageMaterials.map((item) => (
            <Card key={`image-${item.id}`} className="overflow-hidden">
              <div className="border-b border-white/7 p-5">
                <div className="text-xs font-bold text-amber-300">Ваш документ · {item.topic.toUpperCase()}</div>
                <h3 className="mt-1 text-lg font-black text-white">{item.question}</h3>
              </div>
              <div className="space-y-5 p-5">
                {item.images.map((image) => (
                  <div key={image.path} className="grid overflow-hidden rounded-2xl border border-white/7 lg:grid-cols-2">
                    <div className="bg-white p-3">
                      <img src={image.path} alt={`Код: ${item.question}`} className="mx-auto max-h-[500px] max-w-full object-contain" loading="lazy" />
                    </div>
                    <div className="border-t border-white/7 bg-[#050d17] p-4 lg:border-l lg:border-t-0">
                      <div className="mb-2 text-[10px] font-black uppercase tracking-wider text-emerald-300">OCR-код / текст</div>
                      <pre className="max-h-[500px] overflow-auto whitespace-pre-wrap font-mono text-xs leading-6 text-slate-300">{image.ocr || "Содержимое доступно на оригинальном изображении."}</pre>
                      {correctedImageCode[image.path] && <><div className="my-4 border-t border-white/8"/><div className="mb-2 text-[10px] font-black uppercase tracking-wider text-cyan-300">Проверенный код</div><pre className="whitespace-pre-wrap font-mono text-xs leading-6 text-cyan-100">{correctedImageCode[image.path]}</pre></>}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        {found.map((x) => (
          <Card key={x.id} className="overflow-hidden">
            <div className="flex flex-col gap-3 border-b border-white/7 p-5 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="mb-1 flex gap-2">
                  <span className="text-xs font-bold text-emerald-300">
                    {x.group}
                  </span>
                  <span className="text-xs text-slate-600">•</span>
                  <span className="text-xs text-cyan-300">{x.level}</span>
                </div>
                <h3 className="text-lg font-black text-white">{x.title}</h3>
                <p className="mt-1 text-sm text-slate-400">
                  {highlight(x.why)}
                </p>
              </div>
            </div>
            <div className="grid xl:grid-cols-[1fr_320px]">
              <pre className="overflow-x-auto bg-[#050d17] p-5 text-[13px] leading-6 text-slate-300">
                <code>{x.code}</code>
              </pre>
              <div className="border-t border-white/7 p-5 xl:border-l xl:border-t-0">
                <div className="mb-3 text-xs font-black uppercase tracking-wider text-amber-300">
                  Что проговорить
                </div>
                <ul className="space-y-3">
                  {x.notes.map((n) => (
                    <li key={n} className="flex gap-2 text-sm text-slate-300">
                      <ChevronRight
                        className="mt-0.5 shrink-0 text-emerald-300"
                        size={15}
                      />
                      <span>{highlight(n)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
function Hierarchy() {
  return (
    <div className="fade space-y-6">
      <Card className="overflow-hidden p-7">
        <div className="flex items-center gap-4">
          <div className="rounded-2xl bg-cyan-400/10 p-3 text-cyan-300">
            <Layers3 />
          </div>
          <div>
            <h2 className="text-2xl font-black text-white">
              Иерархия Frontend → Lead
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Двигайтесь снизу вверх. Верхний слой не компенсирует пробелы в web
              platform.
            </p>
          </div>
        </div>
      </Card>
      <div className="relative space-y-4 before:absolute before:bottom-8 before:left-7 before:top-8 before:w-px before:bg-gradient-to-b before:from-emerald-400 before:to-cyan-400/10">
        {techLayers.map((x, i) => (
          <Card key={x.name} className="relative ml-0 p-6 md:ml-10">
            <div className="absolute -left-[3.4rem] top-6 hidden h-8 w-8 items-center justify-center rounded-full bg-emerald-400 text-xs font-black text-slate-950 md:flex">
              {i + 1}
            </div>
            <div className="grid gap-5 lg:grid-cols-[220px_1fr_1fr]">
              <div>
                <h3 className="font-black text-white">{x.name}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-500">
                  {x.goal}
                </p>
              </div>
              <div className="flex flex-wrap content-start gap-2">
                {x.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-xl bg-white/5 px-3 py-2 text-xs text-emerald-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <div className="rounded-2xl bg-amber-300/6 p-4 text-sm text-amber-100">
                <b>Lead:</b> {x.lead}
              </div>
            </div>
          </Card>
        ))}
      </div>
      <Card className="p-6">
        <h3 className="font-black text-white">Как учить и запоминать</h3>
        <div className="mt-4 grid gap-3 md:grid-cols-4">
          {[
            ["1", "Воспроизведите", "Ответьте без подсказки 2 минуты."],
            ["2", "Сверьте", "Найдите пропущенный тезис."],
            ["3", "Примените", "Напишите код или разберите кейс."],
            ["4", "Повторите", "Сегодня → 2 дня → 7 дней."],
          ].map(([n, t, d]) => (
            <div key={n} className="rounded-2xl bg-white/4 p-4">
              <div className="text-2xl font-black text-emerald-300">{n}</div>
              <b className="text-sm text-white">{t}</b>
              <p className="mt-1 text-xs text-slate-500">{d}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
function Skills({ saved }: { saved: Saved }) {
  return (
    <div className="fade space-y-6">
      <div>
        <h2 className="text-3xl font-black text-white">Матрица навыков</h2>
        <p className="mt-2 text-slate-400">
          Проверьте глубину: Middle+ доставляет фичу end-to-end, Senior
          управляет последствиями решения.
        </p>
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        {skills.map((s, i) => {
          const related = allTrainerQuestions.filter((q) =>
            q.keywords.some((k) =>
              (s.name + " " + s.items.join(" "))
                .toLowerCase()
                .includes(k.toLowerCase()),
            ),
          );
          const v = related.length
            ? Math.round(
                (related.filter((q) => saved.done.includes(q.id)).length /
                  related.length) *
                  100,
              )
            : 0;
          return (
            <Card key={s.name} className="p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-400/10 font-black text-emerald-300">
                  0{i + 1}
                </div>
                <div className="flex-1">
                  <h3 className="font-black text-white">{s.name}</h3>
                  <Progress value={v} />
                </div>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-2">
                {s.items.map((x) => (
                  <div key={x} className="rounded-xl bg-white/4 p-3 text-xs">
                    {highlight(x)}
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-2xl border border-amber-300/10 bg-amber-300/5 p-4 text-sm text-amber-100">
                <b>Senior bar:</b> {highlight(s.senior)}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
function Ats() {
  const [checks, setChecks] = useState<number[]>([]);
  const list = [
    "Заголовок совпадает с целевой ролью",
    "Summary содержит стаж, специализацию и 1–2 результата",
    "Стек сгруппирован и подтверждён опытом",
    "Опыт — в обратной хронологии",
    "Есть минимум 5 достижений с цифрами/proxy-метриками",
    "Видны личный вклад и масштаб",
    "Нет колонок, иконок вместо подписей и текста в изображениях",
    "Ключевые слова адаптированы под конкретную вакансию",
    "Нет скрытых ключевых слов и неподтверждённых технологий",
    "Файл имеет понятное имя: Name_Senior_Frontend_React.pdf",
  ];
  return (
    <div className="fade space-y-6">
      <div className="grid gap-6 xl:grid-cols-[.85fr_1.15fr]">
        <Card className="p-7">
          <Target className="text-emerald-300" size={32} />
          <h2 className="mt-4 text-2xl font-black text-white">
            ATS-чеклист резюме
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Помогите системе и рекрутеру одинаково быстро понять вашу
            релевантность.
          </p>
          <div className="mt-5">
            <div className="mb-2 flex justify-between text-xs">
              <span>Готовность</span>
              <b>{Math.round((checks.length / list.length) * 100)}%</b>
            </div>
            <Progress value={(checks.length / list.length) * 100} />
          </div>
        </Card>
        <Card className="p-6">
          <div className="space-y-2">
            {list.map((x, i) => (
              <button
                key={x}
                onClick={() =>
                  setChecks((c) =>
                    c.includes(i) ? c.filter((n) => n !== i) : [...c, i],
                  )
                }
                className="flex w-full items-start gap-3 rounded-2xl p-3 text-left text-sm transition hover:bg-white/4"
              >
                <span
                  className={cn(
                    "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border",
                    checks.includes(i)
                      ? "border-emerald-400 bg-emerald-400 text-slate-950"
                      : "border-slate-600",
                  )}
                >
                  {checks.includes(i) && <Check size={14} />}
                </span>
                {x}
              </button>
            ))}
          </div>
        </Card>
      </div>
      <Card className="p-7">
        <h3 className="text-xl font-black text-white">
          Формула bullet-достижения
        </h3>
        <div className="mt-5 grid gap-3 md:grid-cols-5">
          {[
            "Сильный глагол",
            "Что изменили",
            "Масштаб",
            "Измеримый эффект",
            "Ваша роль",
          ].map((x, i) => (
            <div
              key={x}
              className="rounded-2xl bg-white/4 p-4 text-center text-sm"
            >
              <div className="mx-auto mb-2 flex h-7 w-7 items-center justify-center rounded-full bg-cyan-400/10 text-xs font-black text-cyan-300">
                {i + 1}
              </div>
              {x}
            </div>
          ))}
        </div>
        <div className="mt-5 rounded-2xl bg-emerald-300/6 p-5 text-sm leading-relaxed">
          <b className="text-emerald-300">Пример:</b> Снизил{" "}
          <span className="term">LCP</span> каталога с 3,4 до 2,1 с: внедрил
          route-level splitting, оптимизировал изображения и добавил bundle
          budget в <span className="term">CI</span>.
        </div>
      </Card>
    </div>
  );
}
function Empty() {
  return (
    <Card className="p-12 text-center">
      <Search className="mx-auto text-slate-600" size={40} />
      <h3 className="mt-3 font-black text-white">Ничего не найдено</h3>
      <p className="text-sm text-slate-500">
        Измените фильтр или поисковый запрос.
      </p>
    </Card>
  );
}
export default App;
