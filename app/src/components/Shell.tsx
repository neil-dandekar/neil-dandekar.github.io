import React, { useEffect, useMemo, useState } from 'react';
import LiquidGlass from 'liquid-glass-react';
import { Link, useLocation } from 'react-router-dom';
import { useSiteContent } from '../lib/hooks';
import { HomeBackground } from './HomeBackground';

const THEME_KEY = 'nd-theme';
const BG_ANIMATION_KEY = 'nd-bg-animation-enabled';
type ThemeMode = 'light' | 'dark';

type SocialEntry = {
  key: 'github' | 'linkedin' | 'instagram' | 'x';
  href: string;
  label: string;
  iconSrc: string;
};

function initialTheme(): ThemeMode {
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
}

function initialBackgroundEnabled() {
  const stored = localStorage.getItem(BG_ANIMATION_KEY);
  if (stored === 'true') return true;
  if (stored === 'false') return false;
  return true;
}

export function Shell({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const content = useSiteContent();
  const [theme, setTheme] = useState<ThemeMode>(initialTheme);
  const [backgroundEnabled, setBackgroundEnabled] = useState<boolean>(initialBackgroundEnabled);
  const [mouseState, setMouseState] = useState({
    x: 0,
    y: 0,
    offsetX: 0,
    offsetY: 0,
  });

  const rootName = useMemo(() => {
    const siteName = content.site.name;
    return siteName.toLowerCase().replace(/[^a-z0-9]+/g, '');
  }, [content]);

  const pathSegments = location.pathname.split('/').filter(Boolean);
  const currentLeaf = pathSegments.length === 0 ? 'home' : pathSegments.join('/');
  const showBackground = backgroundEnabled;

  const socialEntries: SocialEntry[] = [
    {
      key: 'github',
      href: content.site.socials.github,
      label: 'GitHub',
      iconSrc: '/assets/socials/github.svg',
    },
    {
      key: 'linkedin',
      href: content.site.socials.linkedin,
      label: 'LinkedIn',
      iconSrc: '/assets/socials/linkedin.svg',
    },
    {
      key: 'instagram',
      href: content.site.socials.instagram,
      label: 'Instagram',
      iconSrc: '/assets/socials/instagram.svg',
    },
    {
      key: 'x',
      href: content.site.socials.x,
      label: 'X',
      iconSrc: '/assets/socials/twitter.svg',
    },
  ];

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    localStorage.setItem(THEME_KEY, next);
    document.documentElement.setAttribute('data-theme', next);
    document.documentElement.style.colorScheme = next;
  };

  const toggleBackground = () => {
    const next = !backgroundEnabled;
    setBackgroundEnabled(next);
    localStorage.setItem(BG_ANIMATION_KEY, String(next));
  };

  useEffect(() => {
    const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
    const updateFromPointer = (clientX: number, clientY: number) => {
      const viewportWidth = Math.max(window.innerWidth, 1);
      const viewportHeight = Math.max(window.innerHeight, 1);
      const dx = clientX - viewportWidth / 2;
      const dy = clientY - viewportHeight / 2;
      setMouseState({
        x: clientX,
        y: clientY,
        offsetX: clamp((dx / viewportWidth) * 100, -50, 50),
        offsetY: clamp((dy / viewportHeight) * 100, -50, 50),
      });
    };

    updateFromPointer(window.innerWidth / 2, window.innerHeight / 2);

    const handleMouseMove = (event: MouseEvent) => {
      updateFromPointer(event.clientX, event.clientY);
    };
    const handleMouseLeave = () => {
      updateFromPointer(window.innerWidth / 2, window.innerHeight / 2);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const mouseProps = {
    globalMousePos: { x: mouseState.x, y: mouseState.y },
    mouseOffset: { x: mouseState.offsetX, y: mouseState.offsetY },
  };

  const renderLiquidSocial = (entry: SocialEntry) => (
    <div className="topbar-social-wrap" key={entry.key}>
      <LiquidGlass
        className="topbar-social-glass"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: '100%',
          height: '100%',
        }}
        cornerRadius={999}
        mode="standard"
        blurAmount={0.072}
        saturation={128}
        displacementScale={30}
        aberrationIntensity={1.6}
        elasticity={0}
        overLight={false}
        padding="0"
        {...mouseProps}
      >
        <a
          className="topbar-icon-btn topbar-social-btn"
          href={entry.href}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={entry.label}
        >
          <img className="topbar-social-icon" src={entry.iconSrc} alt="" aria-hidden="true" loading="lazy" decoding="async" />
        </a>
      </LiquidGlass>
    </div>
  );

  const homeTopbar = (
    <div className="topbar-liquid-shell" aria-label="Current path and quick links">
      <LiquidGlass
        className="topbar-liquid"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: '100%',
          height: '100%',
        }}
        cornerRadius={14}
        mode="standard"
        blurAmount={0.08}
        saturation={128}
        displacementScale={46}
        aberrationIntensity={2}
        elasticity={0}
        overLight={false}
        padding="0"
        {...mouseProps}
      >
        <section className="topbar topbar-liquid-content">
          <p className="fs-path topbar-path topbar-path-accent">
            <span className="fs-prefix">{rootName}</span>
            <span className="fs-sep">/</span>
            <span className="fs-path-current">{currentLeaf}</span>
          </p>
          <div className="topbar-actions topbar-actions-liquid">
            <div className="topbar-socials topbar-socials-liquid">
              {socialEntries.map((entry) => renderLiquidSocial(entry))}
            </div>
            <div className="topbar-utility topbar-utility-liquid">
              <div className="topbar-social-wrap">
                <LiquidGlass
                  className="topbar-social-glass"
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    width: '100%',
                    height: '100%',
                  }}
                  cornerRadius={999}
                  mode="standard"
                  blurAmount={0.072}
                  saturation={128}
                  displacementScale={30}
                  aberrationIntensity={1.6}
                  elasticity={0}
                  overLight={false}
                  padding="0"
                  {...mouseProps}
                >
                  <button
                    className="theme-toggle topbar-icon-btn topbar-social-btn"
                    type="button"
                    onClick={toggleTheme}
                    aria-label="Toggle theme"
                    aria-pressed={theme === 'dark'}
                  >
                    <span className="theme-icon theme-sun" aria-hidden="true">☀</span>
                    <span className="theme-icon theme-moon" aria-hidden="true">☾</span>
                  </button>
                </LiquidGlass>
              </div>
            </div>
          </div>
        </section>
      </LiquidGlass>
    </div>
  );

  const topbar = homeTopbar;

  return (
    <>
      {showBackground ? <HomeBackground /> : null}
      <button
        className="bg-animation-toggle"
        type="button"
        onClick={toggleBackground}
        aria-label={backgroundEnabled ? 'Disable background animation' : 'Enable background animation'}
        aria-pressed={backgroundEnabled}
      >
        fx
      </button>
      <div className={`site-shell${showBackground ? ' with-home-bg' : ''}`}>
        {topbar}
        <aside className="site-sidebar" aria-label="Site navigation">
          <p className="site-sidebar-label">Folders</p>
          <Link className="site-nav-link" to="/">home.md</Link>
          <Link className="site-nav-link" to="/experience/">experience.md</Link>
          <Link className="site-nav-link" to="/thoughts/">thoughts/</Link>
        </aside>
        <main className="page">
          {children}
          <footer className="site-footer" aria-label="Footer">
            <p className="site-footer-credit">{content.site.footer_credit}.</p>
            <a className="site-footer-link" href={content.site.source_url} target="_blank" rel="noreferrer noopener">Source code</a>
          </footer>
        </main>
      </div>
    </>
  );
}
