const recipesLoter = async () => {
  const res = await fetch("http://localhost:3500/recipes");

  if (!res.ok) throw new Error("faild to Fetch recipes");

  return res.json();
};

export default recipesLoter;
