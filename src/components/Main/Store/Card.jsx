import { MinusIcon, PlusIcon } from 'lucide-react';
import styles from './Card.module.css'

function Card( {name, price, description, image, value, incrementQty, decrementQty, updateQtyFromInput, addToCart} ) {

    return (
        <div className={styles.productCard}>
            <div className={styles.productImgWrapper}>
                <img className={styles.img} src={image} alt={name} />
            </div>
            <div>
                <div className={styles.productInfo}>
                    <h3> {name} </h3>
                    <p>$ {price} </p>
                </div>
                <p className={styles.description}> {description} </p>
            </div>
            <div className={styles.productActions}>
                <div className={styles.productAmount}>
                    <button className={styles.btn} onClick={decrementQty}> <MinusIcon width='20px' height='20px' /> </button>
                    <input 
                        value={value} 
                        onChange={updateQtyFromInput}
                        className={styles.input} 
                        type='number'>
                    </input>
                    <button className={styles.btn} onClick={incrementQty}> <PlusIcon width='20px' height='20px' /> </button>
                </div>
                <button className={styles.otherbtn} onClick={addToCart}>Add to cart</button>
            </div>
        </div>
    )
}

export default Card;
