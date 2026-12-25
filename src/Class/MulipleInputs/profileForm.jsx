import { useState } from "react";
import { createRoot } from "react-dom/client";

function Profile(){
    const [inputs, setInputs] = useState({
        username: "geotangk",
        email: "dev@exmaple.com",
        role: "Backend Developer",
        bio: "Building APIs and Leraning react."
    });

    const handleChange = (e) => {
        const {value, name} = e.target;
        setInputs((values => ({...values , [name]: value })));
    }

    const handleSubmit = (e) => {
        alert(`Profile saved for ${inputs.username} (${inputs.role})`)
        e.preventDefault();
    }

    return (
        <div>
            <div>
                <form onSubmit={handleSubmit}>
                    <h1>Edit Profile</h1>
                    <div>
                        <label>
                            Username:
                            <input 
                                type="text" 
                                name="username"
                                value={inputs.username}
                                onChange={handleChange}
                            />
                        </label>           
                    </div>
                    <div>
                        <label>
                            Email:
                            <input 
                                type="text" 
                                name="email"
                                value={inputs.email}
                                onChange={handleChange}
                            />
                        </label>
                    </div>
                    <div>
                        <label>
                            Role: 
                            <select 
                                name="role"
                                onChange={handleChange}
                            >
                                <option value="Backend Developer">Backend Developer</option>
                                <option value="Full-Stack Developer">Full-Stack Developer</option>
                                <option value="Frontend Developer">Frontend Developer</option>
                            </select>
                        </label>
                    </div>
                    <div>
                        <label>
                            Bio:
                            <textarea 
                                name="bio"
                                value={inputs.bio}
                                onChange={handleChange}
                                rows={4}
                            />
                        </label>
                    </div>
                    <button type="submit">Save Profile</button>
                </form>
                
            </div>

        <hr />

            <div>
                <h1>Live Preview</h1>
                <p><strong>@{inputs.username}</strong> - {inputs.role} </p>
                <p>{inputs.email}</p>
                <p>{inputs.bio}</p>
            </div>
        </div>
    );
}


createRoot(document.getElementById('root')).render(<Profile />);