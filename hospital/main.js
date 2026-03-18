/* ══════════════════════════════════════════
   MediCare Hospital — main.js
   ══════════════════════════════════════════ */

/* ─── HAMBURGER MENU ─── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close nav when any link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

/* ─── SCROLL REVEAL ─── */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Staggered delay for grid cards
document.querySelectorAll('.services-grid .reveal, .doctors-grid .reveal').forEach((el, i) => {
  el.style.transitionDelay = (i * 0.08) + 's';
});

/* ─── COUNTER ANIMATION ─── */
function animateCount(el, target, suffix) {
  let start   = 0;
  const dur   = 1500;
  const step  = dur / 60;
  const inc   = target / (dur / step);

  const timer = setInterval(() => {
    start += inc;
    if (start >= target) {
      start = target;
      clearInterval(timer);
    }
    el.textContent = suffix === '+'
      ? Math.round(start) + (start >= target ? '+' : '')
      : Math.round(start);
  }, step);
}

const statsBar     = document.querySelector('.stats-bar');
const statsObserver = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) {
    const bigs = statsBar.querySelectorAll('.big');
    animateCount(bigs[0], 50,  '+');   // 50K+
    animateCount(bigs[1], 35,  '+');   // 35+
    animateCount(bigs[2], 18,  '');    // 18
    animateCount(bigs[3], 4,   '');    // 4
    statsObserver.disconnect();
  }
}, { threshold: 0.5 });

statsObserver.observe(statsBar);

/* ─── APPOINTMENT FORM ─── */

// Set minimum date to today
const dateInput = document.getElementById('date');
if (dateInput) {
  dateInput.setAttribute('min', new Date().toISOString().split('T')[0]);
}

function submitForm() {
  const fname = document.getElementById('fname').value.trim();
  const email = document.getElementById('email').value.trim();
  const dept  = document.getElementById('dept').value;
  const date  = document.getElementById('date').value;

  if (!fname || !email || !dept || !date) {
    alert('Please fill in all required fields: Name, Email, Department and Date.');
    return;
  }

  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert('Please enter a valid email address.');
    return;
  }

  const btn = document.querySelector('.form-submit');
  btn.textContent = 'Submitting…';
  btn.disabled    = true;

  // Simulate API call
  setTimeout(() => {
    document.getElementById('successMsg').style.display = 'block';
    btn.textContent = 'Confirm Appointment';
    btn.disabled    = false;

    // Reset fields
    ['fname', 'lname', 'email', 'phone', 'notes'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = '';
    });
    document.getElementById('dept').value = '';
    document.getElementById('date').value = '';

    // Hide success message after 5 seconds
    setTimeout(() => {
      document.getElementById('successMsg').style.display = 'none';
    }, 5000);
  }, 1200);
}

/* ─── SERVICE MODALS ─── */
const services = {
  cardiology: {
    icon:  '❤️',
    title: 'Cardiology',
    desc:  'Our Cardiology department offers comprehensive heart care including ECG, echocardiography, angiography, angioplasty, cardiac bypass surgery, and electrophysiology studies. Led by board-certified cardiologists with international training.',
    hours: ['Mon – Fri', '8:00 AM – 7:00 PM', 'Saturday', '9:00 AM – 2:00 PM', 'Emergency', 'Always Open']
  },
  neurology: {
    icon:  '🧠',
    title: 'Neurology',
    desc:  'We provide advanced neurological care for stroke, epilepsy, Parkinson\'s, multiple sclerosis, and headache disorders. Our neuro-ICU and dedicated rehabilitation programs ensure complete recovery support.',
    hours: ['Mon – Fri', '9:00 AM – 6:00 PM', 'Saturday', '9:00 AM – 1:00 PM', 'Emergency', 'Always Open']
  },
  orthopedics: {
    icon:  '🦴',
    title: 'Orthopedics',
    desc:  'From hip and knee replacements to complex spinal surgeries and sports injuries, our orthopedic team uses the latest robotic-assisted techniques for precision and faster recovery.',
    hours: ['Mon – Fri', '8:30 AM – 6:30 PM', 'Saturday', '9:00 AM – 2:00 PM', 'Emergency', 'Always Open']
  },
  oncology: {
    icon:  '🔬',
    title: 'Oncology',
    desc:  'Our multidisciplinary Tumor Board develops personalized cancer treatment plans. Services include surgical oncology, medical oncology, radiation therapy, bone marrow transplant, and palliative care.',
    hours: ['Mon – Fri', '8:00 AM – 6:00 PM', 'Saturday', '9:00 AM – 1:00 PM', 'Emergency', 'Always Open']
  },
  pediatrics: {
    icon:  '👶',
    title: 'Pediatrics',
    desc:  'Our child-friendly pediatric wing cares for newborns through teenagers. Services include neonatology, pediatric surgery, developmental assessments, vaccinations, and specialized PICU care.',
    hours: ['Mon – Sunday', '8:00 AM – 8:00 PM', 'Emergency', 'Always Open']
  },
  radiology: {
    icon:  '🩻',
    title: 'Radiology',
    desc:  'Our Radiology centre houses a 3T MRI, 256-slice CT, digital X-ray, PET-CT, and interventional radiology suites. Reports are delivered within 2 hours with digital access for patients.',
    hours: ['Mon – Fri', '7:00 AM – 9:00 PM', 'Sat – Sun', '8:00 AM – 6:00 PM']
  },
  maternity: {
    icon:  '🤰',
    title: 'Maternity',
    desc:  'Our Maternity Centre provides complete antenatal, intrapartum, and postnatal care. We offer private birthing suites, water birth options, NICU level III care, and dedicated lactation counselling.',
    hours: ['Delivery', '24 / 7 — All days', 'OPD Clinic', 'Mon – Sat: 9 AM – 5 PM']
  },
  emergency: {
    icon:  '🚑',
    title: 'Emergency & Trauma',
    desc:  'Our Level I Trauma Centre operates round the clock with rapid triage, 20 resuscitation bays, a dedicated trauma surgeon on call, and direct links to blood bank, OT, and ICU.',
    hours: ['Emergency', 'Open 24 / 7', 'Helpline', '1800-MEDICARE']
  }
};

function openModal(key) {
  const s = services[key];
  if (!s) return;

  document.getElementById('modalIcon').textContent  = s.icon;
  document.getElementById('modalTitle').textContent = s.title;
  document.getElementById('modalDesc').textContent  = s.desc;

  let hoursHtml = '<h4>Working Hours</h4><ul>';
  for (let i = 0; i < s.hours.length; i += 2) {
    hoursHtml += `<li><span>${s.hours[i]}</span><span>${s.hours[i + 1]}</span></li>`;
  }
  hoursHtml += '</ul>';
  document.getElementById('modalHours').innerHTML = hoursHtml;

  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(event) {
  if (event.target === document.getElementById('modalOverlay')) {
    closeModalBtn();
  }
}

function closeModalBtn() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

// Close modal with Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModalBtn();
});
