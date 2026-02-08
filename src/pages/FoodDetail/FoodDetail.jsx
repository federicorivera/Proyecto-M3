// =============================================
// PÁGINA - FoodDetail
// =============================================
// Muestra el detalle de una comida específica.
// Usa useParams para obtener el ID de la URL.

import React from "react";
import { Link, useParams } from "react-router-dom";
import styles from "./FoodDetail.module.css";
import { useFoodStore } from "../../store/useFoodStore";
import { FoodForm } from "../../components/FoodForm/FoodForm";

export const FoodDetail = () => {
  // Obtener el ID de la URL

  const { id } = useParams();

  // Buscar la tarea en el store
  const foods = useFoodStore((state) => state.foods);
  const toggleFood = useFoodStore((state) => state.toggleFood);

  // Buscar tarea por ID (convertir a número)
  const food = foods.find((f) => f.id === Number(id));


  // Si no existe la comida
  if (!food) {
    return (
      <div className={styles.container}>
        <div className={styles.notFound}>
          <h2>Comida no encontrada</h2>
          <p>La comida que buscas no existe.</p>
          <Link to="/" className={styles.backLink}>
            ← Volver al inicio
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      {/* Link para volver */}
      <Link to="/" className={styles.backLink}>
        ← Volver al inicio
      </Link>

      {/* Tarjeta de detalle */}
      <div className={styles.card}>
        {/* Estado */}
        <span
          className={`${styles.badge} ${food.completed ? styles.completed : styles.pending}`}
        >
          {food.completed ? "✓ Completada" : "○ Pendiente"}
        </span>

        {/* Título */}
        <h1 className={styles.title}>{food.title}</h1>

        {/* Info */}
        <p className={styles.info}>
          <strong>ID:</strong> {food.id}
          <br />
          <strong>Ingredientes:</strong> {food.ingredients || "No hay ingredientes"} {/* Aquí deberías mostrar los ingredientes de la comida */}
        </p>

        {/* Botón para cambiar estado */}
        <button onClick={() => toggleFood(food.id)} className={styles.button}>
          {food.completed ? "Marcar comida pendiente" : "Marcar comida completada"}
        </button>
      </div>
    </div>
  );
};
