import { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { createPortal } from "react-dom";

function Modal({ isOpen, onClose, children }) {
    // Fixed: useEffect (not useInsertionEffect)
    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (e) => {
            if (e.key === "Escape") onClose();
        };

        document.addEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "unset";
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return createPortal(
        <div
            onClick={onClose}
            style={{
                position: "fixed",
                inset: 0,
                backgroundColor: "rgba(0,0,0,0.4)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 1000
            }}
        >
            <div
                onClick={(e) => e.stopPropagation()}
                style={{
                    background: "white",
                    padding: "24px",
                    borderRadius: "8px",
                    minWidth: "300px",
                    boxShadow: "0 10px 25px rgba(0,0,0,0.2)"
                }}
            >
                {children}
                <button onClick={onClose} style={{ marginTop: "16px" }}>
                    Close
                </button>
            </div>
        </div>,
        document.body
    );
}

// Added: MyApp holds the state and controls the Modal
function MyApp() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div>
            <h1>My App</h1>
            <button onClick={() => setIsOpen(true)}>
                Open Modal
            </button>

            <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
                <h2>Modal Content</h2>
                <p>Click outside or press Escape to close me!</p>
            </Modal>
        </div>
    );
}

// Fixed: Render MyApp, not Modal
createRoot(document.getElementById("root")).render(<MyApp />);