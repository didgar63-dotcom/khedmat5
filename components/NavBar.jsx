"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
export default function NavBar(){const pathname = usePathname();
  const Item = ({href,label}) => <Link href={href} className={`navlink ${pathname===href ? 'active' : ''}`}>{label}</Link>;
  return (
    <header className="nav">
      <div className="container flex items-center justify-between py-3">
        <div className="font-extrabold text-xl">آکادمی دیدگر</div>
        <nav className="flex gap-2 items-center">
          <Item href='/' label='خانه' />
          <Item href='/courses' label='دوره‌ها' />
          <Item href='/teachers' label='اساتید' />
          <Item href='/contact' label='تماس با ما' />
          <Item href='/login' label='ورود' />
        </nav>
      </div>
    </header>
  );
}
