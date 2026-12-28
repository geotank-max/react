import { useState } from "react";
import { createRoot } from "react-dom/client";
import { createPortal } from "react-dom";

function Modal({isOpen, onClose , children}) {
    if (!isOpen) return null;

    return createPortal(
    <div
        onClick={onClose}
        style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.5)",
            display:"flex",
            alignItems:"center",
            justifyContent:"center"
        }}
    >
        <div
            onClick={(e) => e.stopPropagation()}
            style={{
                background: "white",
                padding: "24px",
                borderRadius: "8px",
                minWidth: "250px"
            }}
        >
            {children}
            <button onClick={onClose} style={{marginTop: "17px"}}>Close</button>
        </div>
    </div>,
    document.body
    );
}

function MyApp() {
    const [selectedItem , setSelectedItem] = useState(null);

    return (
        <div>
            <h1>Click an item for detail</h1>

            <button onClick={() => setSelectedItem("Apple")}>Apple</button><br />
            <button onClick={() => setSelectedItem("Banana")}>Banana</button><br />
            <button onClick={() => setSelectedItem("Orange")}>Orange</button>

        <Modal isOpen={selectedItem !== null} onClose={() =>setSelectedItem(null)}>
            <h1>{selectedItem}</h1>
            <p>You clicked on {selectedItem}</p>
        </Modal>
        </div>
    );
}

createRoot(document.getElementById("root")).render(<MyApp />);