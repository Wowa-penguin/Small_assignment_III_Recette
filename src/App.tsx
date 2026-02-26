import React, { useState, useEffect } from "react";
import recipesLoter from "./router/recipesLoter";
import recipeTypeLoter from "./router/recipeTypeLoter";
import { Recipe, RecipeType } from "./types/dataTypes";
import RecipeCard from "./components/recipeCard/recipeCard";
import "./App.css";

function App() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [recipeTypes, setRecipeTypes] = useState<RecipeType[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function load() {
      try {
        const getRecipes = await recipesLoter();
        const getRecipesTypes = await recipeTypeLoter();
        setRecipes(getRecipes);
        setRecipeTypes(getRecipesTypes);
      } catch (err) {
        console.error("Failed to load recipes:", err);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  return (
    <div className="App">
      {loading ? (
        <p>is loading...</p>
      ) : (
        <>
          {recipes.map((recipe) => (
            <RecipeCard
              _id={recipe._id}
              title={recipe.title}
              description={recipe.description}
              author={recipe.author}
              image={recipe.image}
              recipeType={recipe.recipeType}
              tags={recipe.tags}
              instructions={recipe.instructions}
              ingredients={recipe.ingredients}
            />
          ))}
          <p>recipe types</p>
          {recipeTypes.map((recipeType) => (
            <p key={recipeType._id}>{recipeType.name}</p>
          ))}
        </>
      )}
    </div>
  );
}

export default App;
