import { useForm } from "../../hooks/useForm";
import { useFoodStore } from "../../store/useFoodStore";
import styles from "./FoodForm.module.css";

export const FoodForm = () => {
  const { value, onChange, reset } = useForm("");
  const { value: value2, onChange: onChange2, reset: reset2 } = useForm("");

  const addFood = useFoodStore((state) => state.addFood);
  const addToCart = useFoodStore((state) => state.addToCart);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!value.trim()) return;

    // 👉 Creamos el objeto comida UNA sola vez
    const newFood = {
      id: Date.now(),
      title: value,
      ingredients: value2,
    };

    // 👉 Lo agregamos a foods
    addFood(newFood.title, newFood.ingredients);

    // 👉 Y TAMBIÉN al carrito
    addToCart(newFood);

    reset();
    reset2();
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className={styles.form}>
        <input
          type="text"
          value={value}
          onChange={onChange}
          placeholder="Comida"
          className={styles.input}
        />

        <textarea
          value={value2}
          onChange={onChange2}
          placeholder="Ingredientes"
          className={styles.textarea}
        />

        <button type="submit" className={styles.button}>
          Agregar
        </button>
      </form>
    </div>
  );
};
