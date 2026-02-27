import React from "react";
import { Tag } from "../../types/dataTypes";
import "./recipeCard.css";

interface RecipeCardPropes {
  title: string;
  image: string;
  tags: Tag[];
}

type RecipeTags = {
  key: string;
  value: string;
  icon?: string;
};

const RecipeCard = ({ title, image, tags }: RecipeCardPropes) => {
  const base64 = image;
  const srcImg = `data:image/png;base64,${base64}`;

  tags = tags.filter((tag) => typeof tag.value === "boolean");
  const recipeTags: RecipeTags[] = tags.filter((tag) => tag.value);

  recipeTags.forEach((tag) => {
    switch (tag.key) {
      case "Meat":
        tag.icon = "/meat.png";
        break;
      case "KidFriendly":
        tag.icon = "/baby-boy.png";
        break;
      case "Chicken":
        tag.icon = "/han.png";
        break;
      case "Fish":
        tag.icon = "/fish.png";
        break;
      case "Spicy":
        tag.icon = "/red-chili-pepper.png";
    }
  });

  return (
    <div className="parent">
      <img src={srcImg} alt="" className="img" />
      <p>{title}</p>
      <div className="tag-parent">
        {recipeTags.map((tag) => (
          <img src={tag.icon} alt={tag.key} />
        ))}
      </div>
    </div>
  );
};

export default RecipeCard;
