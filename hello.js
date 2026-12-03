console.log("PlantPal is growing!");

const plants = ["Monstera", "Snake Plant", "Pothos"];
plants.forEach((plant, index) => {
  console.log(`${index + 1}. ${plant}`);
});

const readings = [
  { name: "Monstera", moisture: 22 },
  { name: "Snake Plant", moisture: 15 },
  { name: "Pothos", moisture: 64 },
  { name: "Fern", moisture: 45 },
  { name: "Cactus", moisture: 8 },
  { name: "Aloe", moisture: 30 },
];

// The AI used > so it picked wet plants. Dry soil means moisture below 30,
// so I changed > to <. Now it lists the plants that need water.
function needsWater(list) {
  return list.filter((p) => p.moisture < 30);
}

console.log("Water these:", needsWater(readings).map((p) => p.name));