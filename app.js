/**
 * ═══════════════════════════════════════════
 * Damlam Çiçekçilik – app.js
 * Category filtering, store status,
 * WhatsApp order links, FAQ accordion, scroll effects
 * ═══════════════════════════════════════════
 */

;(function () {
  'use strict';

  /* ─────────────────────────────────────────
     ÜRÜN VERİSİ
  ───────────────────────────────────────── */
  const PRODUCTS = [
    {
      id: 1,
      name: 'Kırmızı Gül Aşk Buketi',
      category: 'romantik',
      image: 'https://images.unsplash.com/photo-1490750967868-88aa4f44baee?w=600&q=80',
      description: 'Kadife kırmızı güllerden oluşan bu tutkulu buket, her yaprağıyla aşkınızı fısıldar. Zarif kraft ambalajıyla sevdiklerinizi büyüleyin.',
      careTip: 'Saplarını çapraz kesin, suyu her gün değiştirin. Direkt güneşten uzak tutun; 7-10 gün boyunca canlılığını korur.',
    },
    {
      id: 2,
      name: 'Bahar Esintisi Buketi',
      category: 'dogumgunu',
      image: 'https://images.unsplash.com/photo-1467839060708-7d12adf39e72?w=600&q=80',
      description: 'Pembe şakayık, beyaz papatya ve lavanta dallarının neşeli buluşması. Doğum günlerine renk katan, gülümseten bir buket.',
      careTip: 'Ilık suyla dolu vazo tercih edin. Yaprakları su seviyesinin altında bırakmayın. 5-8 gün tazeliğini korur.',
    },
    {
      id: 3,
      name: 'Beyaz Orkide Aranjmanı',
      category: 'orkide',
      image: 'https://images.unsplash.com/photo-1566873535350-a3f5c5d1efa4?w=600&q=80',
      description: 'Tek dallı beyaz Phalaenopsis orkide, seramik saksısıyla zarif ve uzun ömürlü bir hediye. Ofis ve ev dekorasyonu için ideal.',
      careTip: 'Haftada bir buz küpüyle sulayın. Dolaylı ışıkta tutun; çiçekleri aylar boyunca açık kalır.',
    },
    {
      id: 4,
      name: 'Söz & Nişan Aranjmanı',
      category: 'isteme',
      image: 'https://images.unsplash.com/photo-1522512115668-c09775d6f424?w=600&q=80',
      description: 'Pudra pembesi güller, beyaz lisyantuslar ve gümüş yapraklarla süslenmiş özel gün aranjmanı. Söz ve nişan masanızın yıldızı.',
      careTip: 'Serin ortamda saklayın, direkt klimaya maruz bırakmayın. Su seviyesini günlük kontrol edin.',
    },
    {
      id: 5,
      name: 'Görkemli Açılış Çelengi',
      category: 'acilis',
      image: 'https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=600&q=80',
      description: 'Kırmızı ve beyaz karanfiller, büyük boy lilyumlar ve yeşilliklerle hazırlanan dikkat çekici açılış çelengi. Kurdelesi firmaya özel yazılır.',
      careTip: 'Gölge ve serin bir alana yerleştirin. Günde bir kez tüm çiçekleri su ile spreyleyin.',
    },
    {
      id: 6,
      name: 'Pastel Rüya Buketi',
      category: 'romantik',
      image: 'https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=600&q=80',
      description: 'Şeftali tonlarında güller, krem rengi lisyantuslar ve okaliptüs dallarıyla hazırlanan romantik ve modern buket.',
      careTip: 'Her iki günde bir sapların ucundan 1 cm kesin. Çiçek besini ekleyerek ömrünü 10 güne uzatabilirsiniz.',
    },
    {
      id: 7,
      name: 'Rengarenk Kutlama Sepeti',
      category: 'dogumgunu',
      image: 'https://images.unsplash.com/photo-1562690868-60bbe7293e94?w=600&q=80',
      description: 'Sarı gerbera, turuncu güller ve mor kır çiçekleriyle hazırlanan hasır sepet aranjman. Her kutlamaya neşe katar.',
      careTip: 'Sepetteki süngeri nemli tutun. Günde bir kez su ekleyin. Direkt ısı kaynağından uzak tutun.',
    },
    {
      id: 8,
      name: 'Çift Dallı Mor Orkide',
      category: 'orkide',
      image: 'https://images.unsplash.com/photo-1610397648930-477b8c7f0943?w=600&q=80',
      description: 'Lüks seramik saksıda çift dallı mor orkide. Sofistike duruşuyla hem ev hem ofis ortamlarında zarif bir dokunuş.',
      careTip: 'Haftalık 2-3 buz küpüyle sulama yeterli. Parlak ama dolaylı ışık alan bir köşeye koyun.',
    },
  ];

  /* ─────────────────────────────────────────
     DOM REFERANSLARI
  ───────────────────────────────────────── */
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  const navbar            = $('#navbar');
  const mobileMenuToggle  = $('#mobile-menu-toggle');
  const mobileMenu        = $('#mobile-menu');
  const productsGrid      = $('#products-grid');
  const faqAccordion      = $('#faq-accordion');

  /* ─────────────────────────────────────────
     ÜRÜN KARTLARINI RENDER ET
  ───────────────────────────────────────── */
  function renderProducts(filter = 'all') {
    const filtered = filter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);

    productsGrid.innerHTML = '';

    filtered.forEach((product) => {
      const card = document.createElement('div');
      card.className = `product-card group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500`;
      card.dataset.category = product.category;

      card.innerHTML = `
        <!-- Görsel -->
        <div class="relative overflow-hidden">
          <img src="${product.image}" alt="${product.name}" class="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy">
          <div class="absolute top-3 left-3">
            <span class="bg-white/90 backdrop-blur-sm text-sage text-xs font-semibold px-3 py-1.5 rounded-full">${getCategoryLabel(product.category)}</span>
          </div>
          <!-- WhatsApp'tan Sor -->
          <a href="https://wa.me/905050780924?text=${encodeURIComponent('Merhaba, "' + product.name + '" ürünü hakkında bilgi almak istiyorum.')}" target="_blank" rel="noopener" class="absolute top-3 right-3 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-[#25D366] hover:text-white text-sage" title="WhatsApp'tan Sor">
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm5.472 12.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/></svg>
          </a>
        </div>
        <!-- İçerik -->
        <div class="p-5">
          <h3 class="font-serif text-lg font-semibold text-charcoal leading-tight mb-2">${product.name}</h3>
          <p class="text-charcoal/50 text-sm leading-relaxed mb-3">${product.description}</p>
          <!-- Bakım İpucu -->
          <div class="care-tip inline-flex items-center gap-1 text-xs text-sage/70 mb-4 cursor-help" tabindex="0">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            Bakım İpucu
            <span class="tip-content">${product.careTip}</span>
          </div>
          <!-- Buton -->
          <a href="https://wa.me/905050780924?text=${encodeURIComponent('Merhaba, "' + product.name + '" ürününü sipariş etmek istiyorum.')}" target="_blank" rel="noopener" class="w-full bg-sage hover:bg-sage-dark text-white text-sm font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 hover:shadow-md">
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm5.472 12.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/></svg>
            WhatsApp'tan Sipariş Ver
          </a>
        </div>
      `;

      productsGrid.appendChild(card);
    });
  }

  function getCategoryLabel(cat) {
    const map = {
      romantik: 'Romantik',
      dogumgunu: 'Doğum Günü',
      orkide: 'Orkide & Saksı',
      isteme: 'İsteme & Söz',
      acilis: 'Açılış & Çelenk',
    };
    return map[cat] || cat;
  }

  /* ─────────────────────────────────────────
     KATEGORİ FİLTRELEME
  ───────────────────────────────────────── */
  // Filter buttons (product section)
  $$('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderProducts(btn.dataset.filter);
    });
  });

  // Category cards (categories section)
  $$('.category-card').forEach((card) => {
    card.addEventListener('click', () => {
      const cat = card.dataset.category;
      // Update active state
      $$('.category-card').forEach((c) => c.classList.remove('active'));
      card.classList.add('active');
      // Also update filter buttons
      $$('.filter-btn').forEach((b) => {
        b.classList.remove('active');
        if (b.dataset.filter === cat) b.classList.add('active');
      });
      // Render filtered products
      renderProducts(cat);
      // Scroll to products
      document.getElementById('urunler')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* ─────────────────────────────────────────
     MAĞAZA AÇIK / KAPALI DURUMU
  ───────────────────────────────────────── */
  function updateStoreStatus() {
    const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Istanbul' }));
    const day = now.getDay(); // 0=Sun, 1=Mon...
    const hour = now.getHours();
    const minute = now.getMinutes();
    const time = hour * 60 + minute; // minutes since midnight

    let isOpen = false;
    if (day === 0) {
      // Pazar: 09:00 – 18:00
      isOpen = time >= 540 && time < 1080;
    } else {
      // Pzt-Cmt: 08:00 – 20:00
      isOpen = time >= 480 && time < 1200;
    }

    const dotColor = isOpen ? 'bg-green-400' : 'bg-red-400';
    const bgClass = isOpen ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50';
    const statusText = isOpen ? 'Şu An Açık' : 'Şu An Kapalı';
    const textColor = isOpen ? 'text-green-700' : 'text-red-600';

    // Navbar status
    const dotNav = $('#status-dot-nav');
    const textNav = $('#status-text-nav');
    const statusNav = $('#store-status-nav');
    if (dotNav && textNav && statusNav) {
      dotNav.className = `w-2 h-2 rounded-full ${dotColor} ${isOpen ? 'animate-pulse' : ''}`;
      textNav.textContent = statusText;
      textNav.className = `text-sm font-medium ${textColor}`;
      statusNav.className = `hidden lg:flex items-center gap-2 text-sm px-3 py-1.5 rounded-full border ${bgClass}`;
    }

    // Announcement bar
    const barDot = $('#store-status-bar .w-2');
    const barText = $('#status-text-bar');
    if (barDot) barDot.className = `w-2 h-2 rounded-full ${isOpen ? 'bg-green-300 animate-pulse' : 'bg-red-300'}`;
    if (barText) barText.textContent = statusText;

    // Mobile
    const dotMobile = $('#status-dot-mobile');
    const textMobile = $('#status-text-mobile');
    if (dotMobile) dotMobile.className = `w-2 h-2 rounded-full ${dotColor} ${isOpen ? 'animate-pulse' : ''}`;
    if (textMobile) {
      textMobile.textContent = statusText;
      textMobile.className = `text-sm font-medium ${textColor}`;
    }
  }

  /* ─────────────────────────────────────────
     MOBİL MENÜ
  ───────────────────────────────────────── */
  mobileMenuToggle.addEventListener('click', () => {
    const isOpen = !mobileMenu.classList.contains('hidden');
    if (isOpen) {
      mobileMenu.classList.add('hidden');
    } else {
      mobileMenu.classList.remove('hidden');
    }
  });

  // Close mobile menu on nav link click
  $$('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
    });
  });

  /* ─────────────────────────────────────────
     NAVBAR SCROLL SHADOW
  ───────────────────────────────────────── */
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    if (scrollTop > 10) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScroll = scrollTop;
  }, { passive: true });

  /* ─────────────────────────────────────────
     FAQ AKORDEON
  ───────────────────────────────────────── */
  $$('.faq-toggle').forEach((toggle) => {
    toggle.addEventListener('click', () => {
      const content = toggle.nextElementSibling;
      const isExpanded = toggle.getAttribute('aria-expanded') === 'true';

      // Close all others
      $$('.faq-toggle').forEach((t) => {
        t.setAttribute('aria-expanded', 'false');
        t.nextElementSibling.classList.remove('open');
        t.nextElementSibling.classList.add('hidden');
      });

      if (!isExpanded) {
        toggle.setAttribute('aria-expanded', 'true');
        content.classList.remove('hidden');
        content.classList.add('open');
      }
    });
  });

  /* ─────────────────────────────────────────
     INTERSECTION OBSERVER – Scroll Reveal
  ───────────────────────────────────────── */
  function initScrollReveal() {
    const revealElements = $$('.step-card, .testimonial-card, .faq-item, #hakkimizda .grid > div');
    revealElements.forEach((el) => el.classList.add('reveal'));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    revealElements.forEach((el) => observer.observe(el));
  }

  /* ─────────────────────────────────────────
     INIT
  ───────────────────────────────────────── */
  function init() {
    renderProducts('all');
    updateStoreStatus();
    initScrollReveal();

    // Update store status every minute
    setInterval(updateStoreStatus, 60000);
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
