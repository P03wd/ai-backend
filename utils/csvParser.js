const fs = require("fs");
const Papa = require("papaparse");

const parseCSV = (filePath) => {
  const file = fs.readFileSync(filePath, "utf8");

  return Papa.parse(file, {
    header: true,
    skipEmptyLines: true,
  }).data;
};

module.exports = parseCSV;