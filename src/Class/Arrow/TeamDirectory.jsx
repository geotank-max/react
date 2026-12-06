import { useState } from 'react';
import './TeamDirectory.css';

// 1. BASE CLASS (Parent)
class Employee {
    constructor(id, name, department) {
        this.id = id;
        this.name = name;
        this.department = department;
    }

    // Arrow function method inside a class keeps 'this' bound to the instance
    getGreeting = () => `Hello, I'm ${this.name} from ${this.department}!`;
}

// 2. SUBCLASS 1 (Inheritance via 'extends' & 'super')
class Developer extends Employee {
    constructor(id, name, language) {
        super(id, name, 'Engineering'); // Calls Employee constructor
        this.language = language;
        this.type = 'dev';
    }

    getSpecialty = () => `Codes in ${this.language}`;
}

// 3. SUBCLASS 2 (Inheritance via 'extends' & 'super')
class Designer extends Employee {
    constructor(id, name, tool) {
        super(id, name, 'Product Design'); // Calls Employee constructor
        this.tool = tool;
        this.type = 'design';
    }

    getSpecialty = () => `Designs with ${this.tool}`;
}

// Sample data created from our inherited classes
const teamMembers = [
    new Developer(1, 'Sokha', 'React & TypeScript'),
    new Designer(2, 'Bopha', 'Figma'),
    new Developer(3, 'Dara', 'Node.js & Python'),
    new Designer(4, 'Channary', 'Adobe XD'),
];

// 4. CHILD COMPONENT (Arrow function + implicit return)
const MemberCard = ({ member }) => (
    <div className="member-card">
        <span className={`badge ${member.type === 'dev' ? 'badge-dev' : 'badge-design'}`}>
            {member.department}
        </span>
        <h3 className="member-name">{member.name}</h3>
        <p className="member-detail">{member.getSpecialty()}</p>
        <button
            className="greet-btn"
            onClick={() => alert(member.getGreeting())}
        >
            Say Hello
        </button>
    </div>
);

// 5. MAIN COMPONENT (Arrow functions for state filtering & .map)
const TeamDirectory = () => {
    const [filter, setFilter] = useState('all');

    // Arrow function inside .filter()
    const visibleMembers = teamMembers.filter((member) =>
        filter === 'all' ? true : member.type === filter
    );

    return (
        <div className="directory-container">
            <header className="directory-header">
                <h2>Team Directory</h2>
                <div className="filter-buttons">
                    <button
                        className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                        onClick={() => setFilter('all')}
                    >
                        All
                    </button>
                    <button
                        className={`filter-btn ${filter === 'dev' ? 'active' : ''}`}
                        onClick={() => setFilter('dev')}
                    >
                        Developers
                    </button>
                    <button
                        className={`filter-btn ${filter === 'design' ? 'active' : ''}`}
                        onClick={() => setFilter('design')}
                    >
                        Designers
                    </button>
                </div>
            </header>

            <div className="card-grid">
                {visibleMembers.map((member) => (
                    <MemberCard key={member.id} member={member} />
                ))}
            </div>
        </div>
    );
};

export default TeamDirectory;