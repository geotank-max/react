import React, { useState } from 'react';

export default function ThemeSwitcher() {
    const [isDarkMode, SetIsDarkMode] = useState(false);

    const containerStyle = {
        backgroundColor: isDarkMode ? '#222222' : '#ffffff',
        color: isDarkMode ? '#ffffff' : '#000000',
        padding: '40px',
        textAlign: 'center',
        minHeight: '200px',
        transition: 'all 0.3s ease'
    };

    return (
        <div style={containerStyle}>
            <h2>{isDarkMode ? 'Dark Mode' : 'Light Mode'}</h2>
            <p>Click the button to switch themes.</p>

            <button onClick={() => SetIsDarkMode(!isDarkMode)}>
                Switch to {isDarkMode ? 'Light' : 'Dark'} Mode
            </button>
        </div>
    );
}