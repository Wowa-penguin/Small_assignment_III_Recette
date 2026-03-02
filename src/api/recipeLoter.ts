const recipeLoter = async (_id: string) => {
  const res = await fetch(`http://localhost:3500/recipes/${_id}`);

  if (!res.ok) throw new Error("faild to Fetch recipes");

  return res.json();
};

export default recipeLoter;
