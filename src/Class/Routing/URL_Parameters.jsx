import { BrowserRouter, Routes, Route, Link, useParams } from 'react-router';

function Info() {
    const { firstname } = useParams();
    return <h1>Hello, {firstname}</h1>
}

export default function App(){
    return (
        <BrowserRouter>
            <nav>
                <Link to="/customer/Emil">Emil</Link> |
                <Link to="/customer/Tobias">Tobias</Link> |
                <Link to="/customer/Linus">Linus</Link> 
            </nav>

            <Routes>
                <Route path='/customer/:firstname' element={<Info/>}/>
            </Routes>
        </BrowserRouter>
    );
}