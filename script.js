// Cursor
const cursor = document.getElementById('cursor');

document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
});

// Button click
document.querySelector('.submit-btn').addEventListener('click', function() {
  this.textContent = '✅ SENT!';
});