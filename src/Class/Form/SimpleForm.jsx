import { useState } from 'react';

export default function SimpleForm() {
    const [name, setName] = useState("");
    const [submitted, setSubmitted] = useState(false);

    return (
        <div>
            <form 
                onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                }}>
                <input 
                type="text" 
                placeholder='Enter your name'
                value={name}
                onChange={(e) => setName(e.target.value)}
                />

                <button type='submit'>Submit</button>
            </form>

            {submitted && <p>hello, {name}</p>}
        </div>
    );
}