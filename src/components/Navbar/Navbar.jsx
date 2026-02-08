import React from "react";
import { Link } from "react-router-dom";
// import { useFoodStore } from "../../store/useFoodStore";
import styles from "./Navbar.module.css";

export const Navbar = () => {
  // const cart = useFoodStore((state) => state.cart || []);

  return (
    <nav className={styles.navbar}>
      <Link to="/" className={styles.logo}>
        🍽️ FoodApp
      </Link>

      <Link to="/cart" className={styles.cart}>
        <img
          className={styles.cartImage}
          src="https://img.icons8.com/m_outlined/512w/FFFFFF/shopping-cart.png"
          alt="Shopping Cart"
        />
        {/* <span className={styles.cartCount}>{cart.length}</span> */}
      </Link>
    </nav>
  );
};
