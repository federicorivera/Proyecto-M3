import { create } from "zustand";

export const useFoodStore = create((set) => ({
  // Estado
  foods: [],
  cart: [],
  loading: false,
  error: null,

  // Acciones
  setFoods: (foods) => set({ foods }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),

  addFood: (title, ingredients) =>
    set((state) => ({
      foods: [
        ...state.foods,
        {
          id: Date.now(),
          title,
          ingredients, // ✅ ahora sí existe
          completed: false,
        },
      ],
    })),

  addToCart: (food) =>
    set((state) => ({
      cart: [...state.cart, food],
    })),

  toggleFood: (id) =>
    set((state) => ({
      foods: state.foods.map((food) =>
        food.id === id ? { ...food, completed: !food.completed } : food,
      ),
    })),

  deleteFood: (id) =>
    set((state) => ({
      foods: state.foods.filter((food) => food.id !== id),
      cart: state.cart.filter((food) => food.id !== id),
    })),
}));
