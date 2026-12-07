function FruitList() {
    const fruits = ['Apple', 'Banana', 'Mango'];

    return (
        <ul>
            {fruits.map((fruits) => (
                <li key={fruits}>{fruits}</li>
            ))}
        </ul>
    );
}

export default FruitList;