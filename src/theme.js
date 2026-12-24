// Colors for canvas. The same themes for the markup are set by variables in style.css.
const THEMES = {
  light: {
    paper: '#fff', ink: '#1b2330', grid: '#e4e8ed', axis: '#a3adba', label: '#5b6675',
    dash: 'rgba(27,35,48,.55)', curve: '0.62 0.17', empty: [0.94, 0.95, 0.96], flow: '#c2410c',
  },
  dark: {
    paper: '#141a22', ink: '#e6eaf0', grid: '#28313e', axis: '#5d6a7b', label: '#9aa6b5',
    dash: 'rgba(230,234,240,.55)', curve: '0.74 0.15', empty: [0.11, 0.141, 0.188], flow: '#ffb38a',
  },
};

export const colors = { ...THEMES.light };

export function applyTheme(name) {
  Object.assign(colors, THEMES[name] || THEMES.light);
  document.documentElement.dataset.theme = name;
}

export const systemTheme = () => (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
