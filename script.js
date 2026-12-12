sb_publishable_FbyMn9oM4faQ10MREoT_xQ_LumfPSLl
const SUPABASE_URL = "ВАШ_PROJECT_URL"; 
const SUPABASE_KEY = "ВАШ_ANON_PUBLIC_KEY";

const HEADERS = {
    "apikey": SUPABASE_KEY,
    "Authorization": "Bearer " + SUPABASE_KEY,
    "Content-Type": "application/json",
    "Prefer": "return=representation"
};

let players = [];

// 1. Загрузка всех анкет из общей базы при открытии сайта
async function loadPlayers() {
    try {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/players?select=*&order=id.desc`, { headers: HEADERS });
        players = await res.json();
        renderPlayers();
    } catch (err) {
        console.error("Ошибка загрузки:", err);
    }
}

// 2. Сохранение новой анкеты в общую базу
async function addPlayer(event) {
    event.preventDefault();
    const newPlayer = {
        name: document.getElementById('inputName').value.trim(),
        rank: document.getElementById('inputRank').value,
        role: document.getElementById('inputRole').value,
        mode: document.getElementById('inputMode').value,
        contact: document.getElementById('inputContact').value.trim(),
        desc: document.getElementById('inputDesc').value.trim()
    };

    const res = await fetch(`${SUPABASE_URL}/rest/v1/players`, {
        method: "POST",
        headers: HEADERS,
        body: JSON.stringify(newPlayer)
    });

    if (res.ok) {
        document.getElementById('addPlayerForm').reset();
        closeModal();
        await loadPlayers();
        showToast('Анкета опубликована для всех!');
    }
}

// 3. Удаление анкеты из общей базы (работает только в режиме админа)
async function deletePlayer(playerId) {
    if (!isAdmin) return;
    const res = await fetch(`${SUPABASE_URL}/rest/v1/players?id=eq.${playerId}`, {
        method: "DELETE",
        headers: HEADERS
    });

    if (res.ok) {
        await loadPlayers();
        showToast('Анкета удалена у всех пользователей');
    }
}
const OPENDOTA = "https://steamstatic.com";
const ADMIN_PASS = "polushkinn"; // ВАШ ПАРОЛЬ АДМИНА

let isAdmin = sessionStorage.getItem('dp_admin') === 'true';

// Встроенные медали рангов
function makeRankSvg(stars, color1, color2, label) {
    const svg = `<svg xmlns="http://w3.org" viewBox="0 0 64 64">
        <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${color1}"/><stop offset="100%" stop-color="${color2}"/></linearGradient></defs>
        <polygon points="32,4 58,18 58,46 32,60 6,46 6,18" fill="url(#g)" stroke="#ffffff" stroke-width="2.5"/>
        <polygon points="32,11 51,22 51,42 32,53 13,42 13,22" fill="#141820" opacity="0.75"/>
        <text x="32" y="37" font-family="Arial" font-weight="bold" font-size="16" fill="${color1}" text-anchor="middle">${label}</text>
        <text x="32" y="49" font-family="Arial" font-size="9" fill="#ffd700" text-anchor="middle">${"★".repeat(stars)}</text>
    </svg>`;
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

const RANK_ICONS = {
    "Рекрут": makeRankSvg(1, "#8c969e", "#4b5257", "I"),
    "Страж": makeRankSvg(2, "#6ab04c", "#2d5a27", "II"),
    "Рыцарь": makeRankSvg(3, "#22a6b3", "#135d66", "III"),
    "Герой": makeRankSvg(4, "#3498db", "#1b4f72", "IV"),
    "Легенда": makeRankSvg(5, "#9b59b6", "#512e5f", "V"),
    "Властелин": makeRankSvg(5, "#e67e22", "#7e410d", "VI"),
    "Божество": makeRankSvg(5, "#f1c40f", "#9a7d0a", "VII"),
    "Титан": makeRankSvg(5, "#ff3f34", "#8a110a", "VIII")
};

const defaultPlayers = [
    {
        name: "KuroKy_Fan",
        rank: "Властелин",
        role: "4 / 5 (Саппорт)",
        mode: "Рейтинг",
        contact: "Steam ID: 104829310",
        desc: "Ставлю варды, стакаю лес, не горю с ошибок. Ищу уверенного керри для апа Божества. Связь Discord."
    },
    {
        name: "MidOrFeed_2007",
        rank: "Титан",
        role: "2 (Мидер)",
        mode: "Рейтинг",
        contact: "Discord: midplayer#4412",
        desc: "Сигнатурки: Shadow Fiend, Storm Spirit, Puck. Нужен активный саппорт 4 позиции для контроля рун и гангов."
    },
    {
        name: "PudgeEnjoyer",
        rank: "Герой",
        role: "3 (Оффлейн)",
        mode: "Turbo / All Pick",
        contact: "Steam ID: 883920145",
        desc: "Захожу вечером расслабиться в турбо или обычный паб под пиццу. Главное — хорошее настроение и микрофон."
    },
    {
        name: "MorphlingGod",
        rank: "Легенда",
        role: "1 (Керри)",
        mode: "Боевой кубок",
        contact: "Steam ID: 392019482",
        desc: "Собираем стак на субботний Battle Cup (Tier 5-6). Нужны тройка и пятёрка с пулом метовых героев."
    }
];

const META_HEROES = [
    {
        name: "Shadow Fiend",
        role: "Керри",
        tier: "S+ TIER",
        winrate: "54.8%",
        slug: "nevermore",
        guide: "Доминирует на линии за счёт койлов и ауры. Быстро фармит лес после покупки Dragon Lance, сносит вышки за секунды.",
        items: [
            ["Power Treads", "power_treads"],
            ["Dragon Lance", "dragon_lance"],
            ["BKB", "black_king_bar"],
            ["Daedalus", "greater_crit"],
            ["Satanic", "satanic"],
            ["Swift Blink", "swift_blink"]
        ]
    },
    {
        name: "Storm Spirit",
        role: "Мидер",
        tier: "S TIER",
        winrate: "53.6%",
        slug: "storm_spirit",
        guide: "Набирает темп с 6-го уровня. С покупкой Witch Blade и Kaya & Sange легко находит одиночные цели по всей карте.",
        items: [
            ["Power Treads", "power_treads"],
            ["Witch Blade", "witch_blade"],
            ["Kaya & Sange", "kaya_and_sange"],
            ["BKB", "black_king_bar"],
            ["Parasma", "devastator"],
            ["Hex", "sheepstick"]
        ]
    },
    {
        name: "Axe",
        role: "Оффлейн",
        tier: "S+ TIER",
        winrate: "55.1%",
        slug: "axe",
        guide: "Надёжный инициатор патча. Ранний Blink Dagger + Blade Mail гарантируют убийство любого кора за один агр.",
        items: [
            ["Phase Boots", "phase_boots"],
            ["Blink Dagger", "blink"],
            ["Blade Mail", "blade_mail"],
            ["BKB", "black_king_bar"],
            ["Aghanim", "ultimate_scepter"],
            ["Overwhelming", "overwhelming_blink"]
        ]
    },
    {
        name: "Crystal Maiden",
        role: "Саппорт",
        tier: "S TIER",
        winrate: "53.9%",
        slug: "crystal_maiden",
        guide: "Обеспечивает команду маной и сильным контролем. В драке держит позиционку с Glimmer Cape и вовремя даёт ультимейт.",
        items: [
            ["Tranquil Boots", "tranquil_boots"],
            ["Magic Wand", "magic_wand"],
            ["Glimmer Cape", "glimmer_cape"],
            ["Force Staff", "force_staff"],
            ["Blink Dagger", "blink"],
            ["BKB", "black_king_bar"]
        ]
    },
    {
        name: "Luna",
        role: "Керри",
        tier: "S TIER",
        winrate: "54.2%",
        slug: "luna",
        guide: "Пылесосит всю карту благодаря отскокам. Выходит в быстрые Manta Style и Butterfly, заходит на хайграунд под Eclipse.",
        items: [
            ["Power Treads", "power_treads"],
            ["MoM", "mask_of_madness"],
            ["Manta Style", "manta"],
            ["BKB", "black_king_bar"],
            ["Butterfly", "butterfly"],
            ["Satanic", "satanic"]
        ]
    }
];

let players = JSON.parse(localStorage.getItem('dotaPartyPlayersV5')) || defaultPlayers;

// Создаем модальное окно входа для админа автоматически (чтобы не зависеть от prompt)
function initAdminUI() {
    const adminBtn = document.getElementById('adminBtn');
    if (adminBtn) {
        adminBtn.textContent = isAdmin ? '🔓 Админ' : '🔒';
        adminBtn.onclick = toggleAdmin;
    }

    if (!document.getElementById('adminModal')) {
        const modalHtml = `
        <div class="modal-overlay" id="adminModal" onclick="if(event.target===this)this.style.display='none'">
            <div class="modal" style="max-width: 340px;">
                <div class="modal-header">
                    <h2>Вход администратора</h2>
                    <button class="close-btn" onclick="document.getElementById('adminModal').style.display='none'">&times;</button>
                </div>
                <form onsubmit="submitAdminPass(event)">
                    <div class="form-group">
                        <label>Секретный пароль</label>
                        <input type="password" id="adminPassInput" required placeholder="Введите пароль...">
                    </div>
                    <button type="submit" class="btn-primary" style="width: 100%;">Войти</button>
                </form>
            </div>
        </div>`;
        document.body.insertAdjacentHTML('beforeend', modalHtml);
    }
}

function toggleAdmin() {
    if (isAdmin) {
        isAdmin = false;
        sessionStorage.removeItem('dp_admin');
        const btn = document.getElementById('adminBtn');
        if (btn) btn.textContent = '🔒';
        showToast('Вы вышли из режима администратора');
        renderPlayers();
    } else {
        const modal = document.getElementById('adminModal');
        if (modal) {
            modal.style.display = 'flex';
            setTimeout(() => document.getElementById('adminPassInput').focus(), 50);
        }
    }
}

function submitAdminPass(e) {
    e.preventDefault();
    const input = document.getElementById('adminPassInput');
    if (input.value === ADMIN_PASS) {
        isAdmin = true;
        sessionStorage.setItem('dp_admin', 'true');
        const btn = document.getElementById('adminBtn');
        if (btn) btn.textContent = '🔓 Админ';
        document.getElementById('adminModal').style.display = 'none';
        input.value = '';
        showToast('Режим администратора включён!');
        renderPlayers();
    } else {
        showToast('❌ Неверный пароль!');
        input.value = '';
    }
}

function deletePlayer(index) {
    if (!isAdmin) return;
    players.splice(index, 1);
    localStorage.setItem('dotaPartyPlayersV5', JSON.stringify(players));
    renderPlayers();
    showToast('Анкета удалена');
}

function switchTab(tab) {
    const playersSec = document.getElementById('playersSection');
    const metaSec = document.getElementById('metaSection');
    const btnPlayers = document.getElementById('tabPlayersBtn');
    const btnMeta = document.getElementById('tabMetaBtn');
    const addBtn = document.getElementById('addAnketaBtn');

    if (tab === 'players') {
        playersSec.style.display = 'block';
        metaSec.style.display = 'none';
        btnPlayers.classList.add('active');
        btnMeta.classList.remove('active');
        addBtn.style.display = 'inline-block';
    } else {
        playersSec.style.display = 'none';
        metaSec.style.display = 'block';
        btnPlayers.classList.remove('active');
        btnMeta.classList.add('active');
        addBtn.style.display = 'none';
        renderMeta();
    }
}

function renderPlayers() {
    const grid = document.getElementById('playersGrid');
    const rankFilter = document.getElementById('filterRank').value;
    const roleFilter = document.getElementById('filterRole').value;
    const modeFilter = document.getElementById('filterMode').value;

    grid.innerHTML = '';

    const filtered = players.filter(p => {
        return (rankFilter === 'all' || p.rank === rankFilter) &&
               (roleFilter === 'all' || p.role === roleFilter) &&
               (modeFilter === 'all' || p.mode === modeFilter);
    });

    if (filtered.length === 0) {
        grid.innerHTML = '<p style="color: #8e96a4; grid-column: 1/-1; text-align: center; padding: 40px;">По выбранным фильтрам анкет пока нет.</p>';
        return;
    }

    filtered.forEach(player => {
const rankImg = RANK_ICONS[player.rank] || RANK_ICONS["Легенда"];
const card = document.createElement('div');
card.className = 'player-card';
const header = document.createElement('div');
header.className = 'card-header';
const info = document.createElement('div');
const nameEl = document.createElement('div');
nameEl.className = 'player-name';
nameEl.textContent = player.name;
const modeEl = document.createElement('div');
modeEl.className = 'player-mode';
modeEl.textContent = player.mode;
info.append(nameEl, modeEl);
const badge = document.createElement('div');
badge.className = 'rank-badge';
const img = document.createElement('img');
img.src = rankImg;
img.className = 'rank-icon';
const span = document.createElement('span');
span.textContent = player.rank;
badge.append(img, span);
header.append(info, badge);
const tags = document.createElement('div');
tags.className = 'tags';
const t1 = document.createElement('span');
t1.className = 'tag';
t1.textContent = 'Роль: ' + player.role;
const t2 = document.createElement('span');
t2.className = 'tag';
t2.textContent = '🎙️ Микрофон';
tags.append(t1, t2);
const desc = document.createElement('p');
desc.className = 'card-desc';
desc.textContent = player.desc;
const footer = document.createElement('div');
footer.className = 'card-footer';
const btn = document.createElement('button');
btn.className = 'btn-copy';
btn.textContent = '📋 ' + player.contact;
btn.onclick = () => copyContact(player.contact);
footer.appendChild(btn);
if (isAdmin) {
const delBtn = document.createElement('button');
delBtn.textContent = '🗑️';
delBtn.title = 'Удалить анкету';
delBtn.style.cssText = 'background: #e03c28; color: #fff; border: none; padding: 9px 14px; border-radius: 6px; cursor: pointer; font-weight: bold;';
const realIndex = players.indexOf(player);
delBtn.onclick = () => deletePlayer(realIndex);
footer.appendChild(delBtn);
}
const topWrap = document.createElement('div');
topWrap.append(header, tags, desc);
card.append(topWrap, footer);
grid.appendChild(card);
});
}
function renderMeta() {
const grid = document.getElementById('metaGrid');
const roleFilter = document.getElementById('filterMetaRole').value;
grid.innerHTML = '';
META_HEROES.filter(h => roleFilter === 'all' || h.role === roleFilter).forEach(hero => {
const card = document.createElement('div');
card.className = 'meta-card';
const top = document.createElement('div');
top.className = 'meta-top';
const portrait = document.createElement('img');
portrait.src = OPENDOTA + "heroes/" + hero.slug + ".png";
portrait.className = 'hero-portrait';
const info = document.createElement('div');
info.className = 'meta-hero-info';
const titleRow = document.createElement('div');
titleRow.className = 'meta-hero-title';
const hName = document.createElement('span');
hName.className = 'meta-hero-name';
hName.textContent = hero.name;
const tier = document.createElement('span');
tier.className = 'tier-badge';
tier.textContent = hero.tier;
const roleTag = document.createElement('span');
roleTag.className = 'tag';
roleTag.textContent = hero.role;
titleRow.append(hName, tier, roleTag);
const wr = document.createElement('div');
wr.className = 'winrate-badge';
wr.textContent = '📈 Винрейт: ' + hero.winrate;
info.append(titleRow, wr);
top.append(portrait, info);
const body = document.createElement('div');
body.className = 'meta-body';
const guide = document.createElement('p');
guide.className = 'meta-guide';
guide.textContent = hero.guide;
const buildTitle = document.createElement('div');
buildTitle.className = 'build-block-title';
buildTitle.textContent = '⚔️ Оптимальная сборка предметов';
const itemsRow = document.createElement('div');
itemsRow.className = 'items-row';
hero.items.forEach((it, idx) => {
const box = document.createElement('div');
box.className = 'item-box';
const iImg = document.createElement('img');
iImg.src = OPENDOTA + "items/" + it[1] + ".png";
iImg.className = 'item-img';
const iName = document.createElement('span');
iName.className = 'item-name';
iName.textContent = it[0];
box.append(iImg, iName);
itemsRow.appendChild(box);
if (idx < hero.items.length - 1) {
const arrow = document.createElement('span');
arrow.className = 'arrow-sep';
arrow.textContent = '›';
itemsRow.appendChild(arrow);
}
});
body.append(guide, buildTitle, itemsRow);
card.append(top, body);
grid.appendChild(card);
});
}
function addPlayer(event) {
event.preventDefault();
const newPlayer = {
name: document.getElementById('inputName').value.trim(),
rank: document.getElementById('inputRank').value,
role: document.getElementById('inputRole').value,
mode: document.getElementById('inputMode').value,
contact: document.getElementById('inputContact').value.trim(),
desc: document.getElementById('inputDesc').value.trim()
};
players.unshift(newPlayer);
localStorage.setItem('dotaPartyPlayersV5', JSON.stringify(players));
document.getElementById('addPlayerForm').reset();
closeModal();
renderPlayers();
showToast('Анкета успешно опубликована!');
}
function copyContact(text) {
navigator.clipboard.writeText(text).then(() => {
showToast('Контакт скопирован: ' + text);
});
}
function showToast(msg) {
const toast = document.getElementById('toast');
if (!toast) return;
toast.textContent = msg;
toast.classList.add('show');
setTimeout(() => toast.classList.remove('show'), 2500);
}
function openModal() {
document.getElementById('modalOverlay').style.display = 'flex';
}
function closeModal() {
document.getElementById('modalOverlay').style.display = 'none';
}
initAdminUI();
renderPlayers();
