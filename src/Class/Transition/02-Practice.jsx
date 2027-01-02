import React, { useState, useTransition, Suspense } from 'react';

// --- Simple helper to simulate a slow data fetch (1.5 seconds) ---
const cache = new Map();
function fetchTabData(tab) {
    if (!cache.has(tab)) {
        let status = 'pending';
        let result;
        const promise = new Promise((resolve) => {
            setTimeout(() => {
                status = 'success';
                result = `Fresh data loaded for the "${tab}" tab!`;
                resolve();
            }, 1500);
        });
        cache.set(tab, () => {
            if (status === 'pending') throw promise; // Triggers Suspense
            return result;
        });
    }
    return cache.get(tab)();
}

function TabContent({ tab }) {
    // For the first tab, render immediately
    if (tab === 'home') {
        return <p>Welcome home! Click another tab to simulate loading data.</p>;
    }
    // For other tabs, suspend while "fetching"
    const data = fetchTabData(tab);
    return (
        <div>
            <h3>{tab.toUpperCase()}</h3>
            <p>{data}</p>
        </div>
    );
}

// --- Main App ---
export default function App() {
    const [useTransitionMode, setUseTransitionMode] = useState(true);
    const [isPending, startTransition] = useTransition();
    const [tab, setTab] = useState('home');

    function selectTab(nextTab) {
        if (useTransitionMode) {
            // ✅ WITH Transition: Keeps the old tab visible while loading
            startTransition(() => {
                setTab(nextTab);
            });
        } else {
            // ❌ WITHOUT Transition: Immediately hides old tab and flashes the fallback
            setTab(nextTab);
        }
    }

    return (
        <div style={{ fontFamily: 'sans-serif', padding: 20, maxWidth: 500 }}>
            <h2>Suspense Spinner Demo</h2>

            <label style={{ display: 'block', marginBottom: 16, fontWeight: 'bold' }}>
                <input
                    type="checkbox"
                    checked={useTransitionMode}
                    onChange={(e) => {
                        cache.clear(); // Reset cache so you can test the delay again
                        setTab('home');
                        setUseTransitionMode(e.target.checked);
                    }}
                />{' '}
                Use <code>useTransition</code>
            </label>

            {/* Navigation */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
                {['home', 'profile', 'settings'].map((name) => (
                    <button
                        key={name}
                        onClick={() => selectTab(name)}
                        style={{
                            fontWeight: tab === name ? 'bold' : 'normal',
                            textTransform: 'capitalize',
                        }}
                    >
                        {name}
                    </button>
                ))}
                {isPending && <span style={{ marginLeft: 8 }}>⏳ Loading...</span>}
            </div>

            {/* Content Area */}
            <div
                style={{
                    border: '1px solid #ccc',
                    padding: 20,
                    minHeight: 100,
                    opacity: isPending ? 0.5 : 1,
                    transition: 'opacity 0.2s ease',
                }}
            >
                <Suspense fallback={<p>🌀 Big Full-Area Loading Spinner...</p>}>
                    <TabContent tab={tab} />
                </Suspense>
            </div>
        </div>
    );
}