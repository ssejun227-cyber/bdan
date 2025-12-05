/**
 * Admin Utils
 * 유틸리티 함수
 */

/**
 * 토스트 알림
 */
function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;
  toast.textContent = message;
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.remove();
  }, 3000);
}

/**
 * ID 생성
 */
function generateId() {
  return 'id_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

/**
 * About 미디어 타입 토글
 */
function toggleAboutMedia() {
  const type = document.getElementById('about-media-type').value;
  
  document.getElementById('about-media-image').style.display = type === 'image' ? 'block' : 'none';
  document.getElementById('about-media-video').style.display = type === 'video' ? 'block' : 'none';
  document.getElementById('about-media-youtube').style.display = type === 'youtube' ? 'block' : 'none';
}
