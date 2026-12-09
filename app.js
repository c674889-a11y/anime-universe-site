const API_URL = 'https://script.google.com/macros/s/AKfycbztRnOMIAY-WFjX77iEAZ1ryJGjRPQymVjyakQG2XDWVM_pqaTnRAVbzQU1aKcbd7Sm/exec';
const fallbackAnime = [
  { title: '葬送的芙莉蓮', description: '一段關於時間、記憶與理解的安靜旅程。', mood_tags: '療癒,沉浸', cover_key: 'poster-frieren.svg', recommendation_reason: '給正在慢慢整理心情的你', published: true },
  { title: '藍色時期', description: '從迷惘開始，走進創作與自我探索的世界。', mood_tags: '熱血,沉浸', cover_key: 'poster-blue-period.svg', recommendation_reason: '給想重新找到熱情的你', published: true },
  { title: '孤獨搖滾！', description: '社恐少女與樂團夥伴，用音樂練習成為自己。', mood_tags: '歡樂,熱血', cover_key: 'poster-bocchi.svg', recommendation_reason: '給今天需要一點勇氣的你', published: true }
];
let animeData = fallbackAnime;
let activeMood = '療癒';
let activeCategory = '全部';
const moodGrid = document.querySelector('#moodGrid');
const moodLabel = document.querySelector('#moodLabel');
const animeGrid = document.querySelector('#animeGrid');
const statusPill = document.querySelector('#dbStatus');
const renderCards = () => {
  const list = animeData.filter(item => {
    const tags = String(item.mood_tags || '').split(',').map(tag => tag.trim());
    const moodMatch = activeCategory === '全部' ? tags.includes(activeMood) : tags.includes(activeCategory);
    return item.published !== false && moodMatch;
  });
  const fallback = animeData.filter(item => item.published !== false);
  const cards = list.length ? list : fallback;
  animeGrid.innerHTML = cards.map(item => `<article class="anime-card"><div class="anime-cover"><img src="${item.cover_key || 'poster-frieren.svg'}" alt="${item.title}作品視覺"><span class="anime-tag">${String(item.mood_tags || '動漫推薦').replaceAll(',', '・')}</span></div><div class="anime-info"><h3>${item.title}</h3><p>${item.description || ''}</p><div class="anime-footer"><span>推薦理由</span><span>${item.recommendation_reason || '依你的心情推薦'} ↗</span></div></div></article>`).join('');
};
const loadAnime = async () => {
  try {
    const payload = await (await fetch(API_URL)).json();
    if (payload.ok && Array.isArray(payload.data) && payload.data.length) { animeData = payload.data; statusPill.textContent = 'Google 試算表：已連線'; }
  } catch (error) { statusPill.textContent = 'Google 試算表：展示資料'; }
  renderCards();
};
moodGrid.addEventListener('click', event => { const card = event.target.closest('.mood-card'); if (!card) return; document.querySelectorAll('.mood-card').forEach(item => item.classList.remove('is-active')); card.classList.add('is-active'); activeMood = card.dataset.mood; activeCategory = '全部'; document.querySelectorAll('.category-chip').forEach(item => item.classList.toggle('is-active', item.dataset.category === '全部')); moodLabel.textContent = `目前心情｜${activeMood}`; renderCards(); document.querySelector('.cards-section').scrollIntoView({ behavior: 'smooth', block: 'start' }); });
document.querySelectorAll('.category-chip').forEach(chip => chip.addEventListener('click', () => { document.querySelectorAll('.category-chip').forEach(item => item.classList.remove('is-active')); chip.classList.add('is-active'); activeCategory = chip.dataset.category; moodLabel.textContent = `目前分類｜${activeCategory}`; renderCards(); }));
document.querySelector('#refreshBtn').addEventListener('click', event => { renderCards(); event.currentTarget.textContent = '已更新 ✓'; setTimeout(() => event.currentTarget.textContent = '換一批 ↻', 1400); });
const dialog = document.querySelector('#loginDialog'); const loginBtn = document.querySelector('#loginBtn'); const loginForm = document.querySelector('#loginForm'); const logoutBtn = document.querySelector('#logoutBtn'); const memberName = document.querySelector('#memberName'); const memberEmail = document.querySelector('#memberEmail'); const loginTitle = document.querySelector('#loginTitle'); const loginHint = document.querySelector('#loginHint');
const storedMember = JSON.parse(localStorage.getItem('animeUniverseMember') || 'null');
const updateMemberUI = member => { if (member) { loginBtn.textContent = `${member.name} ✓`; loginTitle.textContent = `嗨，${member.name}`; loginHint.textContent = '你的展示會員資料已儲存在這個瀏覽器。'; loginForm.hidden = true; logoutBtn.hidden = false; } else { loginBtn.textContent = '登入 / 收藏'; loginTitle.textContent = '登入你的動漫宇宙'; loginHint.textContent = '輸入暱稱與 Email，建立本機展示會員。'; loginForm.hidden = false; logoutBtn.hidden = true; } };
updateMemberUI(storedMember); loginBtn.addEventListener('click', () => dialog.showModal()); document.querySelector('#dialogClose').addEventListener('click', () => dialog.close()); loginForm.addEventListener('submit', event => { event.preventDefault(); const member = { name: memberName.value.trim(), email: memberEmail.value.trim() }; localStorage.setItem('animeUniverseMember', JSON.stringify(member)); updateMemberUI(member); }); logoutBtn.addEventListener('click', () => { localStorage.removeItem('animeUniverseMember'); updateMemberUI(null); });
renderCards(); loadAnime();
