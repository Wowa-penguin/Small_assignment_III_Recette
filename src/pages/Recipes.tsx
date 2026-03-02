import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import recipeLoter from "../api/recipeLoter";
import { Recipe } from "../types/dataTypes";

import "./styles/recipes.css";
import { p } from "react-router/dist/development/index-react-server-client-C4tCIird";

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

  let srcImg = "";

  let calorise = "";
  let time = "";

  if (recipe) {
    const base64 = recipe.image;
    srcImg = `data:image/png;base64,${base64}`;
    recipe.tags.forEach((tag) => {
      if (tag.key === "Calories") calorise = tag.value;
      if (tag.key === "TotalMinutes") time = tag.value;
    });
    console.log(recipe);
  }

  return (
    <>
      {loading ? (
        <h1>is Loading</h1>
      ) : (
        <div className="recipe-main">
          <div className="img-container">
            <img src={srcImg} alt="recipe img" />
          </div>
          <div className="recipe-info">
            <h1>{recipe?.title}</h1>
            <p>By {recipe?.author}</p>
            <div className="boxs">
              <div className="box-info">
                <p className="box-name">Calories</p>
                <p className="box-text">{calorise} cal</p>
              </div>
              <div className="box-info">
                <p className="box-name">Total Time</p>
                <p className="box-text">{time} min</p>
              </div>
            </div>
            <h2>About recipe</h2>
            <p>{recipe?.description}</p>
            <div>
              <div className="ingredients">
                <h2>Ingredients</h2>
                <ul>
                  {recipe?.ingredients.map((ingredient) => (
                    <li>{ingredient.ingredient}</li>
                  ))}
                </ul>
              </div>
              <div className="instructions">
                <h2>Instructions</h2>
                {recipe?.instructions.map((instruction) => (
                  <p>
                    {instruction.step}. {instruction.description}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Recipes;
