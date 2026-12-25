'use client';
import { useState } from 'react';
export default function PasswordInput(props) {
  const [show, setShow] = useState(false);
  return (
    <span className="password">
      <input {...props} type={show ? 'text' : 'password'} />
      <button type="button" onClick={() => setShow(!show)} aria-pressed={show}
        aria-label={show ? 'Hide password' : 'Show password'}>
        {show ? 'Hide' : 'Show'}
      </button>
    </span>
  );
}
