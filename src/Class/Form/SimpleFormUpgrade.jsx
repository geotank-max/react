import { useState } from "react";

export default function SimpleForm() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [submitted, setSubmitted] = useState(false);

    return (
        <div>
            <form
                onSubmit={(e) => {
                    e.preventDefault();

                    // Stop early if either field is empty
                    if (!name.trim() || !email.trim()) {
                        setError("Both fields are required.");
                        return;
                    }

                    setError("");
                    setSubmitted(true);
                }}
            >
                <div>
                    <input
                        type="text"
                        placeholder="Your name"
                        value={name}
                        onChange={(e) => {
                            setName(e.target.value);
                            setSubmitted(false);
                        }}
                    />
                </div>

                <div>
                    <input
                        type="email"
                        placeholder="Your email"
                        value={email}
                        onChange={(e) => {
                            setEmail(e.target.value);
                            setSubmitted(false);
                        }}
                    />
                </div>

                <button type="submit">Submit</button>
                <button
                    type="button"
                    onClick={() => {
                        setName("");
                        setEmail("");
                        setError("");
                        setSubmitted(false);
                    }}
                >
                    Reset
                </button>
            </form>

            {error && <p>{error}</p>}
            {submitted && (
                <p>
                    Saved: {name} ({email})
                </p>
            )}
        </div>
    );
}