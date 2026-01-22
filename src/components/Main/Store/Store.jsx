import styles from './Store.module.css'
import { useState } from 'react';
import { useOutletContext } from 'react-router';
import Card from './Card';

function Store() {
    const [qty, setQty] = useState({});
    const { setCart, products } = useOutletContext();

    function updateQuantityFromInput(value, id) {
        setQty(prev => ({ ...prev, [id]: Math.max(0, Number(value) )}))
    }

    function incrementQuantity(id) {
        setQty(prev => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }))
    }

    function decrementQuantity(id) {
        setQty(prev => ({ ...prev, [id]: Math.max(0, (prev[id] ?? 0) - 1) }))
    }

    function addToCart(product) {
    const quantity = qty[product.id];
    if (!quantity) return; // niks doen bij 0 of lege hoeveelheid

    const productToAdd = {  
        id: product.id, 
        name: product.name, 
        qty: quantity, 
        image: product.image, 
        price: product.price 
    };

    setCart(prevCart => {
        const existing = prevCart.find(item => item.id === productToAdd.id);

        if (existing) {
            return prevCart.map(item => 
                item.id === productToAdd.id 
                ? { ...item, qty: item.qty + productToAdd.qty } 
                : item
            );
        } else {
            return [...prevCart, productToAdd];
        }
    });

    setQty(prev => ({ ...prev, [product.id]: 0 }));
}


    return (
        <main className={styles.main}>
            <div className={styles.productsContainer}>
                {products.map(product => ( 
                    <Card 
                        key={product.id} 
                        name={product.name} 
                        price={product.price}
                        description={product.description} 
                        image={product.image}
                        value={qty[product.id] ?? 0 }
                        incrementQty={ () => incrementQuantity(product.id) }
                        decrementQty={ () => decrementQuantity(product.id) }
                        updateQtyFromInput={ (e) => updateQuantityFromInput(e.target.value, product.id) }
                        addToCart={ () => addToCart(product) }
                    />
                ))}
            </div>
        </main>
    )
}

export default Store