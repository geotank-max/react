import { useState } from 'react';

function UserCard({ name, role, location = 'Remote', onPromote}) {
    return (
        <div style={{
            border: '1px solid #ccc',
            borderRadius: '8px',
            padding: '16px',
            marginBottom: '16px'
        }}>
            <h3>{name}</h3>
            <p><strong>Role: </strong>{role}</p>
            <p><strong>Location:</strong> {location}</p>
            <button onClick={onPromote}>Promote to Senior</button>
        </div>
    );
}

export default function Object() {
    const [user, setUser] = useState({
        id: 101,
        name: 'Sokha',
        role: 'Junior React Developer',
        city: 'Phnom Penh'
    });

    const {name, role, city: location } = user

    const handlePromote = () => {
        setUser({...user, role: 'Senior react Developer'});
    };

    return (
        <div style={{ fontFamily: 'sans-serif', padding: '24px', maxWidth: '420px'}}>
            <h2>Object Destructuring Demo</h2>
            <UserCard 
                name={name}
                role={role}
                location={location}
                onPromote={handlePromote}
            />

            <UserCard
                name="Dara"
                role="UI Designer"
                onPromote={() => alert('Dara promoted!')}
            />
        </div>
    );
}