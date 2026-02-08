// =============================================
// COMPONENTE - FoodCard
// =============================================
// Tarjeta individual de comida.
// Incluye link al detalle, checkbox y botón eliminar.

import { useFoodStore } from "../../store/useFoodStore";
import styles from "./FoodCard.module.css";
import { Link } from "react-router-dom";

export const FoodCard = ({ food }) => {
  //Acciones del store

  const deleteFood = useFoodStore((state) => state.deleteFood);

  return (
    <div className={`${styles.card} ${food.completed ? styles.completed : ""}`}>
      {/* Checkbox para completar */}

      {/* Título con link al detalle */}

      <Link to={`/food/${food.id}`} className={styles.title}>
        {food.title}
      </Link>

      {/* Botón eliminar */}
      <button onClick={() => deleteFood(food.id)} className={styles.deleteBtn}>
        ✕
      </button>
    </div>
  );
};
