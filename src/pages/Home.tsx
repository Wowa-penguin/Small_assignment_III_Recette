import { useState, useEffect, useMemo } from "react";
import recipesLoter from "../api/recipesLoter";
import recipeTypeLoter from "../api/recipeTypeLoter";

import { Recipe, RecipeType } from "../types/dataTypes";
import SearchBar from "../components/searchBar/searchBar";
import ExploreButtons from "../components/exploreButtons/exploreButtons";
import RecipeCard from "../components/recipeCard/recipeCard";
import Loading from "../components/Loading/Loading";
import ErrorComponent from "../components/Error/Error";

import "./styles/home.css";

const Home = () => {
  const [allRecipes, setAllRecipes] = useState<Recipe[]>([]);
  const [recipeTypes, setRecipeTypes] = useState<RecipeType[]>([]);
  const [error, setError] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [search, setSearch] = useState<string>("");

  const [filterType, setFilterType] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        // ? how to populate [ curl http://localhost:3500/populate ]
        const getRecipes = await recipesLoter();
        const getRecipesTypes = await recipeTypeLoter();
        setAllRecipes(getRecipes);
        setRecipeTypes(getRecipesTypes);
      } catch (err) {
        console.error("Failed to load recipes:", err);
        setError(true);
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
    let filtered = allRecipes;

    if (filterType) {
      filtered = filtered.filter((r) => r.recipeType === filterType);
    }

    if (search) {
      filtered = filtered.filter((r) =>
        r.title.toLowerCase().includes(search.toLowerCase()),
      );
    }

    return filtered;
  }, [allRecipes, filterType, search]);

  if (error) return <ErrorComponent message="Failed to load recipes" />;

  return (
    <div className="app">
      {loading ? (
        <Loading />
      ) : (
        <>
          <SearchBar value={search} onChange={setSearch} />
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
                  id={recipe._id}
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
};

export default Home;
