'use client';
import { fmtDate, fmtMonth, fmtTime } from '@/lib/format';
const KIND = { date: [fmtDate, 'DD MMM YY'], time: [fmtTime, '--:-- AM/PM'], month: [fmtMonth, 'MMM YY'] };
// Shows our own format; the hidden native input still provides the picker and the value.
export default function Pick({ type, value, className = '', style, onChange, ...rest }) {
  const [format, empty] = KIND[type];
  const optional = !(rest['aria-label'] === undefined && type !== 'time') && type !== 'month';
  return (
    <span className={`pick ${className}`} style={style}>
      <span key={value} className="v">{value ? format(value) : empty}</span>
      <input {...rest} type={type} value={value} onChange={onChange}
        onClick={(e) => { e.stopPropagation(); try { e.currentTarget.showPicker(); } catch {} }} />
      {value && optional && (
        <button type="button" aria-label="Clear" onClick={(e) => { e.preventDefault(); onChange({ target: { value: '' } }); }}>×</button>
      )}
    </span>
  );
}
