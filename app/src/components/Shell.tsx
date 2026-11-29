import { useState, type ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useSiteContent } from '../lib/hooks';
import { HomeBackground } from './HomeBackground';

const THEME_KEY = 'nd-theme';
const BG_ANIMATION_KEY = 'nd-bg-animation-enabled';
type ThemeMode = 'light' | 'dark';

const destinations = [
    { to: '/', label: 'Home', icon: 'M3 11 12 4l9 7M5 10v10h14V10M10 20v-6h4v6' },
    { to: '/experience/', label: 'Experience', icon: 'M3 8h18v12H3zM8 8V4h8v4M3 13h18M10 13v2h4v-2' },
    { to: '/thoughts/', label: 'Thoughts', icon: 'M6 3h12v18H6zM9 8h6M9 12h6M9 16h4' },
];

const socials = [
    { key: 'github', label: 'GitHub', file: 'github' },
    { key: 'linkedin', label: 'LinkedIn', file: 'linkedin' },
    { key: 'instagram', label: 'Instagram', file: 'instagram' },
    { key: 'x', label: 'X', file: 'twitter' },
] as const;

function initialBackgroundEnabled() {
    try {
        const stored = localStorage.getItem(BG_ANIMATION_KEY);
        if (stored !== null) return stored === 'true';
    } catch {
        // Storage can be unavailable in embedded or private contexts.
    }
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function savePreference(key: string, value: string) {
    try {
        localStorage.setItem(key, value);
    } catch {
        // The control still works for the current visit.
    }
}

export function Shell({ children }: { children: ReactNode }) {
    const { site } = useSiteContent();
    const [theme, setTheme] = useState<ThemeMode>(() =>
        document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark'
    );
    const [backgroundEnabled, setBackgroundEnabled] = useState(initialBackgroundEnabled);

    function toggleTheme() {
        const next = theme === 'dark' ? 'light' : 'dark';
        setTheme(next);
        savePreference(THEME_KEY, next);
        document.documentElement.setAttribute('data-theme', next);
        document.documentElement.style.colorScheme = next;
    }

    function toggleBackground() {
        const next = !backgroundEnabled;
        setBackgroundEnabled(next);
        savePreference(BG_ANIMATION_KEY, String(next));
    }

    return (
        <>
            <div className="site-wallpaper" aria-hidden="true" />
            {backgroundEnabled && <HomeBackground />}
            <div className="site-shell">
                <header className="site-header glass-surface">
                    <Link className="site-brand glass-surface" to="/">{site.name}</Link>
                    <div className="site-quick-actions">
                        {socials.map(({ key, label, file }) => (
                            <a
                                key={key}
                                className="site-control glass-surface"
                                href={site.socials[key]}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={label}
                                title={label}
                            >
                                <img className="topbar-social-icon" src={`/assets/socials/${file}.svg`} alt="" />
                            </a>
                        ))}
                        <button
                            className="site-control glass-surface"
                            type="button"
                            onClick={toggleTheme}
                            aria-label="Dark mode"
                            aria-pressed={theme === 'dark'}
                            title="Dark mode"
                        >
                            <span aria-hidden="true">{theme === 'dark' ? '☾' : '☀︎'}</span>
                        </button>
                        <button
                            className="site-control site-effects glass-surface"
                            type="button"
                            onClick={toggleBackground}
                            aria-label="Background animation"
                            aria-pressed={backgroundEnabled}
                            title="Background animation"
                        >
                            <span aria-hidden="true">FX</span>
                        </button>
                    </div>
                </header>
                <nav className="site-dock glass-surface" aria-label="Main navigation">
                    {destinations.map(({ to, label, icon }) => (
                        <NavLink key={to} className="site-nav-link" to={to} end={to === '/'}>
                            <span className="site-app-icon glass-surface" aria-hidden="true">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
                                    <path d={icon} />
                                </svg>
                            </span>
                            {label}
                        </NavLink>
                    ))}
                </nav>
                <main className="page">
                    {children}
                    <footer className="site-footer" aria-label="Footer">
                        <p className="site-footer-credit">{site.footer_credit}.</p>
                        <a className="site-footer-link" href={site.source_url} target="_blank" rel="noopener noreferrer">Source code</a>
                    </footer>
                </main>
            </div>
        </>
    );
}
