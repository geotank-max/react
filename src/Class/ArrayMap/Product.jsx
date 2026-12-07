function ProductList() {
    const products = [
        { id: 'p1', name: 'Wireless Mouse', price: 25, inStock: true },
        { id: 'p2', name: 'Mechanical Keyboard', price: 80, inStock: false },
        { id: 'p3', name: 'USB-C Hub', price: 40, inStock: true }
    ];

    return (
        <div>
            {products.map((product) => (
                <div key={product.id}>
                    <h3>{product.name}</h3>
                    <p>${product.price}</p>
                    <p>{product.inStock ? "In Stock" : "Out of Stock"}</p>
                </div>
            ))}
        </div>
    );
}

export default ProductList;