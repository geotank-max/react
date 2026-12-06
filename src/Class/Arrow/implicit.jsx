// Exercise 1
const WelcomeBanner = () => (
    <div>
        <h1>Welcome to React!</h1>
    </div>
);

// Exercise 2
const SaveButton = () => {
    return (
        <button onClick={() => alert("Saved")}>
            Save Progress
        </button>
    );
}

// Exercise 3
const Fruitlist = () => {
    const fruits = ["Apple", "Banana", "Mango"]
    
    return (
        <ul>
            {fruits.map((fruit) => (
                <li key={fruit}>{fruit}</li>
            ))}
        </ul>
    );
}

// Round 2
const Greeter = () => {
    const sayHi = (name) => alert("Hi " + name)

    return (
        <button onClick={() => sayHi("Alex")}>
            Greet Alex
        </button>
    );
}

const ArrowPractice = () => (
  <div>
    <WelcomeBanner />
    <SaveButton />
    <Fruitlist />
    <Greeter />
  </div>
);

export default ArrowPractice;