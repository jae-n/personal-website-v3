import { useEffect } from 'react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { content } from './content';
import MoonToggle from './components/MoonToggle';
import Home from './pages/Home';
import About from './pages/About';
import Experience from './pages/Experience';
import Projects from './pages/Projects';
import Contact from './pages/Contact';

const pages = [['About', About], ['Experience', Experience], ['Projects', Projects], ['Contact', Contact]];

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo(0, 0), [pathname]);

  return (
    <>
      <header className="nav">
        <Link to="/" className="brand">{content.name}</Link>
        <nav>
          {pages.map(([label]) => <NavLink key={label} to={`/${label.toLowerCase()}`}>{label}</NavLink>)}
          <MoonToggle />
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          {pages.map(([label, Page]) => <Route key={label} path={`/${label.toLowerCase()}`} element={<Page />} />)}
          <Route path="*" element={<section className="page"><h1>Page not found</h1><Link to="/">Go to the homepage</Link></section>} />
        </Routes>
      </main>
      <footer>© {new Date().getFullYear()} {content.name}</footer>
    </>
  );
}
