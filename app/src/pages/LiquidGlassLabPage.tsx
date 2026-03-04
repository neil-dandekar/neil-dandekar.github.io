import { useEffect, useState } from "react";
import LiquidGlass from "liquid-glass-react";
import { useLocation } from "react-router-dom";
import { HomeBackground } from "../components/HomeBackground";
import { useSiteContent } from "../lib/hooks";

type GlassMode = "standard" | "polar" | "prominent" | "shader";

type GlassSettings = {
    centerX: number;
    centerY: number;
    width: number;
    height: number;
    cornerRadius: number;
    mode: GlassMode;
    displacementScale: number;
    blurAmount: number;
    saturation: number;
    aberrationIntensity: number;
    elasticity: number;
    overLight: boolean;
};

type BackgroundVariant =
    | "debug-grid"
    | "vanta-animation"
    | "flat-dark"
    | "flat-light"
    | "flat-blue";

type PathStyleVariant = "chip" | "accent" | "terminal" | "breadcrumbs";

type SliderControlProps = {
    label: string;
    value: number;
    min: number;
    max: number;
    step: number;
    precision?: number;
    onChange: (value: number) => void;
};

const THEME_KEY = "nd-theme";
type ThemeMode = "light" | "dark";

function initialTheme(): ThemeMode {
    return document.documentElement.getAttribute("data-theme") === "light"
        ? "light"
        : "dark";
}

function initialSettings(): GlassSettings {
    return {
        centerX: 800,
        centerY: 100,
        width: 800,
        height: 72,
        cornerRadius: 14,
        mode: "standard",
        displacementScale: 46,
        blurAmount: 0.08,
        saturation: 128,
        aberrationIntensity: 2,
        elasticity: 0.03,
        overLight: false,
    };
}

function SliderControl({
    label,
    value,
    min,
    max,
    step,
    onChange,
}: SliderControlProps) {
    return (
        <label className="glass-lab-control glass-lab-control-slider-row">
            <span>{label}</span>
            <div className="glass-lab-control-slider">
                <input
                    type="range"
                    min={min}
                    max={max}
                    step={step}
                    value={value}
                    onChange={(e) => onChange(Number(e.target.value))}
                />
                <input
                    className="glass-lab-control-number"
                    type="number"
                    min={min}
                    max={max}
                    step={step}
                    value={value}
                    onChange={(e) => onChange(Number(e.target.value))}
                />
            </div>
        </label>
    );
}

function assignLiquidGlassDebugIds(
    rootSelector: string,
    idPrefix: string,
): void {
    const root = document.querySelector<HTMLElement>(rootSelector);
    if (!root) {
        return;
    }

    root.id = `${idPrefix}-root`;

    const glass = root.querySelector<HTMLElement>(".glass");
    if (!glass) {
        return;
    }

    glass.id = `${idPrefix}-glass`;

    const warp = glass.querySelector<HTMLElement>(".glass__warp");
    if (warp) {
        warp.id = `${idPrefix}-warp`;
    }

    const content = Array.from(glass.children).find((child) => {
        return (
            child instanceof HTMLElement &&
            !child.classList.contains("glass__warp")
        );
    }) as HTMLElement | undefined;

    if (content) {
        content.id = `${idPrefix}-content`;
    }
}

export function LiquidGlassLabPage() {
    const content = useSiteContent();
    const location = useLocation();
    const [settings, setSettings] = useState<GlassSettings>(initialSettings);
    const [theme, setTheme] = useState<ThemeMode>(initialTheme);
    const [backgroundVariant, setBackgroundVariant] =
        useState<BackgroundVariant>("vanta-animation");
    const [activePathIdeaIndex, setActivePathIdeaIndex] = useState(1);
    const [mouseState, setMouseState] = useState({
        x: settings.centerX,
        y: settings.centerY,
        offsetX: 0,
        offsetY: 0,
    });

    const clamp = (value: number, min: number, max: number) =>
        Math.max(min, Math.min(max, value));

    useEffect(() => {
        setMouseState({
            x: settings.centerX,
            y: settings.centerY,
            offsetX: 0,
            offsetY: 0,
        });
    }, [settings.centerX, settings.centerY, settings.width, settings.height]);

    useEffect(() => {
        assignLiquidGlassDebugIds(
            ".glass-lab-navbar-liquid",
            "lab-navbar-liquid",
        );
        assignLiquidGlassDebugIds(
            ".glass-lab-social-github-liquid",
            "lab-social-github-liquid",
        );
        assignLiquidGlassDebugIds(
            ".glass-lab-social-linkedin-liquid",
            "lab-social-linkedin-liquid",
        );
        assignLiquidGlassDebugIds(
            ".glass-lab-social-instagram-liquid",
            "lab-social-instagram-liquid",
        );
        assignLiquidGlassDebugIds(
            ".glass-lab-social-x-liquid",
            "lab-social-x-liquid",
        );
        assignLiquidGlassDebugIds(
            ".glass-lab-social-theme-liquid",
            "lab-social-theme-liquid",
        );
    });

    const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
        const dx = event.clientX - settings.centerX;
        const dy = event.clientY - settings.centerY;
        const rawOffsetX = (dx / Math.max(settings.width, 1)) * 100;
        const rawOffsetY = (dy / Math.max(settings.height, 1)) * 100;

        const edgeDistanceX = Math.max(0, Math.abs(dx) - settings.width / 2);
        const edgeDistanceY = Math.max(0, Math.abs(dy) - settings.height / 2);
        const edgeDistance = Math.hypot(edgeDistanceX, edgeDistanceY);
        const activationZone = 200;
        const fade =
            edgeDistance > activationZone
                ? 0
                : 1 - edgeDistance / activationZone;

        setMouseState({
            x: event.clientX,
            y: event.clientY,
            offsetX: clamp(rawOffsetX, -50, 50) * fade,
            offsetY: clamp(rawOffsetY, -50, 50) * fade,
        });
    };

    const resetMouseState = () => {
        setMouseState({
            x: settings.centerX,
            y: settings.centerY,
            offsetX: 0,
            offsetY: 0,
        });
    };

    const pathSegments = location.pathname.split("/").filter(Boolean);
    const currentPath = `/${pathSegments.join("/")}`;
    const currentLeaf =
        pathSegments.length === 0 ? "home" : pathSegments.join("/");

    const socialEntries = [
        {
            key: "github",
            href: content.site.socials.github,
            label: "GitHub",
            iconSrc: "/assets/socials/github.svg",
        },
        {
            key: "linkedin",
            href: content.site.socials.linkedin,
            label: "LinkedIn",
            iconSrc: "/assets/socials/linkedin.svg",
        },
        {
            key: "instagram",
            href: content.site.socials.instagram,
            label: "Instagram",
            iconSrc: "/assets/socials/instagram.svg",
        },
        {
            key: "x",
            href: content.site.socials.x,
            label: "X",
            iconSrc: "/assets/socials/twitter.svg",
        },
    ] as const;

    const pathIdeas: ReadonlyArray<{
        key: PathStyleVariant;
        label: string;
        description: string;
    }> = [
        {
            key: "chip",
            label: "Idea A: Micro-Glass Chip",
            description: "Subtle plated badge",
        },
        {
            key: "accent",
            label: "Idea B: Accent Current Segment",
            description: "Current path gets emphasis",
        },
        {
            key: "terminal",
            label: "Idea C: Terminal Strip",
            description: "Monospace shell style",
        },
        {
            key: "breadcrumbs",
            label: "Idea D: Breadcrumb Pills",
            description: "Each segment as a pill",
        },
    ];
    const activePathIdea = pathIdeas[activePathIdeaIndex];
    const cyclePathIdea = () => {
        setActivePathIdeaIndex((prev) => (prev + 1) % pathIdeas.length);
    };

    const toggleTheme = () => {
        const next = theme === "dark" ? "light" : "dark";
        setTheme(next);
        localStorage.setItem(THEME_KEY, next);
        document.documentElement.setAttribute("data-theme", next);
        document.documentElement.style.colorScheme = next;
    };

    const renderPathText = (
        variant: PathStyleVariant | "plain",
        withDebugIds: boolean,
    ) => {
        const pathId = withDebugIds ? "lab-navbar-path" : undefined;
        if (variant === "plain") {
            return (
                <p
                    id={pathId}
                    className="fs-path glass-lab-path"
                >{`neildandekar${currentPath || "/"}`}</p>
            );
        }

        if (variant === "breadcrumbs") {
            return (
                <p
                    id={pathId}
                    className="fs-path glass-lab-path glass-lab-path-breadcrumbs"
                >
                    <span className="fs-prefix">neildandekar</span>
                    {pathSegments.length === 0 ? (
                        <>
                            <span className="fs-sep">/</span>
                            <span className="fs-path-segment fs-path-current">
                                home
                            </span>
                        </>
                    ) : (
                        pathSegments.map((segment, index) => (
                            <span
                                key={`${segment}-${index}`}
                                className="fs-path-breadcrumb-pair"
                            >
                                <span className="fs-sep">/</span>
                                <span
                                    className={`fs-path-segment${
                                        index === pathSegments.length - 1
                                            ? " fs-path-current"
                                            : ""
                                    }`}
                                >
                                    {segment}
                                </span>
                            </span>
                        ))
                    )}
                </p>
            );
        }

        return (
            <p
                id={pathId}
                className={`fs-path glass-lab-path glass-lab-path-${variant}`}
            >
                <span className="fs-prefix">neildandekar</span>
                <span className="fs-sep">/</span>
                <span className="fs-path-current">{currentLeaf}</span>
            </p>
        );
    };

    const renderSocialButton = (
        entry: (typeof socialEntries)[number],
        withDebugIds: boolean,
        useGlobalMouse: boolean,
    ) => {
        const mouseProps = useGlobalMouse
            ? {
                  globalMousePos: { x: mouseState.x, y: mouseState.y },
                  mouseOffset: {
                      x: mouseState.offsetX,
                      y: mouseState.offsetY,
                  },
              }
            : {};

        return (
            <div
                id={withDebugIds ? `lab-social-wrap-${entry.key}` : undefined}
                className="glass-lab-social-wrap"
                key={entry.key}
            >
                <LiquidGlass
                    className={`glass-lab-social-glass${
                        withDebugIds
                            ? ` glass-lab-social-${entry.key}-liquid`
                            : ""
                    }`}
                    style={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        width: "100%",
                        height: "100%",
                    }}
                    cornerRadius={999}
                    mode={settings.mode}
                    blurAmount={Math.max(0.02, settings.blurAmount * 0.9)}
                    saturation={settings.saturation}
                    displacementScale={Math.max(
                        12,
                        Math.round(settings.displacementScale * 0.65),
                    )}
                    aberrationIntensity={Math.max(
                        0.5,
                        settings.aberrationIntensity * 0.8,
                    )}
                    elasticity={settings.elasticity}
                    overLight={settings.overLight}
                    padding="0"
                    {...mouseProps}
                >
                    <a
                        id={
                            withDebugIds
                                ? `lab-social-btn-${entry.key}`
                                : undefined
                        }
                        className="topbar-icon-btn glass-lab-social-btn"
                        href={entry.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={entry.label}
                    >
                        <img
                            className="glass-lab-social-icon"
                            src={entry.iconSrc}
                            alt=""
                            aria-hidden="true"
                            loading="lazy"
                            decoding="async"
                        />
                    </a>
                </LiquidGlass>
            </div>
        );
    };

    const renderThemeButton = (
        withDebugIds: boolean,
        useGlobalMouse: boolean,
    ) => {
        const mouseProps = useGlobalMouse
            ? {
                  globalMousePos: { x: mouseState.x, y: mouseState.y },
                  mouseOffset: {
                      x: mouseState.offsetX,
                      y: mouseState.offsetY,
                  },
              }
            : {};

        return (
            <div
                id={withDebugIds ? "lab-social-wrap-theme" : undefined}
                className="glass-lab-social-wrap"
            >
                <LiquidGlass
                    className={`glass-lab-social-glass${
                        withDebugIds ? " glass-lab-social-theme-liquid" : ""
                    }`}
                    style={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        width: "100%",
                        height: "100%",
                    }}
                    cornerRadius={999}
                    mode={settings.mode}
                    blurAmount={Math.max(0.02, settings.blurAmount * 0.9)}
                    saturation={settings.saturation}
                    displacementScale={Math.max(
                        12,
                        Math.round(settings.displacementScale * 0.65),
                    )}
                    aberrationIntensity={Math.max(
                        0.5,
                        settings.aberrationIntensity * 0.8,
                    )}
                    elasticity={settings.elasticity}
                    overLight={settings.overLight}
                    padding="0"
                    {...mouseProps}
                >
                    <button
                        id={withDebugIds ? "lab-theme-toggle" : undefined}
                        className="theme-toggle topbar-icon-btn glass-lab-social-btn"
                        type="button"
                        onClick={toggleTheme}
                        aria-label="Toggle theme"
                        aria-pressed={theme === "dark"}
                    >
                        <span
                            className="theme-icon theme-sun"
                            aria-hidden="true"
                        >
                            ☀
                        </span>
                        <span
                            className="theme-icon theme-moon"
                            aria-hidden="true"
                        >
                            ☾
                        </span>
                    </button>
                </LiquidGlass>
            </div>
        );
    };

    const renderNavbarActions = (
        withDebugIds: boolean,
        useGlobalMouse: boolean,
    ) => {
        return (
            <div
                id={withDebugIds ? "lab-navbar-actions" : undefined}
                className="topbar-actions glass-lab-actions"
            >
                <div
                    id={withDebugIds ? "lab-navbar-socials" : undefined}
                    className="topbar-socials"
                >
                    {socialEntries.map((entry) =>
                        renderSocialButton(entry, withDebugIds, useGlobalMouse),
                    )}
                </div>
                <div
                    id={withDebugIds ? "lab-navbar-utility" : undefined}
                    className="topbar-utility"
                >
                    {renderThemeButton(withDebugIds, useGlobalMouse)}
                </div>
            </div>
        );
    };

    const renderNavbar = (
        variant: PathStyleVariant | "plain",
        withDebugIds: boolean,
        useGlobalMouse: boolean,
    ) => {
        return (
            <section
                id={withDebugIds ? "lab-navbar-content-section" : undefined}
                className="glass-lab-navbar"
                aria-label="Liquid glass navbar preview"
            >
                {renderPathText(variant, withDebugIds)}
                {renderNavbarActions(withDebugIds, useGlobalMouse)}
            </section>
        );
    };

    return (
        <main
            className={`glass-lab-simple glass-lab-bg-${backgroundVariant.replace(
                /[^a-z-]/g,
                "",
            )}`}
            aria-label="Liquid glass sandbox"
            onMouseMove={handleMouseMove}
            onMouseLeave={resetMouseState}
        >
            {backgroundVariant === "vanta-animation" ? (
                <HomeBackground />
            ) : null}
            <details className="glass-lab-controls" open>
                <summary>navbar controls</summary>
                <div className="glass-lab-controls-body">
                    <label className="glass-lab-control">
                        <span>background</span>
                        <select
                            value={backgroundVariant}
                            onChange={(e) =>
                                setBackgroundVariant(
                                    e.target.value as BackgroundVariant,
                                )
                            }
                        >
                            <option value="vanta-animation">
                                vanta animation
                            </option>
                            <option value="debug-grid">debug grid</option>
                            <option value="flat-dark">flat dark</option>
                            <option value="flat-light">flat light</option>
                            <option value="flat-blue">flat blue</option>
                        </select>
                    </label>
                    <SliderControl
                        label="center x"
                        min={0}
                        max={2000}
                        step={1}
                        value={settings.centerX}
                        onChange={(centerX) =>
                            setSettings((prev) => ({ ...prev, centerX }))
                        }
                    />
                    <SliderControl
                        label="center y"
                        min={0}
                        max={1200}
                        step={1}
                        value={settings.centerY}
                        onChange={(centerY) =>
                            setSettings((prev) => ({ ...prev, centerY }))
                        }
                    />
                    <SliderControl
                        label="width"
                        min={80}
                        max={1800}
                        step={1}
                        value={settings.width}
                        onChange={(width) =>
                            setSettings((prev) => ({ ...prev, width }))
                        }
                    />
                    <SliderControl
                        label="height"
                        min={40}
                        max={260}
                        step={1}
                        value={settings.height}
                        onChange={(height) =>
                            setSettings((prev) => ({ ...prev, height }))
                        }
                    />
                    <SliderControl
                        label="corner radius"
                        min={0}
                        max={200}
                        step={1}
                        value={settings.cornerRadius}
                        onChange={(cornerRadius) =>
                            setSettings((prev) => ({ ...prev, cornerRadius }))
                        }
                    />
                    <label className="glass-lab-control">
                        <span>mode</span>
                        <select
                            value={settings.mode}
                            onChange={(e) =>
                                setSettings((prev) => ({
                                    ...prev,
                                    mode: e.target.value as GlassMode,
                                }))
                            }
                        >
                            <option value="standard">standard</option>
                            <option value="polar">polar</option>
                            <option value="prominent">prominent</option>
                            <option value="shader">shader</option>
                        </select>
                    </label>
                    <SliderControl
                        label="displacement"
                        min={0}
                        max={140}
                        step={1}
                        value={settings.displacementScale}
                        onChange={(displacementScale) =>
                            setSettings((prev) => ({
                                ...prev,
                                displacementScale,
                            }))
                        }
                    />
                    <SliderControl
                        label="blur amount"
                        min={0}
                        max={0.5}
                        step={0.01}
                        precision={2}
                        value={settings.blurAmount}
                        onChange={(blurAmount) =>
                            setSettings((prev) => ({ ...prev, blurAmount }))
                        }
                    />
                    <SliderControl
                        label="saturation"
                        min={20}
                        max={240}
                        step={1}
                        value={settings.saturation}
                        onChange={(saturation) =>
                            setSettings((prev) => ({ ...prev, saturation }))
                        }
                    />
                    <SliderControl
                        label="aberration"
                        min={0}
                        max={8}
                        step={0.1}
                        precision={1}
                        value={settings.aberrationIntensity}
                        onChange={(aberrationIntensity) =>
                            setSettings((prev) => ({
                                ...prev,
                                aberrationIntensity,
                            }))
                        }
                    />
                    <SliderControl
                        label="elasticity"
                        min={0}
                        max={1}
                        step={0.01}
                        precision={2}
                        value={settings.elasticity}
                        onChange={(elasticity) =>
                            setSettings((prev) => ({ ...prev, elasticity }))
                        }
                    />
                    <label className="glass-lab-check">
                        <input
                            type="checkbox"
                            checked={settings.overLight}
                            onChange={(e) =>
                                setSettings((prev) => ({
                                    ...prev,
                                    overLight: e.target.checked,
                                }))
                            }
                        />
                        <span>over light background</span>
                    </label>
                    <div className="glass-lab-variant-row">
                        <p className="glass-lab-variant-label">
                            <span>{activePathIdea.label}</span>
                            <span>{activePathIdea.description}</span>
                        </p>
                        <button
                            className="glass-lab-reset"
                            type="button"
                            onClick={cyclePathIdea}
                        >
                            next path style
                        </button>
                    </div>
                    <button
                        className="glass-lab-reset"
                        type="button"
                        onClick={() => setSettings(initialSettings())}
                    >
                        reset
                    </button>
                </div>
            </details>
            <p className="glass-lab-hint">liquid glass lab</p>
            <LiquidGlass
                key={`${settings.width}-${settings.height}-${settings.cornerRadius}-${settings.mode}-${settings.displacementScale}-${settings.blurAmount}-${settings.saturation}-${settings.aberrationIntensity}-${settings.elasticity}-${settings.overLight}`}
                className="glass-lab-simple-glass glass-lab-navbar-liquid"
                style={{
                    width: `${settings.width}px`,
                    height: `${settings.height}px`,
                    position: "absolute",
                    top: `${settings.centerY}px`,
                    left: `${settings.centerX}px`,
                }}
                cornerRadius={settings.cornerRadius}
                mode={settings.mode}
                blurAmount={settings.blurAmount}
                saturation={settings.saturation}
                displacementScale={settings.displacementScale}
                aberrationIntensity={settings.aberrationIntensity}
                elasticity={settings.elasticity}
                overLight={settings.overLight}
                globalMousePos={{ x: mouseState.x, y: mouseState.y }}
                mouseOffset={{ x: mouseState.offsetX, y: mouseState.offsetY }}
                padding="0"
            >
                {renderNavbar(activePathIdea.key, true, true)}
            </LiquidGlass>
        </main>
    );
}
