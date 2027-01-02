import React, { useState, useTransition, Suspense, memo } from 'react';

// --- Simulated slow/lazy-loaded pages ---
const pageCache = new Map();
function fetchPage(route) {
    if (!pageCache.has(route)) {
        let status = 'pending';
        let data;
        const promise = new Promise((resolve) => {
            setTimeout(() => {
                status = 'done';
                data =
                    route === '/dashboard'
                        ? 'Dashboard analytics loaded (took 1.5s).'
                        : 'Billing history & invoices loaded (took 1.5s).';
                resolve();
            }, 1500);
        });
        pageCache.set(route, () => {
            if (status === 'pending') throw promise;
            return data;
        });
    }
    return pageCache.get(route)();
}

const HomePage = memo(() => (
    <div>
        <h3>Home Page</h3>
        <p>This page renders instantly. Try clicking Dashboard or Billing above.</p>
    </div>
));

function DashboardPage() {
    const info = fetchPage('/dashboard');
    return (
        <div>
            <h3>Dashboard</h3>
            <p>{info}</p>
        </div>
    );
}

function BillingPage() {
    const info = fetchPage('/billing');
    return (
        <div>
            <h3>Billing</h3>
            <p>{info}</p>
        </div>
    );
}

// --- Main App with a mini Router ---
export default function App() {
    const [useTransitionMode, setUseTransitionMode] = useState(true);
    const [isPending, startTransition] = useTransition();
    const [route, setRoute] = useState('/');

    function navigate(nextRoute) {
        if (nextRoute === route) return;

        if (useTransitionMode) {
            // ✅ WITH Transition: Keeps current page interactive & visible during navigation
            startTransition(() => {
                setRoute(nextRoute);
            });
        } else {
            // ❌ WITHOUT Transition: Immediately replaces layout with Suspense fallback
            setRoute(nextRoute);
        }
    }

    return (
        <div style={{ fontFamily: 'sans-serif', maxWidth: 600, margin: '20px auto' }}>
            {/* Top Progress Bar (only visible while navigating) */}
            <div
                style={{
                    height: 3,
                    width: '100%',
                    background: isPending ? '#2563eb' : 'transparent',
                    transition: 'background 0.2s',
                    marginBottom: 12,
                }}
            />

            <label style={{ display: 'block', marginBottom: 16, fontWeight: 'bold' }}>
                <input
                    type="checkbox"
                    checked={useTransitionMode}
                    onChange={(e) => {
                        pageCache.clear(); // Reset cache so you can test the delay again
                        setRoute('/');
                        setUseTransitionMode(e.target.checked);
                    }}
                />{' '}
                Use <code>useTransition</code> for Routing
            </label>

            {/* Persistent App Shell (Navbar) */}
            <nav
                style={{
                    display: 'flex',
                    gap: 12,
                    paddingBottom: 12,
                    borderBottom: '1px solid #ddd',
                    marginBottom: 16,
                }}
            >
                {[
                    { path: '/', label: 'Home' },
                    { path: '/dashboard', label: 'Dashboard' },
                    { path: '/billing', label: 'Billing' },
                ].map((link) => (
                    <a
                        key={link.path}
                        href={`#${link.path}`}
                        onClick={(e) => {
                            e.preventDefault();
                            navigate(link.path);
                        }}
                        style={{
                            textDecoration: 'none',
                            fontWeight: route === link.path ? 'bold' : 'normal',
                            color: route === link.path ? '#2563eb' : '#333',
                        }}
                    >
                        {link.label}
                    </a>
                ))}
                {isPending && (
                    <span style={{ marginLeft: 'auto', fontSize: 13, color: '#666' }}>
                        Navigating...
                    </span>
                )}
            </nav>

            {/* Page Content */}
            <main
                style={{
                    padding: 16,
                    minHeight: 120,
                    border: '1px solid #eee',
                    borderRadius: 6,
                    opacity: isPending ? 0.6 : 1,
                    transition: 'opacity 0.2s',
                }}
            >
                <Suspense fallback={<p>🌀 Full-page loading screen...</p>}>
                    {route === '/' && <HomePage />}
                    {route === '/dashboard' && <DashboardPage />}
                    {route === '/billing' && <BillingPage />}
                </Suspense>
            </main>
        </div>
    );
}