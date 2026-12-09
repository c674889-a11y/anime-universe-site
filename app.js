const animeByMood = {
  療癒: [
    { title: '葬送的芙莉蓮', tag: '療癒・餘韻', image: 'assets/poster-frieren.svg', reason: '給正在慢慢整理心情的你', desc: '一段關於時間、記憶與理解的安靜旅程。' },
    { title: '孤獨搖滾！', tag: '成長・日常', image: 'assets/poster-bocchi.svg', reason: '給今天需要一點勇氣的你', desc: '社恐少女與樂團夥伴，用音樂練習成為自己。' },
    { title: '藍色時期', tag: '沉浸・成長', image: 'assets/poster-blue-period.svg', reason: '給想重新找到熱情的你', desc: '從迷惘開始，走進創作與自我探索的世界。' }
  ],
  熱血: [
    { title: '藍色時期', tag: '熱血・成長', image: 'assets/poster-blue-period.svg', reason: '給準備跨出下一步的你', desc: '把心裡的顏色畫出來，找到屬於自己的答案。' },
    { title: '孤獨搖滾！', tag: '熱血・友情', image: 'assets/poster-bocchi.svg', reason: '給需要一點勇氣的你', desc: '在舞台燈光下，讓練習過的每一步發出聲音。' },
    { title: '葬送的芙莉蓮', tag: '冒險・餘韻', image: 'assets/poster-frieren.svg', reason: '給想走一段長旅程的你', desc: '旅程結束之後，故事才真正開始。' }
  ],
  沉浸: [
    { title: '葬送的芙莉蓮', tag: '世界觀・餘韻', image: 'assets/poster-frieren.svg', reason: '給想慢慢讀懂世界的你', desc: '在時間的縫隙裡，重新認識曾經錯過的人。' },
    { title: '藍色時期', tag: '藝術・沉浸', image: 'assets/poster-blue-period.svg', reason: '給想凝視內心的你', desc: '每一筆顏色，都是一次對自己的提問。' },
    { title: '孤獨搖滾！', tag: '音樂・沉浸', image: 'assets/poster-bocchi.svg', reason: '給想聽見內心聲音的你', desc: '把不敢說的話，交給音樂替你唱出來。' }
  ],
  歡樂: [
    { title: '孤獨搖滾！', tag: '歡樂・日常', image: 'assets/poster-bocchi.svg', reason: '給想大笑一場的你', desc: '練團、吐槽與小小的勇氣，剛好填滿今天。' },
    { title: '藍色時期', tag: '青春・日常', image: 'assets/poster-blue-period.svg', reason: '給想找回好奇心的你', desc: '青春就是一邊迷惘，一邊把世界畫得更亮。' },
    { title: '葬送的芙莉蓮', tag: '溫柔・日常', image: 'assets/poster-frieren.svg', reason: '給想放慢腳步的你', desc: '走慢一點，才能看見旅途中溫柔的細節。' }
  ]
};
const moodGrid = document.querySelector('#moodGrid');
const moodLabel = document.querySelector('#moodLabel');
const animeGrid = document.querySelector('#animeGrid');
const renderCards = (mood = '療癒') => {
  animeGrid.innerHTML = animeByMood[mood].map(item => `<article class="anime-card"><div class="anime-cover"><img src="${item.image}" alt="${item.title}作品視覺"><span class="anime-tag">${item.tag}</span></div><div class="anime-info"><h3>${item.title}</h3><p>${item.desc}</p><div class="anime-footer"><span>推薦理由</span><span>${item.reason} ↗</span></div></div></article>`).join('');
};
renderCards();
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
if (window.SUPABASE_URL && window.SUPABASE_ANON_KEY) document.querySelector('#dbStatus').textContent = 'Supabase：已設定';
