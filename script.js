// ВСТАВЬТЕ СЮДА ВАШ КЛЮЧ anon public ИЗ SUPABASE (Project Settings -> API)
const SUPABASE_URL = "https://supabase.co";
const SUPABASE_KEY = "sb_publishable_FbyMn9oM4faQ10MREoT_xQ_LumfPSLl";
const ADMIN_PASS = "dota2026";

const TABLE_NAME = "dotaplay";
const OPENDOTA = "https://opendota.com";
const isSupabaseReady = SUPABASE_URL.startsWith("http") && SUPABASE_KEY.length > 20;

const HEADERS = {
    "apikey": SUPABASE_KEY,
    "Authorization": "Bearer " + SUPABASE_KEY,
    "Content-Type": "application/json",
    "Prefer": "return=representation"
};

let isAdmin = sessionStorage.getItem('dp_admin') === 'true';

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
        player: "KuroKy_Fan",
        rank: "Властелин",
        role: "4 / 5 (Саппорт)",
        mode: "Рейтинг",
        contact: "Steam ID: 104829310",
        desc: "Ставлю варды, стакаю лес, не горю с ошибок. Ищу уверенного керри для апа Божества. Связь Discord."
    },
    {
        player: "MidOrFeed_2007",
        rank: "Титан",
        role: "2 (Мидер)",
        mode: "Рейтинг",
        contact: "Discord: midplayer#4412",
        desc: "Сигнатурки: Shadow Fiend, Storm Spirit, Puck. Нужен активный саппорт 4 позиции для контроля рун и гангов."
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

let players = JSON.parse(localStorage.getItem('dotaPartyPlayersV7')) || defaultPlayers;

function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
}

function copyContact(text) {
    navigator.clipboard.writeText(text).then(() => {
        showToast('Контакт скопирован: ' + text);
    });
}

// Загрузка анкет из таблицы dotaplay
async function loadPlayers() {
    if (!isSupabaseReady) {
        renderPlayers();
        return;
    }
    try {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/${TABLE_NAME}?select=*`, { headers: HEADERS });
        if (res.ok) {
            const data = await res.json();
            players = data.length > 0 ? data.reverse() : defaultPlayers;
        }
    } catch (err) {
        console.error(err);
    }
    renderPlayers();
}

// Отправка анкеты в таблицу dotaplay
async function addPlayer(event) {
    event.preventDefault();
    const newPlayer = {
        player: document.getElementById('inputName').value.trim(),
        rank: document.getElementById('inputRank').value,
        role: document.getElementById('inputRole').value,
        mode: document.getElementById('inputMode').value,
        contact: document.getElementById('inputContact').value.trim(),
        desc: document.getElementById('inputDesc').value.trim()
    };

    if (isSupabaseReady) {
        try {
            const res = await fetch(`${SUPABASE_URL}/rest/v1/${TABLE_NAME}`, {
                method: "POST",
                headers: HEADERS,
                body: JSON.stringify(newPlayer)
            });
            if (res.ok) {
                document.getElementById('addPlayerForm').reset();
                document.getElementById('modalOverlay').style.display = 'none';
                await loadPlayers();
                showToast('Анкета опубликована для всех!');
                return;
            } else {
                const errText = await res.text();
                alert("Ошибка базы данных: " + errText);
            }
        } catch (err) {
            console.error(err);
        }
    }

    players.unshift(newPlayer);
    localStorage.setItem('dotaPartyPlayersV7', JSON.stringify(players));
    document.getElementById('addPlayerForm').reset();
    document.getElementById('modalOverlay').style.display = 'none';
    renderPlayers();
    showToast('Анкета опубликована локально!');
}

// Удаление анкеты по имени игрока (колонке player)
async function deletePlayer(playerName, index) {
    if (!isAdmin) return;

    if (isSupabaseReady) {
        try {
            const res = await fetch(`${SUPABASE_URL}/rest/v1/${TABLE_NAME}?player=eq.${encodeURIComponent(playerName)}`, {
                method: "DELETE",
                headers: HEADERS
            });
            if (res.ok) {
                await loadPlayers();
                showToast('Анкета удалена у всех пользователей');
                return;
            }
        } catch (err) {
            console.error(err);
        }
    }

    players.splice(index, 1);
    localStorage.setItem('dotaPartyPlayersV7', JSON.stringify(players));
    renderPlayers();
    showToast('Анкета удалена');
}

function renderPlayers() {
    const grid = document.getElementById('playersGrid');
    if (!grid) return;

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

    filtered.forEach(item => {
        const displayName = item.player || item.name || "Игрок";
        const rankImg = RANK_ICONS[item.rank] || RANK_ICONS["Легенда"];
        const card = document.createElement('div');
        card.className = 'player-card';

        const header = document.createElement('div');
        header.className = 'card-header';

        const info = document.createElement('div');
        const nameEl = document.createElement('div');
        nameEl.className = 'player-name';
nameEl.textContent = displayName;
const modeEl = document.createElement('div');
modeEl.className = 'player-mode';
modeEl.textContent = item.mode;
info.append(nameEl, modeEl);
const badge = document.createElement('div');
badge.className = 'rank-badge';
const img = document.createElement('img');
img.src = rankImg;
img.className = 'rank-icon';
const span = document.createElement('span');
span.textContent = item.rank;
badge.append(img, span);
header.append(info, badge);
const tags = document.createElement('div');
tags.className = 'tags';
const t1 = document.createElement('span');
t1.className = 'tag';
t1.textContent = 'Роль: ' + item.role;
const t2 = document.createElement('span');
t2.className = 'tag';
t2.textContent = '🎙️ Микрофон';
tags.append(t1, t2);
const desc = document.createElement('p');
desc.className = 'card-desc';
desc.textContent = item.desc;
const footer = document.createElement('div');
footer.className = 'card-footer';
const btn = document.createElement('button');
btn.className = 'btn-copy';
btn.textContent = '📋 ' + item.contact;
btn.onclick = () => copyContact(item.contact);
footer.appendChild(btn);
if (isAdmin) {
const delBtn = document.createElement('button');
delBtn.className = 'btn-del';
delBtn.textContent = '🗑️';
delBtn.title = 'Удалить анкету';
const realIndex = players.indexOf(item);
delBtn.onclick = () => deletePlayer(displayName, realIndex);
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
if (!grid) return;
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
document.addEventListener('DOMContentLoaded', () => {
const playersSec = document.getElementById('playersSection');
const metaSec = document.getElementById('metaSection');
const btnPlayers = document.getElementById('tabPlayersBtn');
const btnMeta = document.getElementById('tabMetaBtn');
const addBtn = document.getElementById('addAnketaBtn');
const modalOverlay = document.getElementById('modalOverlay');
const adminModal = document.getElementById('adminModal');
btnPlayers.addEventListener('click', () => {
playersSec.style.display = 'block';
metaSec.style.display = 'none';
btnPlayers.classList.add('active');
btnMeta.classList.remove('active');
addBtn.style.display = 'inline-block';
});
btnMeta.addEventListener('click', () => {
playersSec.style.display = 'none';
metaSec.style.display = 'block';
btnPlayers.classList.remove('active');
btnMeta.classList.add('active');
addBtn.style.display = 'none';
renderMeta();
});
addBtn.addEventListener('click', () => {
modalOverlay.style.display = 'flex';
});
document.getElementById('closeModalBtn').addEventListener('click', () => {
modalOverlay.style.display = 'none';
});
modalOverlay.addEventListener('click', (e) => {
if (e.target === modalOverlay) modalOverlay.style.display = 'none';
});
document.getElementById('addPlayerForm').addEventListener('submit', addPlayer);
document.getElementById('filterRank').addEventListener('change', renderPlayers);
document.getElementById('filterRole').addEventListener('change', renderPlayers);
document.getElementById('filterMode').addEventListener('change', renderPlayers);
document.getElementById('filterMetaRole').addEventListener('change', renderMeta);
const logo = document.getElementById('siteLogo');
let logoClicks = 0;
let clickTimer = null;
logo.addEventListener('click', () => {
logoClicks++;
clearTimeout(clickTimer);
clickTimer = setTimeout(() => { logoClicks = 0; }, 1500);
if (logoClicks >= 5) {
logoClicks = 0;
if (isAdmin) {
isAdmin = false;
sessionStorage.removeItem('dp_admin');
showToast('Режим администратора выключен');
renderPlayers();
} else {
adminModal.style.display = 'flex';
document.getElementById('adminPassInput').focus();
}
}
});
document.getElementById('closeAdminBtn').addEventListener('click', () => {
adminModal.style.display = 'none';
});
adminModal.addEventListener('click', (e) => {
if (e.target === adminModal) adminModal.style.display = 'none';
});
document.getElementById('adminForm').addEventListener('submit', (e) => {
e.preventDefault();
const input = document.getElementById('adminPassInput');
if (input.value === ADMIN_PASS) {
isAdmin = true;
sessionStorage.setItem('dp_admin', 'true');
adminModal.style.display = 'none';
input.value = '';
showToast('Режим администратора включён!');
renderPlayers();
} else {
showToast('❌ Неверный пароль!');
input.value = '';
}
});
loadPlayers();
});

