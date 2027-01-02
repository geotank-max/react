import React, { useState, useTransition, memo } from 'react';

// 1. A deliberately slow component to simulate a heavy tab
const SlowPostsTab = memo(function SlowPostsTab() {
    const items = [];
    for (let i = 0; i < 500; i++) {
        items.push(<SlowPost key={i} index={i} />);
    }
    return <ul style={{ paddingLeft: 20 }}>{items}</ul>;
});

function SlowPost({ index }) {
    // Artificially block the main thread for ~1ms per item (~500ms total)
    const startTime = performance.now();
    while (performance.now() - startTime < 1) {
        // Do nothing to simulate heavy CPU work
    }
    return <li>Post #{index + 1}</li>;
}

// 2. Normal, lightweight tabs
function AboutTab() {
    return <p>Welcome to my profile! (Fast tab)</p>;
}

function ContactTab() {
    return (
        <div>
            <p>You can find me online here:</p>
            <ul>
                <li>admin@mysite.com</li>
                <li>+1 (234) 567-8900</li>
            </ul>
        </div>
    );
}

// 3. Main App
export default function App() {
    const [useTransitionMode, setUseTransitionMode] = useState(true);
    const [isPending, startTransition] = useTransition();
    const [tab, setTab] = useState('about');

    function selectTab(nextTab) {
        if (useTransitionMode) {
            // ✅ WITH Transition: interruptible, non-blocking update
            startTransition(() => {
                setTab(nextTab);
            });
        } else {
            // ❌ WITHOUT Transition: blocking update
            setTab(nextTab);
        }
    }

    return (
        <div style={{ fontFamily: 'sans-serif', padding: 20, maxWidth: 600 }}>
            <h2>Heavy Tab Switching Demo</h2>

            {/* Mode Toggle */}
            <label style={{ display: 'block', marginBottom: 16, fontWeight: 'bold' }}>
                <input
                    type="checkbox"
                    checked={useTransitionMode}
                    onChange={(e) => setUseTransitionMode(e.target.checked)}
                />{' '}
                Use <code>useTransition</code>
            </label>

            {/* Tab Buttons */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
                <button
                    onClick={() => selectTab('about')}
                    style={{ fontWeight: tab === 'about' ? 'bold' : 'normal' }}
                >
                    About
                </button>

                <button
                    onClick={() => selectTab('posts')}
                    style={{ fontWeight: tab === 'posts' ? 'bold' : 'normal' }}
                >
                    Posts (Slow) {isPending && '⏳'}
                </button>

                <button
                    onClick={() => selectTab('contact')}
                    style={{ fontWeight: tab === 'contact' ? 'bold' : 'normal' }}
                >
                    Contact
                </button>
            </div>

            {/* Tab Content */}
            <div
                style={{
                    border: '1px solid #ccc',
                    padding: 16,
                    minHeight: 150,
                    // Subtle visual cue while the slow tab renders in the background
                    opacity: isPending ? 0.6 : 1,
                    transition: 'opacity 0.2s',
                }}
            >
                {tab === 'about' && <AboutTab />}
                {tab === 'posts' && <SlowPostsTab />}
                {tab === 'contact' && <ContactTab />}
            </div>
        </div>
    );
}