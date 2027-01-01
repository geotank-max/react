import { BrowserRouter, Routes, Route, Link, Outlet } from 'react-router';

function Home() {
    return(
        <div>
            <h1>Welcome to Bean &amp; Brew</h1>
            <p>Freshly roasted coffee delivered daily in the heart of city.</p>
        </div>
    );
}

function ManuLayout() {
    return(
        <div>
            <h1>Our menu</h1>

            <nav style={{ marginBottom: '1rem', borderBottom: '1px dashed #aaa', paddingBottom: '0.5rem' }}>
                <Link to="/menu">All Featured</Link> |{" "}
                <Link to="/menu/drink">Drinks</Link> |{" "}
                <Link to="/menu/pastries">Pastries</Link>
            </nav>

            <Outlet/>
        </div>
    );
}

function ManuIndex() {
    return <p>Pick a category above to browse our freshly made drinks and pastreis!</p>;
}

function Drink() {
    return(
        <ul>
            <li>Espresso — $2.50</li>
            <li>Iced Latte — $4.00</li>
            <li>Caramel Macchiato — $4.50</li>
        </ul>
    );
}

function Pastries() {
    return(
        <ul>
            <li>Butter Croissant — $3.00</li>
            <li>Blueberry Muffin — $3.50</li>
            <li>Cinnamon Roll — $4.00</li>
        </ul>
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
                <Link to="/menu">Menu</Link> |{" "}
                <Link to="/location">Location</Link>
            </nav>

            <main style={{ padding: '1rem' }}>
                <Routes>
                    <Route path='/' element={<Home />}/>

                    <Route path='/menu' element={<ManuLayout />}>
                        <Route index element={<ManuIndex />}/>
                        <Route path='drink' element={<Drink />}/>
                        <Route path='pastries' element={<Pastries />}/>
                    </Route>

                    <Route path='/location' element={<Location />}/>
                    <Route path='*' element={<NotFound />}/>
                </Routes>
            </main>
        </BrowserRouter>
    );
}