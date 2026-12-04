// basic component nesting

function Button() {
  return <button>Click me</button>;
}

export default function App() {
  return (
    <>
      <h1>Welcome</h1>
      {/* nesting the Button component inside the App component */}
      <Button />
    </>
  );
}



