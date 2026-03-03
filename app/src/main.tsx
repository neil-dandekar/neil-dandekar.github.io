import React, { useEffect, useRef, useState } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { App } from "./App";
import { AppData, loadAppData } from "./lib/content";
import { AppDataProvider } from "./lib/hooks";
import "./styles.css";

const DEV_REFRESH_MS = 1200;

function Root() {
    const [data, setData] = useState<AppData | null>(null);
    const [error, setError] = useState<string | null>(null);
    const lastSnapshotRef = useRef<string>("");

    useEffect(() => {
        let isActive = true;

        const refresh = async () => {
            try {
                const next = await loadAppData();
                if (!isActive) return;

                const snapshot = JSON.stringify(next);
                if (snapshot === lastSnapshotRef.current) return;
                lastSnapshotRef.current = snapshot;
                setError(null);
                setData(next);
            } catch (err) {
                if (!isActive) return;
                const message =
                    err instanceof Error ? err.message : "Unknown load failure";
                setError(message);
            }
        };

        void refresh();

        if (!import.meta.env.DEV) {
            return () => {
                isActive = false;
            };
        }

        const intervalId = window.setInterval(() => {
            void refresh();
        }, DEV_REFRESH_MS);

        return () => {
            isActive = false;
            window.clearInterval(intervalId);
        };
    }, []);

    if (error) {
        return (
            <div
                style={{
                    padding: "2rem",
                    color: "#fff",
                    background: "#111",
                    minHeight: "100vh",
                }}
            >
                <h1 style={{ marginBottom: "0.75rem" }}>
                    App data failed to load
                </h1>
                <p style={{ margin: 0 }}>{error}</p>
            </div>
        );
    }

    if (!data) return null;

    return (
        <AppDataProvider data={data}>
            <BrowserRouter>
                <App />
            </BrowserRouter>
        </AppDataProvider>
    );
}

ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
        <Root />
    </React.StrictMode>,
);
