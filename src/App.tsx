import React, { useState, useEffect, useMemo } from "react";
import recipesLoter from "./router/recipesLoter";
import recipeTypeLoter from "./router/recipeTypeLoter";

import { Recipe, RecipeType } from "./types/dataTypes";

import SearchBar from "./components/searchBar/searchBar";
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
      setFilterType(null);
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
    <div className="app">
      {loading ? (
        <p>is loading...</p>
      ) : (
        <>
          <SearchBar />
          <div className="main-grid">
            <ExploreButtons selectCoures={pickCoures} />

            <div className="recipes-to-explor-perent">
              <p className="recipes-to-explor ">
                You have{" "}
                <b className="recipes-count">{visibleRecipes.length}</b> recipes
                to explore.
              </p>
            </div>

            <div className="recipe-cards-perent">
              {visibleRecipes.map((recipe) => (
                <RecipeCard
                  title={recipe.title}
                  image={recipe.image}
                  tags={recipe.tags}
                />
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default App;
