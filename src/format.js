// Numbers for display and for writing back into formula text.

const trim = (x, digits) => String(+x.toPrecision(digits)).replace('-', '−');

function join(re, im) {
  if (!im) return re || '0';
  const body = im.replace(/^−/, '');
  const imag = body === '1' ? 'i' : body + 'i';
  if (!re) return (im.startsWith('−') ? '−' : '') + imag;
  return `${re} ${im.startsWith('−') ? '−' : '+'} ${imag}`;
}

/** 6 significant digits; anything below the error counts as zero. */
export function show(v, err = 0, digits = 6) {
  const eps = Math.max(1e-10, 4 * err, (err > 0 ? 1e-8 : 1e-13) * Math.hypot(v[0], v[1]));
  const part = (x) => (Math.abs(x) <= eps ? '' : trim(x, digits));
  return join(part(v[0]), part(v[1]));
}

// "3π/2" if x matches a simple fraction of π, otherwise null.
function piMultiple(x) {
  if (Math.abs(x) < 1e-10) return '';
  for (const d of [1, 2, 3, 4, 6, 8, 12]) {
    const n = Math.round((x / Math.PI) * d);
    if (n === 0 || Math.abs(n) > 48 || Math.abs((x / Math.PI) * d - n) > 2e-9 * Math.abs(n)) continue;
    const a = Math.abs(n) === 1 ? '' : Math.abs(n);
    return `${n < 0 ? '−' : ''}${a}π${d === 1 ? '' : '/' + d}`;
  }
  return null;
}

export function showPi(v) {
  const re = piMultiple(v[0]), im = piMultiple(v[1]);
  if (re === null || im === null || (!re && !im)) return null;
  return join(re, im);
}

export const round = (x, digits) => +x.toFixed(digits) + 0;

/** Writes a number the parser will understand. withI is for point rows: "p = 1+0i" stays a point. */
export function write(v, digits, withI = false) {
  const re = round(v[0], digits), im = round(v[1], digits);
  if (im === 0 && !withI) return String(re);
  const imag = `${Math.abs(im) === 1 ? '' : Math.abs(im)}i`;
  if (re === 0 && !withI) return (im < 0 ? '-' : '') + imag;
  return `${re}${im < 0 ? '-' : '+'}${imag}`;
}
