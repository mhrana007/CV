import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from 'next-themes';
import { Menu, Moon, Sun, Monitor, Download, X } from 'lucide-react';
import { profile } from '@/data/portfolio';

const links = [
  ['About', '#about'], ['Skills', '#skills'], ['Experience', '#experience'], ['Projects', '#projects'], ['Contact', '#contact'],
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('about');
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: '-25% 0px -65% 0px', threshold: [0, 0.25, 0.5] });
    links.forEach(([, href]) => {
      const section = document.querySelector(href);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  const resume = `${import.meta.env.BASE_URL}Mehedi_Hasan_CV.pdf`;
  return <header className="site-header">
    <div className="nav-wrap">
      <Link className="brand" to="/"><span className="monogram">MH</span><span>Mehedi Hasan</span></Link>
      <nav id="mobile-navigation" className={open ? 'primary-nav open' : 'primary-nav'} aria-label="Main navigation">
        {links.map(([label, href]) => <a key={href} href={href} aria-current={active === href.slice(1) ? 'location' : undefined} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <div className="nav-actions">
        <label className="theme-control">
          <span className="sr-only">Color theme</span>
          <Sun size={15} aria-hidden="true" />
          <select value={theme ?? 'system'} onChange={(event) => setTheme(event.target.value)} aria-label="Color theme">
            <option value="light">Light</option><option value="dark">Dark</option><option value="system">System</option>
          </select>
          <Moon size={15} className="theme-moon" aria-hidden="true" />
          <Monitor size={15} className="theme-monitor" aria-hidden="true" />
        </label>
        <a className="nav-resume" href={resume} target="_blank" rel="noreferrer" aria-label="Open resume PDF"><Download size={15} /> <span>Resume</span></a>
        <button className="menu-toggle" type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
      </div>
    </div>
  </header>;
}

export function SiteFooter() {
  return <footer className="site-footer"><span>© {new Date().getFullYear()} {profile.name}</span><a href="#top">Back to top ↑</a></footer>;
}
