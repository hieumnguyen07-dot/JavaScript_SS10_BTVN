const player = {
  name: "Messi",
  position: "Forward",
  age: 36,
  goals: 25,
  assists: 15,
};
function showPlayerInfo(obj) {
  const { name, position, age, goals, assists } = obj;
  const totalContribution = goals + assists;
  console.log(`Tên: ${name}`);
  console.log(`Vị trí: ${position}`);
  console.log(`Tuổi: ${age}`);
  console.log(`Bàn thắng mùa này: ${goals}`);
  console.log(`Kiến tạo mùa này: ${assists}`);
  console.log(`Tổng đóng góp: ${totalContribution}`);
}