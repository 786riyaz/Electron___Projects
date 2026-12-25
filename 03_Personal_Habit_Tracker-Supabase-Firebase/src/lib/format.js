// One place for how dates (DD MMM YY) and times (12-hour AM/PM) are shown.
const M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const fmtDate = (v) => { const [y, m, d] = v.split('-'); return `${d} ${M[m - 1]} ${y.slice(2)}`; };
export const fmtMonth = (v) => { const [y, m] = v.split('-'); return `${M[m - 1]} ${y.slice(2)}`; };
export const fmtTime = (v) => {
  const [h, m] = v.split(':').map(Number);
  return `${String(h % 12 || 12).padStart(2, '0')}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
};
