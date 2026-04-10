const generateInsights = (data) => {
  if (!data || data.length === 0) return [];

  // convert sales to number
  const formatted = data.map((item) => ({
    ...item,
    sales: Number(item.sales),
  }));

  // 🔥 Top performer
  const top = [...formatted].sort((a, b) => b.sales - a.sales)[0];

  // 🔥 Lowest performer
  const low = [...formatted].sort((a, b) => a.sales - b.sales)[0];

  // 🔥 Total + Average
  const total = formatted.reduce((sum, item) => sum + item.sales, 0);
  const avg = Math.round(total / formatted.length);

  // 🔥 Best city
  const cityMap = {};
  formatted.forEach((item) => {
    cityMap[item.city] = (cityMap[item.city] || 0) + item.sales;
  });

  let bestCity = "";
  let max = 0;

  for (let city in cityMap) {
    if (cityMap[city] > max) {
      max = cityMap[city];
      bestCity = city;
    }
  }

  // 🔥 Insights list
  return [
    `Top performer is ${top.name} (${top.sales})`,
    `Lowest performer is ${low.name} (${low.sales})`,
    `Average sales is ${avg}`,
    `Best city is ${bestCity} (${max})`,
  ];
};

module.exports = { generateInsights };