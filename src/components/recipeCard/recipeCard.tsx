import React from "react";
import { Recipe } from "../../types/dataTypes";
import "./recipeCard.css";

interface RecipeCardPropes {
  title: string;
  image: string;
}

const RecipeCard = ({
  title,
  description,
  author,
  image,
  recipeType,
  tags,
  instructions,
  ingredients,
}: Recipe) => {
  const base64 = image;
  const srcImg = `data:image/png;base64,${base64}`;

  return (
    <div className="parent">
      <img src={srcImg} alt="" className="img" />
    </div>
  );
};

export default RecipeCard;
