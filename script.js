// Dark Mode
const toggleBtn = document.getElementById('theme-toggle');
const body = document.body;

if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-mode');
    toggleBtn.textContent = '☀️';
}

toggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    if (body.classList.contains('dark-mode')) {
        toggleBtn.textContent = '☀️';
        localStorage.setItem('theme', 'dark');
    } else {
        toggleBtn.textContent = '🌙';
        localStorage.setItem('theme', 'light');
    }
});

// Menu Hamburger (Mobile)
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.textContent = isOpen ? '✕' : '☰';
    menuToggle.setAttribute('aria-expanded', isOpen);
});

// Tutup menu saat link diklik (mobile)
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.textContent = '☰';
        menuToggle.setAttribute('aria-expanded', 'false');
    });
});

// Filter Proyek
const filterButtons = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.card');

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;
        cards.forEach(card => {
            if (filter === 'all' || card.dataset.category === filter) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Modal Detail Proyek (dengan Esc & restore focus)
const modal = document.getElementById('project-modal');
const modalTitle = document.getElementById('modal-title');
const modalTech = document.getElementById('modal-tech');
const modalDesc = document.getElementById('modal-desc');
const closeModal = document.getElementById('close-modal');
let lastFocusedButton = null;

function openModal(card, triggerBtn) {
    lastFocusedButton = triggerBtn;
    modalTitle.textContent = card.dataset.title;
    modalTech.textContent = card.dataset.tech;
    modalDesc.textContent = card.dataset.desc;
    modal.classList.add('show');
    closeModal.focus();
}

function hideModal() {
    modal.classList.remove('show');
    if (lastFocusedButton) {
        lastFocusedButton.focus();
        lastFocusedButton = null;
    }
}

cards.forEach(card => {
    const detailBtn = card.querySelector('.detail-btn');
    detailBtn.addEventListener('click', () => openModal(card, detailBtn));
});

closeModal.addEventListener('click', hideModal);
modal.addEventListener('click', (e) => {
    if (e.target === modal) hideModal();
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('show')) {
        hideModal();
    }
});

// Form Kontak (Validasi & Notifikasi Lokal)
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nama = document.getElementById('nama').value.trim();
    const email = document.getElementById('email').value.trim();
    const pesan = document.getElementById('pesan').value.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!nama || !email || !pesan) {
        formStatus.textContent = 'Mohon lengkapi nama, email, dan pesan terlebih dahulu.';
        formStatus.className = 'form-status error';
        return;
    }

    if (!emailValid) {
        formStatus.textContent = 'Format email belum valid.';
        formStatus.className = 'form-status error';
        return;
    }

    formStatus.textContent = `Terima kasih, ${nama}! Pesan Anda sudah tercatat di tampilan lokal (belum terkirim ke server).`;
    formStatus.className = 'form-status success';
    contactForm.reset();
});

// Tombol Kembali ke Atas
const backToTopBtn = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});