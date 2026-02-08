export const fetchFoods = async () => {
  try {
    const response = await fetch("https://devsapihub.com/api-fast-food");
    const data = await response.json();

    const firstThree = data.slice(0, 3);

    const foods = firstThree.map((item, index) => ({
      id: item.id || index + 1, // usar id real si existe
      title: item.name || "Comida rápida",
      ingredients:
        Array.isArray(item.ingredients) && item.ingredients.length > 0
          ? item.ingredients.join(", ")
          : "Sin ingredientes",
      completed: true,
    }));

    await new Promise((resolve) => setTimeout(resolve, 800));

    return foods;
  } catch (error) {
    console.error("Error al obtener las comidas:", error);
    return [];
  }
};
