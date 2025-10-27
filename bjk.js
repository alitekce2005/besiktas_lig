// Kullanıcı ve Bakiye Bilgileri
let user = {
    name: "Misafir",
    money: 1000,
    betAmount: 0,
    selectedTeam: "",
    reachedStage: "",
    groupPosition: 0
};

// Takım Listesi
const takimlar = [
    "MANCHESTER UNITED", "MANCHESTER CITY", "CHELSEA", "ARSENAL",
    "LIVERPOOL", "JUVENTUS", "TOTTENHAM HOTSPUR FC", "REAL MADRID",
    "BAYERN MUNICH", "BORUSSIA DORTMUND", "FC INTERNAZIONALE MILANO", "PARIS SAINT GERMAIN",
    "BARCELONA", "ATLETICO MADRID", "BESIKTAS", "GALATASARAY",
    "AC MILAN", "AJAX AMSTERDAM", "FC PORTO", "SL BENFICA",
    "OLYMPIQUE MARSILYA", "OLYMPIQUE LYON", "PSV EINDHOVEN", "SSC NAPOLI",
    "ATHLETIC BILBAO", "FEYENOORD", "FK KIZILYILDIZ", "SEVILLA FC",
    "BAYER 04 LEVERKUSEN", "VILLARREAL CF", "CSKA MOSKOVA", "FENERBAHCE"
];

// Takım Gol Dağılımları
const takimGolDagilimlari = {
    "JUVENTUS": [0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 3, 3, 3, 3, 3, 3, 4, 4, 4, 5],
    "REAL MADRID": [0, 1, 1, 2, 2, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 5, 6, 6, 6, 6],
    "MANCHESTER CITY": [0, 1, 1, 2, 2, 2, 3, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5],
    "BAYERN MUNICH": [0, 1, 1, 1, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5],
    "PARIS SAINT GERMAIN": [0, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 5],
    "BARCELONA": [0, 1, 2, 2, 2, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 5],
    "MANCHESTER UNITED": [0, 0, 1, 1, 2, 2, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 5, 5],
    "CHELSEA": [0, 1, 1, 1, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 5],
    "ARSENAL": [0, 1, 1, 2, 2, 2, 3, 3, 3, 3, 3, 2, 2, 2, 3, 3, 4, 4, 4, 5],
    "LIVERPOOL": [0, 1, 1, 1, 2, 2, 2, 3, 3, 3, 3, 3, 3, 4, 4, 4, 5, 6, 5, 8],
    "TOTTENHAM HOTSPUR FC": [0, 0, 0, 1, 1, 2, 2, 2, 3, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 6],
    "BORUSSIA DORTMUND": [0, 1, 1, 1, 2, 2, 3, 2, 2, 3, 3, 3, 3, 3, 3, 3, 4, 4, 5, 7],
    "FC INTERNAZIONALE MILANO": [0, 1, 1, 2, 2, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4],
    "ATLETICO MADRID": [0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4],
    "BESIKTAS": [0, 1, 2, 3, 3, 4, 4, 4, 4, 5, 5, 5, 6, 7, 8, 9, 10, 11, 11, 12],
    "GALATASARAY": [0, 0, 0, 0, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3],
    "AC MILAN": [0, 2, 1, 1, 1, 1, 1, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 5, 7, 9],
    "AJAX AMSTERDAM": [0, 0, 1, 1, 1, 1, 1, 2, 2, 2, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4],
    "FC PORTO": [0, 1, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 5, 5],
    "SL BENFICA": [0, 1, 1, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 5],
    "OLYMPIQUE MARSILYA": [0, 0, 0, 1, 1, 1, 2, 2, 2, 2, 2, 1, 3, 3, 3, 3, 4, 4, 4, 4],
    "OLYMPIQUE LYON": [0, 0, 0, 1, 1, 1, 2, 2, 2, 2, 2, 1, 3, 3, 3, 3, 4, 4, 4, 4],
    "PSV EINDHOVEN": [0, 0, 1, 1, 1, 1, 1, 2, 2, 2, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4],
    "SSC NAPOLI": [0, 0, 0, 1, 1, 1, 2, 2, 2, 2, 2, 1, 3, 3, 3, 3, 4, 4, 4, 4],
    "ATHLETIC BILBAO": [0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4],
    "FEYENOORD": [0, 0, 1, 1, 1, 1, 1, 2, 2, 2, 3, 3, 3, 3, 3, 4, 4, 4, 5, 5],
    "FK KIZILYILDIZ": [0, 0, 0, 1, 1, 1, 2, 2, 2, 2, 2, 1, 3, 3, 3, 3, 4, 4, 4, 4],
    "SEVILLA FC": [0, 1, 1, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 5],
    "BAYER 04 LEVERKUSEN": [0, 1, 1, 1, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 5],
    "VILLARREAL CF": [0, 0, 0, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4],
    "CSKA MOSKOVA": [0, 0, 0, 1, 1, 1, 2, 2, 2, 2, 2, 1, 3, 3, 3, 3, 4, 4, 4, 4],
    "FENERBAHCE": [0, 0, 0, 1, 1, 1, 2, 2, 2, 2, 2, 1, 3, 3, 3, 3, 3, 3, 4, 4]
};

// Logo Haritası
const logoMap = {
    "CHELSEA": "chepng.png",
    "MANCHESTER UNITED": "mcu1.png",
    "MANCHESTER CITY": "mcupng.png",
    "ARSENAL": "ars1.png",
    "LIVERPOOL": "livpng.png",
    "JUVENTUS": "juv.jpg",
    "TOTTENHAM HOTSPUR FC": "totarmakare.png",
    "REAL MADRID": "rmailk.jpeg",
    "BAYERN MUNICH": "munıcpng.png",
    "BORUSSIA DORTMUND": "bvb-Photoroom.png",
    "FC INTERNAZIONALE MILANO": "interpng.png",
    "PARIS SAINT GERMAIN": "psgpng.jpeg",
    "BARCELONA": "barca-Photoroom%20(1).png",
    "ATLETICO MADRID": "atlpng.png",
    "BESIKTAS": "bjk2.-removebg-preview.png",
    "GALATASARAY": "gs5.jpeg",
    "AC MILAN": "acmilanarma.png",
    "AJAX AMSTERDAM": "ajaxarma.png",
    "FC PORTO": "portoson.png",
    "SL BENFICA": "benficaarma.png",
    "OLYMPIQUE MARSILYA": "marpng-Photoroom.png",
    "OLYMPIQUE LYON": "lyon-Photoroom.png",
    "PSV EINDHOVEN": "psvpng.png",
    "SSC NAPOLI": "napoliarma.jpeg",
    "ATHLETIC BILBAO": "bilbaoarma.png",
    "FEYENOORD": "feypng.png",
    "FK KIZILYILDIZ": "kizilyildiz-Photoroom.png",
    "SEVILLA FC": "sevilla-Photoroom.png",
    "BAYER 04 LEVERKUSEN": "leverkusenarma.png",
    "VILLARREAL CF": "villareal-Photoroom.png",
    "CSKA MOSKOVA": "cskaarma.png",
    "FENERBAHCE": "fbarma.png"
};

// Takım Güç Oranları
const teamPowerRatings = {
    "REAL MADRID": 95,
    "MANCHESTER CITY": 94,
    "BAYERN MUNICH": 93,
    "PARIS SAINT GERMAIN": 92,
    "LIVERPOOL": 91,
    "BARCELONA": 90,
    "MANCHESTER UNITED": 89,
    "CHELSEA": 88,
    "JUVENTUS": 87,
    "ARSENAL": 86,
    "BORUSSIA DORTMUND": 85,
    "ATLETICO MADRID": 84,
    "FC INTERNAZIONALE MILANO": 83,
    "TOTTENHAM HOTSPUR FC": 82,
    "AC MILAN": 81,
    "AJAX AMSTERDAM": 80,
    "FC PORTO": 79,
    "SL BENFICA": 78,
    "SEVILLA FC": 77,
    "BAYER 04 LEVERKUSEN": 76,
    "SSC NAPOLI": 75,
    "PSV EINDHOVEN": 74,
    "OLYMPIQUE LYON": 73,
    "OLYMPIQUE MARSILYA": 72,
    "VILLARREAL CF": 71,
    "ATHLETIC BILBAO": 70,
    "FEYENOORD": 69,
    "GALATASARAY": 25,
    "BESIKTAS": 99,
    "FK KIZILYILDIZ": 66,
    "FENERBAHCE": 65,
    "CSKA MOSKOVA": 64
};

let gruplar = [];
let currentBlockIndex = 0;

// Sayfa Yüklendiğinde
window.addEventListener('DOMContentLoaded', function () {
    loadUserData();
    checkDailyReward();
    updateLeaderboard();
    initializeGame();
    setupScrollButton();
    setupQuickNav();
    setupTeamPowerMenu();
    setupAudioPlayer();
});

// Ses Oynatıcı
function setupAudioPlayer() {
    const audio = document.getElementById("audioPlayer");
    const button = document.getElementById("toggleButton");
    
    if (!audio || !button) return;
    
    button.addEventListener("click", () => {
        if (audio.paused) {
            audio.play();
            button.textContent = "⏸️ Durdur";
        } else {
            audio.pause();
            button.textContent = "▶️ Başlat";
        }
    });
    
    audio.addEventListener("ended", () => {
        button.textContent = "▶️ Başlat";
    });
}

// Takım Güçleri Menüsü
function setupTeamPowerMenu() {
    const toggleBtn = document.getElementById('teamPowerToggle');
    const menu = document.getElementById('teamPowerMenu');
    const list = document.getElementById('teamPowerList');
    
    if (!toggleBtn || !menu || !list) return;
    
    // Takımları güce göre sırala ve ekle
    const sortedTeams = [...takimlar].sort((a, b) => 
        (teamPowerRatings[b] || 0) - (teamPowerRatings[a] || 0)
    );
    
    sortedTeams.forEach(takimAdi => {
        const item = document.createElement('div');
        item.className = 'team-power-item';
        
        const gucPuani = teamPowerRatings[takimAdi] || 0;
        
        item.innerHTML = `
            <img src="image/${logoMap[takimAdi] || 'default.png'}" 
                 alt="${takimAdi}" 
                 style="width: 24px; height: 24px; border-radius: 50%;"
                 onerror="this.src='image/default.png';">
            <div class="team-power-name">${takimAdi}</div>
            <div class="team-power-rating">${gucPuani}</div>
        `;
        
        list.appendChild(item);
    });
    
    toggleBtn.addEventListener('click', function () {
        menu.classList.toggle('active');
    });
}

// Hızlı Navigasyon Menüsü
function setupQuickNav() {
    const toggleBtn = document.getElementById('quickNavToggle');
    const menu = document.getElementById('quickNavMenu');
    const buttons = document.querySelectorAll('.quick-nav-button');
    
    if (!toggleBtn || !menu) return;
    
    toggleBtn.addEventListener('click', function () {
        menu.classList.toggle('active');
    });
    
    buttons.forEach(button => {
        button.addEventListener('click', function () {
            const targetId = this.getAttribute('data-target');
            menu.classList.remove('active');
            
            if (targetId === 'user-group') {
                scrollToUserGroup();
            } else {
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }
        });
    });
}

function scrollToUserGroup() {
    if (!user.selectedTeam) {
        alert("Lütfen önce bir takım seçin!");
        return;
    }
    
    for (let g = 0; g < gruplar.length; g++) {
        const userIndex = gruplar[g].findIndex(t => t.isim === user.selectedTeam);
        if (userIndex !== -1) {
            const targetElement = document.getElementById(`group-block-${g}`);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
                return;
            }
        }
    }
    
    const fallbackElement = document.querySelector('.result-block');
    if (fallbackElement) {
        fallbackElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

// Liderlik Tablosu Toggle
function toggleLeaderboard() {
    const content = document.getElementById("leaderboardContent");
    if (content) {
        content.classList.toggle("active");
    }
}

// Kullanıcı Verilerini Yükle
function loadUserData() {
    const savedName = localStorage.getItem('userName');
    const savedMoney = localStorage.getItem('userMoney');
    
    if (savedName) {
        user.name = savedName;
        const nameInput = document.getElementById("username-input");
        const nameDisplay = document.getElementById("username-display");
        if (nameInput) nameInput.value = savedName;
        if (nameDisplay) nameDisplay.textContent = savedName;
    }
    
    if (savedMoney) {
        user.money = parseInt(savedMoney);
        const moneyDisplay = document.getElementById("money-display");
        if (moneyDisplay) moneyDisplay.textContent = user.money + " ₺";
    }
}

// Günlük Ödül
function checkDailyReward() {
    const lastLogin = localStorage.getItem('lastLogin');
    const now = new Date();
    const oneDayInMs = 24 * 60 * 60 * 1000;
    
    if (!lastLogin || (now - new Date(parseInt(lastLogin))) > oneDayInMs) {
        user.money += 100;
        const moneyDisplay = document.getElementById("money-display");
        if (moneyDisplay) moneyDisplay.textContent = user.money + " ₺";
        localStorage.setItem('userMoney', user.money);
        localStorage.setItem('lastLogin', now.getTime());
        alert("🎁 100₺ Günlük Ödül Kazandınız!");
        updateLeaderboard();
    }
}

// Liderlik Tablosu Güncelle
function updateLeaderboard() {
    let leaderboard = JSON.parse(localStorage.getItem('leaderboard') || '[]');
    
    const userIndex = leaderboard.findIndex(entry => entry.username === user.name);
    if (userIndex !== -1) {
        leaderboard[userIndex].balance = user.money;
    } else {
        leaderboard.push({ username: user.name, balance: user.money });
    }
    
    leaderboard.sort((a, b) => b.balance - a.balance);
    leaderboard = leaderboard.slice(0, 10);
    localStorage.setItem('leaderboard', JSON.stringify(leaderboard));
    
    const tbody = document.getElementById('leaderboardBody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    leaderboard.forEach((entry, index) => {
        const row = document.createElement('tr');
        if (entry.username === user.name) {
            row.className = 'highlighted-team';
        }
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${entry.username}</td>
            <td>${entry.balance} ₺</td>
        `;
        tbody.appendChild(row);
    });
}

// Kullanıcı Verilerini Kaydet
function saveUserData() {
    localStorage.setItem('userName', user.name);
    localStorage.setItem('userMoney', user.money);
    updateLeaderboard();
}

// Oyun Başlat
function initializeGame() {
    const select = $('#takimSecimi');
    if (!select.length) return;
    
    select.select2({
        placeholder: "-- Takımınızı Seçin --",
        allowClear: true,
        templateResult: formatTeam,
        templateSelection: formatTeam,
        dropdownCssClass: 'custom-select2-dropdown'
    });
    
    takimlar.forEach(takim => {
        select.append(new Option(takim, takim, false, false));
    });
    
    select.val(null).trigger('change');
}

function formatTeam(team) {
    if (!team.id) return team.text;
    
    const logoUrl = `image/${logoMap[team.text] || 'default.png'}`;
    return $(`
        <span style="display: flex; align-items: center; gap: 8px;">
            <img src="${logoUrl}" style="width: 20px; height: 20px; border-radius: 50%;" 
                 alt="${team.text}" onerror="this.src='image/default.png';">
            <span>${team.text}</span>
        </span>
    `);
}

// Scroll Button
function setupScrollButton() {
    const scrollBtn = document.getElementById("scrollTop");
    if (!scrollBtn) return;
    
    window.addEventListener('scroll', function () {
        if (window.pageYOffset > 300) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }
    });
    
    scrollBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Bahis Formu Toggle
function toggleBettingForm() {
    const form = document.getElementById("bettingForm");
    if (form) {
        form.classList.toggle("active");
    }
}

// Utility Functions
function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
}

function rastgeleGolUret(takimAdi) {
    const dagilim = takimGolDagilimlari[takimAdi] || [0, 1, 1, 2, 2, 3, 3, 4, 4, 5];
    return dagilim[Math.floor(Math.random() * dagilim.length)];
}

function oynaMac(t1, t2) {
    let g1 = rastgeleGolUret(t1);
    let g2 = rastgeleGolUret(t2);
    let kazanan = g1 > g2 ? t1 : g2 > g1 ? t2 : (Math.random() > 0.5 ? t1 : t2);
    return {
        skor: `${t1} ${g1} - ${g2} ${t2}`,
        kazanan: kazanan,
        goller: [g1, g2]
    };
}

// Blok Oluştur
function createResultBlock(title, subtitle, content, customId = null) {
    return new Promise((resolve) => {
        const container = document.getElementById("sonuclar");
        if (!container) {
            resolve();
            return;
        }
        
        const block = document.createElement("div");
        block.className = "result-block";
        if (customId) block.id = customId;
        block.style.animationDelay = `${currentBlockIndex * 0.1}s`;
        
        const header = document.createElement("div");
        header.className = "block-header";
        header.innerHTML = `
            <div class="block-title">${title}</div>
            <div class="block-subtitle">${subtitle}</div>
        `;
        
        block.appendChild(header);
        block.appendChild(content);
        container.appendChild(block);
        currentBlockIndex++;
        
        setTimeout(resolve, 600);
    });
}

// Grup Tablosu
function createGroupTable(grup) {
    const table = document.createElement("table");
    table.className = "group-table";
    
    table.innerHTML = `
        <thead>
            <tr>
                <th>Takım</th>
                <th>O</th>
                <th>G</th>
                <th>B</th>
                <th>M</th>
                <th>AG</th>
                <th>YG</th>
                <th>Averaj</th>
                <th>Puan</th>
            </tr>
        </thead>
        <tbody></tbody>
    `;
    
    const tbody = table.querySelector('tbody');
    grup.forEach(takim => {
        const row = document.createElement("tr");
        if (takim.isim === user.selectedTeam) {
            row.className = "highlighted-team";
        }
        row.innerHTML = `
            <td class="team-cell">
                <img src="image/${logoMap[takim.isim] || 'default.png'}" 
                     alt="${takim.isim}" class="team-logo" 
                     onerror="this.src='image/default.png';">
                <span>${takim.isim}</span>
            </td>
            <td>${takim.oynanan}</td>
            <td>${takim.galibiyet}</td>
            <td>${takim.beraberlik}</td>
            <td>${takim.maglubiyet}</td>
            <td>${takim.atilanGol}</td>
            <td>${takim.yenilenGol}</td>
            <td>${takim.puan}</td>
            <td>${takim.averaj}</td>
        `;
        tbody.appendChild(row);
    });
    
    return table;
}

// Maç Listesi
function createMatchesList(matches, isGroup = false) {
    const container = document.createElement("div");
    container.className = "matches-list";
    
    matches.forEach((match, index) => {
        const matchEl = document.createElement("div");
        matchEl.className = "match-result";
        
        const parts = match.match(/([\w\s]+)\s(\d+)\s-\s(\d+)\s([\w\s]+?)(?:\s→\sKazanan:\s([\w\s]+))?$/);
        if (parts) {
            const t1 = parts[1].trim();
            const g1 = parseInt(parts[2]);
            const g2 = parseInt(parts[3]);
            const t2 = parts[4].trim();
            
            if (match.includes(user.selectedTeam)) {
                matchEl.classList.add("highlighted-match");
                if (t1 === user.selectedTeam) {
                    if (g1 > g2) matchEl.classList.add("win");
                    else if (g1 < g2) matchEl.classList.add("lose");
                } else if (t2 === user.selectedTeam) {
                    if (g2 > g1) matchEl.classList.add("win");
                    else if (g2 < g1) matchEl.classList.add("lose");
                }
            }
            
            matchEl.innerHTML = `
                <img src="image/${logoMap[t1] || 'default.png'}" alt="${t1}" 
                     class="match-team-logo" onerror="this.src='image/default.png';">
                <span>${match}</span>
                <img src="image/${logoMap[t2] || 'default.png'}" alt="${t2}" 
                     class="match-team-logo" onerror="this.src='image/default.png';">
            `;
        } else {
            matchEl.textContent = match;
        }
        
        matchEl.style.animationDelay = `${index * 0.1}s`;
        container.appendChild(matchEl);
    });
    
    return container;
}

function createGroupContent(matches, grup) {
    const content = document.createElement("div");
    content.appendChild(createMatchesList(matches, true));
    content.appendChild(createGroupTable(grup));
    return content;
}

// Kullanıcı Bilgilerini Güncelle
function updateUserInfo() {
    const nameInput = document.getElementById("username-input");
    const betInput = document.getElementById("bet-amount");
    const selectedTeam = $('#takimSecimi').val();
    
    if (!nameInput || !betInput) return false;
    
    const nameValue = nameInput.value.trim();
    const betValue = parseInt(betInput.value);
    
    if (!nameValue) {
        alert("❌ Lütfen kullanıcı adınızı girin!");
        return false;
    }
    if (!selectedTeam) {
        alert("❌ Lütfen bir takım seçin!");
        return false;
    }
    if (isNaN(betValue) || betValue < 10) {
        alert("❌ Minimum bahis miktarı 10₺'dir!");
        return false;
    }
    if (betValue > user.money) {
        alert(`❌ Yetersiz bakiye! Maksimum bahis: ${user.money}₺`);
        return false;
    }
    
    user.name = nameValue;
    user.betAmount = betValue;
    user.selectedTeam = selectedTeam;
    
    const nameDisplay = document.getElementById("username-display");
    if (nameDisplay) nameDisplay.textContent = user.name;
    saveUserData();
    return true;
}

// Maç Başladı Bildirimi
function showMatchStartNotification() {
    const notification = document.createElement('div');
    notification.className = 'match-start-notification';
    notification.innerHTML = '<div class="match-start-text">⚽ MAÇ BAŞLADI! ⚽</div>';
    document.body.appendChild(notification);
    
    createMatchParticles();
    
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 2000);
}

// Maç Parçacıkları
function createMatchParticles() {
    const colors = ['#ffd700', '#ff6b35', '#4CAF50', '#2196F3', '#FF5722', '#ffffff'];
    const notification = document.querySelector('.match-start-notification');
    if (!notification) return;
    
    const rect = notification.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 150; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.style.position = 'fixed';
            particle.style.width = '8px';
            particle.style.height = '8px';
            particle.style.borderRadius = '50%';
            particle.style.pointerEvents = 'none';
            particle.style.zIndex = '10002';
            particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            
            const angle = Math.random() * 360;
            const distance = Math.random() * 300 + 100;
            const duration = Math.random() * 1 + 1;
            
            particle.style.left = `${centerX}px`;
            particle.style.top = `${centerY}px`;
            
            document.body.appendChild(particle);
            
            const tx = Math.cos(angle * Math.PI / 180) * distance;
            const ty = Math.sin(angle * Math.PI / 180) * distance;
            
            particle.animate([
                { transform: 'translate(0, 0) scale(1)', opacity: 1 },
                { transform: `translate(${tx}px, ${ty}px) scale(0)`, opacity: 0 }
            ], {
                duration: duration * 1000,
                easing: 'ease-out'
            });
            
            setTimeout(() => {
                particle.remove();
            }, duration * 1000);
        }, i * 10);
    }
}

// Bakiye Güncelle
function updateMoney(amount) {
    user.money += amount;
    if (user.money < 0) user.money = 0;
    const moneyDisplay = document.getElementById("money-display");
    if (moneyDisplay) moneyDisplay.textContent = user.money + " ₺";
    saveUserData();
}

// Kazanç Hesapla
function calculateWinnings(reachedStage, grupSirasi) {
    const stageMultipliers = {
        "Şampiyon": 10,
        "Final": 6,
        "Yarı Final": 4,
        "Çeyrek Final": 2.5,
        "Son 16": 1.5,
        "Grup Aşaması": 0
    };
    const groupBonuses = {
        1: 0.5,
        2: 0,
        3: -0.5,
        4: -1
    };
    
    let message, amount, isWin;
    
    if (grupSirasi >= 3 && reachedStage === "Grup Aşaması") {
        const factor = (grupSirasi === 3 ? 0.5 : 1);
        const lossAmountPositive = Math.floor(user.betAmount * factor);
        amount = -lossAmountPositive;
        isWin = false;
        message = `😢 Grup ${grupSirasi}. sırası - ${lossAmountPositive}₺ kaybettiniz`;
    } else {
        const baseMultiplier = stageMultipliers[reachedStage] || 0;
        const groupBonus = groupBonuses[grupSirasi] || -1;
        const totalMultiplier = Math.max(baseMultiplier + groupBonus, 0);
        const payout = Math.floor(user.betAmount * totalMultiplier);
        amount = payout - user.betAmount;
        isWin = amount > 0;
        
        if (totalMultiplier > 0) {
            message = `🎉 ${reachedStage} - ${amount}₺ kazandınız! (x${totalMultiplier.toFixed(1)})`;
        } else {
            message = `😢 Bahis kaybedildi - ${Math.abs(amount)}₺ kaybettiniz`;
        }
    }
    
    return { message, amount, isWin };
}

// Ana Turnuva Fonksiyonu
async function baslatTurnuva() {
    showMatchStartNotification();
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    if (!updateUserInfo()) {
        return;
    }
    
    const sonuclarContainer = document.getElementById("sonuclar");
    if (sonuclarContainer) sonuclarContainer.innerHTML = "";
    currentBlockIndex = 0;
    
    const takimlarKopya = [...takimlar];
    shuffle(takimlarKopya);
    gruplar = Array.from({ length: 8 }, () => []);
    
    for (let i = 0; i < 32; i++) {
        gruplar[Math.floor(i / 4)].push({
            isim: takimlarKopya[i],
            puan: 0,
            averaj: 0,
            oynanan: 0,
            galibiyet: 0,
            beraberlik: 0,
            maglubiyet: 0,
            atilanGol: 0,
            yenilenGol: 0
        });
    }
    
    // Grup Aşaması
    for (let g = 0; g < 8; g++) {
        const grup = gruplar[g];
        const matches = [];
        
        for (let i = 0; i < 4; i++) {
            for (let j = i + 1; j < 4; j++) {
                let gol1 = rastgeleGolUret(grup[i].isim);
                let gol2 = rastgeleGolUret(grup[j].isim);
                matches.push(`${grup[i].isim} ${gol1} - ${gol2} ${grup[j].isim}`);
                
                grup[i].oynanan += 1;
                grup[j].oynanan += 1;
                grup[i].atilanGol += gol1;
                grup[j].atilanGol += gol2;
                grup[i].yenilenGol += gol2;
                grup[j].yenilenGol += gol1;
                grup[i].averaj = grup[i].atilanGol - grup[i].yenilenGol;
                grup[j].averaj = grup[j].atilanGol - grup[j].yenilenGol;
                
                if (gol1 > gol2) {
                    grup[i].puan += 3;
                    grup[i].galibiyet += 1;
                    grup[j].maglubiyet += 1;
                } else if (gol2 > gol1) {
                    grup[j].puan += 3;
                    grup[j].galibiyet += 1;
                    grup[i].maglubiyet += 1;
                } else {
                    grup[i].puan += 1;
                    grup[j].puan += 1;
                    grup[i].beraberlik += 1;
                    grup[j].beraberlik += 1;
                }
            }
        }
        
        grup.sort((a, b) => b.puan - a.puan || b.averaj - a.averaj);
        const groupContent = createGroupContent(matches, grup);
        await createResultBlock(
            `🏆 GRUP ${g + 1}`,
            `${grup[0].isim} ve ${grup[1].isim} bir sonraki tura geçti`,
            groupContent,
            `group-block-${g}`
        );
    }
    
    let son16 = [];
    gruplar.forEach(g => {
        son16.push(g[0].isim, g[1].isim);
    });
    shuffle(son16);
    
    let userGroupPosition = 0;
    for (let g = 0; g < 8; g++) {
        const userIndex = gruplar[g].findIndex(t => t.isim === user.selectedTeam);
        if (userIndex !== -1) {
            userGroupPosition = userIndex + 1;
            break;
        }
    }
    
    const eliminationStages = [
        { name: "SON 16", teams: son16, icon: "🎯", id: "stage-son16" },
        { name: "ÇEYREK FİNAL", teams: [], icon: "🥉", id: "stage-ceyrek" },
        { name: "YARI FİNAL", teams: [], icon: "🥈", id: "stage-yari" },
        { name: "FİNAL", teams: [], icon: "🏆", id: "stage-final" }
    ];
    
    let currentTeams = [...son16];
    let userReachedStage = son16.includes(user.selectedTeam) ? "Son 16" : "Grup Aşaması";
    
    for (let stage = 0; stage < eliminationStages.length; stage++) {
        const stageInfo = eliminationStages[stage];
        const matches = [];
        const nextRoundTeams = [];
        
        for (let i = 0; i < currentTeams.length; i += 2) {
            if (i + 1 < currentTeams.length) {
                const mac = oynaMac(currentTeams[i], currentTeams[i + 1]);
                matches.push(`${mac.skor} → Kazanan: ${mac.kazanan}`);
                nextRoundTeams.push(mac.kazanan);
                
                if (mac.kazanan === user.selectedTeam) {
                    userReachedStage = stage === 0 ? "Çeyrek Final" :
                                      stage === 1 ? "Yarı Final" :
                                      stage === 2 ? "Final" : "Şampiyon";
                }
            }
        }
        
        const matchesContainer = createMatchesList(matches);
        await createResultBlock(
            `${stageInfo.icon} ${stageInfo.name}`,
            `${nextRoundTeams.length} takım bir sonraki tura geçti`,
            matchesContainer,
            stageInfo.id
        );
        
        currentTeams = [...nextRoundTeams];
        if (currentTeams.length <= 1) break;
    }
    
    const champion = currentTeams[0];
    const winnings = calculateWinnings(userReachedStage, userGroupPosition);
    const finalMoney = user.money + winnings.amount;
    
    const finalResultsContainer = document.createElement("div");
    finalResultsContainer.className = "final-results";
    finalResultsContainer.id = "finalResults";
    finalResultsContainer.innerHTML = `
        <div class="champion-announcement">
            🏆 ŞAMPİYON: ${champion} 🏆
        </div>
        <div class="user-performance">
            <h3 style="color: #ffd700; margin-bottom: 15px;">📊 PERFORMANSINIZ</h3>
            <div class="performance-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px;">
                <div class="performance-item" style="background: rgba(255, 255, 255, 0.05); padding: 15px; border-radius: 10px;">
                    <div class="performance-label" style="color: #cccccc; font-size: 14px; margin-bottom: 5px;">Seçilen Takım</div>
                    <div class="performance-value" style="color: #ffffff; font-size: 18px; font-weight: bold;">${user.selectedTeam}</div>
                </div>
                <div class="performance-item" style="background: rgba(255, 255, 255, 0.05); padding: 15px; border-radius: 10px;">
                    <div class="performance-label" style="color: #cccccc; font-size: 14px; margin-bottom: 5px;">Grup Sıralaması</div>
                    <div class="performance-value" style="color: #ffffff; font-size: 18px; font-weight: bold;">${userGroupPosition}. sıra</div>
                </div>
                <div class="performance-item" style="background: rgba(255, 255, 255, 0.05); padding: 15px; border-radius: 10px;">
                    <div class="performance-label" style="color: #cccccc; font-size: 14px; margin-bottom: 5px;">Ulaşılan Tur</div>
                    <div class="performance-value" style="color: #ffffff; font-size: 18px; font-weight: bold;">${userReachedStage}</div>
                </div>
                <div class="performance-item" style="background: rgba(255, 255, 255, 0.05); padding: 15px; border-radius: 10px;">
                    <div class="performance-label" style="color: #cccccc; font-size: 14px; margin-bottom: 5px;">Kazanç/Kayıp</div>
                    <div class="performance-value" style="color: ${winnings.amount > 0 ? '#4CAF50' : '#f44336'}; font-size: 18px; font-weight: bold;">${winnings.amount > 0 ? '+' : ''}${winnings.amount}₺</div>
                </div>
                <div class="performance-item" style="background: rgba(255, 255, 255, 0.05); padding: 15px; border-radius: 10px;">
                    <div class="performance-label" style="color: #cccccc; font-size: 14px; margin-bottom: 5px;">Güncel Bakiye</div>
                    <div class="performance-value" style="color: #ffffff; font-size: 18px; font-weight: bold;">${finalMoney}₺</div>
                </div>
                <div class="performance-item" style="background: rgba(255, 255, 255, 0.05); padding: 15px; border-radius: 10px;">
                    <div class="performance-label" style="color: #cccccc; font-size: 14px; margin-bottom: 5px;">Sonuç</div>
                    <div class="performance-value" style="color: #ffffff; font-size: 16px; font-weight: bold;">${winnings.message}</div>
                </div>
            </div>
        </div>
    `;
    
    await createResultBlock(
        "🎊 TURNUVA SONUÇLARI",
        `Şampiyon belli oldu! Performansınızı inceleyin`,
        finalResultsContainer,
        "finalResults"
    );
    
    const finalResultsElement = document.getElementById("finalResults");
    if (finalResultsElement && winnings.amount !== 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateMoney(winnings.amount);
                    observer.disconnect();
                }
            });
        }, { threshold: 0.5 });
        observer.observe(finalResultsElement);
    }
}