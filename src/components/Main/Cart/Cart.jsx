import { Link, useOutletContext } from "react-router";
import styles from './Cart.module.css'
import { MinusIcon, PlusIcon, Trash, Trash2Icon, TrashIcon } from "lucide-react";

function Cart() {
  const { cart, setCart } = useOutletContext();

  const totalCost = cart.reduce((sum, item) => sum + (item.qty * item.price), 0).toFixed(2)

  function handleClick(id) {
    const newCart = cart.filter(item => item.id !== id);

    setCart(newCart)
  }

  function updateQuantityFromInput(value, id) {
    setCart(prev => 
      prev.map(item => 
        item.id === id
        ? {...item, qty: Math.max(1, Number(value))}
        : item
      )
    )
  }

  function incrementQuantity(id) {
    setCart(prev => 
      prev.map(item => 
        item.id === id
          ? {...item, qty: item.qty + 1}
          : item
      ))
  }

  function decrementQuantity(id) {
    setCart(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, qty: Math.max(1, item.qty - 1) }
          : item
      )
    )
  }


  return (
    <main className={styles.main}>
      {cart.length === 0 ? (
        <div className={styles.emptyCart}>
          <p>Your cart is empty, </p>
          <Link className={styles.link} to='/store'> Products </Link>
        </div>
      ) : (
        <>
          {cart.map(item => 
          <div key={item.id} className={styles.cart}>
            <div>
              <img className={styles.img} src={item.image} alt={item.name} />
            </div>
            <div className={styles.cartInfo}>
              <div className={styles.firstRow}>
                <p> {item.name} </p>
                <button onClick={() => handleClick(item.id)} className={styles.delBtn}> <Trash2Icon /> </button>
              </div>
              <div className={styles.cartActions}>
                <div className={styles.cartYes}>
                  <button onClick={() => decrementQuantity(item.id)} className={styles.btn}> <MinusIcon /> </button>
                  <input onChange={(e) => updateQuantityFromInput(e.target.value, item.id)} value={item.qty} className={styles.input} type="number" />
                  <button onClick={() => incrementQuantity(item.id)} className={styles.btn}> <PlusIcon /> </button>
                </div>
                <p> ${ (item.price * item.qty).toFixed(2) } </p>
              </div>
            </div>
          </div>
          )}
          <div>
            <p>Total cost: ${totalCost} </p>
          </div>
        </>
      )}
    </main>
  );
}

export default Cart;
