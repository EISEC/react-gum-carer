export type UserMaterialImage={path:string;ocr:string;source:string};
export type UserMaterial={id:string;topic:string;question:string;answer:string[];images:UserMaterialImage[];source:string};
export const userMaterials:UserMaterial[]=[
  {
    "id": "user-1",
    "topic": "js",
    "question": "Отличие ES5 и ES6",
    "answer": [
      "В ES6 было добавлено:",
      "Стрелочные функции,",
      "Деструктуризация,",
      "Классы,",
      "Let, Const,",
      "Async/Await,",
      "Promise.",
      "Стрелочная функция отличается от обычной функцией, использованием контекстом this. Стрелочная функция смотрит на вышестоящий context (this), а простоя функция имеет свой this, свой context. Также нельзя использовать new и arguments (а также нет свойства prototype).",
      "Async – функция всегда вернет промис, Await – JavaScript будет ждать пока промис справа от await не будет выполнен.",
      "Promise – это специальный объект, который содержит своё состояние. Вначале pending («ожидание»), затем – одно из: resolved («выполнено успешно») или rejected («выполнено с ошибкой»). Вызов promise.then тоже возвращает промис, так что мы можем вызвать на нём следующий .then."
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-2",
    "topic": "js",
    "question": "Var, let, const – отличие",
    "answer": [
      "Var – глобальная область видимости,",
      "Let и const – новый стандарт, имеют блочную область видимости,",
      "const – нельзя изменять (кроме полей, если объект)."
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-3",
    "topic": "js",
    "question": "Замыкание",
    "answer": [
      "Замыкание – создать одну функцию в ней создать переменную, из этой функции вернуть другую функцию и при использовании этой переменной внутри вложенной функции, переменная замкнет в себе значения из вышестоящей функции. (замыкание даёт вам доступ к Scope внешней функции из внутренней функции, работает это потому что, переменные или функции, которые были замкнуты хранятся в памяти). В JavaScript, все функции изначально являются замыканиями. То есть, они автоматически запоминают, где были созданы, с помощью скрытого свойства [[Environment]] и все они могут получить доступ к внешним переменным.",
      "Примеры замыкания: инкапсуляция переменных и функций, генератора, фабрики, обработка асинхронного кода."
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-4",
    "topic": "js",
    "question": "Хойстинг",
    "answer": [
      "Хойстинг – когда переменная объявляется через var или function, она всплывает и доступна раньше момента, когда была объявлена."
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-5",
    "topic": "js",
    "question": "Callback - (или обратный вызов).",
    "answer": [
      "Это функция, переданная в другую функцию в качестве аргумента, которая затем вызывается по завершению какого-либо действия."
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-6",
    "topic": "js",
    "question": "Анонимные функции и invoke func",
    "answer": [
      "Анонимные функции – функции без имени, чаще всего прокидываются как callback или помещаются в переменную ( () = > ).",
      "Invoke function – это функция обернутая в скобки “(func () {})”, которая сама себя вызывает. Полезно тем, что она может сразу стать асинхронной и в ней можно использовать async – await."
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-7",
    "topic": "js",
    "question": "Function expression, function declaration",
    "answer": [
      "Function expression – когда создаем переменную и пишем = function …",
      "Function declaration – обычная пропись функции (func name () …)"
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-8",
    "topic": "js",
    "question": "Map, reduce, filter",
    "answer": [
      "Map – преобразует массив одного вида в массив другого вида, применяя callback для каждого элемента массива, в отличи от forEach возвращает новый массив.",
      "Filter – по какому-то условию фильтрует массив и возвращает массив элементов для которых callback вернул true.",
      "Reduce – на каждой итерации подсчитывает какое-то промежуточное значение, применяя callback для каждого элемента массива слева-направо и возвращает результат вычислений. Кроме callback, методу можно передать «начальное значение» аргумент initialValue. Если он есть, то на первом вызове значение previousValue будет равно initialValue."
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-9",
    "topic": "react",
    "question": "Что такое React и его плюсы и минусы",
    "answer": [
      "React – Библиотека предоставляющая компонентный подход, которая решает проблему загруженности кода, разбивая его на компоненты и позволяя их переиспользовать.",
      "Плюсы:",
      "- разделение кода на мелкие составляющие.",
      "- переисользование кода.",
      "Минусы:",
      "При изменении компонента может сломаться приложение",
      "Достаточно сложная структура компонента, а также сложно заранее промоделировать полностью готовый компонент."
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-10",
    "topic": "js",
    "question": "Что такое виртуальный дом?",
    "answer": [
      "Виртуальный дом – построенное дерево элементов, дерево компонентов которые используются в приложении. (легковесная копия реального DOM дерева)",
      "При изменении состояния в каком-то из компонентов, производится сравнения старой ветки с новой веткой этого дерева, смотрит где изменились пропсы, где изменилось состояние. После накопления какого-то объема изменений, накатывает эти изменения на дерево, и на той ветке, на которой были изменения, он это ветку перерисовывает. (reconciliation) (оптимизированный метод используется для более высокоскоростной работы с отображением по формуле O(n) (быстро так работает, потому что напрямую манипулирует javaScript объектами), а не O^3(n), как было ранее с jQuery)."
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-11",
    "topic": "react",
    "question": "React Hooks",
    "answer": [
      "Хуки – это функции для функциональных компонентов, предоставляющие функциональность классовых компонентов",
      "useState – для управления состоянием (setState) (синхронный, макротаска, хотя обновление состояния проихсодит асинхронно (Batching))",
      "useEffect – для управления жизненным циклом компонента (обновление, монтирование, …, Асинхронный)",
      "useLayoutEffect – Аналогичен useEffect, но вызывается синхронно сразу после всех изменений DOM и перед отрисовкой на экране. Полезен для измерений DOM-элементов или их синхронного изменения. (Синхронный)",
      "useMemo - это хук, который сохраняет результат вызова функции (первый аргумент) и пересчитывает его только при изменении зависимостей (второй аргумент). useMemo возвращает результат вызова первого аргумента. (Также есть просто функция memo() - возвращает мемоизированный функциональный компонент, переданный в качестве аргумента. (Синхронный)",
      "useCallback - получает на функцию и массив аргументов, и возвращает одну и туже функцию, до тех пор, пока аргументы не изменились. useMemo отличается тем, что он возвращает не саму функцию, а результат её выполнения. (сохраняет функцию как ссылку на один и тот же элемент, Синхронный)",
      "useContext – глобальное хранилище в которое можно что-то закинуть или что-то вытащить (предварительность обернуть все в Provider, Синхронный).",
      "useRef – используется когда необходим доступ к DOM элементу (ref на DOM элемент), а также когда помещается значение в поле current и при изменении которого перерисовка не важна. То есть если поместить значение в ref перерисовки не будет. (удобно для timeout, а также когда нужно вытащить какое-то значение между перерисовками, Синхронный)",
      "Мемоизация – это кэширование. Когда результат каких-то вычислений сохраняется, чтобы в будущем не проводить те же вычисления."
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-12",
    "topic": "js",
    "question": "Важно!",
    "answer": [
      "При использовании хуков, единственный классовый компонент который нужен это ErrorBoundary.",
      "В рендере нельзя менять состояние (useState) или что-то тяжеловесное.",
      "Все запросы к серверу лучше всего писать в useEffect (или componentDidMount)."
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-13",
    "topic": "react",
    "question": "Для чего в useEffect внутри callback пишут возвратную функцию?",
    "answer": [
      "Второй аргумент useEffect позволяет запускать побочные эффекты при монтировании и обновлении компонента. Запускаются побочные эффекты тогда, когда компонент размонтирован.",
      "Для удаления таких эффектов используется функция очистки, которая позволяет нам остановить побочные эффекты непосредственно перед размонтированием компонента. Это необходимо для того, чтобы очищать промежуточные данные, которые были созданы этими самыми эффектами (например, подписку)."
    ],
    "images": [
      {
        "path": "/imported-images/js-ts-react-001.png",
        "ocr": "useEffect(() => {\nconst subscription = props.source.subscribe();\nreturn () => {\n// Очистить подписку\nsubscription. unsubscribe();\n3;\nр;",
        "source": "ВопросыJS+TS+REACT.docx"
      }
    ],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-14",
    "topic": "react",
    "question": "useContext",
    "answer": [
      "Пример 1"
    ],
    "images": [
      {
        "path": "/imported-images/js-ts-react-002.png",
        "ocr": "import {createContext, useContext} from \"react\";\nconst MyContext = createContext(\"without provider\");\nconst External = () => {\nreturn (\n<MyContext.Provider value=\"Hello, 1 am External”>\n<Intermediate />\n</MyContext . Provider >\n);\n};\nconst Intermediate = () => {\nreturn <Internal />;\n};\nconst Internal = () => {\nconst context = useContext(MyContext) ;\nreturn `Т am Internal component. I have got the message from External: “${ Context)\" ;\n};\nconst App = () => {\nreturn <External />;\n3\nexport default App;",
        "source": "ВопросыJS+TS+REACT.docx"
      }
    ],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-15",
    "topic": "react",
    "question": "UseCallback + react.memo",
    "answer": [
      "Пример 1"
    ],
    "images": [
      {
        "path": "/imported-images/js-ts-react-003.png",
        "ocr": "import { memo } from \"react\";\nconst Parent = () => {\nconst [parent, setParent] = useState(0) ;\nconst [childl, setChildl] = useState(0) ;\nconst [child2, setChild2] = useState(0) ;\nconst updateParent = () => {\nsetParent (Math. floor(Math.random() * 100) + 1);\nу;\nconst updateChildl = useCallback(() => {\nsetChildl(Math. floor (Math.random() * 100) + 1);\n}, [child1]);\nconst updateChild2 = useCallback(() => {\nsetChild2 (Math. floor (Math.random() * 100) + 1);\n}, [child2]);\nconsole. log(\"Parent rerendered\") ;\nreturn (\n<>\n<p>Parent - {parent}</p>\n<button onClick={updateParent}>Update Parent</button>\n<Childl value={child1} updateValue={updateChild1} />\n<Child2 value={child2} updateValue={updateChild2} />\n</>\n);\n}5\nconst Childl = memo(({ value, updateValue }) => {\nconsole. log(\"Child 1 rerendered\") ;\nreturn (\n<>\n<p>Child 1- {value}</p>\n<button onClick={updateValue}>Update Child 1</button>\n</>\n);\nРЭ;",
        "source": "ВопросыJS+TS+REACT.docx"
      }
    ],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-16",
    "topic": "js",
    "question": "setState для timer / true => false",
    "answer": [],
    "images": [
      {
        "path": "/imported-images/js-ts-react-004.png",
        "ocr": "state = {\ndone: false,\nimportant: false\nI\nonLabelClick = () = {\nthis.setState(({done}) => {\nreturn {\ndone: !done\nIi\ni);\n};",
        "source": "ВопросыJS+TS+REACT.docx"
      }
    ],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-17",
    "topic": "js",
    "question": "Жизненный цикл компонента",
    "answer": [
      "Компонент имеет свой жизненный цикл:",
      "Фаза монтирования,",
      "Фаза обновления,",
      "Фаза демонтирования.",
      "(У классового компонента это, componentDidMount, componentDidUpdate, componentWillUnmount).",
      "Также есть componentShouldUpdate которая позволяет на фазе обновления не вызывать рендер."
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-18",
    "topic": "react",
    "question": "Что такое Redux?",
    "answer": [
      "Redux – это state manager, который решает проблему props drilling, библиотека управления состоянием, глобальное хранилище.",
      "В него входит глобальный store (store – это объединение, которое хранит в себе все то, что есть в redux),",
      "корневой reducer, который разбивается на опр. количество под reducer’ов. (reducer – это функция которая принимает в себя state, а также action, которая изменяет как-то state в зависимости от action),",
      "а также action – это объект, какого-то типа.",
      "Для изменения state используется функция dispatch, которая прокидывает action в опр. reducer.",
      "actionCreator – функция которая возвращает объект – action, с заданным типом.",
      "Запросы к backend’у лучше всего делать в async action."
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-19",
    "topic": "react",
    "question": "Чем MobX лучше, чем Redux?",
    "answer": [
      "MobX – проще, в нём нет reducer, dispatch, а также кода меньше. MobX предоставляет наследование в привычном понимании ОПП. Создаваемые store можно наследовать друг от друга и переиспользовать функциональность. MobX – сложно дебажить, потому что нет action, который можно отследить, не увидеть как изменился state. Много весит. (тот же Redux весит 2-4Кб)"
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-20",
    "topic": "web",
    "question": "Всплытие и погружение",
    "answer": [
      "Всплытие – когда на элементе происходит событие, обработчики сначала срабатывают на нём, потом на его родителе, затем выше и так далее, вверх по цепочке предков.",
      "Погружение (иногда его называют «перехват»). Оно очень редко используется в реальном коде, однако тоже может быть полезено.",
      "Стандарт DOM Events описывает 3 фазы прохода события:",
      "Фаза погружения (capturing phase) – событие сначала идёт сверху вниз.",
      "Фаза цели (target phase) – событие достигло целевого(исходного) элемента.",
      "Фаза всплытия (bubbling stage) – событие начинает всплывать."
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-21",
    "topic": "js",
    "question": "Прекращение всплытия",
    "answer": [
      "Любой промежуточный обработчик может решить, что событие полностью обработано, и остановить всплытие. Для этого нужно вызвать метод event.stopPropagation(). (Используется когда, например родитель может перехватывать наше событие onClick на дочернем компоненте и срабатывать вместе с ним)"
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-22",
    "topic": "js",
    "question": "Типы данных",
    "answer": [
      "Примитивные:",
      "Числовой тип данных (number)",
      "Тип BigInt был добавлен в JavaScript, чтобы дать возможность работать с целыми числами произвольной длины (для объявления в конец числа необходимо добавить n, (123n)).",
      "Строка (string) (Нет отдельного типа данных для одного символа)",
      "Булевой (логический) тип",
      "Значение «null» Это просто специальное значение, которое представляет собой «ничего», «пусто» или «значение неизвестно».",
      "Значение «undefined» «значение не было присвоено».",
      "Остальные:",
      "Объекты (func, arr[], {})",
      "symbol для уникальных идентификаторов в объекте",
      "typeof вовращает тип аргумента (typeof 0 – number)"
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-23",
    "topic": "js",
    "question": "Apply, Bind, Call",
    "answer": [
      "Bind – создаёт новую функцию, которая при вызове устанавливает в качестве контекста выполнения this предоставленное значение.",
      "Apply – вызывает функцию с указанным контекстом this и дополнительными аргументами (в виде массива).",
      "Call – вызывает функцию с указанным контекстом this и дополнительными аргументами (необходимо, чтобы передавались по одному)."
    ],
    "images": [
      {
        "path": "/imported-images/js-ts-react-005.png",
        "ocr": "this.x = 9;\nvar module = {\nx: 81,\ngetX: function() { return this.x; }\n}3\nmodule.getX(); // 81\nvar getX = module. рейх;\ngetX(); // 9, поскольку в этом случае this ссылается на глобальный объект\n// создаём новую функцию с this, привязанным к module\nмаг boundGetX = getX.bind(module) ;\nboundGetX(); // 81",
        "source": "ВопросыJS+TS+REACT.docx"
      }
    ],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-24",
    "topic": "js",
    "question": "Что возвращает console.log?",
    "answer": [
      "Console.log всегда возвращает undefined."
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-25",
    "topic": "react",
    "question": "Как работает JSX?",
    "answer": [
      "После компиляции каждое JSX-выражение становится обычным вызовом JavaScript-функции, результат которого — объект JavaScript."
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-26",
    "topic": "js",
    "question": "Что вернет код? (Promises)",
    "answer": [
      "Promise.resolve(77)",
      ".then(e => console.log(e))",
      ".then(e => Promise.resolve(e))",
      ".then(console.log)",
      "(77, Undefined)",
      "Promise.resolve(77)",
      ".then(e => console.log(e))",
      ".then(e => Promise.resolve(e))",
      ".then(console.log)",
      ".then(() => Promise.reject())",
      ".catch(() => 12)",
      ".then(console.log)",
      "(77, undefined, 12)"
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-27",
    "topic": "js",
    "question": "Каррирование",
    "answer": [
      "Каррирование – это трансформация функций таким образом, чтобы они принимали аргументы не как f(a, b, c), а как f(a)(b)(c)."
    ],
    "images": [
      {
        "path": "/imported-images/js-ts-react-006.png",
        "ocr": "1\n2\n3\n4\n5\n6\n7\n8\n9 // использование\n10 function sum(a, b) {\n11 return a + b;\n12 }\n13\n14 let curriedSum = curry(sum);\n15\n16 alert( curriedSum(1)(2) ); // 3",
        "source": "ВопросыJS+TS+REACT.docx"
      }
    ],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-28",
    "topic": "react",
    "question": "Что такое Key, зачем исп. и где можно не использовать?",
    "answer": [
      "Key - уникальный ключ элемента, который отделяет его внутри DOM от элементов одного уровня. А также помогает совершать более простые вычисления по поиску измененного элемента в DOM дереве.",
      "Использование:",
      "Если элементы мапятся через какую-то функцию из массива или что-то похожее. Пример: Таблица, список, селект. В других случая можно не использовать."
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-29",
    "topic": "js",
    "question": "Promise.All, AllSettled, Race, Any",
    "answer": [
      "Promise.all() принимает аргументом массив из промисов и выполняет их параллельно, ожидая завершения каждого из них. Если ловится где-то ошибка, Promise.All вернет ошибку промиса, где она возникла, иначе будет возращен массив из результатов выполнения промисов.",
      "Promise.allSettled() принимает итерируемую коллекцию промисов, чаще всего — массив. После метод возвращает новый промис, который выполнится, когда выполнятся все переданные промисы. Полученный промис содержит массив результатов выполнения всех переданных промисов, сохраняя порядок оригинального массива, но не порядок выполнения.",
      "Promise.race() также принимает итерируемую коллекцию промисов, возвращает новый промис, который завершится, когда будет получен первый результат или ошибка от переданных промисов. Результаты или ошибки остальных промисов будут проигнорированы..",
      "Promise.any() работает также, как и .race(), но ожидает выполнения первого промиса БЕЗ ОШИБКИ, то есть только успешно выполненный промис."
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-30",
    "topic": "js",
    "question": "Math.max in Array",
    "answer": [
      "Пример 1",
      "Пример 2",
      "Пример 3"
    ],
    "images": [
      {
        "path": "/imported-images/js-ts-react-007.png",
        "ocr": "const arr = [1, 2, 3];\nMath.max.apply(Math, arr)",
        "source": "ВопросыJS+TS+REACT.docx"
      },
      {
        "path": "/imported-images/js-ts-react-008.png",
        "ocr": "const arri = [1, 2, 3];\nconst arr2 = [4, 7, 1];\nconst res = Math.max(...arrl1, ...arr2);\nconsole. log(res);",
        "source": "ВопросыJS+TS+REACT.docx"
      },
      {
        "path": "/imported-images/js-ts-react-009.png",
        "ocr": "const arr = [1, 2, 3];\nconst res = Math.max(... arr);\nconsole. log(res)j;",
        "source": "ВопросыJS+TS+REACT.docx"
      }
    ],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-31",
    "topic": "js",
    "question": "Classes",
    "answer": [],
    "images": [
      {
        "path": "/imported-images/js-ts-react-010.png",
        "ocr": "= (a\nЕй\nfunction Animal(name, voice) {\nthis.name = name;\nthis.voice = voice;\n}\nAnimal.prototype.say = function() {\nconsole.log(this.name, ‘goes', this.voice);\n1\nconst dog = new Animal('Dog', ‘woof');\nconst са} = new Animal('Cat', ‘meow');\ndog.say();\ncat.say();",
        "source": "ВопросыJS+TS+REACT.docx"
      },
      {
        "path": "/imported-images/js-ts-react-011.png",
        "ocr": "| class Animal {\nconstructor(name, voice) {\nthis.name = name;\nthis.voice = voice;\n}\nsay() {\nconsole.log(this.name, ‘goes', this.voice);\n}\n}\nclass Bird extends Animal { !\nconstructor(name, voice, canFly) {\nsuper(name, voice);\nthis.canFly = canFly;\n}\n}\nconst duck = new Bird('Duck', ‘quack', true);\nduck.say();",
        "source": "ВопросыJS+TS+REACT.docx"
      },
      {
        "path": "/imported-images/js-ts-react-012.png",
        "ocr": "=\nconst animal = {\nsay: function() {\nconsole.log(this.name, ‘goes', this.voice);\n}\n|\n// const dog = {\n// name: ‘dog',\n// voice: ‘woof',\n// В;\nconst dog = Object.create(animal);\ndog.name = 'Dog';\ndog.voice = ‘woof';\ndog.say();",
        "source": "ВопросыJS+TS+REACT.docx"
      }
    ],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-32",
    "topic": "js",
    "question": "Event loop",
    "answer": [
      "Идея событийного цикла очень проста. Есть бесконечный цикл, в котором движок JavaScript ожидает задачи, исполняет их и снова ожидает появления новых.",
      "(Сразу после каждой макрозадачи движок исполняет все задачи из очереди микрозадач перед тем, как выполнить следующую макрозадачу или отобразить изменения на странице, или сделать что-то ещё)",
      "(Очередность выполнения такая: сначала выполняется весь синхронный код (попадая в call stack), потом начинает выполняться асинхронный код. Асинхронный код попадает в browser web api, после этого попадает в callback queue, и только после того, как весь синхронный код будет выполнен, он попадет в call stack.",
      "Макротаски:",
      "setTimeout,",
      "setImmediate,",
      "setInterval,",
      "UI rendering.",
      "Микротаски:",
      "Promise,",
      "process.nextTick,",
      "queueMicrotask,",
      "MutationObserver."
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-33",
    "topic": "js",
    "question": "Важно!",
    "answer": [
      "Чтобы добавить в очередь новую макрозадачу. Используйте setTimeout(f) с нулевой задержкой. Для добавления в очередь новой микрозадачи: Используйте queueMicrotask(f),. Также обработчики промисов выполняются в рамках очереди микрозадач."
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-34",
    "topic": "js",
    "question": "Prototype",
    "answer": [
      "Пример 1"
    ],
    "images": [
      {
        "path": "/imported-images/js-ts-react-013.png",
        "ocr": "const animal = 1\nsay: function() {\nconsole.log(this.name, ‘goes', this.voice);\n}\nЦЕ\nconst dog = {\nname: ‘dog’,\nvoice: ‘woof',\n};\nObject.setPrototypeOf(dog, animal);\nconst cat = {\nname: ‘cat’,\nvoice: ‘meow’,\nу\nObject.setPrototypeOf(cat, animal);\ndog.say();\ncat.say();",
        "source": "ВопросыJS+TS+REACT.docx"
      }
    ],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-35",
    "topic": "ts",
    "question": "Дженерики. Что такое? Для чего используется?",
    "answer": [
      "Предоставляют возможность создавать компоненты, работающие не только с одним, а с несколькими типами данных\".",
      "Пример 1",
      "Пример 2",
      "Пример 3"
    ],
    "images": [
      {
        "path": "/imported-images/js-ts-react-014.png",
        "ocr": "function identity <T>(value: T) : T {\nreturn value;\n}\nconsole.log(identity<Number>(1)) // 1",
        "source": "ВопросыJS+TS+REACT.docx"
      },
      {
        "path": "/imported-images/js-ts-react-015.png",
        "ocr": "function identity (value: Number) : Number {\nreturn value;\n}\nconsole.log(identity(1)) // 1",
        "source": "ВопросыJS+TS+REACT.docx"
      },
      {
        "path": "/imported-images/js-ts-react-016.png",
        "ocr": "import {ElementType, ReactNode, ComponentPropsWithoutRef} from 'геас*'\ntype Props<T extends ElementType> = {\ntag?: T,\n} & ComponentPropsWithoutRef<T>\ny function MyComponent<T extends ElementType>({tag, children, ...rest}: Props<T>) {\nconst Component = tag || ‘div’\nreturn <Component {...rest}>{children}</Component>\nНЕ\nyexport default function App() {\nreturn (\ny <div className=\"App\">\n' <MyComponent tag=\"a\" href='https://www.google.com/'>\nI am link\n</MyComponent>",
        "source": "ВопросыJS+TS+REACT.docx"
      },
      {
        "path": "/imported-images/js-ts-react-017.png",
        "ocr": "type Dossier<AdditionaliInformation> = {\nname: string;\nage: number;\n|. additionalInformation} : AdditionalInformation;\n}\ntype JobInformaition = {\nname: string;\nsalary: number;\n}\nconst dima: Dossier<JobInformaition> = {\nname: ‘Dima’,\nage: 29,\nadditionalInformation: {\nname: ‘Job of Dima’,\nsalary: 100500,\n}\n}",
        "source": "ВопросыJS+TS+REACT.docx"
      }
    ],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-36",
    "topic": "ts",
    "question": "Extends в дженериках",
    "answer": [
      "В TypeScript ключевое слово extends в дженериках используется для ограничения типа параметра, чтобы указать, что он должен соответствовать определённому интерфейсу или типу."
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-37",
    "topic": "react",
    "question": "Почему нельзя исп index как key?",
    "answer": [
      "Уникальный ключ key используется для выделения элемента среди других на одном уровне. Поэтому если добавить или удалить элемент в центре списка, может произойти непредвиденные изменения и приложение даст сбой."
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-38",
    "topic": "js",
    "question": "Браузер начинает искать сервер.",
    "answer": [
      "Первым делом браузеру нужно понять, какой IP-адрес у сервера, на котором находится сайт. Такая информация хранится в распределенной системе серверов — DNS (Domain Name System)."
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-39",
    "topic": "js",
    "question": "Браузер отправляет запрос к DNS-серверам.",
    "answer": [
      "(В случае если не было обнаружено записей в кэше о последних соединениях)"
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-40",
    "topic": "js",
    "question": "Браузер устанавливает соединение с сервером.",
    "answer": [
      "В большинстве случаев для этого используется специальный протокол — TCP.",
      "TCP — это набор правил, который описывает способы соединения между устройствами, форматы отправки запросов, действия в случае потери данных и так далее."
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-41",
    "topic": "web",
    "question": "Render tree: как производится рендер поэтапно?",
    "answer": [
      "Движок рендеринга получает содержимое запрошенного документа от сетевого уровня браузера.",
      "Вот основные этапы этого процесса:",
      "Обработка HTML для создания дерева DOM.",
      "Создание дерева рендеринга.",
      "Расчёт параметров расположения элементов дерева рендеринга на экране, формирование макета страницы.",
      "Визуализация (отрисовка) дерева рендеринга.",
      "Говоря иначе рендер производится путем выполнения этих шагов:",
      "Создание дерева DOM.",
      "Создание дерева CSSOM (при этом создание DOM приостанавливается, тоже самое происходит и при обнаружение script, которые тоже нужно подгрузить)",
      "Создание дерева рендеринга. (DOM, CSSOM и скрипты объединяются в renderTree)",
      "Формирование макета страницы. (определяем какие элементы где и как должны находится, рассчитывается их высота, ширина, фаза называется layout)",
      "Далее для каждого элемента происходит фаза отрисовка, применения стилей. (фаза paint)",
      "Заключительным этапом выступает фаза composition, когда отрисовывается страница, стили группируются по слоям (слои создаются для оптимизации анимаций), применяются всякие оптимизации по типу transform: opacity (Данная фаза выполняется на стороне видеокарты)"
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-42",
    "topic": "js",
    "question": "Try, catch, finally, throw",
    "answer": [
      "Код выполняется внутри блока try. Если в нём ошибок нет, то блок catch(err) игнорируется, то есть выполнение доходит до конца try и потом прыгает через catch. Если в нём возникнет ошибка, то выполнение try на ней прерывается, и управление прыгает в начало блока catch(err). Блок finally будет всегда выполнен в конце, не зависимо от результатов блоков try/catch (также он не получает никаких данных от try/catch и нечего не возвращает).",
      "Оператор throw генерирует ошибку.",
      "Технически в качестве объекта ошибки можно передать что угодно, это может быть даже не объект, а число или строка, но всё же лучше, чтобы это был объект, желательно – совместимый со стандартным, то есть чтобы у него были как минимум свойства name и message."
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-43",
    "topic": "js",
    "question": "Функции генераторы",
    "answer": [
      "Для объявления генератора используется специальная синтаксическая конструкция: function*, которая называется функция-генератор. Функции-генераторы ведут себя не так, как обычные. Когда такая функция вызвана, она не выполняет свой код. Вместо этого она возвращает специальный объект, так называемый «генератор», для управления её выполнением."
    ],
    "images": [
      {
        "path": "/imported-images/js-ts-react-018.png",
        "ocr": "1 function* generateSequence() { bo\n2 yield 1;\n3 yield 2;\n4 yield 3;\n5 }\n6\n7 let sequence = [@, ...generateSequence()];\n8\n9 alert(sequence); // д, 1, 2, 3",
        "source": "ВопросыJS+TS+REACT.docx"
      }
    ],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-44",
    "topic": "js",
    "question": "Типы Map, Set, Symbol, (Weak…)",
    "answer": [
      "Map – это коллекция ключ/значение, как и Object. Но основное отличие в том, что Map позволяет использовать ключи любого типа."
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-45",
    "topic": "js",
    "question": "Методы",
    "answer": [
      "new Map() – создаёт коллекцию.",
      "map.set(key, value) – записывает по ключу key значение value.",
      "map.get(key) – возвращает значение по ключу или undefined, если ключ key отсутствует.",
      "map.has(key) – возвращает true, если ключ key присутствует в коллекции, иначе false.",
      "map.delete(key) – удаляет элемент (пару «ключ/значение») по ключу key.",
      "map.clear() – очищает коллекцию от всех элементов.",
      "map.size – возвращает текущее количество элементов.",
      "Объект Set – это особый вид коллекции: «множество» значений (без ключей), где каждое значение может появляться только один раз."
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-46",
    "topic": "js",
    "question": "Методы",
    "answer": [
      "new Set(iterable) – создаёт Set, и если в качестве аргумента был предоставлен итерируемый объект (обычно это массив), то копирует его значения в новый Set.",
      "set.add(value) – добавляет значение (если оно уже есть, то ничего не делает), возвращает тот же объект set.",
      "set.delete(value) – удаляет значение, возвращает true, если value было в множестве на момент вызова, иначе false.",
      "set.has(value) – возвращает true, если значение присутствует в множестве, иначе false.",
      "set.clear() – удаляет все имеющиеся значения.",
      "set.size – возвращает количество элементов в множестве.",
      "Symbol — примитивный, неизменяемый тип данных. «Символы» представляют собой уникальные идентификаторы. Символы уникальны. Даже если создать множество символов с одинаковым описанием (именем символа), это все равно будут разные символы. Описание — это просто метка, которая ни на что не влияет.",
      "Weak map – работает схоже с map, но есть свои отличия. Ключи в weak map должны быть объектами, а не примитивными значениями. Вторым важным отличием от map является, что weak map не хранит в себе объекты ссылки на которые больше нет. Это значит, что сборщик мусор будет отчищать weak map, от элементов, которые больше не существуют, в отличии от map.",
      "Weak Set – это Set-подобная коллекция, которая хранит только объекты и удаляет их, как только они становятся недостижимыми иными путями. (работает по всем схожим принципам отличия weak map от map)"
    ],
    "images": [
      {
        "path": "/imported-images/js-ts-react-019.png",
        "ocr": "const value1 = Symbol('npuser');\nconst value2 = Symbol('npuser');\nconsole. log(value1 === value2); // Вывод: false",
        "source": "ВопросыJS+TS+REACT.docx"
      }
    ],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-47",
    "topic": "js",
    "question": "Лексическое окружение.",
    "answer": [
      "Лекс. окружение – это переменные, которые определены и \"видны\" функции. Все функции «при рождении» получают скрытое свойство [[Environment]], которое ссылается на лексическое окружение места, где они были созданы.",
      "Объект лексического окружения состоит из двух частей:",
      "1. Environment Record – объект, в котором как свойства хранятся все локальные переменные (а также некоторая другая информация, такая как значение this).",
      "2. Ссылка на внешнее лексическое окружение, которая устанавливается в значение [[Environment]] функции – то есть то, которое соответствует коду снаружи (снаружи от текущих фигурных скобок)."
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-48",
    "topic": "js",
    "question": "Массив.",
    "answer": [
      "Массивы как объекты при = передают (копируют) ссылку, а не сам массив. В массиве могут храниться элементы любого типа.",
      "Очередь – один из самых распространённых вариантов применения массива.",
      "Существует и другой вариант применения для массивов – структура данных, называемая стек."
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-49",
    "topic": "js",
    "question": "Основные команды",
    "answer": [
      "push добавляет элемент в конец.",
      "pop удаляет последний элемент.",
      "shift() – извлекает элемент с начала,",
      "unshift(...items) – добавляет элементы в начало.",
      "splice(pos, deleteCount, ...items) – начиная с индекса pos, удаляет deleteCount элементов и вставляет items.",
      "slice(start, end) – создаёт новый массив, копируя в него элементы с позиции start до end (не включая end).",
      "concat(...items) – возвращает новый массив: копирует все члены",
      "текущего массива и добавляет к нему items. Если какой-то из items является массивом, тогда берутся его элементы."
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-50",
    "topic": "js",
    "question": "Для поиска среди элементов",
    "answer": [
      "indexOf/lastIndexOf(item, pos) – ищет item, начиная с позиции pos, и возвращает его индекс или -1, если ничего не найдено.",
      "includes(value) – возвращает true, если в массиве имеется элемент value, в противном случае false.",
      "find – фильтрует элементы через функцию и отдаёт первое значение, callback которого вернул true."
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-51",
    "topic": "js",
    "question": "Для преобразования массива",
    "answer": [
      "sort(func) – сортирует массив «на месте», а потом возвращает его.",
      "reverse() – «на месте» меняет порядок следования элементов на противоположный и возвращает изменённый массив.",
      "Метод str.split(delim) разбивает строку на массив по заданному разделителю delim. str.split('') разбивает строку на буквы.",
      "Вызов arr.join(glue) делает в точности противоположное split. Он создаёт строку из элементов arr, вставляя glue между ними.",
      "reduce(func, initial) – вычисляет одно значение на основе всего массива, вызывая func для каждого элемента и передавая промежуточный результат между вызовами."
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-52",
    "topic": "js",
    "question": "Дополнительно",
    "answer": [
      "Array.isArray(arr) проверяет, является ли arr массивом.",
      "методы sort, reverse и splice изменяют исходный массив."
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-53",
    "topic": "js",
    "question": "Перебор",
    "answer": [
      "for…of для массивов",
      "for…in для объектов (включая св-ва прототипов)",
      "Object.keys(obj) Этот метод возвращает массив со всеми собственными (те, что в цепочке прототипов, не войдут в массив) именами перечисляемых свойств объекта obj."
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-54",
    "topic": "js",
    "question": "Сортировка",
    "answer": [
      "arr.sort() для строк",
      "arr.sort( (a, b) => a - b ) для чисел"
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-55",
    "topic": "js",
    "question": "Array.every",
    "answer": [
      "Метод every() проверяет, удовлетворяют ли все элементы массива условию, заданному в передаваемой функции."
    ],
    "images": [
      {
        "path": "/imported-images/js-ts-react-020.png",
        "ocr": "[12, 5, 8, 130, 44].every((elem) => elem >= 10); // false\n(12, 54, 18, 13@, 44].every((elem) => elem >= 10); // true",
        "source": "ВопросыJS+TS+REACT.docx"
      }
    ],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-56",
    "topic": "js",
    "question": "Array.some",
    "answer": [
      "Метод some() проверяет, удовлетворяют ли хотя бы один элемент массива условию, заданному в передаваемой функции."
    ],
    "images": [
      {
        "path": "/imported-images/js-ts-react-021.png",
        "ocr": "const array = [1, 2, 3, 4, 5];\n// Checks whether an element is even\nconst even = (element) => element % 2 === @;\nconsole. log(array.some(even));\n// Expected output: true",
        "source": "ВопросыJS+TS+REACT.docx"
      }
    ],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-57",
    "topic": "js",
    "question": "Object.assign",
    "answer": [
      "Метод assign, по сути соединяет два объекта, добавляя объект, указанный в качестве второго аргумента, к объекту указанному в качестве первого аргумента."
    ],
    "images": [
      {
        "path": "/imported-images/js-ts-react-022.png",
        "ocr": "JavaScript Demo: Object.assign()\n1 const target = { a: 1, b: 2 };\n2, const source = { b: 4, с: 5 };\n3\n4 const returnedTarget = Object.assign(target, source);\n5\n6 console. log(target) ;\n7| // Expected output: Object { а: 1, b: 4, c: 5 }\n8\n9 console.log(returnedTarget === target);\n10) // Expected output: true\n11",
        "source": "ВопросыJS+TS+REACT.docx"
      }
    ],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-58",
    "topic": "react",
    "question": "React.lazy",
    "answer": [
      "Пример 1"
    ],
    "images": [
      {
        "path": "/imported-images/js-ts-react-023.png",
        "ocr": "import {FC, useState, lazy, Suspense} from \"react\";\nimport {Spin} from “antd\";\nconst MyLazyComponent = lazy(() => import(\"./MyLazyComponent\"));\nconst App: FC = () => {\nconst [isOpenLazy, isOpenLazyChange] = useState<boolean>(false);\nreturn (\n<div className=\"container\">\n{isOpenLazy && (\n<Sispense fallback={<Spin />}>\n<MyLazyComponent />\n</Suspense>\n)}\n<button onClick={() => isOpenLazyChange(true) } >\nOpen lazy component\n</button>\n</div>\n);\n};\nexport default App;",
        "source": "ВопросыJS+TS+REACT.docx"
      }
    ],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-59",
    "topic": "js",
    "question": "SOLID",
    "answer": [
      "Single Responsibility (Принцип единственной ответственности);",
      "каждый класс должен выполнять лишь одну задачу.",
      "Open/Closed (Принцип открытости/закрытости);",
      "Программные сущности (классы, модули, функции) должны быть открыты для расширения, но закрыты для изменения.",
      "Liskov Substitution (Принцип подстановки Барбары Лисков);",
      "Наследующий класс должен дополнять, а не изменять поведение базового класса.",
      "Interface Segregation (Принцип разделения интерфейса);",
      "Клиенты не должны быть вынуждены зависеть от интерфейсов, которые они не используют. Это означает, что лучше создать несколько специализированных интерфейсов, чем один общий.",
      "Dependency Inversion (Принцип инверсии зависимостей).",
      "Модули верхнего уровня не должны зависеть от модулей нижнего уровня. Оба должны зависеть от абстракций. Это означает, что зависимость должна быть не от конкретных реализаций, а от абстракций (интерфейсов или абстрактных классов)."
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-60",
    "topic": "web",
    "question": "Async / Defer",
    "answer": [
      "Скрипт помеченный через async будет выполняется независимо от того построено наше DOM дерево или нет, а скрипт помеченный через defer будет ждать пока наше DOM дерево не будет построено и только потом начнет своё исполнение. А также скрипты помеченные через defer будут загружаться и выполнятся последовательно, а через async, кто быстрее загрузился, тот и выполнится первым."
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-61",
    "topic": "web",
    "question": "Как понять что наш DOM построился",
    "answer": [
      "Событие DOMContentLoaded",
      "Это событие срабатывает, когда HTML-документ полностью загружен и разобран, но до загрузки стилей, изображений и внешних ресурсов. Оно идеально подходит, если вам нужно только DOM-дерево без необходимости ожидания дополнительных ресурсов.",
      "document.addEventListener(\"DOMContentLoaded\", function() {",
      "console.log(\"DOM полностью загружен и разобран\");",
      "});"
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-62",
    "topic": "web",
    "question": "Что такое Browser Object Model (BOM)",
    "answer": [
      "Browser Object Model (BOM) — это набор объектов, который браузер предоставляет JavaScript для взаимодействия с веб-страницей и ее окружением, независимо от содержимого самой страницы. BOM включает объекты, представляющие окно браузера, его компоненты, историю посещений и функциональные элементы, такие как всплывающие окна, управление URL и обновление страницы."
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-63",
    "topic": "react",
    "question": "Batching (f.e. setState)",
    "answer": [
      "Batching – это пакетная обработка изменений состояния. React умеет группировать несколько обновлений состояний и делать лишь один повторный рендеринг. Например, по щелчку мыши у нас меняется значение счетчика и цвет кнопки. Несмотря на то, что по факту меняется два состояния, рендер будет только один. Это и есть batching."
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-64",
    "topic": "js",
    "question": "Prompt",
    "answer": [
      "Функция принимает 2 аргумента, первый title, в котором указан вопрос для пользователя, а также необязательный второй аргумент, который отвечает за initialValue, поле ввода. По итогу появляется модальное окно, с текстом title, и значением второго аргумента (при наличии). Функция возвращает значение полученное из поля ввода.",
      "Пример 1"
    ],
    "images": [
      {
        "path": "/imported-images/js-ts-react-024.png",
        "ocr": "1 let age = рготр*('Сколько тебе лет?', 100);\n2\n3 а1ег*+(`Тебе ${аве} лет!`); // Тебе 100 лет!",
        "source": "ВопросыJS+TS+REACT.docx"
      }
    ],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-65",
    "topic": "js",
    "question": "Confirm",
    "answer": [
      "Функция confirm работает схожим образом с prompt, только принимает один аргумент, question – вопрос для пользователя. По итогу будет вызвано модальное окно, содержащее вопрос question, а также 2 кнопки Ок и Отмена. Функция возвращает булево значение, в зависимости от нажатой кнопки",
      "Пример 1"
    ],
    "images": [
      {
        "path": "/imported-images/js-ts-react-025.png",
        "ocr": "1 let isBoss = сопФ1гт(\"Ты здесь главный?\");\n2\n3 alert( isBoss ); // true, если нажата OK",
        "source": "ВопросыJS+TS+REACT.docx"
      }
    ],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-66",
    "topic": "js",
    "question": "Строковое преобразование",
    "answer": [
      "Строковое преобразование происходит, когда требуется представление чего-либо в виде строки. Например, alert(value) преобразует значение к строке. Также мы можем использовать функцию String(value), чтобы преобразовать значение к строке"
    ],
    "images": [
      {
        "path": "/imported-images/js-ts-react-026.png",
        "ocr": "1 let value = true;\n2 alert(typeof value); // boolean\n3\n4 value = String(value); // теперь value это строка “true”\n5 alert(typeof value); // string",
        "source": "ВопросыJS+TS+REACT.docx"
      }
    ],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-67",
    "topic": "js",
    "question": "Численное преобразование",
    "answer": [
      "Численное преобразование происходит в математических функциях и выражениях. Например, когда операция деления / применяется не к числу. Мы можем использовать функцию Number(value), чтобы явно преобразовать value к числу",
      "Если строка не может быть явно приведена к числу, то результатом преобразования будет NaN."
    ],
    "images": [
      {
        "path": "/imported-images/js-ts-react-027.png",
        "ocr": "1 let str = \"123\";\n2 alert(typeof str); // string\n3\n4 let num = Number(str); // становится числом 123\n5\n6 alert(typeof num); // number",
        "source": "ВопросыJS+TS+REACT.docx"
      }
    ],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-68",
    "topic": "js",
    "question": "Важно!",
    "answer": [
      "Правила числового преобразования"
    ],
    "images": [
      {
        "path": "/imported-images/js-ts-react-028.png",
        "ocr": "Значение Преобразуется в...\nundefined NaN\nnull Q\ntrue / false 1/20\nПробельные символы (пробелы, знаки табуляции \\t ‚ знаки новой строки \\n UT. п.) по\nstring краям обрезаются. Далее, если остаётся пустая строка, TO получаем @, иначе из непустой\nстроки «считывается» число. При ошибке результат NaN.",
        "source": "ВопросыJS+TS+REACT.docx"
      }
    ],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-69",
    "topic": "js",
    "question": "Логическое преобразование",
    "answer": [
      "Происходит в логических операциях, но также может быть выполнено явно с помощью функции Boolean(value).",
      "Правило преобразования:",
      "- Значения, которые интуитивно «пустые», вроде 0, пустой строки, null, undefined и NaN, становятся false.",
      "- Все остальные значения становятся true.",
      "Пример 1",
      "Пример 2"
    ],
    "images": [
      {
        "path": "/imported-images/js-ts-react-029.png",
        "ocr": "1 alert( Boolean(1) ); // true\n2 alert( Boolean(@) ); // false\n3\n4 alert( Воо1еап(\"Привет!\") ); // true\n5 alert( Boolean(\"\") ); // false",
        "source": "ВопросыJS+TS+REACT.docx"
      },
      {
        "path": "/imported-images/js-ts-react-030.png",
        "ocr": "А Заметим, что строка с нулём \"©\" — это true\nНекоторые языки (к примеру, РНР) воспринимают строку \"@\" как Фа15е . Но в JavaScript, если\nстрока не пустая, то она всегда true.\nно\" >| 2\n1 alert( Boolean(\"@\") ); // true\n2 alert( Boolean(\" \") ); // пробел это тоже true (любая непустая строка это true)\nЕ",
        "source": "ВопросыJS+TS+REACT.docx"
      }
    ],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-70",
    "topic": "js",
    "question": "Как и куда нужно класть Токены для авторизации",
    "answer": [
      "Токены авторизации (Access tokens) можно передавать/получать через:",
      "axios interceptors",
      "поместить в head поле authorization-head и туда добавить токен",
      "также токены можно отправлять с cookie, где backend потом будет эти токены вытягивать и проводить валидацию."
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-71",
    "topic": "react",
    "question": "Почему React в последнее время стал много весить (пакет npm)",
    "answer": [
      "Пакет React стал много весить, потому что добавились в него синтетические обработчики событий (SyncEvent), а нужны они для того, чтобы оптимизировать существующие нативные браузерные события, которые могут по разному работать в разных браузерах, тем самым React взял на себя задачу стандартизации всех событий под разные браузеры и окружения."
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-72",
    "topic": "js",
    "question": "Инкапсуляция, Наследование, …",
    "answer": [
      "Инкапсуляция позволяет в максимальной степени изолировать объект от внешнего окружения.",
      "Наследование - Переиспользование кода",
      "Полиморфизм - это свойство родственных объектов (т.е. объектов, имеющих одного общего родителя) решать схожие по смыслу проблемы разными способами.",
      "(Расширение возможностей объекта/функции, путем использования различных параметров)"
    ],
    "images": [],
    "source": "ВопросыJS+TS+REACT.docx"
  },
  {
    "id": "user-73",
    "topic": "web",
    "question": "Из чего состоит HTML документ?",
    "answer": [
      "DOCTYPE отвечает за корректное отображение веб-страницы браузером. DOCTYPE определяет не только версию HTML (например, html), но и соответствующий DTD-файл в Интернете",
      "Элемент <html> является корневым элементом документа. Все остальные элементы содержатся внутри <html>...</html>. Все, что находится за пределами элемента, не воспринимается браузером как HTML-код и никак им не обрабатывается.",
      "Раздел <head>...</head> содержит техническую информацию о странице: заголовок, описание, ключевые слова для поисковых машин, кодировку и т.д. Введенная в нем информация не отображается в окне браузера, однако содержит данные, которые указывают браузеру, как следует обрабатывать страницу.",
      "Обязательным элементом раздела <head> является <title>. Текст, размещенный внутри элемента <title>, отображается в строке заголовка веб-браузера. Длина заголовка должна быть не более 60 символов, чтобы полностью поместиться в заголовке. Текст заголовка должен содержать максимально полное описание содержимого веб-страницы.",
      "Необязательным элементом раздела <head> является элемент <meta>. С его помощью можно задать описание содержимого страницы и ключевые слова для поисковых машин, автора HTML-документа и прочие свойства метаданных. Элемент <head> может содержать несколько элементов <meta>, потому что в зависимости от используемых атрибутов они несут различную информацию.",
      "Элемент <style>. Внутри этого элемента задаются стили, которые используются на странице. Для задания стилей в HTML-документе используется язык CSS. Таких элементов на странице может быть несколько.",
      "Задать стили для документа можно также при помощи другого способа — записать их в отдельный файл с расширением .css, например, style.css. и подключить с использованием элемента <link>.",
      "Элемент <script> позволяет присоединять к документу различные сценарии. Текст сценария может располагаться либо внутри этого элемента, либо во внешнем файле. Если текст сценария расположен во внешнем файле, то он подключается с помощью атрибутов элемента.",
      "В разделе <body> располагается все содержимое документа."
    ],
    "images": [],
    "source": "ВопросыHTML.docx"
  },
  {
    "id": "user-74",
    "topic": "web",
    "question": "Meta tags",
    "answer": [
      "Мета-теги – это специальные элементы кода, через которые браузер и поисковые машины считывают информацию о сайте.",
      "Title – заголовок;",
      "Description – описание страницы/сайта;",
      "Keywords – перечень поисковых запросов, по которым продвигается страница;",
      "Robots - указывает поисковым роботам, какие страницы можно добавлять в индекс, а какие нельзя;",
      "Content-type – информация о формате документа, кодировке;",
      "Content-language – язык содержимого страницы;",
      "Refresh – атрибут позволяет переадресовать пользователя на другой раздел во время обновления целевой страницы или при долгой загрузке контента. (Например, тег часто используют вместо страницы ошибки «404»);",
      "Meta Author, Copyright - Вспомогательный атрибут, с помощью которого можно указывать авторство текстового или графического контента на сайте."
    ],
    "images": [],
    "source": "ВопросыHTML.docx"
  },
  {
    "id": "user-75",
    "topic": "web",
    "question": "Doctype",
    "answer": [
      "Элемент <!DOCTYPE> предназначен для указания типа текущего документа — DTD (document type definition, описание типа документа). Это необходимо, чтобы браузер понимал, как следует интерпретировать текущую веб-страницу, поскольку HTML существует в нескольких версиях, кроме того, имеется XHTML (EXtensible HyperText Markup Language, расширенный язык разметки гипертекста), похожий на HTML, но различающийся с ним по синтаксису."
    ],
    "images": [],
    "source": "ВопросыHTML.docx"
  },
  {
    "id": "user-76",
    "topic": "web",
    "question": "Основные атрибуты HTML тегов",
    "answer": [
      "Id – Определяет уникальный идентификатор элемента. Его цель идентифицировать элемент при связывании (используя идентификатор фрагмента — якорь), сценарии или стилизации с помощью CSS. Значение id не должно содержать пробелов. В отличие от атрибута class, элементы могут иметь только одно единственное значение идентификатора.",
      "Title – Содержит дополнительную информацию об элементе, задавая всплывающую подсказку для страницы. Атрибут title может содержать несколько строк, каждый символ перевода строки добавляет ее разрыв. Если элемент не имеет атрибута title, то он наследует его от своего родительского элемента, который, в свою очередь, может наследовать его от своего родительского элемента и так далее.",
      "Class – Представляет собой разделенный пробелом список классов элемента с учетом регистра. Классы позволяют CSS и Javascript выбирать и получать доступ к элементам с помощью селекторов классов или функций, таких как метод DOM document.getElementsByClassName.",
      "Style – Содержит объявления стилей CSS, которые следует применить к элементу. Рекомендуется определять стили в отдельном файле или файлах. Этот атрибут и элемент <style> в основном предназначены для быстрой настройки стилей, например, для целей тестирования."
    ],
    "images": [],
    "source": "ВопросыHTML.docx"
  },
  {
    "id": "user-77",
    "topic": "web",
    "question": "Data atr",
    "answer": [
      "data-* атрибуты позволяют хранить дополнительную информацию в стандартных элементах HTML, без хаков вроде нестандартных атрибутов, лишних DOM-свойств или Node."
    ],
    "images": [],
    "source": "ВопросыHTML.docx"
  },
  {
    "id": "user-78",
    "topic": "web",
    "question": "Семантика в верстке",
    "answer": [
      "Семантическая вёрстка, или семантический HTML-код, — это подход к созданию веб-страниц на языке HTML, основанный на использовании HTML-тегов в соответствии с их семантикой (предназначением), а также предполагающий логичную и последовательную иерархию страницы. Используется для:",
      "Чтобы сделать сайт доступным. Зрячие пользователи могут без проблем с первого взгляда понять, где какая часть страницы находится — где заголовок, списки или изображения.",
      "Этот инструмент «зачитывает» содержимое страницы, и семантическая структура помогает ему лучше определять, какой сейчас блок, а пользователю понимать, о чём идёт речь.",
      "Чтобы сайт был выше в поисковиках. Поисковики не разглашают правила ранжирования, но известно, что наличие семантической разметки страниц помогает поисковым ботам лучше понимать, что находится на странице, и в зависимости от этого ранжировать сайты в поисковой выдаче."
    ],
    "images": [],
    "source": "ВопросыHTML.docx"
  },
  {
    "id": "user-79",
    "topic": "web",
    "question": "Adaptive, Responsive, Fluid, Fixed web designs (верстки)",
    "answer": [
      "адаптивная (adaptive) вёрстка подстраивается под конкретные размеры экранов, при этом не уделяется внимание промежуточным состояниям. То есть при изменении ширины окна браузера вёрстка сайта перестраивается только в определенные моменты. Отзывчивая (responsive) вёрстка подстраивается под все возможные размеры экранов, при этом по аналогии с адаптивной при определенной ширине предполагаются изменения в сетке сайта.",
      "Гибкая (Fluid) верстка устанавливает значения для элементов пропорциональной в %.",
      "Фиксированная (Fixed) верстка устанавливает значения фиксировано в px."
    ],
    "images": [],
    "source": "ВопросыHTML.docx"
  },
  {
    "id": "user-80",
    "topic": "web",
    "question": "Чем отличается тег b от strong и тег i от em?",
    "answer": [
      "Тег b, и тег strong имеют схожий функционал, но отличаются семантически. Тег b для сайта не несет никакой смысловой нагрузки, только выделяет текст. В свою же очередь strong для поисковых роботов или алгоритмов, выделяет конкретный текст, как какой-то важный текст. Аналогично с тегами i и em. Тег em несет некоторую смысловую нагрузку и выделяется как-то для браузера."
    ],
    "images": [],
    "source": "ВопросыHTML.docx"
  },
  {
    "id": "user-81",
    "topic": "web",
    "question": "q и quote",
    "answer": [
      "Оба тега отвечают за оборот текста как цитаты, q оборачивает текст который выступает в роли цитаты, а также если известно имя автора, то имя автора оборачивается в тег cite."
    ],
    "images": [],
    "source": "ВопросыHTML.docx"
  },
  {
    "id": "user-82",
    "topic": "web",
    "question": "figure",
    "answer": [
      "Тег figure используется для группировки связанных элементов, например, картинки и текста, графика и текста и т.д. Внутри тега figure первым элементом идет тег или элемент к которому в дальнейшем требуется добавить пояснительный текст, а за ним располагается тег figcaption, внутри которого и будет содержаться пояснительный текст."
    ],
    "images": [],
    "source": "ВопросыHTML.docx"
  },
  {
    "id": "user-83",
    "topic": "web",
    "question": "Как скачивать файлы?",
    "answer": [],
    "images": [
      {
        "path": "/imported-images/html-031.png",
        "ocr": "<а href=\"document . досх download>CkayaTb\nдокумент</а>",
        "source": "ВопросыHTML.docx"
      }
    ],
    "source": "ВопросыHTML.docx"
  },
  {
    "id": "user-84",
    "topic": "web",
    "question": "Ссылка на элемент на той же странице (типо скрол на элемент)",
    "answer": [],
    "images": [
      {
        "path": "/imported-images/html-032.png",
        "ocr": "<a href=\"#paragraph\">Texct ссылки</а>\n<p id=\"paragraph\" style=\"margin-top: 300px;\">some\ntext</p>\nI",
        "source": "ВопросыHTML.docx"
      }
    ],
    "source": "ВопросыHTML.docx"
  },
  {
    "id": "user-85",
    "topic": "web",
    "question": "Table",
    "answer": [],
    "images": [
      {
        "path": "/imported-images/html-033.png",
        "ocr": "<table border=\"1\" се\\15рас1пд=\"0\" cellpadding=\"3\">\n<caption>Ta6anya npogax</caption>\n<thead>\n<tr>\n<thoflenp</th>\n<th>Hawmenosanne</th>\n<th>@upma</th>\n<th>KonuyectBo</th>\n<th>lena</th>\n<th>O6ujan cymua</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>1</td>\n<td>Meunecoc</td>\n<td>Bosch</td>\n<td>3</td>\n<td>1 200</td>\n<td>3 600</td>\n</tr>\n<tr>\n<td>2</td>\n<td>Tenesn30p</td>\n<td>LG</td>\n<td>S</td>\n<td>1 400</td>",
        "source": "ВопросыHTML.docx"
      }
    ],
    "source": "ВопросыHTML.docx"
  },
  {
    "id": "user-86",
    "topic": "web",
    "question": "Генерация одинаковых строк через emit",
    "answer": [
      "(tr>td*3)*5 (Работало только в vscode!!)"
    ],
    "images": [],
    "source": "ВопросыHTML.docx"
  },
  {
    "id": "user-87",
    "topic": "web",
    "question": "Создание элементов через emit с заданными id и className",
    "answer": [
      "span div"
    ],
    "images": [
      {
        "path": "/imported-images/html-034.png",
        "ocr": "“atest. test| ;",
        "source": "ВопросыHTML.docx"
      },
      {
        "path": "/imported-images/html-035.png",
        "ocr": "spanttest.test |",
        "source": "ВопросыHTML.docx"
      }
    ],
    "source": "ВопросыHTML.docx"
  },
  {
    "id": "user-88",
    "topic": "css",
    "question": "Что такое BEM?",
    "answer": [
      "БЭМ (Блок, Элемент, Модификатор) — компонентный подход к веб-разработке. В его основе лежит принцип разделения интерфейса на независимые блоки."
    ],
    "images": [],
    "source": "ВопросыCSS.docx"
  },
  {
    "id": "user-89",
    "topic": "css",
    "question": "БЛОК",
    "answer": [
      "Функционально независимый компонент страницы, который может быть повторно использован. В HTML блоки представлены атрибутом class."
    ],
    "images": [],
    "source": "ВопросыCSS.docx"
  },
  {
    "id": "user-90",
    "topic": "css",
    "question": "ЭЛЕМЕНТ",
    "answer": [
      "Составная часть блока, которая не может использоваться в отрыве от него."
    ],
    "images": [],
    "source": "ВопросыCSS.docx"
  },
  {
    "id": "user-91",
    "topic": "css",
    "question": "МОДИФИКАТОР",
    "answer": [
      "Cущность, определяющая внешний вид, состояние или поведение блока либо элемента."
    ],
    "images": [],
    "source": "ВопросыCSS.docx"
  },
  {
    "id": "user-92",
    "topic": "css",
    "question": "Контекст наложения (z-index)",
    "answer": [
      "Контекст наложения (stacking context) это концепция трёхмерного расположения HTML-элементов вдоль оси Z по отношению к пользователю, находящемуся перед экраном. HTML-элементы занимают это место по порядку, основанному на атрибутах элемента."
    ],
    "images": [],
    "source": "ВопросыCSS.docx"
  },
  {
    "id": "user-93",
    "topic": "css",
    "question": "Media queries (медиа запросы)",
    "answer": [
      "Медиа-запросы (media queries) – это правила CSS, которые позволяют управлять стилями элементов в зависимости от значений технических параметров устройств. Иными словами, это конструкции, которые позволяют определять на основании некоторых условий какие стили необходимо использовать на веб-странице, а какие нет."
    ],
    "images": [],
    "source": "ВопросыCSS.docx"
  },
  {
    "id": "user-94",
    "topic": "css",
    "question": "Block vs inline",
    "answer": [
      "Блочные (block) элементы имеют высоту, ширину, padding, margin, border, а также располагаются вертикально, друг под другом во всю ширину экрана. Строчные (inline) элементы располагаются горизонтально, друг за другом. Элементы inline-block обладают характеристиками как блочных, так и строчных элементов."
    ],
    "images": [],
    "source": "ВопросыCSS.docx"
  },
  {
    "id": "user-95",
    "topic": "css",
    "question": "Типы селекторов",
    "answer": [
      "универсальные селекторы (*);",
      "селекторы по названию тега;",
      "селекторы по классу;",
      "селекторы по id;",
      "селекторы по атрибуту;",
      "селекторы потомков, или контекстные селекторы (.wraping p);",
      "селекторы дочерние (только первые) (.wraping > p);",
      "селекторы сестринские, или соседние (расположенные на одном уровне) (h1 + p);",
      "селекторы псевдоклассов (селекторы состояния) (:hover, :focus, nth-child, first-child, last-child, :not);",
      "селекторы псевдоэлементов (p::first-letter, ::first-line, ::before, ::after)."
    ],
    "images": [],
    "source": "ВопросыCSS.docx"
  },
  {
    "id": "user-96",
    "topic": "css",
    "question": "Единицы измерения",
    "answer": [
      "px – абсолютные пиксели",
      "em – задаёт размер относительно шрифта родителя",
      "rem – задаёт размер относительно шрифта <html> используемого на странице, используется для удобства глобального масштабирования",
      "% – относительно такого же свойства родителя (как правило, но не всегда), используется для ширин, высот и тд",
      "vw, vh, vmin, vmax – относительно размера экрана."
    ],
    "images": [],
    "source": "ВопросыCSS.docx"
  },
  {
    "id": "user-97",
    "topic": "css",
    "question": "контейнерные единицы измерения (container-type: inline-size)",
    "answer": [
      "Cqh – 1% от высоты контейнера",
      "Сqw – 1% от ширины контейнера",
      "Cqi – 1% от inline size (круто масштабирует текст)",
      "Сqb – 1% от block size"
    ],
    "images": [],
    "source": "ВопросыCSS.docx"
  },
  {
    "id": "user-98",
    "topic": "css",
    "question": "Псевдо-классы и псевдо-элементы, что такое, какие бывают, для чего нужны?",
    "answer": [
      "Псевдоклассы – это селектор, который выбирает элементы, находящиеся в специфическом состоянии, например, они являются первым элементом своего типа, или на них наведён указатель мыши."
    ],
    "images": [],
    "source": "ВопросыCSS.docx"
  },
  {
    "id": "user-99",
    "topic": "css",
    "question": "Использование",
    "answer": [
      "Они обычно действуют так, как если бы вы применили класс к какой-то части вашего документа, что часто помогает сократить избыточные классы в разметке и даёт более гибкий, удобный в поддержке код.",
      "Псевдоэлементы – это селекторы, которые определяют область элементов, которая изначально отсутствует в дереве документа. Эта область создается искусственно с помощью CSS."
    ],
    "images": [],
    "source": "ВопросыCSS.docx"
  },
  {
    "id": "user-100",
    "topic": "css",
    "question": "Использование",
    "answer": [
      "Псевдоэлементы ведут себя похожим образом, однако они действуют так, как если бы вы добавили в разметку целый новый HTML-элемент, а не применили класс к существующим элементам. (Псевдоэлементы начинаются с двойного двоеточия :: )"
    ],
    "images": [],
    "source": "ВопросыCSS.docx"
  },
  {
    "id": "user-101",
    "topic": "css",
    "question": "Встроенные стили браузера, что делают, как отключить?",
    "answer": [
      "В каждом браузере есть предустановленные стили почти для всех элементов. Это нужно для того, чтобы страница без стилей имела хотя бы более‑менее читаемый вид.",
      "Для отключения данных стилей существует 2 возможных варианта, это отключить все необходимые стили вручную, либо воспользоваться готов файлом обнуления стилей normalize.css"
    ],
    "images": [
      {
        "path": "/imported-images/css-036.png",
        "ocr": "npm install normalize.css",
        "source": "ВопросыCSS.docx"
      }
    ],
    "source": "ВопросыCSS.docx"
  },
  {
    "id": "user-102",
    "topic": "css",
    "question": "Flexbox, что такое, как использовать?",
    "answer": [
      "CSS Flexbox — это технология для создания сложных гибких макетов за счёт правильного размещения элементов на странице."
    ],
    "images": [],
    "source": "ВопросыCSS.docx"
  },
  {
    "id": "user-103",
    "topic": "css",
    "question": "Виды",
    "answer": [
      "display: flex – у блоков появляется свойство flex-контекст, которое в дальнейшем позволит ими управлять гораздо проще, чем с использованием стандартного CSS. (грубо говоря, в стандартном виде размещает блоки в одну строку, где у каждого есть своё пространство).",
      "flex-direction – по умолчанию все предметы располагаются вдоль главной оси — слева направо. А вот flex-direction позволяет вращать главную ось.",
      "justify-content – отвечает за выравнивание элементов по главной оси. Имеет 5 возможных значений:",
      "flex-start;",
      "flex-end;",
      "center;",
      "space-between;",
      "space-around.",
      "Space-between задаёт одинаковое расстояние между блоками, но не между контейнером и блоками. Space-around также задаёт одинаковое расстояние между блоками, но теперь расстояние между контейнером и блоками равно половине расстояния между блоками.",
      "align-items – если justify-content работает с главной осью, то align-items работает с осью, перпендикулярной главной оси.",
      "align-self - позволяет выравнивать элементы по отдельности.",
      "flex-basis – отвечает за изначальный размер элементов до того, как они будут изменены другими свойствами CSS Flexbox.",
      "flex-grow – по умолчанию значение flex-grow равно 0. Это значит, что блокам запрещено увеличиваться в размерах. Flex-grow увеличивает размер блоков, имеет относительное значение, где зависимость определяется относительно других блоков с тем же параметром.",
      "flex-shrink – прямая противоположность flex-grow. Определяет, насколько блоку можно уменьшиться в размере. flex-shrink используется, когда элементы не вмещаются в контейнер. Вы определяете, какие элементы должны уменьшиться в размерах, а какие — нет. По умолчанию значение flex-shrink для каждого блока равно 1. Это значит, что блоки будут сжиматься, когда контейнер будет уменьшаться.",
      "flex – Заменяет flex-grow, flex-shrink и flex-basis. Значения по умолчанию: 0 (grow) 1 (shrink) auto (basis)."
    ],
    "images": [],
    "source": "ВопросыCSS.docx"
  },
  {
    "id": "user-104",
    "topic": "css",
    "question": "Как подвинуть кнопку через transform?",
    "answer": [
      "transform: translate(0px, 0px); (первый аргумент двигает влево вправо, второй вверх вниз)"
    ],
    "images": [],
    "source": "ВопросыCSS.docx"
  },
  {
    "id": "user-105",
    "topic": "css",
    "question": "SASS",
    "answer": [
      "[class^=”col-“] – описание стилей для разных классов начинающихся с «col-»",
      "[class$=”col-“] – описание стилей для разных классов заканчивающихся с «col-»",
      "[class*=”col-“] – описание стилей для разных классов имеющих в составе «col-»",
      "Аналогично для [alt=”чтото”] – ищет в DOM тэги c alt=” чтото” и применяет им стили",
      "встроенная математика (можно прописать 3 +13)"
    ],
    "images": [],
    "source": "ВопросыCSS.docx"
  },
  {
    "id": "user-106",
    "topic": "css",
    "question": "Переменные",
    "answer": [
      "$name",
      "@mixin name или @mixin name(param) (Миксины позволяют делать шаблоны кода для переиспользования, а также дают возможность добавлять аргументы)"
    ],
    "images": [],
    "source": "ВопросыCSS.docx"
  },
  {
    "id": "user-107",
    "topic": "css",
    "question": "Функции",
    "answer": [
      "darken() - темнее,",
      "lighten() - светлее,",
      "transparentize() – прозрачнее",
      "Своя: @function name ($arg1, $arg2) @return $arg1 * $arg2"
    ],
    "images": [],
    "source": "ВопросыCSS.docx"
  },
  {
    "id": "user-108",
    "topic": "css",
    "question": "Адаптивный дизайн",
    "answer": [
      "Пример 1",
      "Пример 2",
      "Плюсы и минусы:",
      "Стратегия"
    ],
    "images": [
      {
        "path": "/imported-images/css-037.png",
        "ocr": "Стратегия адаптивного дизайна\nee\nRESPONSIVE DESIGN\nMOBILE-FIRST DESIGN `\nО)",
        "source": "ВопросыCSS.docx"
      },
      {
        "path": "/imported-images/css-038.png",
        "ocr": "‘@media-(-min-width: 1199px--) @media-(-min-width: -126@px- -)\n..- .container | ~--.container\n|+ |) width: -96@px =: 1) оо -widths -114@px\n‘@media: (-min-width: -991px: -)\n--.container\n++} width: 72@px\n@nedia (-min-width: 767px--)\n= с: container\n| width: 540px\n-@nedia (-min-width: 575px:-) |\n‚| ттт, container\nт s+) --width: 100%\nЭтот вариант сайта > | |\nмы верстаем изначально a\nExtra small Small Medium Large Extra large\n<576px 2576px 2768px 2992px 21200px\nМаксимальная None (auto) 540px 720px 960px 1140px\nширина контейнера\nуж. Вертикальный: телефон: */\n@eedia (max-width: 575px)\n| «container\nwidth: 100%\n/* Горизонтальный renegon: +/\n@redia (eax-width: -767px)\n«container\nwidth: 540px\n` Sane GE Этот вариант сайта\nQnedia (max-width: 991px ) мы верстаем изначально\n«container J\nwidth: -72Фрх\nЁ пал eae wee: ropeionr ae [999 Обычный desctop: cant: */\nQeedia (eax-width: 1199px ) @media (max-width: -12@0px-)-\nслет |. .сопФазпег\n\"7 — - - SSE",
        "source": "ВопросыCSS.docx"
      },
      {
        "path": "/imported-images/css-039.png",
        "ocr": "4\nСтратегия адаптивного дизаина\nПлюсы Mobile first Минусы Mobile first\n® Пользователи получат важное содержание страницы в » Из десктопной версии сделать мобильную версию\nпервую очередь гораздо проще, чем наоборот\n№\n» Быстрая загрузка страниц при низкой скорости » Десктоп версия может казаться пустой и не\nподключения заполненной\n» Удобный интерфейс для навигации в мобильном экране Меньше возможности для креатива и творчества\n» Минимальное количество веб ресурсов требуемое для » Сложнее разрабатывать\nотображения основного содержимого — экономия\nмобильного Интернет трафика\n» Топовые позиции в результатах поиска Google",
        "source": "ВопросыCSS.docx"
      },
      {
        "path": "/imported-images/css-040.png",
        "ocr": "к\nСтратегия адаптивного дизаина\n_ Используем стандартный список\nСтандартный способ создания ключевых точек:\n@media запросов\n<576px | >576px | >768px | >992px | >1200px\n№\nАльтернативный способ создания Используем ключевые точки\n@media запросов только там где ломается дизайн\n20px 7 >600рх | >900px",
        "source": "ВопросыCSS.docx"
      }
    ],
    "source": "ВопросыCSS.docx"
  },
  {
    "id": "user-109",
    "topic": "css",
    "question": "rem vs em",
    "answer": [
      "Так как em равен размеру пункта текущего шрифта, то rem относится к размеру шрифта корневого элемента. Обычно это тег <html>"
    ],
    "images": [
      {
        "path": "/imported-images/css-041.png",
        "ocr": "& Единицы измерения - гет\nМах + Follow\n® HTML <2 ® CSS\n<div class=\"block™> html {\n<р›Далеко-далеко за словесными горами в стране. f : 10рх; 7\np> }\n«block {\n}\n-block p {\nfont е: 1гет;\n}",
        "source": "ВопросыCSS.docx"
      }
    ],
    "source": "ВопросыCSS.docx"
  },
  {
    "id": "user-110",
    "topic": "css",
    "question": "Box-sizing",
    "answer": [
      "Параметр box-sizing, отвечает за то, как учитывать размеры padding, border и т.п. при расчете width и height элемента. Значение content-box, которое использовалось ранее и установлено сейчас на большинстве старых сайтов не учитывает данные параметры для width и height. Значение border-box, наоборот учитывает данные параметры и соответственно width и height у блока рассчитывается с учетом размером border и padding. На сегодняшний день считается хорошей практикой использования border-box у параметра box-sizing при создании новых сайтов."
    ],
    "images": [],
    "source": "ВопросыCSS.docx"
  },
  {
    "id": "user-111",
    "topic": "css",
    "question": "Position",
    "answer": [
      "Static – значение по умолчанию.",
      "Relative – значение похожее на static и немного на absolute. Такой элемент будет также как и static находится в потоке, но уже может быть подвержен позиционированию через стили top, left, bottom, left.",
      "Absolute – элемент с данным свойством будет вырван из потока и будет позиционироваться в рамках всей страницы.",
      "Fixed – элемент позиционируется относительно view-port браузера пользователя, т.е. относительно экрана.",
      "Если необходимо чтобы элемент с position: absolute был размещен поверх только какого-то определенного внутреннего элемента, а не относительно всей страницы, то элемент с position: absolute нужно обернуть в элемент с position: relative, а также задать расположение position: absolute элемента через top, right, bottom, left."
    ],
    "images": [],
    "source": "ВопросыCSS.docx"
  },
  {
    "id": "user-112",
    "topic": "css",
    "question": "Float",
    "answer": [
      "Float – можно использовать для img, чтобы картинка получила свойство обтекания, и если после нее идет какой-то текст, то он будет идти сразу за картинкой слева или справа (зависит от параметра left или right)"
    ],
    "images": [],
    "source": "ВопросыCSS.docx"
  },
  {
    "id": "user-113",
    "topic": "css",
    "question": "Letter-spacing",
    "answer": [
      "Данный стиль отвечает за расстояние между буквами слов (см. пример 10px) (аналогично работает и word-spacing, но для слов)",
      "Пример 1"
    ],
    "images": [
      {
        "path": "/imported-images/css-042.png",
        "ocr": "Далеко - далеко за\nсловесными\nгорами в стране\nгласных и\nсогласных живут\nрыбные тексты.",
        "source": "ВопросыCSS.docx"
      }
    ],
    "source": "ВопросыCSS.docx"
  },
  {
    "id": "user-114",
    "topic": "css",
    "question": "Text-indent",
    "answer": [
      "Text-indent задает отступ для первой строки текста, как отступ для красной строки (tab или табуляция в параграфах текста)"
    ],
    "images": [],
    "source": "ВопросыCSS.docx"
  },
  {
    "id": "user-115",
    "topic": "css",
    "question": "Font-style: oblique",
    "answer": [
      "Font-style: oblique – очень редкий случай установки наклонности шрифта. Редкий он потому, что существует более популярный его вариант font-style: italic, который также задает шрифту наклонность, но задает наклонность исходя из того, как эта наклонность прописана в стилях заданного шрифта (font-family), то есть если у какого-то семейства шрифтов нет своего поведения наклонности используя italic, необходимо использовать oblique (принужденный наклон)"
    ],
    "images": [],
    "source": "ВопросыCSS.docx"
  },
  {
    "id": "user-116",
    "topic": "css",
    "question": "Font",
    "answer": [
      "Иногда запись:",
      "font-size;",
      "font-family;",
      "line-height;",
      "font-weight;",
      "можно заменить всего одной командой. Это команда font. В данном случае параметры прописываются следующим образом:",
      "Font: weight size / line-height family",
      "(первый параметр font-weight, затем font-size, через / line-height и последний font-family)"
    ],
    "images": [],
    "source": "ВопросыCSS.docx"
  },
  {
    "id": "user-117",
    "topic": "css",
    "question": "Outline vs border",
    "answer": [
      "Для того, чтобы для какого-либо элемента задать явно видимую границу чаще всего используют border. В свою очередь outline используется для тех же случаев. Какой же элемент использовать лучше? Все зависит от требований. Если элементу необходимо скруглить эту границу или задать границу какого-то определенного типа (dotted, dashed), то лучше использовать border, но стоит учитывать, что размер border’а не идет в учет размера элемента и элемент становится больше в верстке. Если же никаких особых манипуляций с границей делать не нужно, можно воспользоваться outline. Outline идет в учет размера элемента, он не увеличивает элемент, но не обладает теми же возможностями, что и border."
    ],
    "images": [],
    "source": "ВопросыCSS.docx"
  },
  {
    "id": "user-118",
    "topic": "css",
    "question": "Box-shadow (также text-shadow)",
    "answer": [
      "Используется для создания тени для элемента. Имеет сложный синтаксис, поэтому рассмотрим несколько примеров.",
      "- box-shadow: inset 5px 3px #000;",
      "В данном случае тень отобразиться не как обычно для правого нижнего угла, а перейдет на верхний левый.",
      "- box-shadow: 5px 3px 10px #000;",
      "В данном примере уже тень располагается привычно в правом нижнем углу и также дополнительно появляется степень размытия. Для обычной записи box-shadow необходимо задать всего 3 параметра:",
      "- тень по вертикали;",
      "- тень по горизонтали;",
      "Это обязательные параметры (цвет необязательный). Но также к ним между 2м и 3м параметром можно вставить еще один – степень размытия, которая создает красивый эффект на примере выше и ради которой данный стиль чаще всего и используют.",
      "Также бывают случаи когда можно использовать аналогичные стили но уже для текста (test-shadow). Синтаксис там похожий и это полезно например когда нужно сделать большую тень текста как если бы это был фон. (см. пример)"
    ],
    "images": [
      {
        "path": "/imported-images/css-043.png",
        "ocr": "ВЕ",
        "source": "ВопросыCSS.docx"
      },
      {
        "path": "/imported-images/css-044.png",
        "ocr": "Ш",
        "source": "ВопросыCSS.docx"
      },
      {
        "path": "/imported-images/css-045.png",
        "ocr": "ДуиккволелекеоздаСоНОВосНЫ МИ Bg\nВЛОМ,\nубНЫ бе\nCSA TRAGER COSTAE EBD\nFREER. х",
        "source": "ВопросыCSS.docx"
      }
    ],
    "source": "ВопросыCSS.docx"
  },
  {
    "id": "user-119",
    "topic": "css",
    "question": "Background-size: cover vs contain",
    "answer": [
      "Если необходимо чтобы картинка полностью заполняла какой-то блок используем background-size: cover. Если необходимо чтобы вся картинка входила в блок, но возможно не полностью его заполняла используем background-size: contain."
    ],
    "images": [],
    "source": "ВопросыCSS.docx"
  }
];
