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

function GithubIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.21.68-.48v-1.7c-2.77.6-3.35-1.17-3.35-1.17-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.54 1.03 1.54 1.03.9 1.53 2.35 1.09 2.92.83.09-.64.35-1.09.63-1.34-2.21-.25-4.53-1.1-4.53-4.91 0-1.09.39-1.98 1.02-2.67-.1-.25-.44-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.5 9.5 0 0 1 12 6.8c.85 0 1.71.11 2.51.32 1.91-1.29 2.74-1.02 2.74-1.02.55 1.37.21 2.39.11 2.64.64.69 1.02 1.58 1.02 2.67 0 3.82-2.32 4.66-4.54 4.9.36.31.67.92.67 1.86v2.84c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
        </svg>
    );
}

function LinkedinIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6.94 8.5H3.56V20h3.38V8.5Zm.22-3.56A1.94 1.94 0 1 0 3.3 4.94a1.94 1.94 0 0 0 3.86 0ZM20.7 13.2c0-3.06-1.63-4.48-3.8-4.48-1.75 0-2.54.96-2.98 1.64V8.5h-3.38V20h3.38v-6.38c0-.34.03-.68.13-.93.27-.68.88-1.38 1.9-1.38 1.35 0 1.9 1.03 1.9 2.55V20h3.38v-6.8Z" />
        </svg>
    );
}

function InstagramIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect
                x="3.5"
                y="3.5"
                width="17"
                height="17"
                rx="5"
                ry="5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
            />
            <circle
                cx="12"
                cy="12"
                r="4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
            />
            <circle cx="17.3" cy="6.8" r="1.2" />
        </svg>
    );
}

function XIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5.3 4h4.3l3.07 4.34L16.58 4h2.1l-5.08 5.78L19.3 20H15l-3.3-4.67L7.62 20h-2.1l5.15-5.87L5.3 4Z" />
        </svg>
    );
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
        useState<BackgroundVariant>("debug-grid");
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

    const currentPath = `/${location.pathname.split("/").filter(Boolean).join("/")}`;

    const toggleTheme = () => {
        const next = theme === "dark" ? "light" : "dark";
        setTheme(next);
        localStorage.setItem(THEME_KEY, next);
        document.documentElement.setAttribute("data-theme", next);
        document.documentElement.style.colorScheme = next;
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
                <section
                    id="lab-navbar-content-section"
                    className="glass-lab-navbar"
                    aria-label="Liquid glass navbar preview"
                >
                    <p
                        id="lab-navbar-path"
                        className="fs-path glass-lab-path"
                    >{`neildandekar${currentPath || "/"}`}</p>
                    <div
                        id="lab-navbar-actions"
                        className="topbar-actions glass-lab-actions"
                    >
                        <div id="lab-navbar-socials" className="topbar-socials">
                            <div
                                id="lab-social-wrap-github"
                                className="glass-lab-social-wrap"
                            >
                                <LiquidGlass
                                    className="glass-lab-social-glass glass-lab-social-github-liquid"
                                    style={{
                                        position: "absolute",
                                        top: "50%",
                                        left: "50%",
                                        width: "100%",
                                        height: "100%",
                                    }}
                                    cornerRadius={999}
                                    mode={settings.mode}
                                    blurAmount={Math.max(
                                        0.02,
                                        settings.blurAmount * 0.9,
                                    )}
                                    saturation={settings.saturation}
                                    displacementScale={Math.max(
                                        12,
                                        Math.round(
                                            settings.displacementScale * 0.65,
                                        ),
                                    )}
                                    aberrationIntensity={Math.max(
                                        0.5,
                                        settings.aberrationIntensity * 0.8,
                                    )}
                                    elasticity={settings.elasticity}
                                    overLight={settings.overLight}
                                    globalMousePos={{
                                        x: mouseState.x,
                                        y: mouseState.y,
                                    }}
                                    mouseOffset={{
                                        x: mouseState.offsetX,
                                        y: mouseState.offsetY,
                                    }}
                                    padding="0"
                                >
                                    <a
                                        id="lab-social-btn-github"
                                        className="topbar-icon-btn glass-lab-social-btn"
                                        href={content.site.socials.github}
                                        target="_blank"
                                        rel="noreferrer noopener"
                                        aria-label="GitHub"
                                    >
                                        <GithubIcon />
                                    </a>
                                </LiquidGlass>
                            </div>
                            <div
                                id="lab-social-wrap-linkedin"
                                className="glass-lab-social-wrap"
                            >
                                <LiquidGlass
                                    className="glass-lab-social-glass glass-lab-social-linkedin-liquid"
                                    style={{
                                        position: "absolute",
                                        top: "50%",
                                        left: "50%",
                                        width: "100%",
                                        height: "100%",
                                    }}
                                    cornerRadius={999}
                                    mode={settings.mode}
                                    blurAmount={Math.max(
                                        0.02,
                                        settings.blurAmount * 0.9,
                                    )}
                                    saturation={settings.saturation}
                                    displacementScale={Math.max(
                                        12,
                                        Math.round(
                                            settings.displacementScale * 0.65,
                                        ),
                                    )}
                                    aberrationIntensity={Math.max(
                                        0.5,
                                        settings.aberrationIntensity * 0.8,
                                    )}
                                    elasticity={settings.elasticity}
                                    overLight={settings.overLight}
                                    globalMousePos={{
                                        x: mouseState.x,
                                        y: mouseState.y,
                                    }}
                                    mouseOffset={{
                                        x: mouseState.offsetX,
                                        y: mouseState.offsetY,
                                    }}
                                    padding="0"
                                >
                                    <a
                                        id="lab-social-btn-linkedin"
                                        className="topbar-icon-btn glass-lab-social-btn"
                                        href={content.site.socials.linkedin}
                                        target="_blank"
                                        rel="noreferrer noopener"
                                        aria-label="LinkedIn"
                                    >
                                        <LinkedinIcon />
                                    </a>
                                </LiquidGlass>
                            </div>
                            <div
                                id="lab-social-wrap-instagram"
                                className="glass-lab-social-wrap"
                            >
                                <LiquidGlass
                                    className="glass-lab-social-glass glass-lab-social-instagram-liquid"
                                    style={{
                                        position: "absolute",
                                        top: "50%",
                                        left: "50%",
                                        width: "100%",
                                        height: "100%",
                                    }}
                                    cornerRadius={999}
                                    mode={settings.mode}
                                    blurAmount={Math.max(
                                        0.02,
                                        settings.blurAmount * 0.9,
                                    )}
                                    saturation={settings.saturation}
                                    displacementScale={Math.max(
                                        12,
                                        Math.round(
                                            settings.displacementScale * 0.65,
                                        ),
                                    )}
                                    aberrationIntensity={Math.max(
                                        0.5,
                                        settings.aberrationIntensity * 0.8,
                                    )}
                                    elasticity={settings.elasticity}
                                    overLight={settings.overLight}
                                    globalMousePos={{
                                        x: mouseState.x,
                                        y: mouseState.y,
                                    }}
                                    mouseOffset={{
                                        x: mouseState.offsetX,
                                        y: mouseState.offsetY,
                                    }}
                                    padding="0"
                                >
                                    <a
                                        id="lab-social-btn-instagram"
                                        className="topbar-icon-btn glass-lab-social-btn"
                                        href={content.site.socials.instagram}
                                        target="_blank"
                                        rel="noreferrer noopener"
                                        aria-label="Instagram"
                                    >
                                        <InstagramIcon />
                                    </a>
                                </LiquidGlass>
                            </div>
                            <div
                                id="lab-social-wrap-x"
                                className="glass-lab-social-wrap"
                            >
                                <LiquidGlass
                                    className="glass-lab-social-glass glass-lab-social-x-liquid"
                                    style={{
                                        position: "absolute",
                                        top: "50%",
                                        left: "50%",
                                        width: "100%",
                                        height: "100%",
                                    }}
                                    cornerRadius={999}
                                    mode={settings.mode}
                                    blurAmount={Math.max(
                                        0.02,
                                        settings.blurAmount * 0.9,
                                    )}
                                    saturation={settings.saturation}
                                    displacementScale={Math.max(
                                        12,
                                        Math.round(
                                            settings.displacementScale * 0.65,
                                        ),
                                    )}
                                    aberrationIntensity={Math.max(
                                        0.5,
                                        settings.aberrationIntensity * 0.8,
                                    )}
                                    elasticity={settings.elasticity}
                                    overLight={settings.overLight}
                                    globalMousePos={{
                                        x: mouseState.x,
                                        y: mouseState.y,
                                    }}
                                    mouseOffset={{
                                        x: mouseState.offsetX,
                                        y: mouseState.offsetY,
                                    }}
                                    padding="0"
                                >
                                    <a
                                        id="lab-social-btn-x"
                                        className="topbar-icon-btn glass-lab-social-btn"
                                        href={content.site.socials.x}
                                        target="_blank"
                                        rel="noreferrer noopener"
                                        aria-label="X"
                                    >
                                        <XIcon />
                                    </a>
                                </LiquidGlass>
                            </div>
                        </div>
                        <div id="lab-navbar-utility" className="topbar-utility">
                            <div
                                id="lab-social-wrap-theme"
                                className="glass-lab-social-wrap"
                            >
                                <LiquidGlass
                                    className="glass-lab-social-glass glass-lab-social-theme-liquid"
                                    style={{
                                        position: "absolute",
                                        top: "50%",
                                        left: "50%",
                                        width: "100%",
                                        height: "100%",
                                    }}
                                    cornerRadius={999}
                                    mode={settings.mode}
                                    blurAmount={Math.max(
                                        0.02,
                                        settings.blurAmount * 0.9,
                                    )}
                                    saturation={settings.saturation}
                                    displacementScale={Math.max(
                                        12,
                                        Math.round(
                                            settings.displacementScale * 0.65,
                                        ),
                                    )}
                                    aberrationIntensity={Math.max(
                                        0.5,
                                        settings.aberrationIntensity * 0.8,
                                    )}
                                    elasticity={settings.elasticity}
                                    overLight={settings.overLight}
                                    globalMousePos={{
                                        x: mouseState.x,
                                        y: mouseState.y,
                                    }}
                                    mouseOffset={{
                                        x: mouseState.offsetX,
                                        y: mouseState.offsetY,
                                    }}
                                    padding="0"
                                >
                                    <button
                                        id="lab-theme-toggle"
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
                        </div>
                    </div>
                </section>
            </LiquidGlass>
        </main>
    );
}
