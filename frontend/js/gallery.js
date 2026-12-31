/**
 * HUBLI SHAMIYANA SUPPLIERS - Gallery Engine
 * Category filtering, requested asset mappings, API compatibility, and lightbox preview
 */

document.addEventListener('DOMContentLoaded', async () => {
  const galleryGrid = document.getElementById('gallery-grid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const lightbox = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  const weddingImages = ['i1','i2','i3','i5','i7','i8','i9','i10','i13','i14','i15','i18'];
  const corporateImages = ['i11','i12','i16','i17','img1','img2','img3','img4','img5'];

  const staticImages = [
    ...weddingImages.map((name, index) => ({
      title: `Wedding Event ${index + 1}`,
      category: 'Wedding',
      image: `assets/gallery/${name}.jpeg`
    })),
    ...corporateImages.map((name, index) => ({
      title: `Corporate Event ${index + 1}`,
      category: 'Corporate Events',
      image: `assets/gallery/${name}.jpeg`
    }))
  ];

  const staticVideos = ['v1','v2','v3','v4','v5','v6','v7','v8'].map((name, index) => ({
    title: `Event Video ${index + 1}`,
    category: 'Videos',
    image: `assets/videos/${name}.mp4`
  }));

  let backendItems = [];
  try {
    backendItems = await HSS_API.getGallery();
  } catch (err) {
    console.error('Failed to load gallery items:', err);
  }

  const apiItems = Array.isArray(backendItems) ? backendItems.map(item => {
    const category = String(item.category || item.category_slug || '').toLowerCase();
    let mappedCategory = null;
    if (category.includes('wedding')) mappedCategory = 'Wedding';
    if (category.includes('corporate') || category.includes('conference') || category.includes('government') || category.includes('exhibition')) mappedCategory = 'Corporate Events';
    if (!mappedCategory) return null;
    const image = item.image || item.image_url;
    if (!image || (mappedCategory === 'Wedding' && image === 'assets/gallery/i6.jpeg')) return null;
    return {
      title: item.title || 'Event Photograph',
      category: mappedCategory,
      image
    };
  }).filter(item => item) : [];

  const galleryItems = [...staticImages, ...apiItems];

  function renderGallery(filter = 'all') {
    if (!galleryGrid) return;
    galleryGrid.innerHTML = '';

    if (filter === 'Videos') {
      const featured = [{
        title: 'Featured Aerial Drone View',
        category: 'Videos',
        image: 'assets/videos/dron.mp4',
        featured: true
      }];
      renderVideos([...featured, ...staticVideos]);
      return;
    }

    const filtered = filter === 'all'
      ? galleryItems
      : galleryItems.filter(item => item.category === filter);

    if (filtered.length === 0) {
      galleryGrid.innerHTML = `<div class="gallery-empty-state"><strong>Private Occasions</strong><p>No private occasion photographs have been supplied yet.</p></div>`;
      return;
    }

    filtered.forEach(item => {
      const card = document.createElement('div');
      card.className = 'gallery-item reveal-on-scroll visible';
      card.dataset.category = item.category;
      card.innerHTML = `
        <img src="${item.image}" alt="${item.title}" loading="lazy">
        <div class="gallery-overlay">
          <span class="cat-tag">${item.category}</span>
          <span class="item-title">${item.title}</span>
        </div>
      `;
      card.addEventListener('click', () => openLightbox(item.image, item.title, item.category));
      galleryGrid.appendChild(card);
    });
  }

  function renderVideos(videos) {
    videos.forEach((video, index) => {
      const card = document.createElement('article');
      card.className = `gallery-video-card${video.featured ? ' featured-video' : ''}`;
      card.innerHTML = `
        ${video.featured ? '<span class="featured-video-badge">Featured Video</span>' : ''}
        <div class="gallery-video-media">
          <video controls preload="metadata" playsinline muted>
            <source src="${video.image}" type="video/mp4">
            Your browser does not support the video tag.
          </video>
          <button class="gallery-video-play" type="button" aria-label="Play ${video.title}"><span aria-hidden="true">&#9654;</span></button>
        </div>
        <div class="gallery-video-body">
          <h3>${video.title}</h3>
        </div>
      `;
      const player = card.querySelector('video');
      const playButton = card.querySelector('.gallery-video-play');
      player.addEventListener('play', () => {
        playButton.hidden = true;
      });
      player.addEventListener('pause', () => {
        playButton.hidden = false;
      });
      player.addEventListener('ended', () => {
        playButton.hidden = false;
      });
      playButton.addEventListener('click', async () => {
        player.muted = false;
        if (player.paused) {
          await player.play();
        } else {
          player.pause();
        }
      });
      galleryGrid.appendChild(card);
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      renderGallery(btn.dataset.filter);
    });
  });

  function openLightbox(src, title, cat) {
    if (!lightbox) return;
    lightboxImg.src = src;
    lightboxCaption.textContent = `${title} • ${cat}`;
    lightbox.classList.add('active');
  }

  if (lightboxClose) lightboxClose.addEventListener('click', () => lightbox.classList.remove('active'));
  if (lightbox) lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.classList.remove('active');
  });

  renderGallery('all');
});
