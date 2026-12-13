import React from 'react';

// CHILD COMPONENT: Receives props passed down from UserProfile
function SkillBadge({ skillName, isFeatured }) {
    return (
        <span
            style={{
                display: 'inline-block',
                padding: '4px 10px',
                margin: '4px',
                borderRadius: '12px',
                backgroundColor: isFeatured ? '#007bff' : '#e0e0e0',
                color: isFeatured ? '#fff' : '#333',
                fontSize: '14px',
            }}
        >
            {skillName} {isFeatured && '★'}
        </span>
    );
}

// MAIN COMPONENT: Receives all the different prop types
function UserProfile({ name, age, isOnline, address, skills }) {
    return (
        <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px', maxWidth: '400px', fontFamily: 'sans-serif' }}>

            {/* 1. DIFFERENT DATA TYPES (String, Number, Boolean) */}
            <h2>
                {name} ({age} years old)
            </h2>
            <p>
                Status: <strong>{isOnline ? 'Online' : 'Offline'}</strong>
            </p>

            {/* 2. OBJECT PROPS (Accessing properties with dot notation) */}
            <div style={{ backgroundColor: '#f9f9f9', padding: '10px', borderRadius: '6px', marginBottom: '12px' }}>
                <strong>Location:</strong>
                <p style={{ margin: '4px 0 0 0' }}>
                    {address.city}, {address.country} (Zip: {address.zipCode})
                </p>
            </div>

            {/* 3. ARRAY PROPS & 4. PASSING PROPS COMPONENT-TO-COMPONENT */}
            <div>
                <strong>Skills:</strong>
                <div style={{ marginTop: '0px' }}>
                    {skills.map((skill, index) => (
                        // Passing data down again to the child component (SkillBadge)
                        <SkillBadge
                            key={index}
                            skillName={skill}
                            isFeatured={skill === 'HTML'}
                        />
                    ))}
                </div>
            </div>

        </div>
    );
}

export default UserProfile;