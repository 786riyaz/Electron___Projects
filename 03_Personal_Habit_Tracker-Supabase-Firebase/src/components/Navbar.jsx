'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
export default function Navbar() {
  const pathname = usePathname();
  const links = [
    { href: '/tracker', icon: 'M4 12l5 5L20 6', label: 'Tracker' },
    { href: '/todo', icon: 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01', label: 'ToDo' },
    { href: '/dashboard', icon: 'M5 20V10M12 20V4M19 20v-7', label: 'Dashboard' },
    { href: '/month-view', icon: 'M4 5h16v15H4zM4 10h16M9 3v4M15 3v4', label: 'Month View' },
    { href: '/setup', icon: 'M4 7h10M18 7h2M4 17h4M12 17h8M16 5v4M10 15v4', label: 'Setup' },
  ];
  return (
    <nav className="top-nav">
      {links.map((l) => (
        <Link key={l.href} href={l.href} className={pathname === l.href ? 'active' : ''}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={l.icon} /></svg>
          {l.label}
        </Link>
      ))}
    </nav>
  );
}
