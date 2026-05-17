// ===========================
// TRANSLATIONS
// ===========================
const translations = {
  id: {
    nav_home: "Home",
    nav_about: "Tentang",
    nav_skill: "Keahlian",
    nav_contact: "Kontak",
    home_tag: "Software Engineer & Jaringan",
    home_title: "Selamat Datang di Website<br><span class='accent'>Portfolio</span> Saya",
    home_sub: "Alfian Dwi Cahyo — Fresh Graduate 2026",
    home_btn1: "Tentang Saya",
    home_btn2: "Kontak",
    about_title: "Tentang Saya",
    about_hello: "Halo, Saya",
    about_role: "Fresh Graduate 2026",
    about_desc: "Seorang lulusan SMK bidang Teknologi Informasi dengan jurusan Teknik Komputer Dan Jaringan yang memiliki minat besar pada dunia software engineer serta pengelolaan jaringan. Saya selalu tertarik untuk mencoba hal baru guna mengasah skill untuk memperluas wawasan dalam dunia software engineer, dan meningkatkan basic skill pada editing.",
    about_cv: "Unduh CV",
    about_work: "Pengalaman Kerja",
    about_cert: "Sertifikat",
    about_photo_hint: "Foto 3×4",
    skill_title: "Keahlian & Kemampuan",
    skill_net_title: "Jaringan & Infrastruktur",
    skill_edit_title: "Studio Desain & Editing Kreatif",
    sk1_title: "Troubleshooting",
    sk1_desc: "Menganalisis dan mendiagnosis masalah pada jaringan secara sistematis, mengidentifikasi titik kegagalan koneksi, serta memberikan solusi cepat dan tepat untuk pemulihan sistem.",
    sk2_title: "Perawatan",
    sk2_desc: "Melakukan pemeliharaan serta perawatan rutin pada perangkat keras dan lunak, termasuk update driver, pembersihan komponen, dan optimasi performa sistem komputer.",
    sk3_title: "Konfigurasi Jaringan",
    sk3_desc: "Mengkonfigurasi perangkat jaringan seperti router, switch, dan access point. Mampu menyeting IP Address, DHCP, DNS, dan koneksi LAN/WLAN sesuai kebutuhan.",
    sk4_title: "Keamanan Jaringan",
    sk4_desc: "Memahami dasar-dasar keamanan jaringan, penerapan firewall dasar, manajemen akses pengguna, serta pencegahan gangguan dari ancaman siber tingkat dasar.",
    sk5_title: "Editing Video",
    sk5_desc: "Menguasai dasar-dasar editing video, termasuk pemotongan klip, penambahan transisi, efek visual, color grading sederhana, dan penggabungan audio-video secara harmonis.",
    sk6_title: "Desain Grafis",
    sk6_desc: "Mampu membuat konten visual menarik, poster, thumbnail, dan desain media sosial menggunakan kombinasi warna, tipografi, dan komposisi yang estetik dan profesional.",
    sk5_project: "Lihat Karya",
    sk6_project: "Lihat Karya",
    apps_title: "Aplikasi yang Digunakan",
    contact_title: "Kontak & Media Sosial",
    contact_reach: "Hubungi Saya",
    contact_social: "Media Sosial",
    contact_linkedin_val: "Alfian Dwi Cahyo",
    comment_title: "Tinggalkan Komentar",
    form_name: "Nama",
    form_email: "Email (opsional)",
    form_msg: "Pesan",
    form_btn: "Kirim Komentar",
  },
  en: {
    nav_home: "Home",
    nav_about: "About",
    nav_skill: "Skills",
    nav_contact: "Contact",
    home_tag: "Software Engineer & Network",
    home_title: "Welcome To My<br><span class='accent'>Portfolio</span> Website",
    home_sub: "Alfian Dwi Cahyo — Fresh Graduate 2026",
    home_btn1: "About Me",
    home_btn2: "Contact",
    about_title: "About Me",
    about_hello: "Hello, I'm",
    about_role: "A Fresh Graduate 2026",
    about_desc: "An SMK graduate in Information Technology, majoring in Computer and Network Engineering, with a strong interest in the world of software engineering and network management. I am always eager to try new things to sharpen my skills, broaden my knowledge in software engineering, and enhance my basic editing skills.",
    about_cv: "Download CV",
    about_work: "Work Experience",
    about_cert: "Certificates",
    about_photo_hint: "3×4 Photo",
    skill_title: "Skills & Expertise",
    skill_net_title: "Network & Infrastructure Mastery",
    skill_edit_title: "Creative Design & Editing Studio",
    sk1_title: "Troubleshooting",
    sk1_desc: "Systematically analyzing and diagnosing network issues, identifying connection failure points, and providing fast and accurate solutions for system recovery.",
    sk2_title: "Maintenance",
    sk2_desc: "Performing routine maintenance on hardware and software, including driver updates, component cleaning, and optimizing computer system performance.",
    sk3_title: "Network Configuration",
    sk3_desc: "Configuring network devices such as routers, switches, and access points. Capable of setting IP Address, DHCP, DNS, and LAN/WLAN connections as needed.",
    sk4_title: "Network Security",
    sk4_desc: "Understanding basic network security principles, implementing basic firewalls, managing user access, and preventing disruptions from basic-level cyber threats.",
    sk5_title: "Video Editing",
    sk5_desc: "Mastering the basics of video editing, including clip cutting, adding transitions, visual effects, simple color grading, and harmonious audio-video merging.",
    sk6_title: "Graphic Design",
    sk6_desc: "Capable of creating attractive visual content, posters, thumbnails, and social media designs using aesthetic and professional color combinations, typography, and composition.",
    sk5_project: "View Projects",
    sk6_project: "View Projects",
    apps_title: "Applications Used",
    contact_title: "Contact & Social Media",
    contact_reach: "Contact Me",
    contact_social: "Social Media",
    contact_linkedin_val: "Alfian Dwi Cahyo",
    comment_title: "Leave a Comment",
    form_name: "Name",
    form_email: "Email (optional)",
    form_msg: "Message",
    form_btn: "Send Comment",
  }
};

let currentLang = 'en';

function toggleLang() {
  currentLang = currentLang === 'en' ? 'id' : 'en';
  document.getElementById('langLabel').textContent = currentLang.toUpperCase();
  applyTranslations();
}

function applyTranslations() {
  const t = translations[currentLang];
  document.querySelectorAll('[data-key]').forEach(el => {
    const key = el.getAttribute('data-key');
    if (t[key] !== undefined) {
      el.innerHTML = t[key];
    }
  });
}

// ===========================
// NAVBAR SCROLL
// ===========================
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 50);
  updateActiveNav();
});

function updateActiveNav() {
  const sections = document.querySelectorAll('.section[id]');
  const links = document.querySelectorAll('.nav-link');
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  links.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
}

// ===========================
// MOBILE MENU
// ===========================
function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}
document.addEventListener('click', e => {
  const nav = document.getElementById('navLinks');
  const ham = document.getElementById('hamburger');
  if (nav && ham && !nav.contains(e.target) && !ham.contains(e.target)) {
    nav.classList.remove('open');
  }
});

// ===========================
// PARTICLES
// ===========================
function initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      width: ${Math.random() * 3 + 1}px;
      height: ${Math.random() * 3 + 1}px;
      animation-duration: ${Math.random() * 8 + 6}s;
      animation-delay: ${Math.random() * 8}s;
      opacity: ${Math.random() * 0.5 + 0.1};
    `;
    container.appendChild(p);
  }
}

// ===========================
// SCROLL ANIMATIONS
// ===========================
function initScrollAnim() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Animate skill bars
        const fills = entry.target.querySelectorAll('.skill-fill');
        fills.forEach(f => {
          const w = f.style.getPropertyValue('--w') || '0%';
          f.style.setProperty('--w', w);
        });
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
}

// ===========================
// COMMENTS
// ===========================
const comments = JSON.parse(sessionStorage.getItem('pf_comments') || '[]');

function renderComments() {
  const list = document.getElementById('commentsList');
  if (!list) return;
  list.innerHTML = '';
  if (comments.length === 0) {
    list.innerHTML = `<p style="color:var(--gray2);font-size:0.85rem;text-align:center;padding:20px 0;" data-key="no_comment">Belum ada komentar. Jadilah yang pertama!</p>`;
    return;
  }
  comments.slice().reverse().forEach(c => {
    const div = document.createElement('div');
    div.className = 'comment-item';
    div.innerHTML = `
      <div class="comment-item-header">
        <span class="comment-item-name">${escHtml(c.name)}</span>
        <span class="comment-item-time">${c.time}</span>
      </div>
      <p class="comment-item-text">${escHtml(c.text)}</p>
    `;
    list.appendChild(div);
  });
}

function submitComment() {
  const name = document.getElementById('commenterName')?.value.trim();
  const text = document.getElementById('commentText')?.value.trim();
  if (!name || !text) {
    alert(currentLang === 'id' ? 'Mohon isi nama dan pesan.' : 'Please fill in name and message.');
    return;
  }
  const now = new Date();
  comments.push({
    name,
    text,
    time: now.toLocaleDateString('id-ID', { day:'numeric', month:'short', year:'numeric', hour:'2-digit', minute:'2-digit' })
  });
  sessionStorage.setItem('pf_comments', JSON.stringify(comments));
  document.getElementById('commenterName').value = '';
  document.getElementById('commenterEmail') && (document.getElementById('commenterEmail').value = '');
  document.getElementById('commentText').value = '';
  renderComments();
}

function escHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

// ===========================
// DOWNLOAD CV
// ===========================
function downloadCV(e) {
    e.preventDefault();
    window.location.href = "download cv.html";
}

// ===========================
// INIT
// ===========================
document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  initScrollAnim();
  renderComments();
  applyTranslations();
});
