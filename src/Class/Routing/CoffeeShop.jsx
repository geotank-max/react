import { BrowserRouter, Routes, Route, Link } from 'react-router';

function Home() {
    return(
        <div>
            <h1>Welcome to Bean &amp; Brew</h1>
            <p>Freshly roasted coffee delivered daily in the heart of city.</p>
        </div>
    );
}

function Menu() {
    return (
        <div>
            <h1>Our Menu</h1>
            <ul>
                <li>Espresso — $2.50</li>
                <li>Iced Latte — $4.00</li>
                <li>Caramel Macchiato — $4.50</li>
                <li>Butter Croissant — $3.00</li>
            </ul>
        </div>
    );
}

function Location() {
    return(
        <div>
            <h1>Visit Us</h1>
            <p><strong>Downtown:</strong> 123 Main Street (Open 7am – 8am)</p>
            <p><strong>RiverSide:</strong> 45 River Road (Open 8am – 9pm)</p>
        </div>
    );
}

function NotFound() {
    return(
        <div>
            <h1>404 - Page not Found</h1>
            <p>Oops! We couldn't find that page.</p>
            <Link to="/">Go back Home</Link>
        </div>
    );
}


export default function App() {
    return(
        <BrowserRouter>
            <nav style={{ padding: '1rem', borderBottom: '1px solid #ccc'}}>
                <Link to="/">Home</Link> | {" "}
                <Link to="/menu">Menu</Link> |      {" "}
                <Link to="/location">Location</Link>
            </nav>

            <main style={{ padding: '1rem' }}>
                <Routes>
                    <Route path='/' element={<Home />}/>
                    <Route path='/menu' element={<Menu />}/>
                    <Route path='/location' element={<Location />}/>

                    <Route path='*' element={<NotFound />}/>
                </Routes>
            </main>
        </BrowserRouter>
    );
}