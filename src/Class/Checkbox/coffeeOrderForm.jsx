import { useState } from "react";
import { createRoot } from "react-dom/client";

function CoffeeOrderForm() {
    const [inputs, setInputs] = useState({
        customerName: "John",
        extraShot: true,
        oatMilk: true,
        whippedCream: true,
        iced: true // Checked by default
    });

    const handleChange = (e) => {
        const { name, type, checked, value } = e.target;
        const newValue = type === "checkbox" ? checked : value;
        setInputs(values => ({ ...values, [name]: newValue }));
    };

    // Real-world touch: calculate price dynamically from state
    const basePrice = 3.0;
    const totalPrice =
        basePrice +
        (inputs.extraShot ? 1.0 : 0) +
        (inputs.oatMilk ? 0.753 : 0) +
        (inputs.whippedCream ? 0.5 : 0);

    const handleSubmit = (event) => {
        event.preventDefault();

        // Cleaner way to build a list than multiple if/else strings
        const extras = [];
        if (inputs.extraShot) extras.push("extra shot");
        if (inputs.oatMilk) extras.push("oat milk");
        if (inputs.whippedCream) extras.push("whipped cream");

        const drinkType = inputs.iced ? "Iced Coffee" : "Hot Coffee";
        const extrasText = extras.length > 0 ? extras.join(", ") : "no extras";

        alert(
            `Order for ${inputs.customerName}:\n` +
            `${drinkType} with ${extrasText}.\n` +
            `Total: $${totalPrice}`
        );
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Order Your Coffee</h2>

            <div>
                <label>
                    Your Name:
                    <input
                        type="text"
                        name="customerName"
                        value={inputs.customerName}
                        onChange={handleChange}
                    />
                </label>
            </div>

            <p>Customize your drink (Base: $3.00):</p>

            <div>
                <label>
                    <input
                        type="checkbox"
                        name="iced"
                        checked={inputs.iced}
                        onChange={handleChange}
                    />
                    Iced (Free)
                </label>
            </div>

            <div>
                <label>
                    <input
                        type="checkbox"
                        name="extraShot"
                        checked={inputs.extraShot}
                        onChange={handleChange}
                    />
                    Extra Espresso Shot (+$1.00)
                </label>
            </div>

            <div>
                <label>
                    <input
                        type="checkbox"
                        name="oatMilk"
                        checked={inputs.oatMilk}
                        onChange={handleChange}
                    />
                    Oat Milk (+$0.753)
                </label>
            </div>

            <div>
                <label>
                    <input
                        type="checkbox"
                        name="whippedCream"
                        checked={inputs.whippedCream}
                        onChange={handleChange}
                    />
                    Whipped Cream (+$0.50)
                </label>
            </div>

            <hr />
            <p><strong>Live Total: ${totalPrice.toFixed(2)}</strong></p>

            <button type="submit">Place Order</button>
        </form>
    );
}

createRoot(document.getElementById("root")).render(<CoffeeOrderForm />);s