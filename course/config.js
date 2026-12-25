// Everything the shell in site/ needs to know about this course. The map is in map.js and map.css, the calculator in src/.
export const COURSE = {
  id: 'contour',     // prefix of the keys in the browser storage: courses on one domain share it
  engine: 'contour', // name of the separate page with the calculator
  icon: `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><circle cx='16' cy='16' r='11' fill='none' stroke='%23c2410c' stroke-width='4'/><circle cx='16' cy='16' r='3'/></svg>`,
  ru: {
    brand: 'Контур', site: 'Контур: основы ТФКП',
    heading: 'Основы ТФКП, виток за витком',
    intro: 'Пятьдесят шесть уроков: от умножения точек плоскости до вычетов, геометрии Лобачевского, критерия Найквиста, простых чисел и эллиптических кривых. Многие объяснения опираются на книгу Тристана Нидэма Visual Complex Analysis. Нужны производные, интегралы и немного терпения. Рядом с текстом открыт калькулятор, в нём можно всё потрогать, а в конце каждого урока есть задачи.',
    mapLabel: 'Уроки на спирали вокруг нуля', searchFor: 'например, лемма Жордана',
    placeholder: 'например 2πi или 1/2', placeholderF: (v) => `формула от ${v}`, // hints in the fields for answers
    book: (s) => `Подробнее у Нидэма, Visual Complex Analysis: §${s}`, // under lessons with a "book:" line
  },
  en: {
    brand: 'Contour', site: 'Contour: basics of complex analysis',
    heading: 'Complex analysis, turn by turn',
    intro: 'Fifty-six lessons, from multiplying points of the plane to residues, hyperbolic geometry, the Nyquist criterion, prime numbers and elliptic curves. Many explanations draw on Tristan Needham\'s Visual Complex Analysis. You need derivatives, integrals and some patience. A calculator sits next to the text so you can try everything, and every lesson ends with problems.',
    mapLabel: 'Lessons on a spiral around zero', searchFor: "for example, Jordan's lemma",
    placeholder: 'for example 2πi or 1/2', placeholderF: (v) => `a formula in ${v}`, // hints in the fields for answers
    book: (s) => `More in Needham, Visual Complex Analysis: §${s}`, // under lessons with a "book:" line
  },
};
