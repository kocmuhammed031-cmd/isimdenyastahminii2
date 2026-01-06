let dataList = [];

// API'den veri çekme (Orijinal mantık korundu)
async function fetchAge(name) {
    const status = document.getElementById("status");
    status.innerText = "Yükleniyor...";

    try {
        const response = await fetch(
            `https://api.agify.io/?name=${name.toLowerCase()}&country_id=TR`
        );
        const data = await response.json();

        if (data.age === null) {
            status.innerText = "⚠️ Sonuç bulunamadı!";
            return;
        }

        status.innerText = "";
        
        // Aynı isimden varsa ekleme
        if (!dataList.find(x => x.name.toLowerCase() === data.name.toLowerCase())) {
            dataList.push(data);
        }
        
        renderCards();
    } catch (error) {
        status.innerText = "❌ API Hatası!";
        console.error(error);
    }
}

// Kartları Ekrana Basma (Görsele Uygun)
function renderCards() {
    const container = document.getElementById("cardContainer");
    container.innerHTML = "";

    dataList.forEach((item, index) => {
        const div = document.createElement("div");
        div.className = "card";
        div.innerHTML = `
           
            <h4>${item.name.toUpperCase()}</h4>
            <p>✓ Bilgi: ${item.age} Yaş</p>
            <p>✓ Veri: ${item.count}</p>
            <button onclick="showDetail(${index})">Detay</button>
        `;
        container.appendChild(div);
    });
}

// Detay Paneli Fonksiyonları (Yeni)
function showDetail(index) {
    const item = dataList[index];
    const detailArea = document.getElementById("detailArea");
    const detailBody = document.getElementById("detailBody");

    detailBody.innerHTML = `
        
        <p><strong>İsim:</strong> ${item.name.toUpperCase()}</p>
        <p><strong>Tahmini Yaş:</strong> ${item.age}</p>
        <p><strong>Örneklem Sayısı:</strong> ${item.count}</p>
        <p><strong>Ülke:</strong> Türkiye (TR)</p>
    `;
    detailArea.classList.remove("hidden");
}

document.getElementById("closeDetail").addEventListener("click", () => {
    document.getElementById("detailArea").classList.add("hidden");
});

// Arama Tetikleyiciler
function runSearch() {
    const input = document.getElementById("nameInput");
    const name = input.value.trim();
    if (name) {
        fetchAge(name);
        input.value = "";
    } else {
        alert("Lütfen bir isim giriniz!");
    }
}

document.getElementById("searchBtn").addEventListener("click", runSearch);
document.getElementById("nameInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter") runSearch();
});

// Tema Yönetimi (Orijinal mantık korundu)
const themeBtn = document.getElementById("themeBtn");

function toggleTheme() {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    themeBtn.innerText = isDark ? "☀️" : "🌙";
    localStorage.setItem("theme", isDark ? "dark" : "light");
}

themeBtn.addEventListener("click", toggleTheme);

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    themeBtn.innerText = "☀️";
}