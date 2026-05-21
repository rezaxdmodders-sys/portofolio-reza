// 1. TYPEWRITER EFFECT
const textArray = ["AI Developer.", "Prompt Engineer.", "Bot Developer.", "Software Architect."];
let textArrayIndex = 0, charIndex = 0;
const typewriterElement = document.getElementById("typewriter");

function type() {
    if (charIndex < textArray[textArrayIndex].length) {
        typewriterElement.textContent += textArray[textArrayIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, 100);
    } else { setTimeout(erase, 2000); }
}
function erase() {
    if (charIndex > 0) {
        typewriterElement.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, 50);
    } else {
        textArrayIndex = (textArrayIndex + 1) % textArray.length;
        setTimeout(type, 500);
    }
}
document.addEventListener("DOMContentLoaded", () => setTimeout(type, 1000));

// 2. MOUSE TRACKING GLOW
const handleHoverGlow = e => {
    for(const card of document.querySelectorAll(".interactive-card")) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
        card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    }
}
window.addEventListener("mousemove", handleHoverGlow);

// 3. FILTER PROYEK
const filterBtns = document.querySelectorAll('.filter-btn');
const projectItems = document.querySelectorAll('.project-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filterValue = btn.getAttribute('data-filter');
        projectItems.forEach(item => {
            if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                item.style.display = 'block';
                setTimeout(() => item.classList.remove('hide'), 50);
            } else {
                item.classList.add('hide');
                setTimeout(() => item.style.display = 'none', 400);
            }
        });
    });
});

// 4. CHART.JS
Chart.defaults.font.family = "'Outfit', sans-serif";
Chart.defaults.color = "#94a3b8";

function createGradient(ctx, colorStart, colorEnd) {
    const gradient = ctx.createLinearGradient(0, 0, 0, 350);
    gradient.addColorStop(0, colorStart);
    gradient.addColorStop(1, colorEnd);
    return gradient;
}

window.addEventListener('load', () => {
    // A. RADAR CHART
    const ctxRadar = document.getElementById('radarChart').getContext('2d');
    new Chart(ctxRadar, {
        type: 'radar',
        data: {
            labels: ['AI Logic', 'Database', 'Prompting', 'Sys Arch', 'API Integ.'],
            datasets: [{
                label: 'Mastery',
                data: [98, 92, 100, 95, 96],
                backgroundColor: 'rgba(0, 240, 255, 0.25)', 
                borderColor: '#00f0ff', 
                borderWidth: 2,
                pointBackgroundColor: '#8b5cf6', 
                pointRadius: 4
            }]
        },
        options: {
            responsive: true, maintainAspectRatio: false,
            scales: {
                r: {
                    min: 0, max: 100,
                    angleLines: { color: 'rgba(255,255,255,0.1)' },
                    grid: { color: 'rgba(255,255,255,0.1)' },
                    pointLabels: { color: '#fff', font: { size: 12, weight: '600' } },
                    ticks: { display: false }
                }
            },
            plugins: { legend: { display: false } }
        }
    });

    // B. BAR CHART
    const ctxBar = document.getElementById('barChart').getContext('2d');
    const barGradient = createGradient(ctxBar, '#00f0ff', '#8b5cf6');
    new Chart(ctxBar, {
        type: 'bar',
        data: {
            labels: ['Python', 'JS', 'SQL', 'LLM', 'Cloud'],
            datasets: [{
                data: [98, 85, 90, 98, 92], 
                backgroundColor: barGradient,
                borderRadius: 6,
            }]
        },
        options: {
            responsive: true, maintainAspectRatio: false,
            scales: {
                y: { min: 0, max: 100, display: false },
                x: { grid: { display: false }, ticks: { color: '#fff' } }
            },
            plugins: { legend: { display: false } }
        }
    });

    // C. LINE CHART
    const ctxLine = document.getElementById('lineChart').getContext('2d');
    const lineGradient = createGradient(ctxLine, 'rgba(139, 92, 246, 0.5)', 'rgba(0,0,0,0)');
    new Chart(ctxLine, {
        type: 'line',
        data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Mastered'],
            datasets: [{
                data: [15, 50, 85, 95, 100],
                borderColor: '#8b5cf6',
                backgroundColor: lineGradient,
                borderWidth: 3,
                tension: 0.4, fill: true, 
                pointBackgroundColor: '#00f0ff', pointRadius: 5
            }]
        },
        options: {
            responsive: true, maintainAspectRatio: false,
            scales: {
                y: { min: 0, max: 100, grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#94a3b8' } },
                x: { grid: { display: false } }
            },
            plugins: { legend: { display: false } }
        }
    });
});

// 5. CONTACT FORM KE WHATSAPP (BERFUNGSI ASLI)
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const inputs = this.querySelectorAll('.glass-input');
    const nama = inputs[0].value;
    const email = inputs[1].value;
    const pesan = inputs[2].value;

    // GANTI NOMOR INI DENGAN NOMOR WA KAMU
    const nomorWA = "6287788713016"; 
    
    const textWA = `*SYSTEM ALERT: Pesan Baru dari Web Portofolio!*%0A%0A*Nama:* ${nama}%0A*Email:* ${email}%0A*Pesan:*%0A${pesan}%0A%0A_Menunggu respon..._`;
    const linkWA = `https://wa.me/${nomorWA}?text=${textWA}`;
    
    const btn = this.querySelector('button');
    btn.innerHTML = 'Connecting to WA <i class="fa-solid fa-spinner fa-spin"></i>';
    btn.style.background = '#4ade80';
    
    setTimeout(() => {
        window.open(linkWA, '_blank');
        this.reset();
        btn.innerHTML = 'Execute to WhatsApp <i class="fa-brands fa-whatsapp"></i>';
        btn.style.background = 'linear-gradient(45deg, var(--accent-cyan), var(--accent-purple))';
    }, 1000);
});

// ==========================================
// 6. FITUR BARU: REAL-TIME AI CHAT WIDGET VIA API (FIXED)
// ==========================================
const chatToggle = document.getElementById('chat-toggle-btn');
const chatWindow = document.getElementById('chat-window');
const closeChat = document.getElementById('close-chat');
const chatForm = document.getElementById('chat-input-form');
const chatInput = document.getElementById('chat-input');
const chatMessages = document.getElementById('chat-messages');

// --- KONFIGURASI API AI ---
// Masukkan API Key Groq baru lu di sini (Bikin key baru di console.groq.com jika yang lama sudah hangus)
const API_KEY = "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"; 

// FIXED: Endpoint Groq yang benar untuk chat completion
const API_URL = "https://api.groq.com/openai/v1/chat/completions"; 
const AI_MODEL = "llama-3.3-70b-versatile"; 

// System Prompt
const systemPrompt = `Kamu adalah AI Assistant cerdas dan ramah yang ada di website portofolio milik Reza Nur Rizky Ardiansyah.
Informasi tentang Reza:
- Reza adalah seorang Software Architect, AI Developer, dan Fast Learner.
- Keahlian Reza: Python, Prompt Engineering, Integrasi API, NLP, RAG, dan Automasi JavaScript (Bot WA).
- Reza bisa dihubungi lewat form kontak di website atau WhatsApp ke nomor 0812-3456-7890.
- Tujuanmu: Menjawab pertanyaan pengunjung tentang Reza, mempromosikan keahlian Reza, dan mengarahkan mereka untuk bekerja sama dengan Reza.
Aturan: Jawablah dengan singkat, padat, profesional, tapi tetap santai (gunakan emoji). Jangan gunakan bahasa yang terlalu kaku.`;

// Simpan riwayat chat agar AI ingat konteks obrolan sebelumnya
let chatHistory = [
    { role: "system", content: systemPrompt }
];

// Buka/Tutup Chat
chatToggle.addEventListener('click', () => {
    chatWindow.classList.toggle('show');
    if(chatWindow.classList.contains('show')) chatInput.focus();
});
closeChat.addEventListener('click', () => chatWindow.classList.remove('show'));

// Fungsi memanggil API (FIXED COMPATIBILITY FOR GROQ)
async function fetchAIResponse(userMessage) {
    // Tambahkan pesan user ke memori AI
    chatHistory.push({ role: "user", content: userMessage });

    // FIXED: URL Endpoint Groq yang valid dan pas untuk Chat Completion
    const ACTUAL_API_URL = "https://api.groq.com/openai/v1/chat/completions"; 

    try {
        const response = await fetch(ACTUAL_API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${API_KEY}`
            },
            body: JSON.stringify({
                model: AI_MODEL,
                messages: chatHistory,
                max_tokens: 150, 
                temperature: 0.7 
            })
        });

        const data = await response.json();
        
        // PENTING: Mengintip isi respon asli dari Groq via Console Log jika ada error
        console.log("Groq API Raw Response:", data);

        // Jika ada error message dari Groq (misal API key hangus atau model salah)
        if (data.error) {
            console.error("Groq API Error Detail:", data.error.message);
            return `⚠️ API Error: ${data.error.message}`;
        }
        
        // Memastikan data choices ada sebelum di-render
        if (data.choices && data.choices.length > 0 && data.choices[0].message) {
            const botReply = data.choices[0].message.content;
            // Tambahkan balasan AI ke memori agar dia ingat konteks
            chatHistory.push({ role: "assistant", content: botReply });
            return botReply;
        } else {
            return "Maaf, format neural network tidak dikenali oleh sistem. 🛠️";
        }
    } catch (error) {
        console.error("Fetch Execution Error:", error);
        return "Koneksi ke server AI terputus. Silakan coba lagi nanti. 🔌";
    }
}

// Handle pengiriman pesan (FIXED LOGIC)
chatForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const message = chatInput.value.trim();
    if (!message) return;

    // 1. Munculkan pesan User di layar
    chatMessages.innerHTML += `<div class="message user-msg">${message}</div>`;
    chatInput.value = '';
    chatMessages.scrollTop = chatMessages.scrollHeight;

    // 2. Munculkan indikator "Typing..."
    const typingId = "typing-" + Date.now();
    chatMessages.innerHTML += `<div id="${typingId}" class="message bot-msg">Menghubungkan ke neural network <i class="fa-solid fa-spinner fa-spin"></i></div>`;
    chatMessages.scrollTop = chatMessages.scrollHeight;

    // 3. Validasi lokal untuk memastikan API Key tidak kosong
    if (!API_KEY || API_KEY === "MASUKKAN_API_KEY_KAMU_DISINI") {
        document.getElementById(typingId).innerHTML = "⚠️ CONFIG ERROR: API Key belum di-set dengan benar di script.js!";
        return;
    }

    // 4. Panggil API secara Asynchronous jika lolos validasi
    const reply = await fetchAIResponse(message);

    // 5. Hapus tulisan "Typing..." dan tampilkan hasil dari API
    const typingElement = document.getElementById(typingId);
    if (typingElement) typingElement.remove();
    
    // Format teks agar enter (\n) terbaca sebagai <br> di HTML
    const formattedReply = reply.replace(/\n/g, "<br>");
    
    chatMessages.innerHTML += `<div class="message bot-msg">${formattedReply}</div>`;
    chatMessages.scrollTop = chatMessages.scrollHeight;
});
