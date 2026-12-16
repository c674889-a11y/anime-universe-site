const SUPABASE_URL = window.SUPABASE_URL || '';
const SUPABASE_ANON_KEY = window.SUPABASE_ANON_KEY || '';
const fallbackAnime = [
  { title: '葬送的芙莉蓮', description: '一段關於時間、記憶與理解的安靜旅程。', mood_tags: '療癒,沉浸', cover_key: 'poster-frieren.jpg', recommendation_reason: '給正在慢慢整理心情的你', published: true },
  { title: '藍色時期', description: '從迷惘開始，走進創作與自我探索的世界。', mood_tags: '熱血,沉浸', cover_key: 'poster-blue-period.jpg', recommendation_reason: '給想重新找到熱情的你', published: true },
  { title: '孤獨搖滾！', description: '社恐少女與樂團夥伴，用音樂練習成為自己。', mood_tags: '歡樂,熱血', cover_key: 'poster-bocchi.jpg', recommendation_reason: '給今天需要一點勇氣的你', published: true }
];
let animeData = fallbackAnime;
let activeMood = '療癒';
let activeCategory = '全部';
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));
const resolveCover = coverKey => {
  const value = String(coverKey || '').trim();
  if (!value) return 'poster-frieren.jpg';
  const legacyCoverMap = { 'poster-frieren.svg': 'poster-frieren.jpg', 'poster-blue-period.svg': 'poster-blue-period.jpg', 'poster-bocchi.svg': 'poster-bocchi.jpg' };
  if (legacyCoverMap[value]) return legacyCoverMap[value];
  if (/^(https?:)?\/\//i.test(value) || value.startsWith('/') || value.includes('/')) return value;
  return `assets/${value}`;
};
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
  animeGrid.innerHTML = cards.map(item => `<article class="anime-card"><div class="anime-cover"><img src="${escapeHtml(resolveCover(item.cover_key))}" alt="${escapeHtml(item.title)}作品視覺"><span class="anime-tag">${escapeHtml(String(item.mood_tags || '動漫推薦').replaceAll(',', '・'))}</span></div><div class="anime-info"><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.description)}</p><div class="anime-footer"><span>推薦理由</span><span>${escapeHtml(item.recommendation_reason || '依你的心情推薦')} ↗</span></div></div></article>`).join('');
};
const loadAnime = async () => {
  try {
    if (!SUPABASE_URL || !SUPABASE_ANON_KEY) throw new Error('Supabase 設定尚未完成');
    const response = await fetch(`${SUPABASE_URL}/rest/v1/anime_titles?select=title,description,mood_tags,cover_url,recommendation_reason,published&published=eq.true&order=id.asc`, { headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` } });
    if (!response.ok) throw new Error(`Supabase API ${response.status}`);
    const rows = await response.json();
    if (Array.isArray(rows) && rows.length) { animeData = rows.map(item => ({ ...item, mood_tags: Array.isArray(item.mood_tags) ? item.mood_tags.join(',') : item.mood_tags, cover_key: item.cover_url })); statusPill.textContent = 'Supabase：已連線'; }
    else statusPill.textContent = 'Supabase：無資料，使用展示資料';
  } catch (error) { statusPill.textContent = 'Supabase：展示資料'; }
  renderCards();
};
moodGrid.addEventListener('click', event => { const card = event.target.closest('.mood-card'); if (!card) return; document.querySelectorAll('.mood-card').forEach(item => item.classList.remove('is-active')); card.classList.add('is-active'); activeMood = card.dataset.mood; activeCategory = '全部'; document.querySelectorAll('.category-chip').forEach(item => item.classList.toggle('is-active', item.dataset.category === '全部')); moodLabel.textContent = `目前心情｜${activeMood}`; renderCards(); document.querySelector('.cards-section').scrollIntoView({ behavior: 'smooth', block: 'start' }); });
document.querySelectorAll('.category-chip').forEach(chip => chip.addEventListener('click', () => { document.querySelectorAll('.category-chip').forEach(item => item.classList.remove('is-active')); chip.classList.add('is-active'); activeCategory = chip.dataset.category; moodLabel.textContent = `目前分類｜${activeCategory}`; renderCards(); }));
document.querySelector('#refreshBtn').addEventListener('click', event => { renderCards(); event.currentTarget.textContent = '已更新 ✓'; setTimeout(() => event.currentTarget.textContent = '換一批 ↻', 1400); });
const dialog = document.querySelector('#loginDialog'); const loginBtn = document.querySelector('#loginBtn'); const loginForm = document.querySelector('#loginForm'); const logoutBtn = document.querySelector('#logoutBtn'); const memberName = document.querySelector('#memberName'); const memberEmail = document.querySelector('#memberEmail'); const loginTitle = document.querySelector('#loginTitle'); const loginHint = document.querySelector('#loginHint');
const storedMember = JSON.parse(localStorage.getItem('animeUniverseMember') || 'null');
const updateMemberUI = member => { if (member) { loginBtn.textContent = `${member.name} ✓`; loginTitle.textContent = `嗨，${member.name}`; loginHint.textContent = '你的展示會員資料已儲存在這個瀏覽器。'; loginForm.hidden = true; logoutBtn.hidden = false; } else { loginBtn.textContent = '登入 / 收藏'; loginTitle.textContent = '登入你的動漫宇宙'; loginHint.textContent = '輸入暱稱與 Email，建立本機展示會員。'; loginForm.hidden = false; logoutBtn.hidden = true; } };
updateMemberUI(storedMember); loginBtn.addEventListener('click', () => dialog.showModal()); document.querySelector('#dialogClose').addEventListener('click', () => dialog.close()); loginForm.addEventListener('submit', event => { event.preventDefault(); const member = { name: memberName.value.trim(), email: memberEmail.value.trim() }; localStorage.setItem('animeUniverseMember', JSON.stringify(member)); updateMemberUI(member); dialog.close(); }); logoutBtn.addEventListener('click', () => { localStorage.removeItem('animeUniverseMember'); updateMemberUI(null); dialog.close(); });
renderCards(); loadAnime();

