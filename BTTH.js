let squad = [
    { id: 1, name: "Nguyen Van A", goals: 10, position: "FW" },
    { id: 2, name: "Tran Van B", goals: 5,  position: "MF" },
    { id: 3, name: "Le Van C",   goals: 0,  position: "DF" },
    { id: 4, name: "Pham Van D", goals: 12, position: "FW" },
    { id: 5, name: "Dang Van E", goals: 0,  position: "GK" }
];
let loop = true;
while (loop) {
    let menu = `-------QUẢN LÝ ĐỘI BÓNG------
1. Xem danh sách
2. Thêm cầu thủ
3. Tìm kiếm (theo ID)
4. Cập nhật bàn thắng
5. Xóa cầu thủ
0. Thoát`;
    let choice = prompt(menu);
    switch (choice) {
        case "1":
            console.log("--- DANH SÁCH ĐỘI HÌNH ---");
            squad.forEach(player => {
                console.log(`Mã ${player.id} - ${player.name} (${player.position}): ${player.goals} bàn`);
            });
            alert("Đã in danh sách ra Console (F12)!");
            break;

        case "2":
            let newName = prompt("Nhập tên cầu thủ:");
            let newGoals = prompt("Nhập số bàn thắng:");
            let newPos = prompt("Nhập vị trí:");
            let newPlayer = {
                id: squad.length > 0 ? squad[squad.length - 1].id + 1 : 1,
                name: newName,
                goals: newGoals,
                position: newPos
            };
            squad.push(newPlayer);
            alert(`Đã thêm cầu thủ: ${newName}`);
            break;

        case "3":
            let searchId = prompt("Nhập ID cầu thủ cần tìm:");
            let foundPlayer = squad.find(p => p.id === searchId);
            
            if (foundPlayer) {
                alert(`Tìm thấy: ${foundPlayer.name} - Vị trí: ${foundPlayer.position} - Ghi được: ${foundPlayer.goals} bàn.`);
            } else {
                alert("Không tìm thấy cầu thủ có ID này!");
            }
            break;

        case "4":
            let updateId = prompt("Nhập ID cầu thủ vừa ghi bàn:");
            let playerToUpdate = squad.find(p => p.id === updateId);
            
            if (playerToUpdate) {
                playerToUpdate.goals += 1;
                alert(`Đã cập nhật: ${playerToUpdate.name} hiện có ${playerToUpdate.goals} bàn thắng.`);
            } else {
                alert("Không tìm thấy ID cầu thủ để cập nhật!");
            }
            break;

        case "5":
            let deleteId = prompt("Nhập ID cầu thủ cần xóa:");
            let index = squad.findIndex(p => p.id === deleteId);
            
            if (index !== -1) {
                let deletedName = squad[index].name;
                squad.splice(index, 1);
                alert(`Đã xóa cầu thủ: ${deletedName} khỏi danh sách.`);
            } else {
                alert("Không tìm thấy ID cầu thủ cần xóa!");
            }
            break;

        case "0":
            alert("Cảm ơn bạn đã sử dụng phần mềm!");
            loop = false;
            break;

        default:
            alert("Lựa chọn không hợp lệ, vui lòng nhập từ 0-5.");
            break;
    }
}