/*
Tạo file 02-js-class-football.ts để thực hiện bài tập sau:
Mô tả: Bạn đang phát triển một ứng dụng quản lý đội bóng. Hãy tạo một class để lưu trữ
thông tin cầu thủ và các phương thức để thao tác với dữ liệu này.
Yêu cầu:
- Tạo một class team chứa các thuộc tính: name, players (mảng các cầu thủ).
- Tạo một phương thức addPlayer để thêm cầu thủ vào đội.
- Tạo một phương thức listPlayers để liệt kê tất cả các cầu thủ trong đội.
*/
interface Player {
    name: string;
    role: string;
}

class Team {
    name: string;
    players: Player[];

    constructor(name: string, players: Player[] = []) {
        this.name = name;
        this.players = players;
    }

    addPlayer(player: Player) {
        this.players.push(player)
    }

    listPlayer(): void {
        for (const player of this.players) {
            console.log(`${player.name} | ${player.role}`);
        }
    }
}

const team = new Team("playwright")
team.addPlayer({ name: "Hien", role: "QC" });
team.addPlayer({ name: "Hien2", role: "QA" });

team.listPlayer()