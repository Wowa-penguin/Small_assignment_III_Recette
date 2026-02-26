const populateLoter = async () => {
  const res = await fetch("http://localhost:3500/populate");

  if (!res.ok) throw new Error("faild to populate");

  return null;
};

export default populateLoter;
