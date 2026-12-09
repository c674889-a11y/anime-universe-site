const API_URL = 'https://script.google.com/macros/s/AKfycbztRnOMIAY-WFjX77iEAZ1ryJGjRPQymVjyakQG2XDWVM_pqaTnRAVbzQU1aKcbd7Sm/exec';
const fallbackAnime = [
  { title: '葬送的芙莉蓮', tag: '療癒・餘韻', cover_key: 'poster-frieren.svg', recommendation_reason: '給正在慢慢整理心情的你', description: '一段關於時間、記憶與理解的安靜旅程。' },
  { title: '藍色時期', tag: '成長・沉浸', cover_key: 'poster-blue-period.svg', recommendation_reason: '給想重新找到熱情的你', description: '從迷惘開始，走進創作與自我探索的世界。' },
  { title: '孤獨搖滾！', tag: '歡樂・日常', cover_key: 'poster-bocchi.svg', recommendation_reason: '給今天需要一點勇氣的你', description: '社恐少女與樂團夥伴，用音樂練習成為自己。' }
];
let animeData = fallbackAnime;
const moodGrid = document.querySelector('#moodGrid');
const moodLabel = document.querySelector('#moodLabel');
const animeGrid = document.querySelector('#animeGrid');
const statusPill = document.querySelector('#dbStatus');
const moodMap = { 療癒: '療癒・餘韻', 熱血: '熱血・成長', 沉浸: '沉浸・世界觀', 歡樂: '歡樂・日常' };
const renderCards = (mood = '療癒') => {
  const filtered = animeData.filter(item => String(item.mood_tags || '').includes(mood));
  const list = filtered.length ? filtered : animeData;
  animeGrid.innerHTML = list.map(item => `<article class="anime-card"><div class="anime-cover"><img src="${item.cover_key || 'poster-frieren.svg'}" alt="${item.title}作品視覺"><span class="anime-tag">${item.tag || moodMap[mood] || '動漫推薦'}</span></div><div class="anime-info"><h3>${item.title}</h3><p>${item.description || ''}</p><div class="anime-footer"><span>推薦理由</span><span>${item.recommendation_reason || '依你的心情推薦'} ↗</span></div></div></article>`).join('');
};
const loadAnime = async () => {
  try {
    const response = await fetch(API_URL);
    const payload = await response.json();
    if (payload.ok && Array.isArray(payload.data) && payload.data.length) {
      animeData = payload.data;
      statusPill.textContent = 'Google 試算表：已連線';
    }
  } catch (error) {
    statusPill.textContent = 'Google 試算表：展示資料';
  }
  renderCards();
};
renderCards();
loadAnime();
moodGrid.addEventListener('click', event => {
  const card = event.target.closest('.mood-card');
  if (!card) return;
  document.querySelectorAll('.mood-card').forEach(item => item.classList.remove('is-active'));
  card.classList.add('is-active');
  const mood = card.dataset.mood;
  moodLabel.textContent = `目前心情｜${mood}`;
  renderCards(mood);
  document.querySelector('.cards-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
});
document.querySelector('#refreshBtn').addEventListener('click', event => {
  const active = document.querySelector('.mood-card.is-active')?.dataset.mood || '療癒';
  renderCards(active);
  event.currentTarget.textContent = '已更新 ✓';
  setTimeout(() => event.currentTarget.textContent = '換一批 ↻', 1400);
});
const dialog = document.querySelector('#loginDialog');
document.querySelector('#loginBtn').addEventListener('click', () => dialog.showModal());
document.querySelector('#dialogClose').addEventListener('click', () => dialog.close());
document.querySelector('#demoLogin').addEventListener('click', () => { dialog.close(); document.querySelector('#loginBtn').textContent = '展示帳號 ✓'; });
