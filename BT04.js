const players = [
  { name: "Messi", years: 18, salary: 100 },
  { name: "Ronaldo", years: 20, salary: 95 },
  { name: "Neymar", years: 12, salary: 90 },
  { name: "Mbappe", years: 7, salary: 85 },
  { name: "Haaland", years: 5, salary: 80 },
  { name: "Modric", years: 22, salary: 70 },
  { name: "Benzema", years: 19, salary: 75 },
];
const analyzeSalary = (minYears, teamPlayers) => {
  const filteredPlayers = teamPlayers.filter(p => p.years >= minYears);

  if (filteredPlayers.length === 0) {
    return {
      totalSalary: 0,
      highestPaid: null,
      lowestPaid: null
    };
  }
  const totalSalary = filteredPlayers.reduce((sum, p) => sum + p.salary, 0);
  const highestPaid = filteredPlayers.reduce((max, p) => (p.salary > max.salary ? p : max), filteredPlayers[0]);
  const lowestPaid = filteredPlayers.reduce((min, p) => (p.salary < min.salary ? p : min), filteredPlayers[0]);
  return {
    totalSalary,
    highestPaid,
    lowestPaid
  };
};
console.log("Kết quả với minYears = 10:");
console.log(analyzeSalary(10, players));
console.log("\nKết quả với minYears = 30:");
console.log(analyzeSalary(30, players));