/**
 * HUBLI SHAMIYANA SUPPLIERS - Video Engine
 * Featured drone video, local MP4 fallbacks, and backend-managed video support
 */

document.addEventListener('DOMContentLoaded', async () => {
  const videoGrid = document.getElementById('videos-grid');
  if (!videoGrid) return;

  const staticVideos = [
    { title: 'Featured Aerial Drone View', category: 'Featured', videoUrl: 'assets/videos/dron.mp4', featured: true },
    ...['v1','v2','v3','v4','v5','v6','v7','v8'].map((name, index) => ({
      title: `Event Video ${index + 1}`,
      category: 'Event Highlights',
      videoUrl: `assets/videos/${name}.mp4`,
      featured: false
    }))
  ];

  let videos = [];
  try {
    videos = await HSS_API.getVideos();
  } catch (err) {
    console.error('Error loading backend videos:', err);
  }

  const normalizedBackend = Array.isArray(videos) ? videos.map(video => ({
    ...video,
    featured: video.featured === true || video.featured === 'true'
  })) : [];
  const videoList = [...staticVideos, ...normalizedBackend];
  videoGrid.innerHTML = '';

  videoList.forEach(video => {
    const card = document.createElement('article');
    card.className = `video-card reveal-on-scroll visible${video.featured ? ' featured-video-card' : ''}`;
    card.innerHTML = `
      ${video.featured ? '<span class="featured-video-badge">Featured Video</span>' : ''}
      <div class="video-media-wrap">
        <video controls preload="metadata" playsinline muted>
          <source src="${video.videoUrl}" type="video/mp4">
          Your browser does not support the video tag.
        </video>
        <button class="gallery-video-play" type="button" aria-label="Play ${video.title}"><span aria-hidden="true">&#9654;</span></button>
      </div>
      <div class="video-card-body">
        <span class="video-card-category">${video.category || 'Event Highlights'}</span>
        <h3 class="video-card-title">${video.title}</h3>
        <p class="video-card-desc">${video.description || ''}</p>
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
      if (player.paused) await player.play();
      else player.pause();
    });
    videoGrid.appendChild(card);
  });
});
