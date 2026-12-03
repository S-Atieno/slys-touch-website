let current = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

function showSlide(n) {
  // loop back to 0, never stop
  if (n >= slides.length) n = 0;
  if (n < 0) n = slides.length - 1;

  slides.forEach(s => {
    s.classList.remove('active');
    // pause videos when not showing
    let v = s.querySelector('video');
    if (v) v.pause();
  });
  dots.forEach(d => d.classList.remove('active'));

  slides[n].classList.add('active');
  if (dots[n]) dots[n].classList.add('active');

  // play video if this slide is a video
  let activeVideo = slides[n].querySelector('video');
  if (activeVideo) activeVideo.play().catch(()=>{});

  current = n;
}
function goSlide(n) { showSlide(n); }

// INFINITE - runs every 2 seconds forever
setInterval(() => {
  showSlide(current + 1);
}, 2000);

function bookNow(e) {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const service = document.getElementById('service').value;
  const date = document.getElementById('date').value;
  const msg = `Hi Sly's Touch! I'm ${name}. I want to book ${service} on ${date}.`;
  window.open(`https://wa.me/254712260575?text=${encodeURIComponent(msg)}`, '_blank');
}

// GALLERY - now works for BOTH photos and videos
function filterGallery(type) {
  const allItems = document.querySelectorAll('.gallery-slider img, .gallery-slider video');
  const title = document.getElementById('gallery-title');
  allItems.forEach(item => {
    if (type === 'all' || item.getAttribute('data-type') === type) {
      item.style.display = 'block';
    } else {
      item.style.display = 'none';
      if (item.tagName === 'VIDEO') item.pause();
    }
  });
  title.innerText = type === 'all' ? 'My Work Speaks' : type.toUpperCase() + ' Gallery';
  document.getElementById('gallery').scrollIntoView({behavior: 'smooth'});
}