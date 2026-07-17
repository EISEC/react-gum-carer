export type LessonDetail = {
  purpose: string;
  mental: string;
  mechanics: string[];
  when: string[];
  tradeoffs: string[];
  interview: string;
  lab: { title: string; intro: string; code: string; expected: string };
};
const l = (
  purpose: string,
  mental: string,
  mechanics: string[],
  when: string[],
  tradeoffs: string[],
  interview: string,
  title: string,
  intro: string,
  code: string,
  expected: string,
): LessonDetail => ({
  purpose,
  mental,
  mechanics,
  when,
  tradeoffs,
  interview,
  lab: { title, intro, code, expected },
});
export const lessons: Record<string, LessonDetail> = {
  js: l(
    "JavaScript — язык поведения браузера и основа всей frontend-экосистемы. Для сильного инженера важно не только знать синтаксис, но и понимать порядок выполнения, модель памяти, области видимости и причины блокировки интерфейса.",
    "Представляйте выполнение как один основной поток: call stack исполняет синхронный код, очереди хранят продолжения, Event Loop выбирает следующую работу, а браузер получает возможность выполнить rendering между задачами. Асинхронность не означает автоматический параллелизм CPU-кода.",
    [
      "Синхронный фрагмент целиком выполняется в call stack.",
      "Promise reaction попадает в microtask queue; timer — в task queue.",
      "После завершения task среда очищает microtasks.",
      "Длинная задача удерживает main thread и задерживает input/paint.",
      "Closure сохраняет ссылки на lexical environment, поэтому влияет и на корректность, и на память.",
    ],
    [
      "Любая логика интерфейса, преобразование данных и orchestration.",
      "Диагностика race conditions, stale closures и memory leaks.",
      "Проектирование debounce, retry, cancellation и scheduling.",
    ],
    [
      "Не усложняйте код абстракциями без измеримой пользы.",
      "Microtask loop тоже способен заблокировать rendering.",
      "Объектная мутация иногда допустима локально, но опасна на разделяемой границе.",
    ],
    "«Я начинаю с модели исполнения: stack, queues и rendering opportunity. Затем объясняю ownership данных, возможную гонку и способ наблюдать результат через Performance panel или тест».",
    "Event Loop: порядок вывода",
    "Измените фрагмент и предскажите результат до запуска.",
    `console.log('A');
setTimeout(() => console.log('T'), 0);
Promise.resolve().then(() => console.log('P'));
queueMicrotask(() => console.log('M'));
console.log('B');`,
    "A\nB\nP\nM\nT",
  ),
  ts: l(
    "TypeScript переносит часть ошибок из runtime в редактор и CI, позволяя описывать допустимые состояния и контракты между модулями. Его цель — не максимальная сложность типов, а более безопасные изменения.",
    "Типы существуют только во время разработки и удаляются при сборке. Поэтому внутри доверенного кода мы используем static guarantees, а на внешней границе — runtime parsing. Хорошая модель делает недопустимое состояние трудным или невозможным для выражения.",
    [
      "Сначала определить domain states и инварианты.",
      "Использовать union и discriminant вместо набора несвязанных boolean.",
      "Сужать unknown проверками, а не assertion.",
      "Связывать вход и выход generic-параметром только при реальном отношении.",
      "На API/storage boundary проверять данные runtime-схемой.",
    ],
    [
      "Контракты компонентов, hooks и библиотек.",
      "Domain modeling и state machines.",
      "Постепенные рефакторинги большого проекта.",
    ],
    [
      "Сложные conditional types ухудшают сообщения ошибок и скорость compiler.",
      "any распространяет дыру безопасности.",
      "Assertion скрывает проблему, но ничего не проверяет runtime.",
    ],
    "«TypeScript — это executable design constraint на этапе разработки. Я моделирую state через discriminated unions, оставляю unknown на внешней границе и валидирую payload runtime».",
    "Discriminated union в runtime-примере",
    "Пример имитирует exhaustive обработку состояния.",
    `const states = [
  { status: 'loading' },
  { status: 'success', data: ['Ada', 'Linus'] },
  { status: 'error', message: 'Network' }
];
function view(state) {
  switch (state.status) {
    case 'loading': return 'Загрузка…';
    case 'success': return 'Пользователей: ' + state.data.length;
    case 'error': return 'Ошибка: ' + state.message;
    default: throw new Error('Unknown state');
  }
}
states.forEach(s => console.log(view(s)));`,
    "Загрузка…\nПользователей: 2\nОшибка: Network",
  ),
  react: l(
    "React помогает декларативно описывать интерфейс как функцию данных. Ключевой навык — понимать identity, ownership состояния и разделение render/commit/effect.",
    "Каждый render создаёт snapshot UI и замыканий. React сравнивает новое описание с предыдущим, а в commit меняет host environment. State принадлежит позиции компонента в дереве; key участвует в определении identity.",
    [
      "Event вызывает state update.",
      "React планирует render и вычисляет новое дерево.",
      "Reconciliation сопоставляет элементы по type/key.",
      "Commit применяет минимальные изменения.",
      "Effects после commit синхронизируются с внешними системами.",
    ],
    [
      "Сложные интерактивные интерфейсы и переиспользуемые компоненты.",
      "Приложения с несколькими состояниями загрузки, ошибок и переходов.",
      "SSR/streaming через framework integration.",
    ],
    [
      "Не храните derived data в дополнительном state.",
      "Effect не заменяет event handler и data layer.",
      "Memoization имеет цену и применяется после profiling.",
    ],
    "«Сначала определяю owner состояния и identity элементов. Render оставляю чистым, event logic — в handlers, внешнюю синхронизацию — в effects с cleanup».",
    "State update и functional updater",
    "Мини-модель показывает, почему updater безопаснее при серии изменений.",
    `let state = 0;
const queue = [];
const setState = update => queue.push(update);
setState(x => x + 1);
setState(x => x + 1);
setState(x => x * 10);
for (const update of queue) state = update(state);
console.log(state);`,
    "20",
  ),
  web: l(
    "Web Platform предоставляет семантику, сеть, события, storage, безопасность и rendering primitives. Чем лучше инженер знает платформу, тем меньше он борется с браузером и тем доступнее продукт.",
    "Документ — семантическое дерево, DOM — программное представление, accessibility tree — представление для assistive technology. Сеть работает по origin и HTTP policy, а события проходят capture/target/bubble.",
    [
      "Выбрать нативный semantic element.",
      "Задать доступное имя и keyboard behavior.",
      "Понимать default action и event propagation.",
      "Спроектировать HTTP caching и credential policy.",
      "Проверить focus order, screen reader semantics и browser support.",
    ],
    [
      "Формы, диалоги, таблицы и навигация.",
      "Кеширование API и статических ресурсов.",
      "Cross-origin integrations и browser security.",
    ],
    [
      "ARIA не исправляет неправильное поведение автоматически.",
      "CORS не является серверной авторизацией.",
      "localStorage синхронный и доступен при XSS.",
    ],
    "«Сначала использую нативную семантику, затем добавляю ARIA только для отсутствующего semantics. Проверяю keyboard, focus, accessible name и поведение без мыши».",
    "Event propagation",
    "Мини-модель демонстрирует capture → target → bubble.",
    `const path = [];
path.push('document capture');
path.push('button target');
path.push('document bubble');
console.log(path.join(' → '));`,
    "document capture → button target → document bubble",
  ),
  css: l(
    "CSS — constraint system для presentation. Глубокое знание cascade, intrinsic sizing и layout позволяет строить устойчивые интерфейсы без бесконечных overrides.",
    "Браузер сопоставляет rules, разрешает cascade, вычисляет значения, layout boxes, paint records и compositing layers. Flexbox — одномерное распределение, Grid — двумерная сетка.",
    [
      "Определить layout mode и intrinsic constraints.",
      "Использовать design tokens и низкую specificity.",
      "Строить mobile-first responsive rules.",
      "Проверить overflow, long content, RTL и zoom.",
      "Анимировать transform/opacity и учитывать reduced motion.",
    ],
    [
      "Design systems и адаптивные layouts.",
      "Container-aware reusable components.",
      "Доступные состояния focus/disabled/error.",
    ],
    [
      "!important усложняет локальные изменения.",
      "will-change расходует память при массовом применении.",
      "Arbitrary values полезны как исключение, но не как замена tokens.",
    ],
    "«Я начинаю не с pixel values, а с layout constraints: что фиксировано, что растёт, что переносится. Затем проверяю content extremes, keyboard focus и reduced motion».",
    "Расчёт box model",
    "Измените ширину, padding и border.",
    `function borderBox({width,padding,border,boxSizing}) {
  return boxSizing === 'border-box' ? width : width + padding * 2 + border * 2;
}
console.log(borderBox({width:200,padding:16,border:2,boxSizing:'content-box'}));
console.log(borderBox({width:200,padding:16,border:2,boxSizing:'border-box'}));`,
    "236\n200",
  ),
  redux: l(
    "Redux Toolkit стандартизирует предсказуемый unidirectional data flow для сложного разделяемого client state и предоставляет инструменты для reducers, async logic и server cache.",
    "UI dispatch-ит plain action, middleware может выполнить orchestration, reducer чисто вычисляет следующий state, selectors формируют view model, подписчики получают обновление. Immer разрешает mutation-like syntax внутри reducer.",
    [
      "Определить, действительно ли state глобальный и клиентский.",
      "Разделить slices по domain ownership.",
      "Нормализовать повторяющиеся entities.",
      "Выносить вычисления в memoized selectors.",
      "Для server state предпочитать RTK Query, а не ручной loading/cache.",
    ],
    [
      "Сложные workflows и shared client state.",
      "Audit/debug через DevTools и action history.",
      "Приложения с едиными conventions для многих команд.",
    ],
    [
      "Form input и remote cache не нужно автоматически складывать в slice.",
      "Reducer не выполняет network/side effects.",
      "Слишком широкий selector вызывает лишние renders.",
    ],
    "«Redux выбираю, когда ценность предсказуемого протокола и tooling выше стоимости ceremony. Server state отделяю в RTK Query, client workflow — в slices».",
    "Reducer без мутации входа",
    "Добавление товара возвращает новую структуру.",
    `const before = [{ id:'a', quantity:1 }];
const after = before.map(x => x.id === 'a' ? {...x, quantity:x.quantity+1} : x);
console.log(before[0].quantity);
console.log(after[0].quantity);
console.log(before === after);`,
    "1\n2\nfalse",
  ),
  query: l(
    "TanStack Query управляет жизненным циклом server state: загрузкой, кешем, свежестью, повторными запросами, mutations и optimistic UX.",
    "Query key — identity данных, queryFn — способ получения, staleTime — политика свежести, gcTime — срок жизни неактивного cache. Server остаётся authority, а cache — локальная проекция.",
    [
      "Включить все параметры запроса в query key.",
      "Выбрать staleTime из бизнес-допуска, а не случайного числа.",
      "Обрабатывать loading/error/empty/partial состояния.",
      "После mutation выбрать direct update, invalidate или optimistic update.",
      "Для optimistic update определить rollback и конфликт.",
    ],
    [
      "Каталоги, кабинеты и dashboards с повторным использованием API data.",
      "Prefetch перед navigation.",
      "Pagination/infinite queries и background refresh.",
    ],
    [
      "Это не замена client workflow state.",
      "Бесконечный staleTime может скрыть изменения.",
      "Invalidate всего cache создаёт лишнюю нагрузку.",
    ],
    "«Query key описывает данные, staleTime — допустимую несвежесть. Mutation policy выбираю по consistency: invalidate для простоты, direct update при полном response, optimistic — только с rollback».",
    "Cache freshness",
    "Симуляция fresh/stale решения.",
    `function status(updatedAt, staleTime, now) {
  return now - updatedAt < staleTime ? 'fresh' : 'stale';
}
console.log(status(1000, 60000, 30000));
console.log(status(1000, 60000, 70000));`,
    "fresh\nstale",
  ),
  next: l(
    "Next.js соединяет React с routing, server rendering, streaming, caching и deployment conventions. Главная тема — осознанная граница server/client.",
    "Server Component выполняется на сервере и может читать данные без отправки своего component code. Client boundary начинается с use client и несёт JavaScript/hydration cost. Route segments образуют дерево layouts и boundaries.",
    [
      "По умолчанию оставлять component серверным.",
      "Выделять маленькие interactive client islands.",
      "Определять caching/revalidation по свежести данных.",
      "Размещать loading/error boundaries рядом с latency/failure domain.",
      "Проверять authorization внутри server mutation/action.",
    ],
    [
      "SEO/public routes и server data fetching.",
      "Streaming больших страниц.",
      "Full-stack React с route conventions.",
    ],
    [
      "Скрытая серверная функция всё равно требует auth.",
      "Hydration mismatch сигнализирует о nondeterministic output.",
      "Не любой fetch должен кешироваться одинаково.",
    ],
    "«Сначала выбираю rendering per route, затем минимизирую client boundary. Явно фиксирую freshness policy, failure boundaries и operational cost».",
    "Server/client payload",
    "Симуляция показывает пользу передачи минимальных serializable props.",
    `const databaseUser = {id:'u1',name:'Ada',passwordHash:'secret',roles:['admin']};
const clientProps = {id:databaseUser.id,name:databaseUser.name};
console.log(JSON.stringify(clientProps));`,
    '{"id":"u1","name":"Ada"}',
  ),
  forms: l(
    "React Hook Form уменьшает стоимость больших форм и организует регистрацию полей, validation, errors, dirty/touched state и submission. Runtime schema отделяет доверенные данные от ввода.",
    "Нативные inputs могут хранить текущее значение внутри DOM, а form controller подписывает только нужные части. Resolver превращает schema issues в field errors. Server всё равно повторяет validation.",
    [
      "Задать полные defaultValues.",
      "Зарегистрировать semantic fields и labels.",
      "Валидировать client-side для UX и server-side для authority.",
      "Связать error через aria-describedby.",
      "После ошибки сфокусировать первое invalid field; после success обновить baseline reset.",
    ],
    [
      "Регистрационные, checkout и сложные B2B-формы.",
      "Динамические field arrays.",
      "Интеграция с Zod и server errors.",
    ],
    [
      "Controlled third-party inputs требуют Controller.",
      "Index нельзя использовать как устойчивый key field array.",
      "Async validation нуждается в debounce/cancellation.",
    ],
    "«Client validation ускоряет обратную связь, server validation обеспечивает корректность. Я проектирую error mapping, focus management, dirty semantics и retry».",
    "Валидация формы",
    "Измените данные и посмотрите field errors.",
    `function validate(v) {
  const errors = {};
  if (!v.email.includes('@')) errors.email = 'Некорректный email';
  if (v.password.length < 8) errors.password = 'Минимум 8 символов';
  return errors;
}
console.log(JSON.stringify(validate({email:'user',password:'123'})));`,
    '{"email":"Некорректный email","password":"Минимум 8 символов"}',
  ),
  testing: l(
    "Vitest и Testing Library помогают проверять поведение на правильном уровне: чистую логику unit-тестами, интеграцию UI — через доступные queries, внешнюю сеть — на boundary.",
    "Хороший тест строится как Arrange → Act → Assert и наблюдает public behavior. Чем теснее тест связан с implementation details, тем чаще он ломается без регрессии продукта.",
    [
      "Определить риск и самый дешёвый уровень проверки.",
      "Создать реалистичное начальное состояние.",
      "Выполнить действие как пользователь.",
      "Проверить observable outcome.",
      "Стабилизировать network/time и расследовать flaky, а не просто retry.",
    ],
    [
      "Domain rules и reducers.",
      "Component integration с router/query/providers.",
      "Контрактное поведение frontend при API responses.",
    ],
    [
      "Coverage не измеряет качество assertions.",
      "Snapshot большого дерева плохо ревьюится.",
      "Мок каждого hook скрывает реальные интеграционные проблемы.",
    ],
    "«Я строю портфель тестов по риску: много быстрых unit, integration на critical component behavior, немного E2E на ключевые journeys. Метрика — предотвращённый риск и стабильность».",
    "Мини test runner",
    "Пример показывает структуру проверки.",
    `function expectEqual(actual, expected, name) {
  console.log((Object.is(actual,expected) ? 'PASS ' : 'FAIL ') + name);
}
const total = items => items.reduce((s,x)=>s+x.price*x.qty,0);
expectEqual(total([{price:10,qty:2},{price:5,qty:1}]),25,'cart total');`,
    "PASS cart total",
  ),
  playwright: l(
    "Playwright запускает реальные browser contexts и проверяет critical journeys через устойчивые locators, auto-waiting, network control и traces.",
    "Каждый test изолирован BrowserContext. Locator — повторно разрешаемый запрос к элементу, web-first assertion ждёт условие, trace сохраняет временную шкалу DOM/network/actions.",
    [
      "Создать независимые test data.",
      "Использовать getByRole/getByLabel.",
      "Не применять sleeps; ждать пользовательский outcome.",
      "Сохранять trace/screenshot/video на failure.",
      "Параллелить только изолированные сценарии.",
    ],
    [
      "Checkout, авторизация и критичные workflows.",
      "Cross-browser regression.",
      "Visual checks компонентов/страниц.",
    ],
    [
      "E2E медленнее и дороже integration tests.",
      "Shared mutable account создаёт flaky.",
      "Page Object не должен скрывать бизнес-смысл assertions.",
    ],
    "«E2E оставляю на critical journeys. Устойчивость строю через isolation, semantic locators, controlled data и trace-driven debugging, а не retries».",
    "Auto-waiting как polling",
    "Симуляция повторяет проверку до появления состояния.",
    `let attempts = 0;
function poll(check, max) {
  while (attempts++ < max) if (check()) return 'visible after ' + attempts;
  return 'timeout';
}
console.log(poll(() => attempts >= 3, 10));`,
    "visible after 4",
  ),
  build: l(
    "Vite/Webpack преобразуют module graph в оптимизированные assets, а npm управляет dependency graph. Lead должен понимать startup, splitting, caching, reproducibility и supply-chain risk.",
    "Static ESM imports позволяют анализировать graph и tree shaking. Dynamic import создаёт async boundary. Lockfile фиксирует resolved graph, package ranges описывают допустимые обновления.",
    [
      "Измерить initial JS и execution cost.",
      "Делить bundle по route/rare heavy feature.",
      "Фиксировать lockfile и использовать npm ci.",
      "Проверять package provenance, permissions и lifecycle scripts.",
      "Автоматизировать dependency updates с CI.",
    ],
    [
      "Приложения любого масштаба.",
      "Library packaging и peer dependencies.",
      "Monorepo caching и CI optimization.",
    ],
    [
      "Слишком много chunks увеличивает overhead.",
      "Tree shaking зависит от ESM/side effects.",
      "Большое число downloads не гарантирует безопасность package.",
    ],
    "«Build pipeline рассматриваю как product platform: быстрый feedback локально, воспроизводимость в CI, budgets в production и безопасная цепочка зависимостей».",
    "Module graph",
    "Топологический порядок зависимостей.",
    `const graph={app:['ui','data'],ui:['tokens'],data:[],tokens:[]};
const seen=new Set(),order=[];
function visit(n){if(seen.has(n))return;seen.add(n);graph[n].forEach(visit);order.push(n)}
visit('app'); console.log(order.join(' → '));`,
    "tokens → ui → data → app",
  ),
  security: l(
    "Frontend работает в недоверенной среде: пользователь контролирует браузер, а injected code получает origin privileges. Безопасность строится слоями — safe rendering, CSP, credential policy, backend authorization и supply-chain controls.",
    "Origin ограничивает доступ между сайтами. XSS выполняет код внутри доверенного origin, CSRF использует автоматическую отправку credential, CORS управляет чтением response браузером, но не заменяет auth.",
    [
      "Определить assets, actors и trust boundaries.",
      "Валидировать/encode данные в нужном контексте.",
      "Не хранить secrets в client bundle.",
      "Использовать HttpOnly/Secure/SameSite и CSRF protection по модели auth.",
      "Проверять permission на backend для каждого action.",
    ],
    [
      "Rich text и пользовательский контент.",
      "Auth/session flows.",
      "Third-party scripts и npm dependencies.",
    ],
    [
      "Sanitization должна соответствовать HTML context.",
      "CSP — дополнительный слой, не единственная защита.",
      "Скрытие UI не является authorization.",
    ],
    "«Я начинаю с trust boundaries и threat model. Client — недоверенный, поэтому authorization всегда server-side; XSS снижаю safe rendering/sanitization/CSP, credentials защищаю cookie policy и CSRF controls».",
    "Разрешения как UX",
    "Показывает wildcard permission; backend должен повторить check.",
    `function can(list, permission) {
  const scope=permission.split(':')[0];
  return list.includes(permission)||list.includes(scope+':*');
}
console.log(can(['article:*'],'article:publish'));
console.log(can(['article:read'],'article:publish'));`,
    "true\nfalse",
  ),
  perf: l(
    "Web Performance — пользовательское качество, а не единственный Lighthouse score. Нужны лабораторная диагностика, RUM distributions и budgets, связывающие скорость с продуктовым сценарием.",
    "Стоимость складывается из network, server response, parse/compile/execute JavaScript, rendering и interaction work. LCP описывает загрузку, INP — responsiveness, CLS — visual stability.",
    [
      "Выбрать user journey и baseline p75/p95.",
      "Найти bottleneck инструментом, а не догадкой.",
      "Применить минимальное изменение.",
      "Сравнить реальные сегменты до/после.",
      "Добавить budget/alert против регрессии.",
    ],
    [
      "Каталоги, checkout и data-heavy UI.",
      "Bundle/runtime optimization.",
      "Image/font/cache strategy.",
    ],
    [
      "Среднее скрывает медленный хвост.",
      "Memoization без profiling может ухудшить код.",
      "Virtualization имеет accessibility/measurement tradeoffs.",
    ],
    "«Работаю циклом measure → diagnose → change → verify → guardrail. Показываю p75/p95 и продуктовый эффект, а не только локальный Lighthouse».",
    "Percentile",
    "Вычисление p75 небольшого набора latency.",
    `const values=[80,90,100,110,120,180,240,900].sort((a,b)=>a-b);
const p=.75;
const index=Math.ceil(p*values.length)-1;
console.log(values[index]+' ms');`,
    "180 ms",
  ),
  zustand: l(
    "Zustand предоставляет маленький внешний store с hook-based selectors. Он полезен для разделяемого client state, когда полноценный Redux protocol не нужен.",
    "Store существует вне React; selector определяет snapshot подписки. Компонент обновляется, когда выбранное значение изменилось по equality policy. Actions инкапсулируют переходы.",
    [
      "Разделить server state и client state.",
      "Создать небольшой store вокруг domain/lifecycle.",
      "Подписывать компоненты узкими selectors.",
      "Версионировать persisted state и migrations.",
      "Использовать transient subscriptions для частых non-UI updates.",
    ],
    [
      "Координация widgets, canvas/editor state, lightweight workflows.",
      "Множественные store instances.",
      "Persisted preferences.",
    ],
    [
      "Выбор всего store вызывает широкие renders.",
      "Persist нельзя бездумно применять к чувствительным данным.",
      "Async actions не превращают Zustand в server cache.",
    ],
    "«Zustand выбираю для компактного shared client state. Главный контроль — store boundary, selector granularity, persistence migration и отделение remote cache».",
    "Selector update",
    "Симуляция показывает, что подписчик count не зависит от theme.",
    `let state={count:0,theme:'dark'};
let selected=state.count;
function set(next){state={...state,...next};const value=state.count;if(value!==selected){selected=value;console.log('count render:',value)}}
set({theme:'light'}); set({count:1});`,
    "count render: 1",
  ),
  router: l(
    "React Router моделирует URL и navigation как состояние приложения. Data APIs позволяют привязать loading, mutation, error и revalidation к route boundary.",
    "Route tree задаёт layout nesting. Loader получает данные до render, action обрабатывает mutation, navigation state описывает pending transition, search params делают представление shareable.",
    [
      "Определить route tree и ownership данных.",
      "Вынести shareable filters в URL.",
      "Разместить loader/action/error boundary рядом с route.",
      "Lazy-load редкие ветки.",
      "Настроить revalidation после mutation.",
    ],
    [
      "Кабинеты, nested layouts и data-driven navigation.",
      "Progressive enhancement через route forms.",
      "Deep links и восстановление состояния.",
    ],
    [
      "Не всё UI state принадлежит URL.",
      "Loader требует продуманной cache strategy.",
      "Redirect и return URL нужно валидировать.",
    ],
    "«URL — часть state model. Shareable/navigation state храню в params, route data — в loaders/query cache, ephemeral interaction — локально».",
    "Search params",
    "Стабильная сериализация фильтров.",
    `const filters={status:'open',page:2,q:''};
const p=new URLSearchParams();
Object.keys(filters).sort().forEach(k=>{if(filters[k]!==''&&filters[k]!=null)p.set(k,String(filters[k]))});
console.log('?'+p.toString());`,
    "?page=2&status=open",
  ),
  zod: l(
    "Zod описывает runtime schema и превращает недоверенный input в проверенное значение. Он дополняет TypeScript там, где статические типы уже не существуют: JSON, URL, storage и forms.",
    "Schema выполняет parse runtime. Успех создаёт trusted value и inferred static type, failure — структурированные issues с path/code/message. Transform/refine добавляют нормализацию и domain rules.",
    [
      "Определить schema на trust boundary.",
      "Парсить unknown, а не делать assertion.",
      "Разделять input/output при transform.",
      "Переводить issues в domain/field errors.",
      "Не раскрывать внутренние raw errors пользователю.",
    ],
    [
      "API clients, environment config, forms и persisted data.",
      "Contract tests и generated schemas.",
      "Migration старых данных.",
    ],
    [
      "Coercion может неожиданно трактовать значения.",
      "Одна schema не обязана подходить create/read/update.",
      "Сложный refine должен оставаться понятным и тестируемым.",
    ],
    "«На внешней границе данные unknown. Schema валидирует структуру и доменные ограничения, после чего внутренняя система получает trusted type».",
    "Runtime parser",
    "Мини-схема проверяет и очищает объект.",
    `function parseUser(v){
  if(!v||typeof v.id!=='string'||typeof v.email!=='string'||!v.email.includes('@')) throw Error('Invalid user');
  return {id:v.id,email:v.email.toLowerCase()};
}
console.log(JSON.stringify(parseUser({id:'1',email:'ADA@EXAMPLE.RU',admin:true})));`,
    '{"id":"1","email":"ada@example.ru"}',
  ),
  storybook: l(
    "Storybook превращает компоненты и их состояния в обозримый каталог, поддерживая isolated development, документацию, interaction/a11y/visual checks и collaboration с дизайном.",
    "Story — сериализуемый пример состояния. Args управляют inputs, decorators добавляют context, play function воспроизводит interaction, test addons проверяют output.",
    [
      "Зафиксировать ключевые states и edge cases.",
      "Добавить realistic args и providers.",
      "Проверить keyboard/a11y и interaction.",
      "Запустить visual regression в CI.",
      "Документировать migration/deprecation и contribution path.",
    ],
    [
      "Design systems и shared components.",
      "Review UI states без запуска продукта.",
      "Visual regression и component contracts.",
    ],
    [
      "Story не заменяет интеграцию продукта.",
      "Автоматический a11y scan не покрывает всё.",
      "Слишком искусственные данные скрывают реальные layout проблемы.",
    ],
    "«Storybook рассматриваю как интерфейс продукта design system: stories — контракты состояний, tests — quality gates, adoption и feedback — метрики успеха».",
    "Args matrix",
    "Генерация набора состояний компонента.",
    `const variants=['primary','danger'];
const states=['default','disabled','loading'];
const stories=variants.flatMap(variant=>states.map(state=>({variant,state})));
console.log(stories.length);
console.log(stories.map(x=>x.variant+'/'+x.state).join(', '));`,
    "6\nprimary/default, primary/disabled, primary/loading, danger/default, danger/disabled, danger/loading",
  ),
  tailwind: l(
    "Tailwind CSS предоставляет ограниченный utility vocabulary поверх design tokens. Он ускоряет styling рядом с markup, но требует дисциплины variants, reusable component APIs и статически обнаружимых classes.",
    "Scanner находит class tokens в source и генерирует нужный CSS. Theme задаёт scale, variants кодируют media/state context, preflight создаёт base reset. Runtime-склейка неизвестных class names может не попасть в output.",
    [
      "Задать tokens и base styles.",
      "Собрать компонент из статических utilities.",
      "Описать variants явной map/cva.",
      "Проверить responsive, focus-visible и dark mode.",
      "Выносить повторяемую семантику в component, а не случайный @apply.",
    ],
    [
      "Product UI и design systems.",
      "Быстрое responsive styling.",
      "Co-located component variants.",
    ],
    [
      "Arbitrary values могут разрушить consistency.",
      "Динамические строки classes опасны для scanning.",
      "Markup становится шумным без component boundaries.",
    ],
    "«Tailwind — не отказ от архитектуры CSS, а constrained vocabulary. Я управляю tokens, variants и component API, избегая runtime-generated classes».",
    "Карта вариантов",
    "Явные строки сохраняются в source и доступны scanner.",
    `const variants={
  primary:'bg-emerald-500 text-white',
  danger:'bg-rose-500 text-white',
  ghost:'bg-transparent text-slate-200'
};
console.log(variants.danger);`,
    "bg-rose-500 text-white",
  ),
  graphql: l(
    "GraphQL предоставляет типизированный graph contract и позволяет клиенту выбирать поля. Производительность и consistency не появляются автоматически: нужны resolver design, batching, pagination и cache policy.",
    "Operation проходит parsing/validation, execution вызывает resolvers по полям. Normalized client cache идентифицирует entities, fragments задают selection sets, mutations должны обновлять entity и membership списков.",
    [
      "Проектировать schema от domain capabilities.",
      "Предотвращать N+1 batching/DataLoader.",
      "Выбирать cursor pagination для изменяемых списков.",
      "Обрабатывать partial data + field errors.",
      "Удалять поля через deprecation и usage analysis.",
    ],
    [
      "Сложные domain graphs и несколько frontend consumers.",
      "Typed code generation.",
      "Фрагменты и normalized cache.",
    ],
    [
      "Overfetch может смениться сложностью resolver graph.",
      "Authorization обязана проверяться на каждом field/operation boundary.",
      "Mutation response не всегда автоматически обновляет список.",
    ],
    "«GraphQL — contract и execution model, не гарантия скорости. Я обсуждаю N+1, cache identity, pagination, partial errors, schema evolution и operation cost».",
    "Normalized cache",
    "Entity обновляется один раз и читается разными views.",
    `const cache=new Map([['User:1',{id:'1',name:'Ada'}]]);
const incoming={id:'1',name:'Ada Lovelace'};
cache.set('User:'+incoming.id,{...cache.get('User:1'),...incoming});
console.log(cache.get('User:1').name);`,
    "Ada Lovelace",
  ),
  lead: l(
    "Lead Frontend управляет не только кодом, а системой: technical strategy, architecture governance, platform, delivery flow, quality, people growth и коммуникация с бизнесом.",
    "Результат Lead — более качественные решения, принятые многими людьми без его постоянного участия. Стратегия задаёт outcomes и bets, platform снижает повторяемую стоимость, RFC/ADR распределяют ownership, metrics дают обратную связь.",
    [
      "Связать business goals с engineering constraints.",
      "Собрать baseline и выбрать несколько measurable bets.",
      "Декомпозировать roadmap на reversible milestones.",
      "Назначить owners и decision process.",
      "Измерять flow, quality, user outcomes и DX; прекращать ставки без эффекта.",
    ],
    [
      "Масштабирование нескольких команд.",
      "Миграции и platform initiatives.",
      "Инциденты, hiring, mentoring и succession.",
    ],
    [
      "Lead не должен стать approval bottleneck.",
      "Roadmap технологий без outcomes не является стратегией.",
      "Метрики нельзя применять как индивидуальный рейтинг.",
    ],
    "«Я формулирую outcome, baseline, options и trade-offs; выбираю reversible path, распределяю ownership, задаю guardrails и проверяю результат системными метриками».",
    "Приоритизация рисков",
    "Простая модель делает assumptions видимыми.",
    `const risks=[
  {name:'legacy checkout',probability:.6,impact:10,frequency:5},
  {name:'old icons',probability:.9,impact:1,frequency:2}
].map(x=>({...x,score:x.probability*x.impact*x.frequency})).sort((a,b)=>b.score-a.score);
console.log(risks.map(x=>x.name+': '+x.score).join('\n'));`,
    "legacy checkout: 30\nold icons: 1.8",
  ),
};
