import { useState, useTransition } from 'react';

function SearchResults({ query }) {
    const items = [];

    if (query) {
        for (let i = 0; i<= 100; i++) {
            items.push(<li key={i}>Result for {query} - {i}</li>)
        };
    }

    return <ul>{items}</ul>;
}

export default function App() {
    const [input, setInput] = useState('');
    const [query, setQuery] = useState('');
    const [ispending, startTransition] = useTransition();

    const handleChange = (e) => {
        setInput(e.target.value);

        startTransition(() => {
            setQuery(e.target.value);
        });
    }

    return (
        <div>
            <input type='text' value={input} onChange={handleChange} placeholder='Type of search...'/>
            {ispending && <p>Loading results...</p>}
            <SearchResults query={query}/>
        </div>
    );
}

