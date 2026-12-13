import React, { useState } from "react";

function LoginStatus() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    return (
        <div style={{ padding: '20px', fontFamily: 'sans-serif'}}>
            {/* 1. Conditional Text Rendering */}
            <h2>{isLoggedIn ? 'Welcome back, user!' : 'Please log in to continue'}</h2>

            {/* 2. Condition Element / Component Rendering */}
            {isLoggedIn ? (
                <p style={{ color: 'green'}}>You now have access to yoru dashboard </p>
            ) : (
                <p style={{ color: 'gray'}}>Guest mode active.</p>
            )} 

            {/* 3. Conditional Button Label and Styling */}
            <button
                onClick={() => setIsLoggedIn(!isLoggedIn)}
                style={{
                    padding: '10px 16px',
                    backgroundColor: isLoggedIn ? '#e74c3c' : '#2ecc71',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                }}
            >
                {isLoggedIn ? 'Log Out' : 'Log In'}
            </button>
        </div>
    );
}

export default LoginStatus;