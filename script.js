const SECRET_CODE = "1556";
let currentTeam = "";
let startTime = 0;

// Elemen DOM
const screenTeam = document.getElementById("screen-team");
const screenCode = document.getElementById("screen-code");
const teamInput = document.getElementById("team-name-input");
const errorMsg = document.getElementById("error-msg");
const startBtn = document.getElementById("start-btn");

const displayTeamName = document.getElementById("display-team-name");
const codeInput = document.getElementById("code-input");
const submitCodeBtn = document.getElementById("submit-code-btn");

const overlayRight = document.getElementById("overlay-right");
const timeResult = document.getElementById("time-result");
const homeBtn = document.getElementById("home-btn");

const adminBtn = document.getElementById("admin-btn");
const leaderboardModal = document.getElementById("leaderboard-modal");
const closeModalBtn = document.getElementById("close-modal-btn");
const leaderboardBody = document.getElementById("leaderboard-body");
const clearDataBtn = document.getElementById("clear-data-btn");

// 1. Mulai Tantangan
startBtn.addEventListener("click", () => {
  const name = teamInput.value.trim();
  if (!name) {
    errorMsg.textContent = "Nama tim tidak boleh kosong ya!";
    return;
  }
  
  errorMsg.textContent = "";
  currentTeam = name;
  displayTeamName.textContent = `Tim: ${currentTeam}`;
  
  screenTeam.classList.add("hidden");
  screenCode.classList.remove("hidden");
  codeInput.value = "";
  codeInput.focus();
  
  // Catat waktu mulai
  startTime = performance.now();
});

// 2. Submit Kode 4 Digit
submitCodeBtn.addEventListener("click", checkCode);
codeInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") checkCode();
});

function checkCode() {
  const userCode = codeInput.value.trim();
  
  if (userCode === SECRET_CODE) {
    // Jika Benar
    const endTime = performance.now();
    const durationSeconds = ((endTime - startTime) / 1000).toFixed(2);
    
    timeResult.textContent = `Catatan Waktu: ${durationSeconds} detik`;
    saveWinner(currentTeam, parseFloat(durationSeconds));
    
    overlayRight.classList.remove("hidden");
  } else {
    // Jika Salah -> Langsung kembali ke halaman awal (masukin nama tim)
    alert("Kode Salah! Silakan kembali ke halaman awal.");
    
    screenCode.classList.add("hidden");
    screenTeam.classList.remove("hidden");
    teamInput.value = "";
    teamInput.focus();
    codeInput.value = "";
  }
}

// 3. Tombol Kembali ke Awal setelah Menang
homeBtn.addEventListener("click", () => {
  overlayRight.classList.add("hidden");
  screenCode.classList.add("hidden");
  screenTeam.classList.remove("hidden");
  teamInput.value = "";
  currentTeam = "";
});

// 4. Simpan & Tampilkan Data Pemenang (Leaderboard)
function saveWinner(teamName, timeInSeconds) {
  const winners = JSON.parse(localStorage.getItem("gardenWinners")) || [];
  winners.push({ team: teamName, time: timeInSeconds });
  
  winners.sort((a, b) => a.time - b.time);
  localStorage.setItem("gardenWinners", JSON.stringify(winners));
}

function renderLeaderboard() {
  const winners = JSON.parse(localStorage.getItem("gardenWinners")) || [];
  leaderboardBody.innerHTML = "";
  
  if (winners.length === 0) {
    leaderboardBody.innerHTML = `<tr><td colspan="3" style="text-align:center; color:#888;">Belum ada tim yang berhasil.</td></tr>`;
    return;
  }
  
  winners.forEach((item, index) => {
    const medal = index === 0 ? "🥇" : index === 1 ? "🥈" : index === 2 ? "🥉" : `#${index + 1}`;
    const row = `
      <tr>
        <td><strong>${medal}</strong></td>
        <td>${item.team}</td>
        <td>${item.time} dtk</td>
      </tr>
    `;
    leaderboardBody.innerHTML += row;
  });
}

adminBtn.addEventListener("click", () => {
  renderLeaderboard();
  leaderboardModal.classList.remove("hidden");
});

closeModalBtn.addEventListener("click", () => {
  leaderboardModal.classList.add("hidden");
});

clearDataBtn.addEventListener("click", () => {
  if (confirm("Yakin ingin menghapus semua data pemenang?")) {
    localStorage.removeItem("gardenWinners");
    renderLeaderboard();
  }
});
