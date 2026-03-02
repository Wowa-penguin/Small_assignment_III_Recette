const recipeTypeLoter = async () => {
  const res = await fetch("http://localhost:3500/recipes/recipeTypes");

  if (!res.ok) throw new Error("faild to lote recipe types");

  return res.json();
};

export default recipeTypeLoter;
