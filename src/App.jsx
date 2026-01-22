import { Outlet } from "react-router";
import Header from "./components/Header/Header";
import { useEffect, useState } from "react";

export default function App() {

    const [cart, setCart] = useState([])
    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch('/data/products.json')
            .then((response) =>  response.json())
            .then((data) => setProducts(data))

    }, []);

    return (
        <>
            <Header cart={cart}/>
            <Outlet context={ { cart, setCart, products} } />
        </>
    )
}