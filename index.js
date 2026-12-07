// ============================================================
//  Purifying Wastewater · Memory Lane
// ============================================================

const photoPaths = {
  discuss: [
    'discussimg/discuss1.jpg', 'discussimg/discuss2.jpg',
    'discussimg/discuss3.jpg', 'discussimg/discuss4.jpg'
  ],
  find: [
    'findimg/find1.jpg', 'findimg/find2.jpg', 'findimg/find3.jpg',
    'findimg/find4.jpg', 'findimg/find5.jpg', 'findimg/find6.jpg',
    'findimg/find7.jpg', 'findimg/find8.jpg', 'findimg/find9.jpg',
    'findimg/find10.jpg', 'findimg/find11.jpg', 'findimg/find12.jpg',
    'findimg/find13.jpg', 'findimg/find14.jpg'
  ],
  food: [
    'foodimg/food1.jpg', 'foodimg/food2.jpg', 'foodimg/food3.jpg',
    'foodimg/food4.jpg', 'foodimg/food5.jpg', 'foodimg/food7.jpg'
  ],
  group: [
    'groupimg/group1.jpg', 'groupimg/group2.jpg',
    'groupimg/group3.jpg', 'groupimg/group4.jpg'
  ],
  happy: [
    'happyimg/happy1.jpg', 'happyimg/happy2.jpg', 'happyimg/happy3.jpg',
    'happyimg/happy4.jpg', 'happyimg/happy5.jpg', 'happyimg/happy6.jpg',
    'happyimg/happy7.jpg', 'happyimg/happy8.jpg', 'happyimg/happy9.jpg',
    'happyimg/happy10.jpg', 'happyimg/happy11.jpg', 'happyimg/happy12.jpg',
    'happyimg/happy13.jpg', 'happyimg/happy14.jpg', 'happyimg/happy15.jpg'
  ],
  result: [
    'resultimg/result1.jpg', 'resultimg/result2.jpg', 'resultimg/result3.jpg',
    'resultimg/result4.jpg', 'resultimg/result5.jpg', 'resultimg/result6.jpg',
    'resultimg/result7.jpg', 'resultimg/result8.jpg', 'resultimg/result9.jpg',
    'resultimg/result10.jpg', 'resultimg/result11.jpg', 'resultimg/result12.jpg',
    'resultimg/result13.jpg', 'resultimg/result14.jpg', 'resultimg/result15.jpg',
    'resultimg/result16.jpg', 'resultimg/result17.jpg'
  ],
  want: [
    'wantimg/want1.jpg', 'wantimg/want2.jpg', 'wantimg/want3.jpg',
    'wantimg/want4.jpg', 'wantimg/want5.jpg', 'wantimg/want6.jpg',
    'wantimg/want7.jpg', 'wantimg/want8.jpg', 'wantimg/want9.jpg',
    'wantimg/want10.jpg'
  ]
};

// 随机回忆语录 (英文)
const memories = [
  "A moment to remember.",
  "We made it together.",
  "Hard work pays off.",
  "Pure water, pure hearts.",
  "Laughing through the process.",
  "Teamwork makes the dream work.",
  "Memories in the making.",
  "From dirty to clean.",
  "One step at a time.",
  "Forever in our hearts.",
  "Science and friendship.",
  "Every drop counts.",
  "Precious moments.",
  "Together we shine.",
  "A journey of hope.",
  "Captured with love.",
  "Great memories!",
  "Simply unforgettable."
];

// 渲染照片网格
function renderGallery(category, containerId) {
  const grid = document.getElementById(containerId);
  if (!grid) return;

  const paths = photoPaths[category] || [];
  grid.innerHTML = '';

  paths.forEach((src, index) => {
    // 创建卡片
    const card = document.createElement('div');
    card.className = 'photo-card';

    // 创建图片
    const img = document.createElement('img');
    img.src = src;
    img.alt = `${category} photo ${index + 1}`;
    img.loading = 'lazy';

    // 创建文字说明 (随机选取)
    const caption = document.createElement('div');
    caption.className = 'photo-caption';
    const randomText = memories[Math.floor(Math.random() * memories.length)];
    caption.textContent = randomText;

    // 图片加载失败处理
    img.onerror = function() {
      this.style.display = 'none';
      card.style.background = '#f3e3d3';
      card.style.height = 'auto';
      card.style.padding = '2rem 1rem';
      card.style.color = '#a4835e';
      card.style.fontSize = '0.9rem';
      card.style.textAlign = 'center';
      card.textContent = '📷 Photo missing';
    };

    card.appendChild(img);
    card.appendChild(caption);
    grid.appendChild(card);
  });
}

// 等待 DOM 加载完毕后渲染全部板块
document.addEventListener('DOMContentLoaded', () => {
  renderGallery('discuss', 'discuss-grid');
  renderGallery('find', 'find-grid');
  renderGallery('food', 'food-grid');
  renderGallery('group', 'group-grid');
  renderGallery('happy', 'happy-grid');
  renderGallery('result', 'result-grid');
  renderGallery('want', 'want-grid');

  // ======= 音乐播放逻辑 =======
  const musicBtn = document.getElementById('music-btn');
  const musicIcon = document.getElementById('music-icon');
  const bgMusic = document.getElementById('bg-music');
  
  // 设置初始音量
  bgMusic.volume = 0.4;

  musicBtn.addEventListener('click', () => {
    if (bgMusic.paused) {
      bgMusic.play();
      musicIcon.textContent = '⏸️';
      musicBtn.classList.add('playing');
    } else {
      bgMusic.pause();
      musicIcon.textContent = '🎵';
      musicBtn.classList.remove('playing');
    }
  });
});