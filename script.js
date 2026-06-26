/* =============================================
   TicketVerse – script.js
   ============================================= */

const events = [
  { id:1, type:'movie',   emoji:'🎬', image:'images/kalki.jpg',           title:'Kalki 2898 AD',             date:'Jun 15, 2025', time:'7:30 PM', venue:'INOX Multiplex, Hyderabad',        duration:'3h 6m',  seats:320,   price:250,  desc:'A sci-fi epic that fuses Kalki mythology with a dystopian future. Experience the grandest visual spectacle ever made in Indian cinema.', color:'#2a0a1a' },
  { id:2, type:'concert', emoji:'🎵', image:'images/ar-rahman.jpg',        title:'A.R. Rahman Live',           date:'Jun 22, 2025', time:'6:00 PM', venue:'Hitex Exhibition Centre',           duration:'3h 30m', seats:5000,  price:1500, desc:'The Mozart of Madras returns with a spectacular live orchestra. A musical journey spanning three decades of chart-toppers.',              color:'#0f0a2a' },
  { id:3, type:'sports',  emoji:'⚽', image:'images/ipl-final.jpg',        title:'IPL Final 2025',             date:'Jun 28, 2025', time:'7:30 PM', venue:'Rajiv Gandhi Stadium, Hyderabad',   duration:'4h',     seats:42000, price:800,  desc:'The ultimate showdown of the Indian Premier League. Witness world-class cricket under floodlights.',                                      color:'#0a1a05' },
  { id:4, type:'movie',   emoji:'🎭', image:'images/devara2.jpg',          title:'Devara: Part 2',             date:'Jul 5, 2025',  time:'6:00 PM', venue:'PVR ICON, Banjara Hills',           duration:'2h 45m', seats:180,   price:350,  desc:'The highly anticipated sequel continues the saga of Devara, the legendary sea king. Bigger, bolder, more intense.',                       color:'#2a1a05' },
  { id:5, type:'comedy',  emoji:'😂', image:'images/kenny-sebastian.jpg',  title:'Kenny Sebastian Live',       date:'Jul 12, 2025', time:'7:00 PM', venue:'Shilpakala Vedika',                 duration:'2h',     seats:800,   price:600,  desc:'Kenny Sebastian brings his brand-new stand-up special to Hyderabad. An evening of sharp wit and relatable humour.',                        color:'#0a2a0f' },
  { id:6, type:'concert', emoji:'🥁', image:'images/imagine-dragons.jpg',  title:'Imagine Dragons World Tour', date:'Jul 20, 2025', time:'5:00 PM', venue:'GMR Arena, Hyderabad',              duration:'2h 30m', seats:15000, price:3500, desc:'The Grammy award-winning band brings their record-breaking world tour to India. An explosive night of rock anthems.',                      color:'#1a0a2a' },
  { id:7, type:'sports',  emoji:'🏸', image:'images/badminton.jpg',        title:'Badminton Premier League',   date:'Aug 2, 2025',  time:'3:00 PM', venue:'Gachibowli Indoor Stadium',         duration:'6h',     seats:3500,  price:300,  desc:"Top shuttlers from across India battle for supremacy. Fast-paced action with the nation's finest athletes.",                                 color:'#0a1a2a' },
  { id:8, type:'comedy',  emoji:'🎪', image:'images/aib-comedy.jpg',       title:'AIB Comedy Festival',        date:'Aug 10, 2025', time:'6:30 PM', venue:'Hyderabad Convention Centre',       duration:'3h',     seats:1200,  price:750,  desc:"An all-star comedy festival featuring India's top comedians for a night of non-stop laughter.",                                             color:'#2a0f0a' }
];

let ticketCount = 1;

/* ── Render Cards ── */
function renderEvents(filter) {
  const grid = document.getElementById('eventsGrid');
  const list = filter === 'all' ? events : events.filter(e => e.type === filter);

  grid.innerHTML = list.map(ev => {
    return `
      <div class="event-card" data-type="${ev.type}" onclick="showDetails(${ev.id})">
        <div class="card-banner" style="background:${ev.color};">
          <img class="card-img" src="${ev.image}" alt="${ev.title}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" />
          <div class="card-img-fallback">${ev.emoji}</div>
          <span class="card-badge badge-${ev.type}">${ev.type}</span>
          <span class="card-available">Available</span>
        </div>
        <div class="card-body">
          <div class="card-title">${ev.title}</div>
          <div class="card-meta">
            <div class="card-meta-item"><span class="card-meta-icon">📅</span>${ev.date} · ${ev.time}</div>
            <div class="card-meta-item"><span class="card-meta-icon">📍</span>${ev.venue}</div>
            <div class="card-meta-item"><span class="card-meta-icon">🎟</span>${ev.seats.toLocaleString()} tickets left</div>
          </div>
          <div class="card-footer">
            <div class="card-price">
              <span class="price-from">From</span>
              <span class="price-amount">₹${ev.price}</span>
              <span class="price-currency">/ticket</span>
            </div>
            <button class="book-btn" id="btn-${ev.id}" onclick="event.stopPropagation();bookTicket(${ev.id},this)">Book Ticket</button>
          </div>
        </div>
      </div>`;
  }).join('');

  /* fade-in */
  setTimeout(() => {
    document.querySelectorAll('.event-card').forEach((el, i) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      setTimeout(() => { el.style.opacity = '1'; el.style.transform = 'translateY(0)'; }, i * 80);
    });
  }, 30);
}

/* ── Filter ── */
function filterEvents(type, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderEvents(type);
}

/* ── Open event details page ── */
function showDetails(id) {
  window.location.href = 'event-details.html?id=' + id;
}

/* ── Book Ticket button ── */
function bookTicket(id, btn) {
  btn.classList.add('booked');
  btn.textContent = 'Booked ✓';
  document.getElementById('eventSelect').value = id;
  updatePricing();
  document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
}

/* ── Ticket counter ── */
function changeCount(delta) {
  ticketCount = Math.max(1, Math.min(10, ticketCount + delta));
  document.getElementById('ticketCount').textContent = ticketCount;
  updatePricing();
}

/* ── Live pricing ── */
function updatePricing() {
  const evId = parseInt(document.getElementById('eventSelect').value);
  const typeVal = document.getElementById('ticketType').value;
  const ev = events.find(e => e.id === evId);
  const mult = { standard:1, premium:1.5, vip:2.5 };
  const lbl  = { standard:'Standard', premium:'Premium', vip:'VIP' };
  if (!ev) {
    ['sum-event','sum-unit','sum-fee','sum-total'].forEach(id => document.getElementById(id).textContent = '—');
    return;
  }
  const unit  = Math.round(ev.price * mult[typeVal]);
  const sub   = unit * ticketCount;
  const fee   = Math.round(sub * 0.05);
  const total = sub + fee;
  document.getElementById('sum-event').textContent = ev.title;
  document.getElementById('sum-type').textContent  = lbl[typeVal];
  document.getElementById('sum-unit').textContent  = '₹' + unit.toLocaleString();
  document.getElementById('sum-qty').textContent   = '× ' + ticketCount;
  document.getElementById('sum-fee').textContent   = '₹' + fee.toLocaleString();
  document.getElementById('sum-total').textContent = '₹' + total.toLocaleString();
}

/* ── Validation ── */
function validateField(id, errId, fn) {
  const el = document.getElementById(id);
  const ok = fn(el.value.trim());
  el.classList.toggle('error', !ok);
  el.classList.toggle('valid', ok);
  document.getElementById(errId).classList.toggle('visible', !ok);
  return ok;
}

function attachLiveValidation() {
  document.getElementById('firstName').addEventListener('blur', () => validateField('firstName','err-firstName', v => v.length >= 2));
  document.getElementById('lastName').addEventListener('blur',  () => validateField('lastName', 'err-lastName',  v => v.length >= 2));
  document.getElementById('email').addEventListener('blur',     () => validateField('email',    'err-email',     v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)));
  document.getElementById('eventSelect').addEventListener('change', () => validateField('eventSelect','err-event', v => v !== ''));
}

/* ── Submit ── */
function submitBooking() {
  const ok1 = validateField('firstName',   'err-firstName', v => v.length >= 2);
  const ok2 = validateField('lastName',    'err-lastName',  v => v.length >= 2);
  const ok3 = validateField('email',       'err-email',     v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
  const ok4 = validateField('eventSelect', 'err-event',     v => v !== '');
  if (!ok1||!ok2||!ok3||!ok4) return;

  const ev    = events.find(e => e.id === parseInt(document.getElementById('eventSelect').value));
  const email = document.getElementById('email').value.trim();
  const type  = document.getElementById('ticketType').value;
  const mult  = { standard:1, premium:1.5, vip:2.5 };
  const total = Math.round(ev.price * mult[type] * ticketCount * 1.05);
  const ref   = 'TV-' + Date.now().toString().slice(-6);

  document.getElementById('modal-email').textContent   = email;
  document.getElementById('modal-ref').textContent     = ref;
  document.getElementById('modal-summary').textContent = ev.title + ' · ' + ticketCount + ' ticket(s) · ₹' + total.toLocaleString() + ' total';
  document.getElementById('successModal').classList.add('active');
}

function closeModal() {
  document.getElementById('successModal').classList.remove('active');
  document.querySelectorAll('#booking input, #booking select, #booking textarea').forEach(el => {
    el.value = ''; el.classList.remove('valid','error');
  });
  ticketCount = 1;
  document.getElementById('ticketCount').textContent = '1';
  updatePricing();
}

/* ── Nav ── */
function setActive(el) {
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('navLinks').classList.remove('open');
}

function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}

/* ── Populate select ── */
function populateSelect() {
  const sel = document.getElementById('eventSelect');
  events.forEach(ev => {
    const opt = document.createElement('option');
    opt.value = ev.id;
    opt.textContent = ev.emoji + ' ' + ev.title + ' — ₹' + ev.price;
    sel.appendChild(opt);
  });
}

/* ── Scroll fade-in for sections ── */
function initScrollFade() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fade-in').forEach(el => obs.observe(el));
}

/* ── INIT ── */
document.addEventListener('DOMContentLoaded', () => {
  populateSelect();
  renderEvents('all');
  attachLiveValidation();
  initScrollFade();
});