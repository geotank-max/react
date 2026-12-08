import { useState }  from 'react';

export default function Destructuring() {
    const [selectedFruit, setSelectedFruit] = useState('None');

    const fruits = ['Apple', 'Banana', 'Mango', 'Strawberry'];
    const [firstFruit, secondFruit, ...remainingFruits] = fruits;

    return (
        <div style={{ fontFamily: 'sans-serif', padding: '24px' , maxWidth: '400px' }}>
            <h2>Array Destructuring Demo</h2>

            <p><strong>First fruit:</strong>{firstFruit}</p>
            <p><strong>Second fruit:</strong>{secondFruit}</p>
            <p><strong>Remaning fruit:</strong>{remainingFruits.join(', ')}</p>

            <hr style={{ margin: '20px 0'}}/>

            <h3>Interactive State (useState)</h3>
            <p>You picked: <strong>{selectedFruit}</strong></p>

            <div style={{ display: 'flex', gap: '8px'}}>
                <button onClick={() => setSelectedFruit(secondFruit)}>
                    Pick {secondFruit}
                </button>
            </div>
        </div>
    )
}