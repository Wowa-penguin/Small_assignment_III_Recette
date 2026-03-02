import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import recipeLoter from "../api/recipeLoter";
import { Recipe } from "../types/dataTypes";

const Recipes = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState<Recipe>();
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function load() {
      try {
        if (id) {
          const getRecipe = await recipeLoter(id);
          setRecipe(getRecipe);
        }
      } catch (err) {
        console.error("Failed to load recipes:", err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  return <div>{loading ? <h1>is Loading</h1> : <h1>{recipe?.title}</h1>}</div>;
};

export default Recipes;
