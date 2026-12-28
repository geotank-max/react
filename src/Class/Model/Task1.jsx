import { useState } from "react";
import { createRoot } from "react-dom/client";
import { createPortal } from "react-dom";

function Modal({isOpen, onClose, children}){
    if (!isOpen) return null;

    return createPortal(
        <div
            onClick={onClose}
            style={{
                position: "fixed",
                inset: 0,
                backgroundColor: "rgba(0,0,0,0.5)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
            }}
        >
            <div
                onClick={(e) => e.stopPropagation()}
                style={{
                    padding: "28px",
                    background: "white",
                    borderRadius: "8px",
                }}
            >
                {children}
            </div>
        </div>,
        document.body
    );
}

function MyApp(){
    const [tasks, setTasks] = useState([
        "Buy Milk",
        "Study React",
        "Walk the dog"
    ]);

    const [taskToDelete, setTasksToDelete] = useState(null);

    function handleConfirmDelete() {
        setTasks(tasks.filter((task) => task !== taskToDelete));
        setTasksToDelete(null);
    }

    return(
        <div style={{ padding: "20px"}}>
            <h1>My Task</h1>

            <ul style={{ lifesyle: "None", padding: 0}}>
                {tasks.map((task) => (
                    <li
                        key={task}
                        style={{
                            display: "flex",
                            justifyContent: "space-between",
                            width: "250px",
                            marginBottom: "8px",
                            padding: "8px",
                            border: "1px solid #ccc",
                            borderRadius: "4px"
                        }}
                    >
                        <span>{task}</span>
                        <button onClick={() => setTasksToDelete(task)}>
                            Delete
                        </button>
                    </li>
                ))}
            </ul>

            <Modal
                isOpen={taskToDelete !== null}
                onClose={() => setTasksToDelete(null)}
            >
                <h2>Confirm Delete</h2>
                <p>Are you sure you want to delete ""{taskToDelete}"</p>

                <div style={{
                    display: "flex", gap: "10px", marginTop: "16px"
                }}>
                    <button onClick={() => setTasksToDelete(null)}>Cancel</button>
                    <button 
                        onClick={handleConfirmDelete}
                        style={{ backgroundColor: "#e74c3c", color: "white", border: "none", padding: "6x 12px", borderRadius: "4px", cursor: "pointer"}}
                    >Yes, Delete</button>
                </div>
            </Modal>
        </div>
    );
}

createRoot(document.getElementById("root")).render(<MyApp />);