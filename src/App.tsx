import React, { useState, useEffect, useMemo } from "react";
import recipesLoter from "./router/recipesLoter";
import recipeTypeLoter from "./router/recipeTypeLoter";
import { Recipe, RecipeType } from "./types/dataTypes";
import ExploreButtons from "./components/exploreButtons/exploreButtons";
import RecipeCard from "./components/recipeCard/recipeCard";
import "./App.css";

function App() {
  const [allRecipes, setAllRecipes] = useState<Recipe[]>([]);
  const [recipeTypes, setRecipeTypes] = useState<RecipeType[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const [filterType, setFilterType] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const getRecipes = await recipesLoter();
        const getRecipesTypes = await recipeTypeLoter();
        setAllRecipes(getRecipes);
        setRecipeTypes(getRecipesTypes);
      } catch (err) {
        console.error("Failed to load recipes:", err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const pickCoures = (pick: string) => {
    if (pick === "all") {
      setFilterType(null); // show all
      return;
    }

    const type = recipeTypes.find((t) => t.name === pick);
    setFilterType(type?._id ?? null);
  };

  const visibleRecipes = useMemo(() => {
    if (!filterType) return allRecipes;
    return allRecipes.filter((r) => r.recipeType === filterType);
  }, [allRecipes, filterType]);

  return (
    <div className="App">
      {loading ? (
        <p>is loading...</p>
      ) : (
        <>
          <ExploreButtons selectCoures={pickCoures} />

          {visibleRecipes.map((recipe) => (
            <div key={recipe._id}>
              <RecipeCard
                title={recipe.title}
                image={recipe.image}
                tags={recipe.tags}
              />
            </div>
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
