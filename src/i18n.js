// Two languages. The Russian string itself is the translation key, substitutions are written as {}.
// T`…${x}…` is for strings with substitutions, tr('…') for ready strings.
let lang = 'ru';
export const setLang = (value) => { lang = value === 'en' ? 'en' : 'ru'; };
export const getLang = () => lang;

export const EN = {
  // formula parsing
  'Непонятный символ «{}»': 'Unknown symbol "{}"',
  'Лишняя закрывающая скобка': 'Extra closing bracket',
  'Не понимаю «{}» в этом месте': 'Did not expect "{}" here',
  'Ожидалось «{}»': 'Expected "{}"',
  'Пустое выражение': 'Empty expression',
  'Выражение обрывается': 'The expression ends too early',
  'Не закрыта скобка': 'A bracket is not closed',
  'Не закрыт модуль |…|': 'The modulus |…| is not closed',
  'Не хватает выражения перед «{}»': 'Something is missing before "{}"',
  'Под интегралом пусто': 'The integrand is empty',
  '{} — контур, числом его подставить нельзя': '{} is a contour, it cannot be used as a number',
  '{}(…) задаёт контур: вынеси его в отдельную строку': '{}(…) defines a contour: put it on its own line',
  'Здесь нет переменной z: нужна функция, например f(z) = …': 'There is no variable z here: define a function such as f(z) = …',
  '«{}» без знака ∮': '"{}" without ∮',
  'Не знаю, что такое «{}»': 'I do not know what "{}" is',
  'После {} нужны скобки: {}(z)': '{} needs brackets: {}(z)',
  '{}: аргументов должно быть {}, а не {}': '{} takes {} argument(s), got {}',
  'Не хватает d{} в конце интеграла': 'd{} is missing at the end of the integral',
  'В интеграле не хватает dz': 'dz is missing in the integral',
  'Пиши int(f(z), γ)': 'Write int(f(z), γ)',
  'После ∮ нужен контур: ∮_γ f dz': 'A contour must follow ∮: ∮_γ f dz',
  'Нет контура «{}». Задай его строкой {} = circle(0, 1)': 'There is no contour "{}". Define it: {} = circle(0, 1)',
  'Пиши {}': 'Write {}',
  'circle(центр, радиус) или circle(центр, радиус, обороты)': 'circle(center, radius) or circle(center, radius, turns)',
  // scene
  'Имя {} уже занято': 'The name {} is already taken',
  'Ошибка': 'Error',
  'Параметры функции: имена через запятую, например f(z)': 'Function parameters are names separated by commas, for example f(z)',
  'z занято: это точка плоскости. Возьми другое имя': 'z is reserved for a point of the plane. Use another name',
  'Имя {} занято': 'The name {} is reserved',
  'Слева от «=» должно быть имя: f(z) = … или a = …': 'The left side of "=" must be a name: f(z) = … or a = …',
  'Контур не может зависеть от аргумента': 'A contour cannot depend on an argument',
  'Определение ссылается само на себя': 'The definition refers to itself',
  'Ошибка в строке {}': 'There is an error in line {}',
  'Значение не определено': 'The value is undefined',
  '{} не определено': '{} is undefined',
  'Контур нельзя использовать как число': 'A contour cannot be used as a number',
  '{}: нужно вещественное число': '{}: a real number is needed',
  'Радиус': 'Radius',
  'Число оборотов': 'Number of turns',
  'Радиус должен быть больше нуля': 'The radius must be positive',
  'Число оборотов: от -50 до 50, кроме нуля': 'The number of turns must be from -50 to 50 and not zero',
  'Номера слагаемых: целые, не больше 500 штук': 'Term numbers must be integers, at most 500 terms',
  'Контур стянут в точку': 'The contour is a single point',
  'Контур уходит в бесконечность': 'The contour goes to infinity',
  'На плоскости рисуются функции одной переменной': 'Only functions of one variable can be plotted',
  'Интеграл с параметром z пока не рисуется, только считается в точке': 'An integral depending on z cannot be plotted yet, only evaluated at a point',
  'Видеокарта не приняла эту формулу': 'The graphics card rejected this formula',
  'Нужен браузер с WebGL2': 'A browser with WebGL2 is required',
  // interface
  'Контур': 'Contour',
  'Контур: комплексный калькулятор': 'Contour: complex calculator',
  'Примеры': 'Examples',
  'Пустая сцена': 'Empty scene',
  'Ссылка': 'Link',
  'Скопировано': 'Copied',
  'В адресе': 'In the URL',
  'Скопировать ссылку на эту сцену': 'Copy a link to this scene',
  'Тёмная или светлая тема': 'Dark or light theme',
  '+ строка': '+ line',
  'Инструменты': 'Tools',
  'Листы': 'Sheets',
  'Все ветви многозначной функции сразу': 'All branches of a multivalued function at once',
  'У функции с интегралом листы не строятся': 'Sheets are not built for a function with an integral',
  'Слишком много ветвей: {}': 'Too many branches: {}',
  '{} берёт две величины: {}(z, T), периоды 1 и T': '{} takes two values: {}(z, T), with periods 1 and T',
  'Включи портрет функции, и здесь появятся все её ветви.': 'Turn on the portrait of a function, and all its branches will appear here.',
  'Листов: {}, высота {} {}': 'Sheets: {}, the height is {} {}',
  'После обхода {}: {} → {}': 'After the trip along {}: {} → {}',
  'Формулы': 'Formulas',
  'Что можно писать': 'What you can type',
  'функция, рисуется портретом': 'a function, drawn as a portrait',
  'слайдер': 'a slider',
  'точка, таскается мышкой': 'a point you can drag',
  'окружность;': 'a circle;',
  'по часовой': 'goes clockwise',
  'отрезок': 'a segment',
  'ломаная;': 'a polyline;',
  'замкнутая': 'is closed',
  'кривая z(t)': 'a curve z(t)',
  'ломаная из частичных сумм ряда': 'a polyline of partial sums of a series',
  'интеграл; без символов': 'an integral; without symbols:',
  'Функции: exp ln sqrt sin cos tan sinh cosh tanh asin acos atan gamma zeta abs arg re im conj, wp(z, T) с периодами 1 и T. Константы: i e π. Ветви главные,': 'Functions: exp ln sqrt sin cos tan sinh cosh tanh asin acos atan gamma zeta abs arg re im conj, wp(z, T) with periods 1 and T. Constants: i e π. Branches are principal,',
  'читается как': 'means',
  'Инструмент': 'Tool',
  'Двигать': 'Move',
  'Окружность': 'Circle',
  'Отрезок': 'Segment',
  'От руки': 'Freehand',
  'Раскраска': 'Coloring',
  'Фаза': 'Phase',
  '+ модуль': '+ modulus',
  '+ сетка': '+ grid',
  'Цвет показывает аргумент f(z)': 'Color shows the argument of f(z)',
  'Полосы: |f| растёт вдвое': 'Bands: |f| doubles',
  'Клетки сохраняют углы там, где f′ ≠ 0': 'Tiles keep their angles where f′ ≠ 0',
  'Вернуть вид': 'Reset the view',
  'Что показывать': 'What to show',
  'Интеграл': 'Integral',
  'Образ': 'Image',
  'Куда функция увела контуры': 'Where the function sent the contours',
  'Рельеф': 'Relief',
  'Высота равна |f|': 'The height is |f|',
  'Рельеф |f|, его можно вращать': 'The relief of |f|, drag to rotate',
  'Включи портрет функции, и здесь появится рельеф её модуля.': 'Turn on the portrait of a function to see the relief of its modulus here.',
  'Плоскость интеграла': 'Integral plane',
  'Обход': 'Trace',
  'Пауза': 'Pause',
  'Пройденная доля контура': 'Fraction of the contour covered',
  'Шагов': 'Steps',
  'Формула': 'Formula',
  'Удалить строку': 'Delete the line',
  'Значение': 'Value',
  'Минимум': 'Minimum',
  'Максимум': 'Maximum',
  'Вставить {}': 'Insert {}',
  'Показать портрет этой функции': 'Show the portrait of this function',
  'Показать ломаную этого интеграла': 'Show the path of this integral',
  'Нужны функция с включённым портретом и контур. Здесь появится образ контура.': 'Add a contour and a function whose portrait is on. The image of the contour will appear here.',
  'Плоскость w = f(z)': 'The plane w = f(z)',
  'Плоскость w, оборотов вокруг нуля: {}': 'The w plane, turns around zero: {}',
  'Область на плоскости w = f(z)': 'The region on the plane w = f(z)',
  'Деформация: {}%': 'Deformation: {}%',
  'Деформация': 'Deform',
  'Сетка': 'Mesh',
  'нет': 'none',
  'клетки': 'cells',
  'лучи': 'rays',
  'Отменить (Ctrl+Z)': 'Undo (Ctrl+Z)',
  'Вернуть (Ctrl+Shift+Z)': 'Redo (Ctrl+Shift+Z)',
  'Сохранить картинку PNG': 'Save the picture as PNG',
  'Сохранить эту картинку PNG': 'Save this picture as PNG',
  'Контур проходит через особенность. Интеграл расходится, сдвинь контур.': 'The contour passes through a singularity. The integral diverges, move the contour.',
  'Нарисуй контур на плоскости. Здесь появится сумма шагов f(z)·dz: её конец и есть интеграл.': 'Draw a contour on the plane. The sum of the steps f(z)·dz will appear here, and its end point is the integral.',
  'Сам интеграл из строки {}, без множителей': 'The bare integral from line {}, without factors',
  'Сумма из {} шагов: {}': 'Sum of {} steps: {}',
  'Контур проходит через особенность {}: интеграл расходится': 'The contour passes through the singularity {}: the integral diverges',
  'f рвётся на контуре в точке {}, похоже на разрез. Теорема о вычетах неприменима': 'f jumps on the contour at {}, probably a branch cut. The residue theorem does not apply',
  'Функция слишком быстро меняется на контуре, значение неточное': 'The function changes too fast on the contour, the value is inaccurate',
  'Поле': 'Field',
  'Поле Пойи: вектор, сопряжённый к f(z). Интеграл равен работе поля плюс i, умноженное на поток': 'Pólya field: the conjugate of f(z) as a vector. The integral equals the work of the field plus i times its flux',
  'Сфера': 'Sphere',
  'Сфера Римана, её можно вращать': 'The Riemann sphere, drag to rotate',
  'работа {}, поток {}': 'work {}, flux {}',
  'производная своей функции': 'the derivative of your function',
  '{} не имеет комплексной производной': '{} has no complex derivative',
  'Производную {} я не умею брать': 'The derivative of {} is not supported',
  'Интеграл по параметру я не дифференцирую': 'Integrals depending on a parameter cannot be differentiated',
  'Слишком много производных': 'Too many derivatives',
  "Производная берётся у своей функции одной переменной: f(z) = …, потом f'(z)": "Only your own functions of one variable can be differentiated: f(z) = …, then f'(z)",
  // answer checking
  'Введи ответ': 'Type an answer',
  'Нужно число, без z': 'A number is needed, without z',
  // examples
  'Почему ∮ dz/z = 2πi': 'Why ∮ dz/z = 2πi',
  'Нажми «Обход». Каждый шаг f·dz смотрит вверх, поэтому ломаная прямая. Потом перетащи окружность за центр так, чтобы ноль оказался снаружи.': 'Press Trace. Every step f·dz points up, so the path is straight. Then drag the circle by its center until zero is outside.',
  'Два полюса и параметр': 'Two poles and a parameter',
  'Меняй a: полюса ±i√a двигаются, и интеграл скачет в тот момент, когда полюс проходит через контур.': 'Change a: the poles ±i√a move, and the integral jumps at the moment a pole crosses the contour.',
  'Интеграл зависит от пути': 'The integral depends on the path',
  'Концы у путей общие. Для conj(z) ответы разные, для z² одинаковые: замени формулу f.': 'The paths share their end points. For conj(z) the answers differ, for z² they agree: change the formula of f.',
  'Контур через разрез': 'A contour across a branch cut',
  'У √z разрез по отрицательной полуоси. Контур его пересекает, крестик показывает где. Число посчитано, но теорема Коши здесь не работает.': 'The cut of √z runs along the negative axis. The contour crosses it, and the cross shows where. The number is computed, but Cauchy\'s theorem does not work here.',
  'Существенная особенность e^(1/z)': 'The essential singularity of e^(1/z)',
  'Приближай колёсиком к нулю: цвета сгущаются без конца. Интеграл при этом спокойно равен 2πi, вычет равен 1.': 'Zoom in on zero with the wheel: the colors keep crowding forever. The integral is still 2πi, the residue is 1.',
  'Интегральная формула Коши': 'Cauchy\'s integral formula',
  'Двигай точку p. Пока она внутри γ, интеграл даёт g(p). Снаружи получится ноль.': 'Move the point p. While it is inside γ, the integral gives g(p). Outside it gives zero.',
  'Гамма-функция': 'The gamma function',
  'Нули дзета-функции': 'Zeros of the zeta function',
  'Нули стоят на прямой Re z = 1/2. Двигай T: по принципу аргумента счётчик в панели «Образ» прибавляет по обороту на каждый ноль внутри прямоугольника.': 'The zeros stand on the line Re z = 1/2. Move T: by the argument principle the counter in the Image panel adds one turn for every zero inside the rectangle.',
  'Полюса в 0, −1, −2, … Вычет в точке −n равен (−1)ⁿ/n!. Двигай окружность вдоль оси и смотри на I/2πi.': 'Poles at 0, −1, −2, … The residue at −n is (−1)ⁿ/n!. Move the circle along the axis and watch I/2πi.',
  'Несобственный интеграл через полуокружность': 'An improper integral through a semicircle',
  'Увеличивай R: вклад дуги уходит в ноль, отрезок даёт ∫ dx/(1+x²) = π.': 'Increase R: the arc contributes less and less, and the segment gives ∫ dx/(1+x²) = π.',
};

export const tr = (text) => (lang === 'en' ? EN[text] ?? text : text);

export function T(strings, ...values) {
  const parts = tr(strings.join('{}')).split('{}');
  return parts.map((p, k) => p + (k < parts.length - 1 ? values[k] : '')).join('');
}

const originals = new WeakMap(); // node or element -> Russian text

/** Translates ready markup: texts and tooltips. Nodes with data-raw are left alone. */
export function translatePage(root) {
  const swap = (node, slot, get, set) => {
    if (!originals.has(node)) originals.set(node, {});
    const saved = originals.get(node);
    saved[slot] ??= get();
    const core = saved[slot].trim().replace(/\s+/g, ' ');
    if (core in EN) set(saved[slot].replace(saved[slot].trim(), () => tr(core)));
  };
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const n = walker.currentNode;
    if (!n.parentElement.closest('[data-raw], script, style')) swap(n, 'text', () => n.data, (v) => { n.data = v; });
  }
  for (const e of root.querySelectorAll('[title], [aria-label]')) {
    if (e.closest('[data-raw]')) continue;
    for (const a of ['title', 'aria-label']) if (e.hasAttribute(a)) swap(e, a, () => e.getAttribute(a), (v) => e.setAttribute(a, v));
  }
}
