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
    'foodimg/food4.jpg', 'foodimg/food5.jpg', 'foodimg/food6.jpg',
    'foodimg/food7.jpg'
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

const memories = [
  "A moment to remember.", "We made it together.", "Hard work pays off.",
  "Pure water, pure hearts.", "Laughing through the process.", "Teamwork makes the dream work.",
  "Memories in the making.", "From dirty to clean.", "One step at a time.",
  "Forever in our hearts.", "Science and friendship.", "Every drop counts.",
  "Precious moments.", "Together we shine.", "A journey of hope.",
  "Captured with love.", "Great memories!", "Simply unforgettable."
];

let allPhotosData = [];
let globalPhotoIndex = 0;

function renderGallery(category, containerId) {
  const grid = document.getElementById(containerId);
  if (!grid) return;

  const paths = photoPaths[category] || [];
  grid.innerHTML = '';

  paths.forEach((src) => {
    const captionText = memories[Math.floor(Math.random() * memories.length)];
    
    const currentIndex = allPhotosData.length;
    allPhotosData.push({ src: src, caption: captionText });

    const card = document.createElement('div');
    card.className = 'photo-card';
    card.style.animationDelay = `${globalPhotoIndex * 0.04}s`;
    globalPhotoIndex++;

    // ==========================================
    // 生成东倒西歪的随机数值
    // ==========================================
    // 随机倾斜角度：-4度 到 4度
    const randomRot = (Math.random() * 8 - 4).toFixed(2); 
    // 随机上下错位：-15px 到 15px
    const randomY = (Math.random() * 30 - 15).toFixed(2); 

    // 将随机值注入到 CSS 变量中
    card.style.setProperty('--random-rot', `${randomRot}deg`);
    card.style.setProperty('--float-y', `${randomY}px`);

    const img = document.createElement('img');
    img.src = src;
    img.alt = `${category} photo`;
    img.loading = 'lazy';

    const caption = document.createElement('div');
    caption.className = 'photo-caption';
    caption.textContent = captionText;

    img.onerror = function() {
      this.style.display = 'none';
      card.style.background = '#f3e3d3';
      card.style.padding = '2rem 1rem';
      card.style.color = '#a4835e';
      card.style.textAlign = 'center';
      card.textContent = '📷 Photo missing';
    };

    card.addEventListener('click', () => openLightbox(currentIndex));

    // ====== 鼠标跟随 3D 效果 ======
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      // 计算旋转
      const rotateX = ((y - centerY) / centerY) * -15; 
      const rotateY = ((x - centerX) / centerX) * 15;  

      // 鼠标悬浮时，忽略之前注入的随机角度，直接立正并跟随鼠标
      card.style.transform = `translateY(-15px) scale(1.08) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(0deg)`;
      
      // 光影跟随
      card.style.setProperty('--light-x', `${(x / rect.width) * 100}%`);
      card.style.setProperty('--light-y', `${(y / rect.height) * 100}%`);
    });

    // 鼠标离开时，恢复原来的东倒西歪状态
    card.addEventListener('mouseleave', () => {
      // 清空 inline style 的 transform，让它重新使用 CSS 变量控制
      card.style.transform = ''; 
    });

    card.appendChild(img);
    card.appendChild(caption);
    grid.appendChild(card);
  });
}

// 背景照片轮播
function setupBackgroundSlideshow() {
  const bgContainer = document.getElementById('bg-slideshow');
  if (!bgContainer) return;

  const allBgPhotos = [];
  for (const category in photoPaths) {
    allBgPhotos.push(...photoPaths[category]);
  }
  allBgPhotos.sort(() => Math.random() - 0.5);

  allBgPhotos.forEach((src, index) => {
    const img = document.createElement('img');
    img.src = src;
    if (index === 0) img.classList.add('active');
    bgContainer.appendChild(img);
  });

  const images = bgContainer.querySelectorAll('img');
  let currentIndex = 0;

  setInterval(() => {
    images[currentIndex].classList.remove('active');
    currentIndex = (currentIndex + 1) % images.length;
    images[currentIndex].classList.add('active');
  }, 5000);
}

// 灯箱功能
let currentLightboxIndex = 0;
let lightboxElement = null;
let lightboxImgElement = null;
let lightboxCaptionElement = null;

function createLightboxDOM() {
  const lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.id = 'lightbox';
  lb.innerHTML = `
    <span class="lb-close" id="lb-close">✕</span>
    <span class="lb-prev" id="lb-prev">❮</span>
    <div class="lb-image-container">
      <img class="lb-image" id="lb-image" src="" alt="Expanded photo">
      <div class="lb-caption" id="lb-caption"></div>
    </div>
    <span class="lb-next" id="lb-next">❯</span>
  `;
  document.body.appendChild(lb);

  lightboxElement = document.getElementById('lightbox');
  lightboxImgElement = document.getElementById('lb-image');
  lightboxCaptionElement = document.getElementById('lb-caption');

  document.getElementById('lb-close').addEventListener('click', closeLightbox);
  document.getElementById('lb-prev').addEventListener('click', (e) => { e.stopPropagation(); navigateLightbox(-1); });
  document.getElementById('lb-next').addEventListener('click', (e) => { e.stopPropagation(); navigateLightbox(1); });

  lightboxElement.addEventListener('click', (e) => {
    if (e.target === lightboxElement) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightboxElement.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigateLightbox(-1);
    if (e.key === 'ArrowRight') navigateLightbox(1);
  });
}

function openLightbox(index) {
  currentLightboxIndex = index;
  updateLightboxContent();
  lightboxElement.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightboxElement.classList.remove('active');
  document.body.style.overflow = '';
}

function navigateLightbox(direction) {
  currentLightboxIndex += direction;
  if (currentLightboxIndex < 0) {
    currentLightboxIndex = allPhotosData.length - 1;
  } else if (currentLightboxIndex >= allPhotosData.length) {
    currentLightboxIndex = 0;
  }
  updateLightboxContent();
}

function updateLightboxContent() {
  const data = allPhotosData[currentLightboxIndex];
  if (data) {
    lightboxImgElement.src = data.src;
    lightboxCaptionElement.textContent = data.caption;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  createLightboxDOM();
  setupBackgroundSlideshow();

  renderGallery('discuss', 'discuss-grid');
  renderGallery('find', 'find-grid');
  renderGallery('food', 'food-grid');
  renderGallery('group', 'group-grid');
  renderGallery('happy', 'happy-grid');
  renderGallery('result', 'result-grid');
  renderGallery('want', 'want-grid');

  const musicBtn = document.getElementById('music-btn');
  const musicIcon = document.getElementById('music-icon');
  const bgMusic = document.getElementById('bg-music');
  
  if (bgMusic) bgMusic.volume = 0.4;

  if(musicBtn) {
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
  }
});