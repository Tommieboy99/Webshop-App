import { NavLink } from "react-router";
import styles from "./Header.module.css";

function Header( { cart } ) {

    const totalItems = cart.reduce((sum, item ) => sum + item.qty, 0)

  return (
    <header className={styles.header}>
        <div className={styles.head}>
            <h1>Odin Bakery</h1>
        </div>
        <nav className={styles.nav}>
            <ul className={styles.navList}>
                <li className={styles.listItem}>
                    <NavLink className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`} to="/">
                        Home
                    </NavLink>
                </li>
                <li className={styles.listItem}>
                    <NavLink className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`} to="/store">
                        Store
                    </NavLink>
                </li>
                <li className={styles.listItem}>
                    <NavLink className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`} to="/cart">
                        Cart ({totalItems})
                    </NavLink>
                </li>
            </ul>
        </nav>
    </header>
  );
}

export default Header