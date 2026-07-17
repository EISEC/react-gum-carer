export type ExamQuestion = {
  id: string;
  topic: string;
  prompt: string;
  code?: string;
  options: string[];
  correct: number;
  explanation: string;
  difficulty: "Base" | "Senior" | "Lead";
};
type Concept = { name: string; truth: string; myth: string; example: string };
type Topic = {
  id: string;
  title: string;
  description: string;
  concepts: Concept[];
};
const c = (
  name: string,
  truth: string,
  myth: string,
  example: string,
): Concept => ({ name, truth, myth, example });

export const topics: Topic[] = [
  {
    id: "js",
    title: "JavaScript",
    description: "Runtime, типы, функции, асинхронность и память.",
    concepts: [
      c(
        "Event Loop",
        "После task выполняются все доступные microtasks, затем браузер может отрисовать кадр.",
        "setTimeout всегда выполняется сразу после указанной задержки.",
        "Promise callback обычно выполнится раньше setTimeout(..., 0).",
      ),
      c(
        "Closure",
        "Функция сохраняет доступ к lexical environment места создания.",
        "Closure существует только у вложенной именованной функции.",
        "Factory-функция хранит приватный счётчик между вызовами.",
      ),
      c(
        "Prototype",
        "Объект делегирует поиск отсутствующего свойства своей prototype chain.",
        "class создаёт принципиально иную модель наследования.",
        "Методы class находятся в prototype и разделяются экземплярами.",
      ),
      c(
        "this",
        "Значение this определяется формой вызова, кроме lexical this стрелки.",
        "this всегда указывает на объект, где функция объявлена.",
        "obj.run() и const run=obj.run; run() дают разный this.",
      ),
      c(
        "Promise",
        "Promise представляет eventual result и может быть pending, fulfilled или rejected.",
        "Promise запускает JavaScript в отдельном потоке.",
        "Promise.resolve().then(...) ставит reaction в microtask queue.",
      ),
      c(
        "Equality",
        "Object.is отличается от === для NaN и знака нуля.",
        "== всегда предпочтительнее из-за автоматического преобразования.",
        "Object.is(NaN, NaN) возвращает true.",
      ),
      c(
        "Immutability",
        "Новая ссылка помогает явно выразить изменение и упрощает сравнение.",
        "Object.freeze делает глубокую рекурсивную заморозку.",
        "{...state,nested:{...state.nested,x:1}} не мутирует старый nested.",
      ),
      c(
        "Memory",
        "Объект достижимый из root не будет собран garbage collector.",
        "Garbage collector гарантирует отсутствие memory leaks.",
        "Неудалённый event listener может удерживать замкнутые данные.",
      ),
    ],
  },
  {
    id: "ts",
    title: "TypeScript",
    description: "Моделирование типов и безопасные границы.",
    concepts: [
      c(
        "unknown",
        "unknown требует narrowing перед использованием.",
        "unknown эквивалентен any.",
        'typeof value === "string" сужает unknown до string.',
      ),
      c(
        "never",
        "never описывает значение, которое не может существовать.",
        "never означает необязательное значение.",
        "Exhaustive switch присваивает остаток переменной never.",
      ),
      c(
        "Generics",
        "Generic сохраняет отношение типов между входом и выходом.",
        "Generic всегда делает код безопаснее и должен быть в каждой функции.",
        "first<T>(T[]):T|undefined сохраняет тип элемента.",
      ),
      c(
        "Structural typing",
        "Совместимость определяется структурой, а не названием типа.",
        "Два interface совместимы только при общем extends.",
        "Объект с лишними полями можно передать через переменную подходящей структуры.",
      ),
      c(
        "Narrowing",
        "Control-flow analysis уточняет union по проверкам.",
        "Type assertion выполняет runtime-проверку.",
        "Проверка discriminant status сужает discriminated union.",
      ),
      c(
        "Mapped type",
        "Mapped type преобразует свойства существующего типа.",
        "Mapped type перебирает значения массива runtime.",
        "Partial<T> делает каждое свойство T optional.",
      ),
      c(
        "Conditional type",
        "Тип выбирается условно через extends на уровне type system.",
        "Conditional type выполняет обычный if runtime.",
        "T extends string ? A : B распределяется по naked union.",
      ),
      c(
        "Runtime boundary",
        "TypeScript-типы удаляются при сборке, внешние данные валидируют runtime.",
        "Response.json автоматически соответствует указанному generic.",
        "Schema parser проверяет payload и возвращает типизированный результат.",
      ),
    ],
  },
  {
    id: "react",
    title: "React",
    description: "Render model, state, effects и concurrency.",
    concepts: [
      c(
        "Render and commit",
        "Render вычисляет UI, commit применяет изменения и effects.",
        "Каждый render полностью переписывает DOM.",
        "Profiler различает render cost и commit.",
      ),
      c(
        "State snapshot",
        "Каждый render видит snapshot state своего вызова.",
        "setState синхронно меняет переменную в текущем handler.",
        "Несколько setCount(c=>c+1) последовательно используют pending state.",
      ),
      c(
        "Key",
        "Key задаёт устойчивую identity sibling-элемента.",
        "Key нужен только чтобы скрыть warning.",
        "Domain id сохраняет state строки после reorder.",
      ),
      c(
        "Effect",
        "Effect синхронизирует компонент с внешней системой.",
        "Effect нужен для каждого вычисляемого значения.",
        "Subscription создаётся в effect и удаляется cleanup.",
      ),
      c(
        "Context",
        "Context передаёт значение вниз и обновляет consumers при смене value.",
        "Context автоматически оптимизирует все render.",
        "Стабилизация value уменьшает ненужные updates consumers.",
      ),
      c(
        "Memoization",
        "memo/useMemo полезны после измерения и при стабильных inputs.",
        "useMemo гарантирует semantic correctness.",
        "Profiler подтверждает дорогой повторный расчёт перед useMemo.",
      ),
      c(
        "Suspense",
        "Suspense показывает fallback для поддерживаемого suspend-источника.",
        "Любой fetch внутри effect автоматически активирует Suspense.",
        "Framework/query integration может suspend во время data read.",
      ),
      c(
        "Error Boundary",
        "Boundary изолирует ошибки render в поддереве и показывает fallback.",
        "Boundary ловит любой async error и event handler.",
        "Route boundary позволяет остальному shell продолжить работу.",
      ),
    ],
  },
  {
    id: "web",
    title: "HTML & Web Platform",
    description: "Семантика, браузер, сеть и доступность.",
    concepts: [
      c(
        "Semantic HTML",
        "Нативный элемент даёт поведение и accessibility semantics.",
        "div с onClick всегда равен button.",
        "button поддерживает keyboard activation и disabled.",
      ),
      c(
        "Event propagation",
        "Событие проходит capture, target и bubble phases.",
        "stopPropagation отменяет default action.",
        "preventDefault отменяет default, но не обязан остановить propagation.",
      ),
      c(
        "HTTP cache",
        "Cache-Control и validators управляют повторным использованием response.",
        "Кеширование определяется только браузером без headers.",
        "ETag с If-None-Match может вернуть 304.",
      ),
      c(
        "CORS",
        "CORS — browser policy чтения cross-origin response.",
        "CORS защищает endpoint от запросов вне браузера.",
        "Server allowlist origin разрешает frontend прочитать response.",
      ),
      c(
        "Cookie",
        "HttpOnly cookie недоступна JavaScript, SameSite ограничивает cross-site отправку.",
        "localStorage безопаснее cookie для session token при XSS.",
        "Secure cookie отправляется только по HTTPS.",
      ),
      c(
        "Focus",
        "Keyboard focus должен быть видимым и логичным.",
        "outline:none улучшает accessibility.",
        "После открытия dialog focus перемещается внутрь и возвращается trigger.",
      ),
      c(
        "Forms",
        "label и нативная validation model улучшают UX/a11y.",
        "Placeholder заменяет label.",
        "label htmlFor связывает описание с input.",
      ),
      c(
        "Rendering pipeline",
        "Style, layout, paint и composite имеют разную стоимость.",
        "Любое CSS-свойство вызывает полный layout.",
        "transform часто обрабатывается composite без layout.",
      ),
    ],
  },
  {
    id: "css",
    title: "CSS",
    description: "Cascade, layout, responsive design и производительность.",
    concepts: [
      c(
        "Cascade",
        "Победителя определяют origin, importance, layer, specificity и порядок.",
        "Последнее правило всегда побеждает.",
        "Низкоспецифичный selector в более приоритетном cascade layer может победить.",
      ),
      c(
        "Box model",
        "content-box и border-box по-разному считают declared width.",
        "margin входит в border-box width.",
        "box-sizing:border-box включает padding и border в width.",
      ),
      c(
        "Flexbox",
        "Flexbox решает одномерное распределение и выравнивание.",
        "flex:1 означает только width:100%.",
        "min-width:0 позволяет flex child реально сжиматься.",
      ),
      c(
        "Grid",
        "Grid предназначен для двумерного layout строк и колонок.",
        "Grid нельзя совмещать с responsive design.",
        "repeat(auto-fit,minmax(...)) строит адаптивную сетку.",
      ),
      c(
        "Container query",
        "Container query реагирует на размер контейнера компонента.",
        "Container query всегда зависит от viewport.",
        "Карточка меняет layout внутри узкой sidebar.",
      ),
      c(
        "Specificity",
        ":where(...) имеет нулевую specificity.",
        "!important всегда лучший способ архитектуры CSS.",
        ":where(.button) легко переопределяется consumer style.",
      ),
      c(
        "Logical properties",
        "Logical properties учитывают writing mode и direction.",
        "margin-left эквивалентен margin-inline-start во всех языках.",
        "padding-inline работает для LTR и RTL.",
      ),
      c(
        "Animation",
        "transform и opacity обычно дешевле layout properties.",
        "will-change нужно ставить на все элементы.",
        "Короткая transform animation уважает prefers-reduced-motion.",
      ),
    ],
  },
  {
    id: "redux",
    title: "Redux Toolkit",
    description: "Предсказуемое client state и data flow.",
    concepts: [
      c(
        "Store",
        "Store хранит state tree и применяет updates через reducer.",
        "Redux требует несколько stores на feature.",
        "Один store может состоять из slice reducers.",
      ),
      c(
        "Slice",
        "createSlice создаёт reducer и action creators с Immer.",
        "Код reducer напрямую мутирует исходный state вне Immer.",
        "state.value++ внутри case превращается в immutable update.",
      ),
      c(
        "Selector",
        "Selector вычисляет представление state и может memoize.",
        "Selector должен возвращать новый объект при каждом вызове.",
        "createSelector переиспользует result при прежних inputs.",
      ),
      c(
        "Normalized state",
        "Entity ids и maps упрощают обновление и устраняют дубли.",
        "Нормализация нужна только backend.",
        "createEntityAdapter управляет ids/entities.",
      ),
      c(
        "Thunk",
        "Thunk содержит async orchestration и dispatch.",
        "Thunk автоматически отменяет все старые запросы.",
        "createAsyncThunk передаёт signal и requestId.",
      ),
      c(
        "RTK Query",
        "RTK Query управляет server cache, fetching и invalidation.",
        "RTK Query предназначен для любого form state.",
        "Tags связывают mutation с targeted refetch.",
      ),
      c(
        "Middleware",
        "Middleware обрабатывает action между dispatch и reducer.",
        "Reducer подходит для logging и network calls.",
        "Listener middleware реагирует на action и выполняет effect.",
      ),
      c(
        "Serializability",
        "Serializable state улучшает persistence, replay и debugging.",
        "DOM node безопасно хранить в Redux.",
        "Date часто хранят как ISO string и преобразуют на boundary.",
      ),
    ],
  },
  {
    id: "query",
    title: "TanStack Query",
    description: "Server state, cache и mutations.",
    concepts: [
      c(
        "Query key",
        "Query key уникально описывает данные и все параметры queryFn.",
        "Можно использовать один key для разных filters.",
        '["todos",{status,page}] разделяет cache entries.',
      ),
      c(
        "Stale time",
        "staleTime задаёт период свежести данных.",
        "stale означает немедленное удаление из cache.",
        "Fresh query не refetch-ится только из-за нового mount.",
      ),
      c(
        "Garbage collection",
        "gcTime определяет хранение неактивной query в памяти.",
        "gcTime и staleTime одно и то же.",
        "Inactive stale data может оставаться до gcTime.",
      ),
      c(
        "Invalidation",
        "Invalidate помечает matching queries stale и может refetch active.",
        "После mutation нужно очищать весь cache.",
        'invalidateQueries({queryKey:["todos"]}) точечно обновляет домен.',
      ),
      c(
        "Optimistic update",
        "UI обновляется до server confirmation с rollback context.",
        "Optimistic update подходит без стратегии conflict.",
        "onMutate сохраняет previous cache, onError восстанавливает.",
      ),
      c(
        "Cancellation",
        "Query function получает AbortSignal для отмены.",
        "Unmount всегда означает, что network request невозможно остановить.",
        "fetch использует signal из queryFn context.",
      ),
      c(
        "Dependent query",
        "enabled связывает запуск с доступностью dependency.",
        "Условный вызов hook допустим.",
        "useQuery вызывается всегда, но enabled:!!userId.",
      ),
      c(
        "Prefetch",
        "Prefetch заранее наполняет cache перед navigation.",
        "Prefetch гарантирует вечную свежесть.",
        "Hover на ссылке prefetch-ит detail query с разумным staleTime.",
      ),
    ],
  },
  {
    id: "next",
    title: "Next.js",
    description: "Routing, rendering, server/client boundaries.",
    concepts: [
      c(
        "Server Component",
        "Server Component выполняется на сервере и не отправляет свой JS клиенту.",
        "Server Component может использовать useState.",
        "Он читает данные близко к source и передаёт serializable props.",
      ),
      c(
        "Client Component",
        "use client создаёт client boundary для interactivity.",
        "use client нужно ставить в каждом файле приложения.",
        "Небольшой interactive island импортируется server tree.",
      ),
      c(
        "Route segment",
        "App Router строит UI из layouts, pages, loading и error boundaries.",
        "Layout заново монтируется на каждую дочернюю navigation.",
        "Nested layout сохраняет shared UI между routes.",
      ),
      c(
        "Caching",
        "Request memoization, data cache и route cache имеют разные scopes.",
        "Все fetch всегда кешируются навсегда.",
        "Revalidation policy задаётся явно по данным/route.",
      ),
      c(
        "Streaming",
        "Streaming отправляет готовые части UI по мере разрешения boundaries.",
        "Streaming уменьшает размер JavaScript автоматически.",
        "Suspense fallback приходит раньше медленного блока.",
      ),
      c(
        "Server Action",
        "Server Action вызывает server-side mutation через framework protocol.",
        "Server Action отменяет необходимость authorization.",
        "Action валидирует input и проверяет user permission на сервере.",
      ),
      c(
        "Hydration",
        "Hydration связывает server HTML с client behavior.",
        "Hydration mismatch всегда безопасно игнорировать.",
        "Date/locale nondeterminism может вызвать mismatch.",
      ),
      c(
        "Metadata",
        "Metadata API описывает title, robots и social preview.",
        "SEO решается только Server Components.",
        "generateMetadata использует route data для карточки товара.",
      ),
    ],
  },
  {
    id: "forms",
    title: "React Hook Form & Validation",
    description: "Формы, схемы, ошибки и UX.",
    concepts: [
      c(
        "Uncontrolled input",
        "React Hook Form использует refs/native state для снижения renders.",
        "Все поля обязаны быть controlled.",
        "register связывает input без value/onChange из parent state.",
      ),
      c(
        "Controller",
        "Controller адаптирует controlled third-party component.",
        "Controller обязателен для обычного input.",
        "DatePicker получает field.value и field.onChange.",
      ),
      c(
        "Schema resolver",
        "Resolver связывает runtime schema с form validation.",
        "TypeScript interface валидирует пользовательский ввод.",
        "Zod schema проверяет payload и выводит тип.",
      ),
      c(
        "Field array",
        "useFieldArray сохраняет identity динамических строк.",
        "Index — всегда надёжный key после reorder.",
        "field.id используется key при append/remove/move.",
      ),
      c(
        "Server error",
        "Server validation error переводится на конкретное field или root.",
        "Client validation делает server validation ненужной.",
        'setError("email",{message:"Уже занят"}).',
      ),
      c(
        "Dirty state",
        "dirty сравнивает current values с defaultValues.",
        "isDirty означает, что форма валидна.",
        "Reset после save обновляет baseline default values.",
      ),
      c(
        "Async validation",
        "Async check требует debounce/cancellation и server authority.",
        "Каждый keypress должен создавать независимый неотменяемый запрос.",
        "Username availability отменяет предыдущий request.",
      ),
      c(
        "Accessible error",
        "Ошибка связана с field через aria-describedby и focus management.",
        "Красной рамки достаточно для всех пользователей.",
        "После submit focus переходит к первому invalid field.",
      ),
    ],
  },
  {
    id: "testing",
    title: "Vitest & Testing Library",
    description: "Unit/integration тесты и test design.",
    concepts: [
      c(
        "Behavior test",
        "Тест проверяет observable behavior пользователя.",
        "Нужно проверять private state компонента.",
        "getByRole + userEvent переживают внутренний refactor.",
      ),
      c(
        "Query priority",
        "Role, label и text ближе к реальному доступному интерфейсу.",
        "data-testid всегда первый выбор.",
        'getByRole("button",{name:/save/i}) проверяет accessible name.',
      ),
      c(
        "Async query",
        "findBy ждёт появления, queryBy проверяет отсутствие, getBy ожидает наличие сейчас.",
        "waitFor нужен вокруг любого assertion.",
        "await findByText ждёт результат запроса.",
      ),
      c(
        "Mock boundary",
        "Мокируют внешнюю границу, сохраняя реальное поведение модуля.",
        "Лучше мокировать каждый внутренний hook.",
        "MSW перехватывает HTTP, компонент остаётся реальным.",
      ),
      c(
        "Fake timers",
        "Fake timers управляют scheduled time детерминированно.",
        "Fake timers автоматически flush-ят все Promises.",
        "advanceTimersByTime проверяет debounce.",
      ),
      c(
        "Isolation",
        "Каждый тест создаёт собственные state/data и cleanup.",
        "Порядок запуска тестов может быть зависимостью.",
        "Factory создаёт уникального user на тест.",
      ),
      c(
        "Coverage",
        "Coverage находит непосещённые ветки, но не доказывает качество.",
        "100% coverage означает отсутствие bugs.",
        "Критичные rules покрывают decision table независимо от процента.",
      ),
      c(
        "Snapshot",
        "Snapshot полезен для стабильного структурного output малого размера.",
        "Большой snapshot страницы легко ревьюить.",
        "Inline snapshot подходит parser output из нескольких строк.",
      ),
    ],
  },
  {
    id: "playwright",
    title: "Playwright",
    description: "E2E, браузерная автоматизация и устойчивость.",
    concepts: [
      c(
        "Locator",
        "Locator заново разрешает element и имеет auto-waiting.",
        "Сохранённый ElementHandle всегда предпочтительнее.",
        "getByRole устойчив к rerender.",
      ),
      c(
        "Web-first assertion",
        "expect(locator) повторяет assertion до timeout.",
        "Нужен ручной sleep перед каждым expect.",
        "toBeVisible ждёт реальное состояние.",
      ),
      c(
        "Test isolation",
        "Каждый test получает чистый BrowserContext.",
        "Tests должны использовать общий login state с мутациями.",
        "storageState ускоряет auth, но данные теста изолируются.",
      ),
      c(
        "Network control",
        "route позволяет mock/modify network на boundary.",
        "E2E обязан всегда зависеть от всех внешних сервисов.",
        "route.fulfill возвращает детерминированный payment response.",
      ),
      c(
        "Trace",
        "Trace сохраняет actions, DOM snapshots, network и screenshots.",
        "Screenshot достаточно для любой flaky причины.",
        "trace viewer показывает момент и контекст failure.",
      ),
      c(
        "Parallelism",
        "Независимые tests безопасно выполняются параллельно.",
        "Один shared user подходит параллельным mutation tests.",
        "Worker fixture создаёт отдельный tenant/data scope.",
      ),
      c(
        "Page Object",
        "Page Object инкапсулирует повторяемое взаимодействие, но не assertions смысла теста.",
        "Page Object должен скрыть весь product vocabulary.",
        "CheckoutPage.pay(), а ожидаемый outcome остаётся в test.",
      ),
      c(
        "Visual test",
        "Screenshot comparison ловит layout regression при стабильной среде.",
        "Visual test одинаков в любых fonts/OS без настройки.",
        "Docker/fonts и masking dynamic content снижают noise.",
      ),
    ],
  },
  {
    id: "build",
    title: "Vite, Webpack & npm",
    description: "Сборка, модули, packages и supply chain.",
    concepts: [
      c(
        "ESM",
        "ES modules имеют статически анализируемые imports/exports.",
        "Dynamic import всегда попадает в initial bundle.",
        'import("./Editor") создаёт async chunk.',
      ),
      c(
        "Tree shaking",
        "Bundler удаляет неиспользуемый side-effect-free ESM code.",
        "Любой CommonJS идеально tree-shake-ится.",
        "sideEffects metadata помогает сохранить нужный CSS/init.",
      ),
      c(
        "Code splitting",
        "Splitting уменьшает initial JS ценой дополнительных requests/loading states.",
        "Чем больше chunks, тем всегда быстрее.",
        "Route-level split балансирует cache и startup.",
      ),
      c(
        "Source map",
        "Source map связывает generated code с source для debugging.",
        "Public source map никогда не несёт риска раскрытия.",
        "Hidden source maps загружаются в error tracker, но не публикуются.",
      ),
      c(
        "Lockfile",
        "Lockfile фиксирует resolved dependency graph для воспроизводимости.",
        "package.json range полностью фиксирует transitive versions.",
        "npm ci ставит точно lockfile и падает при рассинхронизации.",
      ),
      c(
        "Peer dependency",
        "Peer dependency требует совместимый package у consumer.",
        "Plugin должен всегда bundle собственный React.",
        "UI library объявляет React peerDependency.",
      ),
      c(
        "SemVer",
        "Major/minor/patch сигнализируют compatibility contract.",
        "Любой minor гарантированно безрисковый для всей экосистемы.",
        "Renovate PR запускает tests перед обновлением.",
      ),
      c(
        "Supply chain",
        "Минимизация dependencies, lockfile, audit и provenance снижают риск.",
        "npm package безопасен из-за большого числа downloads.",
        "CI использует least privilege token и ignores lifecycle scripts где возможно.",
      ),
    ],
  },
  {
    id: "security",
    title: "Frontend Security",
    description: "XSS, CSRF, auth и зависимости.",
    concepts: [
      c(
        "XSS",
        "Непроверенный контент может выполнить script в trusted origin.",
        "React защищает даже dangerouslySetInnerHTML.",
        "Sanitizer + CSP защищают rich text boundary.",
      ),
      c(
        "CSRF",
        "Cookie credential может быть отправлен cross-site без намерения пользователя.",
        "CORS сам полностью решает CSRF.",
        "SameSite, CSRF token и origin check защищают mutation.",
      ),
      c(
        "CSP",
        "CSP allowlist/nonce ограничивает исполняемый контент.",
        "unsafe-inline усиливает CSP.",
        "Report-Only помогает внедрить policy без блокировки.",
      ),
      c(
        "Token storage",
        "XSS может прочитать localStorage; HttpOnly cookie недоступна JS.",
        "HttpOnly cookie отменяет CSRF-риск.",
        "BFF session cookie сочетает HttpOnly, Secure, SameSite.",
      ),
      c(
        "Authorization",
        "Backend проверяет permission для каждого защищённого действия.",
        "Скрытая кнопка обеспечивает безопасность.",
        "Frontend check улучшает UX, API возвращает 403 без permission.",
      ),
      c(
        "Open redirect",
        "Непроверенный return URL может отправить пользователя на phishing site.",
        "Любой URL после login безопасен.",
        "Разрешают только relative path или allowlisted origin.",
      ),
      c(
        "Dependency risk",
        "Transitive package исполняется с правами build/runtime среды.",
        "Большое число stars заменяет security review.",
        "Lockfile diff, provenance и минимальные install privileges.",
      ),
      c(
        "Secrets",
        "Всё, что попало в client bundle, доступно пользователю.",
        "VITE_SECRET остаётся секретом после minification.",
        "Client получает короткоживущий scoped token от backend.",
      ),
    ],
  },
  {
    id: "perf",
    title: "Web Performance",
    description: "CWV, runtime и сеть.",
    concepts: [
      c(
        "LCP",
        "LCP измеряет появление крупнейшего видимого content element.",
        "DOMContentLoaded равен LCP.",
        "Preload hero image и быстрый TTFB улучшают LCP.",
      ),
      c(
        "INP",
        "INP оценивает задержку взаимодействий до следующего paint.",
        "INP измеряет только network latency.",
        "Разбиение long task позволяет браузеру отрисовать feedback.",
      ),
      c(
        "CLS",
        "CLS учитывает неожиданные layout shifts.",
        "Любая animation увеличивает CLS.",
        "Размеры image резервируют место до загрузки.",
      ),
      c(
        "Bundle",
        "Initial JS влияет на download, parse, compile и execution.",
        "Gzip size — единственная важная стоимость.",
        "Bundle analyzer + coverage показывают ненужный code.",
      ),
      c(
        "Virtualization",
        "Virtualization рендерит видимое окно большого списка.",
        "Она нужна для списка из десяти элементов.",
        "Overscan балансирует smooth scroll и DOM count.",
      ),
      c(
        "RUM",
        "RUM измеряет реальные устройства, сети и sessions.",
        "Один Lighthouse run описывает всех пользователей.",
        "Сравнивают p75 mobile LCP по route и release.",
      ),
      c(
        "Caching",
        "Immutable hashed assets кешируются долго, HTML — по своей freshness policy.",
        "Одинаковый cache policy подходит всем ресурсам.",
        "app.abc123.js получает max-age=31536000, immutable.",
      ),
      c(
        "Performance budget",
        "Budget превращает ожидание скорости в автоматический guardrail.",
        "Budget нужен только после деградации.",
        "CI блокирует +40 kB initial JS или превышение route threshold.",
      ),
    ],
  },
  {
    id: "zustand",
    title: "Zustand",
    description: "Минималистичное client state и selectors.",
    concepts: [
      c(
        "Store hook",
        "create возвращает hook доступа к store и actions.",
        "Zustand требует Provider для любого store.",
        "useCartStore(s=>s.total) подписывает компонент только на выбранное значение.",
      ),
      c(
        "Selector",
        "Узкий selector уменьшает число updates компонента.",
        "useStore() без selector всегда оптимальнее.",
        "Компонент выбирает count, а не весь state object.",
      ),
      c(
        "Shallow equality",
        "Shallow сравнивает верхнеуровневые поля выбранного объекта.",
        "Shallow выполняет глубокое сравнение графа.",
        "useShallow стабилизирует selector {a,b} при прежних a и b.",
      ),
      c(
        "Action",
        "Action живёт рядом со state и обновляет его через set.",
        "View обязан напрямую менять внутренний object.",
        "increment:()=>set(s=>({count:s.count+1})).",
      ),
      c(
        "Async action",
        "Action может await API и затем вызвать set, но cancellation/error policy проектируются явно.",
        "Zustand автоматически кеширует server state.",
        "Async action хранит только подходящий client workflow, query cache остаётся отдельно.",
      ),
      c(
        "Middleware",
        "persist, devtools и immer расширяют store с явной стоимостью.",
        "Все middleware нужно подключать по умолчанию.",
        "persist сохраняет только выбранный partial state и имеет migration version.",
      ),
      c(
        "Transient update",
        "subscribe позволяет реагировать без React render.",
        "Каждое быстрое pointer событие нужно писать в JSX state.",
        "Canvas listener читает coordinates через store subscription.",
      ),
      c(
        "Boundary",
        "Несколько stores полезны при независимом lifecycle/ownership.",
        "Один global store обязателен для всего приложения.",
        "Store создаётся на widget instance при необходимости isolation.",
      ),
    ],
  },
  {
    id: "router",
    title: "React Router",
    description: "Маршрутизация, data APIs и URL state.",
    concepts: [
      c(
        "Nested route",
        "Вложенные routes разделяют layout и render через Outlet.",
        "Каждый route обязан дублировать общий shell.",
        "Account layout содержит Outlet для profile и security.",
      ),
      c(
        "Loader",
        "Loader получает данные до render route и поддерживает error boundary.",
        "fetch в useEffect всегда эквивалентен route loader.",
        "Loader использует params/request и возвращает route data.",
      ),
      c(
        "Action",
        "Action обрабатывает route mutation и может redirect.",
        "Form mutation должна жить только в onClick.",
        "Route Form отправляет POST в action с progressive enhancement.",
      ),
      c(
        "URL state",
        "Shareable filters/pagination часто принадлежат search params.",
        "Любое состояние нужно скрывать в global store.",
        "?status=open&page=2 восстанавливает представление после reload.",
      ),
      c(
        "Navigation state",
        "useNavigation сообщает pending submission/loading.",
        "Для каждого route нужен отдельный boolean loading.",
        "Global pending indicator читает navigation.state.",
      ),
      c(
        "Error element",
        "Route error boundary изолирует loader/render error.",
        "Ошибка дочернего route обязана уронить весь app.",
        "errorElement показывает recovery для конкретной ветки.",
      ),
      c(
        "Lazy route",
        "Lazy route делит bundle по route boundary.",
        "Все route modules должны входить в initial JS.",
        "lazy импортирует тяжёлую admin-ветку при navigation.",
      ),
      c(
        "Revalidation",
        "Router повторно вызывает loaders после action по policy.",
        "Любая mutation требует manual full reload.",
        "shouldRevalidate ограничивает ненужные запросы.",
      ),
    ],
  },
  {
    id: "zod",
    title: "Zod",
    description: "Runtime-схемы, parsing и contracts.",
    concepts: [
      c(
        "Parse",
        "parse возвращает проверенные данные или бросает ZodError.",
        "TypeScript interface валидирует JSON runtime.",
        "UserSchema.parse(await response.json()) создаёт trusted boundary.",
      ),
      c(
        "Safe parse",
        "safeParse возвращает discriminated success/error result.",
        "safeParse всегда бросает exception.",
        "if(result.success) data уже типизирована.",
      ),
      c(
        "Infer",
        "z.infer выводит static TypeScript type из schema.",
        "Schema автоматически генерируется из любого interface runtime.",
        "type User=z.infer<typeof UserSchema>.",
      ),
      c(
        "Transform",
        "transform меняет проверенное значение и output type.",
        "transform выполняется до всех checks без контроля.",
        "ISO string преобразуется в Date после datetime validation.",
      ),
      c(
        "Refine",
        "refine/superRefine выражает domain constraint сверх базового типа.",
        "Любая cross-field validation невозможна.",
        "Дата окончания проверяется относительно даты начала.",
      ),
      c(
        "Coerce",
        "coerce преобразует input перед проверкой и требует осторожности.",
        'z.coerce.boolean корректно понимает любую строку "false" как false.',
        "Query page преобразуется из string в positive int с default.",
      ),
      c(
        "Schema composition",
        "extend, pick, omit и merge переиспользуют shape осознанно.",
        "Одна гигантская schema подходит всем API operations.",
        "CreateUserSchema исключает server-generated id.",
      ),
      c(
        "Error mapping",
        "Issues переводятся в field/root errors и локализованный UX.",
        "Пользователю нужно показывать raw ZodError JSON.",
        "Path issue email отображается возле email input.",
      ),
    ],
  },
  {
    id: "storybook",
    title: "Storybook",
    description: "Изолированная разработка UI и документация.",
    concepts: [
      c(
        "Story",
        "Story описывает состояние компонента через args.",
        "Storybook заменяет production integration tests.",
        "Button Primary story фиксирует props и visual state.",
      ),
      c(
        "Args",
        "Args позволяют интерактивно менять inputs story.",
        "Args должны содержать network secrets.",
        "Controls переключают size/disabled/loading.",
      ),
      c(
        "Decorator",
        "Decorator добавляет общий provider/layout вокруг stories.",
        "Каждая story обязана вручную повторять theme provider.",
        "Global theme decorator переключает light/dark.",
      ),
      c(
        "Play function",
        "Play function выполняет interaction assertion внутри story.",
        "Play function гарантирует полный E2E backend.",
        "User clicks menu и ожидает visible item.",
      ),
      c(
        "Visual regression",
        "Снимки stories выявляют UI changes при стабильной среде.",
        "Любое pixel difference автоматически является bug.",
        "Review подтверждает intentional token update.",
      ),
      c(
        "Accessibility addon",
        "Addon запускает автоматические a11y checks, но не заменяет manual testing.",
        "Автоматический scan находит все accessibility problems.",
        "Story проверяется axe и отдельно keyboard navigation.",
      ),
      c(
        "Documentation",
        "Autodocs собирает props, examples и usage рядом с компонентом.",
        "Документация не нуждается в migration notes.",
        "Deprecated prop содержит replacement и removal version.",
      ),
      c(
        "Composition",
        "Несколько Storybook можно объединить для distributed design systems.",
        "Composition автоматически гарантирует совместимость packages.",
        "Product Storybook ссылается на central design system stories.",
      ),
    ],
  },
  {
    id: "tailwind",
    title: "Tailwind CSS",
    description: "Utility-first CSS, tokens и component styling.",
    concepts: [
      c(
        "Utility",
        "Utility выражает ограниченное CSS-свойство в markup и следует design scale.",
        "Tailwind означает inline styles без constraints.",
        "p-4 text-sm bg-slate-900 используют shared token scale.",
      ),
      c(
        "Responsive variant",
        "Breakpoint prefix применяет utility от заданной ширины.",
        "md: означает только конкретную ширину 768px.",
        "grid-cols-1 md:grid-cols-2 меняет layout mobile-first.",
      ),
      c(
        "State variant",
        "hover, focus-visible, disabled и group кодируют состояния.",
        "Hover достаточно для keyboard user.",
        "focus-visible:ring показывает keyboard focus.",
      ),
      c(
        "Arbitrary value",
        "Arbitrary value полезно для редкого исключения, но частое применение сигнализирует о пробеле tokens.",
        "Любое значение нужно писать в квадратных скобках.",
        "grid-cols-[220px_1fr] допустимо для специфичной shell geometry.",
      ),
      c(
        "Theme",
        "@theme/config задаёт reusable design tokens и генерирует utilities.",
        "Цвета нужно копировать hex по компонентам.",
        "brand token используется в bg-brand и text-brand.",
      ),
      c(
        "Class composition",
        "Повторяемые variants управляются component API/cva, не неконтролируемой конкатенацией.",
        "Dynamic строка bg-${color}-500 всегда обнаруживается scanner.",
        "Явная map вариантов сохраняет classes в source.",
      ),
      c(
        "Preflight",
        "Preflight нормализует browser styles и требует осознанного base layer.",
        "Preflight гарантирует идеальный дизайн.",
        "Base typography задаётся после понимания reset.",
      ),
      c(
        "Bundle generation",
        "Tailwind генерирует CSS по обнаруженным class tokens.",
        "Production bundle содержит весь framework CSS.",
        "Static class names попадают в output, неизвестная runtime class — нет.",
      ),
    ],
  },
  {
    id: "graphql",
    title: "GraphQL",
    description: "Schema, queries, cache и evolution.",
    concepts: [
      c(
        "Schema",
        "Schema задаёт типизированный contract полей и операций.",
        "GraphQL автоматически делает backend быстрым.",
        "Query запрашивает только нужные поля Product.",
      ),
      c(
        "Resolver",
        "Resolver получает parent, args, context и info и возвращает field value.",
        "Resolver должен обращаться к DB для каждого field без batching.",
        "DataLoader batch-ит users по ids.",
      ),
      c(
        "N+1",
        "N+1 возникает из повторных data fetch для элементов списка.",
        "GraphQL устраняет N+1 сам.",
        "Request-scoped DataLoader объединяет keys.",
      ),
      c(
        "Fragment",
        "Fragment переиспользует selection set и участвует в cache identity.",
        "Fragment является runtime UI component.",
        "UserCard fragment описывает id/name/avatar.",
      ),
      c(
        "Normalized cache",
        "Cache идентифицирует entity по typename+id и связывает references.",
        "Любая mutation автоматически обновляет все списки.",
        "Mutation response обновляет entity, list membership меняется policy.",
      ),
      c(
        "Pagination",
        "Cursor pagination стабильнее offset при вставках в поток.",
        "Offset всегда сохраняет позиции при concurrent inserts.",
        "pageInfo/endCursor управляют следующей page.",
      ),
      c(
        "Error model",
        "Response может содержать одновременно data и errors.",
        "Любая field error означает отсутствие всего data.",
        "UI показывает partial data и error конкретного widget.",
      ),
      c(
        "Evolution",
        "Поля добавляют совместимо, удаление проходит deprecation и usage analysis.",
        "Version /v2 обязателен для каждого изменения.",
        "Deprecated field остаётся до миграции active clients.",
      ),
    ],
  },
  {
    id: "lead",
    title: "Architecture & Leadership",
    description: "Системное проектирование и организационное влияние.",
    concepts: [
      c(
        "Technical strategy",
        "Стратегия связывает business outcomes, baseline, bets и metrics.",
        "Список модных технологий является стратегией.",
        "Ставка на platform сокращает setup time с baseline.",
      ),
      c(
        "Architecture boundary",
        "Boundary отражает ownership и change patterns.",
        "Больше слоёв всегда означает лучшую архитектуру.",
        "Public API и dependency rule уменьшают blast radius.",
      ),
      c(
        "Migration",
        "Incremental migration доставляет value и сохраняет rollback.",
        "Big-bang rewrite быстрее из-за отсутствия compatibility.",
        "Strangler заменяет вертикальные slices по одному.",
      ),
      c(
        "Technical debt",
        "Долг приоритизируют по impact, probability и frequency.",
        "Старый код автоматически является долгом.",
        "Модуль с частыми incidents и changes получает высокий приоритет.",
      ),
      c(
        "Platform",
        "Internal platform предлагает self-service paved road product teams.",
        "Платформа — центральная команда, принимающая все решения.",
        "Template создаёт service с CI, telemetry и ownership за минуты.",
      ),
      c(
        "Incident",
        "Сначала mitigation и communication, затем root cause learning.",
        "Сначала нужно найти виновного.",
        "Incident commander координирует rollback и updates.",
      ),
      c(
        "Metrics",
        "System metrics помогают улучшать flow, quality, user outcome и DX.",
        "Количество commits оценивает инженера.",
        "Lead time + change failure rate показывают delivery system.",
      ),
      c(
        "Delegation",
        "Lead задаёт context, constraints и decision process, выращивая owners.",
        "Lead должен лично approve каждый detail.",
        "RFC owner ведёт решение, Lead помогает критериями и review.",
      ),
    ],
  },
];

const forms = [
  (x: Concept) => ({
    prompt: `Какое утверждение о «${x.name}» корректно?`,
    correct: x.truth,
  }),
  (x: Concept) => ({
    prompt: `Выберите точную формулировку понятия «${x.name}».`,
    correct: x.truth,
  }),
  (x: Concept) => ({
    prompt: `Какой пример лучше всего демонстрирует «${x.name}»?`,
    correct: x.example,
  }),
  (x: Concept) => ({
    prompt: `На интервью обсуждают «${x.name}». Какой тезис следует защищать?`,
    correct: x.truth,
  }),
  (x: Concept) => ({
    prompt: `Команда проектирует решение вокруг «${x.name}». Какой подход зрелый?`,
    correct: x.example,
  }),
  (x: Concept) => ({
    prompt: `Какое утверждение НЕ является распространённым заблуждением о «${x.name}»?`,
    correct: x.truth,
  }),
  (x: Concept) => ({
    prompt: `Что стоит записать в технический конспект по теме «${x.name}»?`,
    correct: x.truth,
  }),
  (x: Concept) => ({
    prompt: `Как объяснить «${x.name}» коллеге одним точным тезисом?`,
    correct: x.truth,
  }),
  (x: Concept) => ({
    prompt: `Какое практическое применение «${x.name}» наиболее корректно?`,
    correct: x.example,
  }),
  (x: Concept) => ({
    prompt: `Какой вариант выдержит уточняющий вопрос senior/lead по «${x.name}»?`,
    correct: x.truth,
  }),
];
function hash(s: string) {
  let h = 0;
  for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return h;
}
export const examQuestions: ExamQuestion[] = topics.flatMap((topic) =>
  topic.concepts.flatMap((concept, ci) =>
    forms.map((form, fi) => {
      const f = form(concept);
      const others = topic.concepts.filter((_, i) => i !== ci);
      const pool = [
        concept.myth,
        others[(ci + fi + 1) % others.length].truth,
        others[(ci + fi + 3) % others.length].example,
      ];
      const options = [f.correct, ...pool];
      const shift = hash(topic.id + ci + ":" + fi) % 4;
      const rotated = [...options.slice(shift), ...options.slice(0, shift)];
      return {
        id: `${topic.id}-${ci}-${fi}`,
        topic: topic.id,
        prompt: f.prompt,
        options: rotated,
        correct: rotated.indexOf(f.correct),
        explanation: `${concept.truth} Практический ориентир: ${concept.example} Ошибка: ${concept.myth}`,
        difficulty: fi < 3 ? "Base" : fi < 7 ? "Senior" : "Lead",
      };
    }),
  ),
);

export type CodeTask = {
  id: string;
  topic: string;
  title: string;
  description: string;
  starter: string;
  solution: string;
  tests: { input: string; expected: string }[];
  hint: string;
};
export const codeTasks: CodeTask[] = [
  {
    id: "unique",
    topic: "JavaScript",
    title: "Уникальные значения",
    description:
      "Реализуйте unique(values), сохранив порядок первого появления.",
    starter: "function unique(values) {\n  // ваш код\n}",
    solution: "function unique(values) {\n  return [...new Set(values)];\n}",
    tests: [
      { input: "unique([1,2,1,3,2])", expected: "[1,2,3]" },
      { input: "unique([])", expected: "[]" },
    ],
    hint: "Set хранит уникальные значения и сохраняет insertion order.",
  },
  {
    id: "group",
    topic: "JavaScript",
    title: "Группировка по ключу",
    description:
      "Реализуйте groupBy(items, keyFn), возвращающий обычный объект с массивами.",
    starter: "function groupBy(items, keyFn) {\n  // ваш код\n}",
    solution:
      "function groupBy(items, keyFn) {\n  return items.reduce((acc, item) => {\n    const key = keyFn(item);\n    (acc[key] ??= []).push(item);\n    return acc;\n  }, {});\n}",
    tests: [
      {
        input: "groupBy([1,2,3,4], x => x % 2)",
        expected: '{"0":[2,4],"1":[1,3]}',
      },
    ],
    hint: "reduce + вычисляемый ключ; инициализируйте bucket лениво.",
  },
  {
    id: "debounce",
    topic: "JavaScript",
    title: "Debounce",
    description: "Верните функцию, вызывающую fn только после паузы wait.",
    starter: "function debounce(fn, wait) {\n  // ваш код\n}",
    solution:
      "function debounce(fn, wait) {\n  let timer;\n  return function (...args) {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn.apply(this, args), wait);\n  };\n}",
    tests: [{ input: "typeof debounce(() => {}, 10)", expected: '"function"' }],
    hint: "Timer должен жить в closure; каждый вызов отменяет предыдущий.",
  },
  {
    id: "once",
    topic: "JavaScript",
    title: "Выполнить один раз",
    description: "once(fn) вызывает fn только впервые и кеширует результат.",
    starter: "function once(fn) {\n  // ваш код\n}",
    solution:
      "function once(fn) {\n  let called = false, result;\n  return function (...args) {\n    if (!called) { called = true; result = fn.apply(this, args); }\n    return result;\n  };\n}",
    tests: [
      {
        input:
          "(() => { let n=0; const f=once(()=>++n); return [f(),f(),n]; })()",
        expected: "[1,1,1]",
      },
    ],
    hint: "Храните called и result в closure.",
  },
  {
    id: "memo",
    topic: "JavaScript",
    title: "Memoize одного аргумента",
    description: "Закешируйте результат функции по primitive-аргументу.",
    starter: "function memoize(fn) {\n  // ваш код\n}",
    solution:
      "function memoize(fn) {\n  const cache = new Map();\n  return arg => {\n    if (cache.has(arg)) return cache.get(arg);\n    const value = fn(arg); cache.set(arg, value); return value;\n  };\n}",
    tests: [
      {
        input:
          "(() => { let n=0; const f=memoize(x=>(n++,x*2)); return [f(2),f(2),n]; })()",
        expected: "[4,4,1]",
      },
    ],
    hint: "Проверяйте cache.has: закешированное значение может быть undefined.",
  },
  {
    id: "retry",
    topic: "Async JavaScript",
    title: "Retry для Promise",
    description:
      "Вызовите async fn до attempts раз и пробросьте последнюю ошибку.",
    starter: "async function retry(fn, attempts) {\n  // ваш код\n}",
    solution:
      "async function retry(fn, attempts) {\n  let error;\n  for (let i=0;i<attempts;i++) {\n    try { return await fn(); } catch (e) { error=e; }\n  }\n  throw error;\n}",
    tests: [{ input: "retry(() => Promise.resolve(42), 3)", expected: "42" }],
    hint: "Цикл проще рекурсии; сохраняйте последнюю ошибку.",
  },
  {
    id: "compose",
    topic: "Functional",
    title: "Композиция функций",
    description:
      "compose(f,g)(x) должен вычислять f(g(x)); поддержите любое число функций.",
    starter: "function compose(...functions) {\n  // ваш код\n}",
    solution:
      "function compose(...functions) {\n  return value => functions.reduceRight((acc, fn) => fn(acc), value);\n}",
    tests: [{ input: "compose(x=>x+1,x=>x*2)(3)", expected: "7" }],
    hint: "Композиция идёт справа налево: reduceRight.",
  },
  {
    id: "flatten",
    topic: "Algorithms",
    title: "Плоский массив без flat",
    description: "Рекурсивно разверните массив любой глубины.",
    starter: "function flatten(values) {\n  // ваш код\n}",
    solution:
      "function flatten(values) {\n  const out=[];\n  for (const value of values) Array.isArray(value) ? out.push(...flatten(value)) : out.push(value);\n  return out;\n}",
    tests: [{ input: "flatten([1,[2,[3]],4])", expected: "[1,2,3,4]" }],
    hint: "Base case — значение не является массивом.",
  },
  {
    id: "reducer",
    topic: "React / Redux",
    title: "Reducer корзины",
    description:
      "Реализуйте чистый reducer: add увеличивает quantity существующего товара или добавляет новый.",
    starter: "function cartReducer(state, action) {\n  // ваш код\n}",
    solution:
      'function cartReducer(state, action) {\n  if (action.type !== "add") return state;\n  const found=state.find(x=>x.id===action.item.id);\n  return found ? state.map(x=>x.id===action.item.id?{...x,quantity:x.quantity+1}:x) : [...state,{...action.item,quantity:1}];\n}',
    tests: [
      {
        input: 'cartReducer([], {type:"add",item:{id:"a"}})',
        expected: '[{"id":"a","quantity":1}]',
      },
      {
        input: 'cartReducer([{id:"a",quantity:1}], {type:"add",item:{id:"a"}})',
        expected: '[{"id":"a","quantity":2}]',
      },
    ],
    hint: "Не мутируйте исходный массив и объект строки.",
  },
  {
    id: "selector",
    topic: "Redux Toolkit / Zustand",
    title: "Селектор общей суммы",
    description: "Реализуйте selectTotal(items): сумма price × quantity.",
    starter: "function selectTotal(items) {\n  // ваш код\n}",
    solution:
      "function selectTotal(items) {\n  return items.reduce((sum,item)=>sum+item.price*item.quantity,0);\n}",
    tests: [
      {
        input: "selectTotal([{price:10,quantity:2},{price:5,quantity:3}])",
        expected: "35",
      },
      { input: "selectTotal([])", expected: "0" },
    ],
    hint: "Selector остаётся чистой функцией; форматирование валюты — другой слой.",
  },
  {
    id: "query-key",
    topic: "TanStack Query",
    title: "Стабильный query key",
    description: "Постройте key для списка задач из status и page.",
    starter: "function todosKey(filters) {\n  // ваш код\n}",
    solution:
      'function todosKey(filters) {\n  return ["todos", { status: filters.status ?? "all", page: filters.page ?? 1 }];\n}',
    tests: [
      {
        input: 'todosKey({status:"open",page:2})',
        expected: '["todos",{"status":"open","page":2}]',
      },
      {
        input: "todosKey({})",
        expected: '["todos",{"status":"all","page":1}]',
      },
    ],
    hint: "Все параметры queryFn должны входить в key.",
  },
  {
    id: "validate",
    topic: "Zod / Forms",
    title: "Runtime-валидация пользователя",
    description:
      "Без библиотеки реализуйте parseUser: валидные id/email вернуть, иначе бросить Error.",
    starter: "function parseUser(value) {\n  // ваш код\n}",
    solution:
      'function parseUser(value) {\n  if (!value || typeof value!=="object" || typeof value.id!=="string" || typeof value.email!=="string" || !value.email.includes("@")) throw new Error("Invalid user");\n  return {id:value.id,email:value.email};\n}',
    tests: [
      {
        input: 'parseUser({id:"1",email:"a@b.ru",extra:true})',
        expected: '{"id":"1","email":"a@b.ru"}',
      },
      {
        input:
          "(() => { try { parseUser({id:1}); return false } catch { return true } })()",
        expected: "true",
      },
    ],
    hint: "TypeScript type не проверяет runtime input; создайте явную boundary.",
  },
  {
    id: "search-params",
    topic: "React Router",
    title: "Filters ↔ URL",
    description:
      "Сериализуйте непустые filters в query string в стабильном порядке.",
    starter: "function toSearch(filters) {\n  // ваш код\n}",
    solution:
      'function toSearch(filters) {\n  const p=new URLSearchParams();\n  Object.keys(filters).sort().forEach(k=>{if(filters[k]!==""&&filters[k]!=null)p.set(k,String(filters[k]))});\n  const s=p.toString(); return s?`?${s}`:"";\n}',
    tests: [
      {
        input: 'toSearch({status:"open",page:2})',
        expected: '"?page=2&status=open"',
      },
      { input: 'toSearch({q:""})', expected: '""' },
    ],
    hint: "URL state должен быть детерминированным и не хранить пустые значения.",
  },
  {
    id: "pagination",
    topic: "GraphQL / API",
    title: "Объединение страниц без дублей",
    description:
      "mergePages(previous, incoming) объединяет entities по id, сохраняя последнее значение.",
    starter: "function mergePages(previous, incoming) {\n  // ваш код\n}",
    solution:
      "function mergePages(previous, incoming) {\n  const map=new Map(previous.map(x=>[x.id,x]));\n  incoming.forEach(x=>map.set(x.id,x));\n  return [...map.values()];\n}",
    tests: [
      {
        input: 'mergePages([{id:1,v:"a"}], [{id:1,v:"b"},{id:2,v:"c"}])',
        expected: '[{"id":1,"v":"b"},{"id":2,"v":"c"}]',
      },
    ],
    hint: "Map сохраняет insertion order и позволяет заменить entity по id.",
  },
  {
    id: "permission",
    topic: "Security",
    title: "Проверка permission",
    description:
      "can(user, permission) учитывает прямые permissions и wildcard admin:*.",
    starter: "function can(user, permission) {\n  // ваш код\n}",
    solution:
      'function can(user, permission) {\n  const [scope]=permission.split(":");\n  return user.permissions.includes(permission)||user.permissions.includes(`${scope}:*`);\n}',
    tests: [
      {
        input: 'can({permissions:["article:*"]}, "article:publish")',
        expected: "true",
      },
      {
        input: 'can({permissions:["article:read"]}, "article:publish")',
        expected: "false",
      },
    ],
    hint: "Это только UX-check; backend обязан повторить authorization.",
  },
  {
    id: "lru",
    topic: "Performance",
    title: "Ограниченный cache",
    description:
      "Создайте memoizeLimit(fn, limit), удаляющий самый старый key при переполнении.",
    starter: "function memoizeLimit(fn, limit) {\n  // ваш код\n}",
    solution:
      "function memoizeLimit(fn, limit) {\n  const cache=new Map();\n  return key=>{if(cache.has(key)){const v=cache.get(key);cache.delete(key);cache.set(key,v);return v}const v=fn(key);cache.set(key,v);if(cache.size>limit)cache.delete(cache.keys().next().value);return v};\n}",
    tests: [
      {
        input:
          "(() => { let n=0; const f=memoizeLimit(x=>(n++,x),2); f(1);f(2);f(1);f(3);f(2);return n })()",
        expected: "4",
      },
    ],
    hint: "Map хранит порядок; при hit переместите key в конец.",
  },
  {
    id: "classnames",
    topic: "Tailwind CSS",
    title: "Безопасная карта вариантов",
    description:
      "buttonClass(variant) возвращает только заранее известные Tailwind classes.",
    starter: "function buttonClass(variant) {\n  // ваш код\n}",
    solution:
      'function buttonClass(variant) {\n  const map={primary:"bg-emerald-500 text-white",danger:"bg-rose-500 text-white",ghost:"bg-transparent text-slate-200"};\n  return map[variant]??map.primary;\n}',
    tests: [
      { input: 'buttonClass("danger")', expected: '"bg-rose-500 text-white"' },
      {
        input: 'buttonClass("unknown")',
        expected: '"bg-emerald-500 text-white"',
      },
    ],
    hint: "Не собирайте runtime class вида bg-${color}-500: scanner может её не увидеть.",
  },
  {
    id: "semver",
    topic: "npm / Platform",
    title: "Классификация SemVer",
    description: "bump(a,b) возвращает major, minor, patch или same.",
    starter: "function bump(a, b) {\n  // ваш код\n}",
    solution:
      'function bump(a,b) {\n  const x=a.split(".").map(Number),y=b.split(".").map(Number);\n  if(y[0]!==x[0])return "major"; if(y[1]!==x[1])return "minor"; if(y[2]!==x[2])return "patch"; return "same";\n}',
    tests: [
      { input: 'bump("1.2.3","2.0.0")', expected: '"major"' },
      { input: 'bump("1.2.3","1.3.0")', expected: '"minor"' },
    ],
    hint: "Для production SemVer сложнее из-за prerelease; здесь базовая модель.",
  },
  {
    id: "risk",
    topic: "Leadership",
    title: "Приоритет технического риска",
    description: "riskScore(item) = probability × impact × frequency.",
    starter: "function riskScore(item) {\n  // ваш код\n}",
    solution:
      "function riskScore({probability,impact,frequency}) {\n  return probability*impact*frequency;\n}",
    tests: [
      {
        input: "riskScore({probability:0.5,impact:10,frequency:4})",
        expected: "20",
      },
      {
        input: "riskScore({probability:0,impact:100,frequency:10})",
        expected: "0",
      },
    ],
    hint: "Число не заменяет обсуждение, но делает assumptions явными.",
  },
];
