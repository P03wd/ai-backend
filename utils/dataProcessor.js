const getTopProducts = (data, column, metric, limit = 5) => {
  const sorted = [...data].sort(
    (a, b) => Number(b[metric]) - Number(a[metric]) // ✅ FIX
  );

  return sorted.slice(0, limit);
};

module.exports = { getTopProducts };