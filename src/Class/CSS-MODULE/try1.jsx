import styles from './button.module.css';
import { createRoot } from 'react-dom/client';

function App() {
    return (
        <div>
            <button className={styles.primary}>
                My Primary Button
            </button>
            <button className={styles.secondary}>
                My Secondary Button
            </button>
        </div>
    );
}

createRoot(document.getElementById('root')).render(<App/>);