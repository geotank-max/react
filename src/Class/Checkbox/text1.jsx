import { useState } from "react";
import { createRoot } from "react-dom/client";

function Myform() {
    // Initialize default values to avoid uncontrolled input warnings
    const [inputs, setInputs] = useState({
        firstname: 'Jonh',
        tomato: false,
        onion: false
    });

    const handleChange = (e) => {
        const target = e.target;
        const value = target.type === 'checkbox' ? target.checked : target.value;
        const name = target.name;
        setInputs(values => ({ ...values, [name]: value }));
    };

    const handleSubmit = (event) => {
        event.preventDefault(); // Always put this first!
        let fillings = '';

        // Use 'inputs' state instead of 'target', and fix typo
        if (inputs.tomato) fillings += 'tomato';
        if (inputs.onion) {
            if (inputs.tomato) fillings += ' and ';
            fillings += 'onion';
        }
        if (fillings === '') fillings = 'no fillings';
        
        alert(`${inputs.firstname} wants a burger with ${fillings}`);
    };

    return (
        <form onSubmit={handleSubmit}>
            <label>My name is:
                <input 
                  type="text"
                  name="firstname"
                  value={inputs.firstname}
                  onChange={handleChange}
                />
            </label>
            <p>I want a burger with:</p>
            <label>Tomato:
                <input 
                  type="checkbox"
                  name="tomato"
                  checked={inputs.tomato}
                  onChange={handleChange}
                />
            </label>
            <label>Onion:
                <input 
                  type="checkbox"
                  name="onion"
                  checked={inputs.onion}
                  onChange={handleChange}
                />
            </label>
            <button type="submit">Submit</button>
        </form>
    );
}

createRoot(document.getElementById('root')).render(<Myform />);