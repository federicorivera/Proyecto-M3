import React from "react";
import { useFoodStore } from "../../store/useFoodStore";
import styles from "./Cart.module.css";

export const Cart = () => {
    const cart = useFoodStore((state) => state.cart);
    const deleteFood = useFoodStore((state) => state.deleteFood);

    if (cart.length === 0) {
        return <h2 className={styles.title}>🛒 El carrito está vacío</h2>;
    }

    return (
        <div className={styles.cartPage}>
            <h2 className={styles.title}>🛒 Carrito</h2>


            <div className={styles.containerCart}>
                {cart.map((food) => (
                    <div key={food.id}>
                        <h3 className={styles.foodTitle}>{food.title}</h3>
                        <p className={styles.foodIngredients}>{food.ingredients}</p>
                        <div className={styles.btnContainer}>
                            <button onClick={() => deleteFood(food.id)} className={styles.deleteBtn}>
                                ✕
                            </button>
                        </div>

                    </div>
                ))}

            </div>


        </div>

    );
};
