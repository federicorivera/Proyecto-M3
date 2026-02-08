// =============================================
// PÁGINA - Home
// =============================================
// Página principal con formulario y lista de tareas.
// Usa useEffect para cargar tareas desde la API.

import React, { useEffect } from "react";
import { fetchTasks } from "../../services/api";
import styles from "./Home.module.css";
import { FoodForm } from "../../components/FoodForm/FoodForm";
import { useFoodStore } from "../../store/useFoodStore";
import { FoodCard } from "../../components/FoodCard/FoodCard";

export const Home = () => {
  // Obtener estado y acciones del store
  const foods = useFoodStore((state) => state.foods);
  const loading = useFoodStore((state) => state.loading);
  const error = useFoodStore((state) => state.error);
  const setFoods = useFoodStore((state) => state.setFoods);
  const setLoading = useFoodStore((state) => state.setLoading);
  const setError = useFoodStore((state) => state.setError);

  // Cargar tareas de la API al montar el componente

  useEffect(() => {
    const cargarComidas = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await fetchTasks(5);
        setFoods(data);
      } catch (err) {
        setError(`Error al cargar las comidas ${err}`);
      } finally {
        setLoading(false);
      }
    };
    // Solo cargar si no hay comidas

    //ERROR: 🔴lenght (mal escrito)
    if (foods.length === 0) {
      cargarComidas();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Mis Comidas</h2>

      {/* Formulario para agregar */}
      <FoodForm />

      {/* Estado de carga */}
      {loading && <p className={styles.message}>Cargando...</p>}

      {/* Error */}
      {error && <p className={styles.error}>{error}</p>}

      {/* Lista de tareas */}
      <div className={styles.list}>
        {foods.length === 0 && !loading ? (
          <p className={styles.message}>No hay comidas. ¡Agrega una!</p>
        ) : (
          foods.map((food) => <FoodCard key={food.id} food={food} />)
        )}
      </div>
    </div>
  );
};
