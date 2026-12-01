/**
 * ═══════════════════════════════════════════
 * Damlam Çiçekçilik – app.js
 * Category filtering, store status,
 * WhatsApp order links, FAQ accordion, scroll effects
 * ═══════════════════════════════════════════
 */

; (function () {
  'use strict';

  /* ─────────────────────────────────────────
     ÜRÜN VERİSİ
  ───────────────────────────────────────── */
  const PRODUCTS = [
    {
      id: 1,
      name: 'Pembe Lilyum & Kasımpatı Buketi',
      category: 'romantik',
      image: 'images/pembe-lilyum-ve-kasimpati-buketi.jpg',
      description: 'Pembe oriental lilyumlar, beyaz ve pudra tonlarında kasımpatılar ile zarif güllerin gül kurusu ambalajla buluştuğu romantik buket.',
      careTip: 'Lilyum tomurcuklarının açması için oda sıcaklığında su kullanın. Çiçeklerin ömrünü uzatmak için polen keselerini nazikçe temizleyin; 7-10 gün tazeliğini korur.',
    },
    {
      id: 2,
      name: 'Büyülü Bahar Lilyum Buketi',
      category: 'isteme',
      image: 'images/beyaz-lilyum-lila-buketi.jpg',
      description: 'Mis kokulu beyaz lilyumlar, pudra güller, lila kasımpatılar ve okaliptüs yapraklarıyla hazırlanan hacimli ve gösterişli özel gün buketi.',
      careTip: 'Geniş ağızlı ve bol su alan bir vazo tercih edin. Sapları iki günde bir 1-2 cm çapraz keserek suyunu tazeleyin.',
    },
    {
      id: 3,
      name: 'Güneş Enerjisi Sarı Buket',
      category: 'dogumgunu',
      image: 'images/sari-gunes-enerjisi-buketi.jpg',
      description: 'Canlı sarı lilyumlar, sarı güller, ayçiçekleri ve aslanağzı çiçeklerinin kraft ve sarı ambalajla sunulduğu neşe dolu kutlama buketi.',
      careTip: 'Bol su tüketen bir bukettir, vazo suyunu günlük kontrol edin. Direkt öğle güneşinden ve ısı kaynaklarından uzak tutun.',
    },
    {
      id: 4,
      name: 'Peluş Ayıcıklı Kırmızı Gül Kutusu',
      category: 'romantik',
      image: 'images/pelus-ayicikli-kirmizi-gul-kutusu.jpg',
      description: 'Sevimli beyaz peluş ayıcık eşliğinde, kadife dokulu kırmızı güllerle hazırlanan kalp detaylı "Seni Seviyorum" özel tasarım kutu aranjmanı.',
      careTip: 'Güllerin içindeki çiçek süngerini kurumaya bırakmadan 2 günde bir azar azar su ekleyerek nemli tutun; yapraklara su değdirmeyin.',
    },
    {
      id: 5,
      name: 'İnci Detaylı Beyaz Gül Gelin El Buketi',
      category: 'isteme',
      image: 'images/incili-beyaz-gul-gelin-el-buketi.jpg',
      description: 'Saf beyaz güllerin zarif cipso çiçekleri ve inci şeritli beyaz tül ambalajla taçlandırıldığı; nikah, düğün ve özel çekimler için tasarlanan asil gelin el buketi.',
      careTip: 'Tören öncesine kadar saplarını az miktarda soğuk su dolu bir vazoda bekletin. Direkt güneşten ve sıcaktan uzak tutarak gün boyu taze kalmasını sağlayabilirsiniz.',
    },
    {
      id: 6,
      name: 'Gökyüzü Esintisi Lilyum Buketi',
      category: 'dogumgunu',
      image: 'images/beyaz-lilyum-ve-mavi-kasimpati-buketi.jpg',
      description: 'Bembeyaz oriental lilyumlar, bebe mavisi kasımpatılar ve cipsoların buz mavisi mat ambalajla buluştuğu ferah ve modern tasarım buket.',
      careTip: 'Geniş bir vazoda oda sıcaklığında su kullanın. Açan lilyumların polen keselerini nazikçe temizleyerek çiçek ömrünü uzatabilirsiniz.',
    },
    {
      id: 7,
      name: 'Doğal Hasır Sargılı Papatya Buketi',
      category: 'dogumgunu',
      image: 'images/hasir-sargili-beyaz-papatya-buketi.jpg',
      description: 'Bol beyaz biçme papatyalar ve cipso dokunuşlarının doğal jüt hasır ve kraft kağıtla sarıldığı samimi, sıcak ve neşeli buket.',
      careTip: 'Papatyalar suyu çok sever; vazo suyunu her gün kontrol edip tazeleyin ve sap uçlarını 1 cm çapraz kesin.',
    },
    {
      id: 8,
      name: 'Kraliçe Taçlı Kırmızı Gül Kutusu',
      category: 'romantik',
      image: 'images/kralice-tacli-kirmizi-gul-kutusu.jpg',
      description: 'Silindir krem kutuda yoğun kadife kırmızı güller, cipso çerçevesi ve üzerinde ışıltılı gümüş kraliçe tacı bulunan özel tasarım aranjman.',
      careTip: 'Kutu içerisindeki çiçek süngerine 2 günde bir yarım çay bardağı su ekleyerek nemli tutun; direkt güneş ışığından koruyun.',
    },
    {
      id: 9,
      name: 'Siyah Asalet Kırmızı Gül Buketi',
      category: 'romantik',
      image: 'images/siyah-ambalajli-cipsolu-kirmizi-gul-buketi.jpg',
      description: 'Onlarca kadife kırmızı gül ve aralara serpiştirilmiş beyaz cipsoların şık siyah mat ambalajla kontrast oluşturduğu göz alıcı buket.',
      careTip: 'Saplarını çapraz kesip bol soğuk su dolu vazoya yerleştirin. Suyunu her gün değiştirerek 7-10 gün taze tutabilirsiniz.',
    },
    {
      id: 10,
      name: 'Kalbimdeki Tek Kişi Gül Buketi',
      category: 'romantik',
      image: 'images/tek-beyaz-gullu-kirmizi-gul-buketi.jpg',
      description: 'Yoğun kırmızı güllerin tam kalbinde yer alan tek bir beyaz gül, cipso ve doğal jüt tül ambalajla "herkesin içinde tek sen" mesajı veren anlamlı buket.',
      careTip: 'Vazo suyuna çiçek besini ekleyin ve iki günde bir suyu yenileyerek sap uçlarından 1 cm kısaltın.',
    },
    {
      id: 11,
      name: 'Tutku Dolu Dev Kırmızı Gül Buketi',
      category: 'romantik',
      image: 'images/dev-siyah-ambalajli-kirmizi-gul-buketi.jpg',
      description: 'Sadece kıpkırmızı güllerin yoğun ve kubbe formunda bir araya getirildiği, siyah mat ambalajla tamamlanan gösterişli ve klasik aşk buketi.',
      careTip: 'Büyük hacimli bir buket olduğu için geniş ve derin bir vazoda bol suyla muhafaza edin; serin ortamda çok daha uzun süre dayanır.',
    },
    {
      id: 12,
      name: 'Zarif Pembe Lale Buketi',
      category: 'romantik',
      image: 'images/pembe-lale-buketi.jpg',
      description: 'Taze pembe lalelerin kendi canlı yeşil yaprakları, beyaz mat ambalaj ve pembe saten kurdeleyle sunulduğu naif ve modern buket.',
      careTip: 'Laleler vazoda uzamaya devam eder; az miktarda soğuk su kullanın ve direkt güneş ışığından uzak, serin bir yerde tutun.',
    },
    {
      id: 13,
      name: 'Saf Beyaz Orkide & Lale Buketi',
      category: 'isteme',
      image: 'images/beyaz-orkide-ve-kasimpati-buketi.jpg',
      description: 'Beyaz Phalaenopsis orkide dalları, beyaz laleler ve kasımpatıların katmanlı beyaz ambalajla buluştuğu lüks ve sofistike özel gün buketi.',
      careTip: 'Oda sıcaklığında dinlendirilmiş su kullanın. Klima ve kalorifer gibi doğrudan hava akımlarından uzak tutun.',
    },
    {
      id: 14,
      name: 'Kırmızı Kurdeleli Siyah Gül Buketi',
      category: 'romantik',
      image: 'images/kirmizi-kurdeleli-siyah-gul-buketi.jpg',
      description: 'Kusursuz formdaki kırmızı güllerin parlak siyah ambalaj ve uzun kırmızı saten kurdeleyle tamamlandığı modern ve şık hediye buketi.',
      careTip: 'Suyunu iki günde bir değiştirin ve su seviyesinin altında yaprak kalmamasına özen gösterin; 7-10 gün canlılığını korur.',
    },
    {
      id: 15,
      name: 'Gold Şeritli İhtişam Kırmızı Gül Buketi',
      category: 'romantik',
      image: 'images/gold-seritli-beyaz-ambalaj-kirmizi-gul-buketi.jpg',
      description: 'Onlarca kadife kırmızı gülün gold kenar şeritli şeffaf beyaz ambalaj ve kırmızı saten kurdeleyle buluştuğu göz kamaştırıcı lüks buket.',
      careTip: 'Büyük hacimli bir buket olduğu için geniş ve derin bir vazoda bol suyla muhafaza edin; suyunu iki günde bir tazeleyin.',
    },
    {
      id: 16,
      name: 'Kraliyet Serisi Kırmızı Gül Buketi',
      category: 'isteme',
      image: 'images/gold-detayli-dev-kirmizi-gul-buketi.jpg',
      description: 'Söz, nişan ve en özel kutlamalar için hazırlanan; altın çizgili zarif beyaz ambalaj içinde kubbe formunda dizilmiş yoğun kırmızı gül buketi.',
      careTip: 'Sap uçlarını çapraz kesip oda sıcaklığında su dolu vazoya yerleştirin; direkt güneş ışığı ve klimadan uzak tutun.',
    },
    {
      id: 17,
      name: 'Pudra Esintisi Gül & Hypericum Buketi',
      category: 'dogumgunu',
      image: 'images/cift-renkli-gul-ve-hypericum-buketi.jpg',
      description: 'Krem ve pembe geçişli özel ithal güller, canlı kırmızı hypericum meyveleri ve yeşilliklerin pudra pembesi mat ambalajla sunulduğu zarif buket.',
      careTip: 'Hypericum dalları suyu çok sever; vazo suyunu her iki günde bir yenileyerek 7-10 gün tazeliğini koruyabilirsiniz.',
    },
    {
      id: 18,
      name: 'Rustik Tül Sargılı Kırmızı Gül Buketi',
      category: 'romantik',
      image: 'images/hasir-tul-sargili-kirmizi-gul-buketi.jpg',
      description: 'Kıpkırmızı güllerin doğal krem rengi örgü tül ambalaj, beyaz cipsolar ve kırmızı kurdeleyle tamamlandığı sıcak ve romantik tasarım buket.',
      careTip: 'Su seviyesinin altında yaprak kalmamasına dikkat edin. Suyunu her gün değiştirerek güllerin ömrünü uzatabilirsiniz.',
    },
    {
      id: 19,
      name: 'Saf Aşk Beyaz Gül Buketi',
      category: 'isteme',
      image: 'images/cipsolu-beyaz-gul-buketi.jpg',
      description: 'Bembeyaz güllerin zarif cipso bulutu ve katmanlı beyaz mat ambalajla sarıldığı; isteme, söz ve nikah tebrikleri için kusursuz buket.',
      careTip: 'Serin bir ortamda muhafaza edin ve yapraklarına doğrudan su püskürtmeyin; 7-10 gün boyunca canlılığını korur.',
    },
    {
      id: 20,
      name: 'Gece Işıltısı Kırmızı Gül Buketi',
      category: 'romantik',
      image: 'images/desenli-siyah-ambalajli-kirmizi-gul-buketi.jpg',
      description: 'Kadife kırmızı güllerin mermer desenli şık siyah ambalaj ve kırmızı saten kurdeleyle buluştuğu modern, iddialı ve tutkulu buket.',
      careTip: 'Saplarını 1-2 cm çapraz kesip bol soğuk su dolu vazoya koyun; iki günde bir suyu tazeleyin.',
    },
    {
      id: 21,
      name: 'Gece & Gündüz Kontrast Gül Buketi',
      category: 'dogumgunu',
      image: 'images/siyah-ve-pastel-guller-kontrast-buket.jpg',
      description: 'Bir yarısı asil siyah güller ve siyah ambalajla, diğer yarısı pastel pembe-krem güller ve beyaz frezyalarla tasarlanan sıra dışı ve sanatsal buket.',
      careTip: 'Frezya ve güllerin tazeliği için vazo suyuna çiçek besini ekleyin; direkt güneşten uzak, serin bir köşede tutun.',
    },
    {
      id: 22,
      name: 'Çift Dallı Damarlı Mor Orkide',
      category: 'orkide',
      image: 'images/cift-dalli-cizgili-mor-orkide.jpg',
      description: 'Özel damar desenli çift dallı mor Phalaenopsis orkide; lila ambalaj ve saten fiyonk süslemesiyle göz alıcı bir tebrik ve özel gün hediyesi.',
      careTip: 'Haftada bir 2-3 buz küpüyle veya oda sıcaklığında az miktarda dinlendirilmiş suyla sulayın. Aydınlık ama direkt güneş almayan bir yerde tutun.',
    },
    {
      id: 23,
      name: 'Çift Dallı Asil Mavi Orkide',
      category: 'orkide',
      image: 'images/cift-dalli-mavi-orkide.jpg',
      description: 'Sıra dışı çivit mavisi tonlarıyla dikkat çeken çift dallı Phalaenopsis orkide; beyaz ambalaj ve mavi saten kurdelelerle şık bir hediye seçeneği.',
      careTip: 'Köklerinin hava alması için şeffaf saksısını kapalı kaba sıkıştırmayın. Haftada bir kez kökler griye döndüğünde sulama yapın.',
    },
    {
      id: 24,
      name: 'Cam Fanusta Tek Dallı Beyaz Orkide',
      category: 'orkide',
      image: 'images/cam-fanusta-tek-dalli-beyaz-orkide.jpg',
      description: 'Minimalist şeffaf cam fanus içerisinde tek dallı saf beyaz Phalaenopsis orkide; modern ofis masaları ve ev dekorasyonu için zarif bir dokunuş.',
      careTip: 'Cam fanus dibinde su birikmemesine özen gösterin; haftada bir kez az miktarda su vererek dolaylı gün ışığında muhafaza edin.',
    },
    {
      id: 25,
      name: 'Çift Dallı Klasik Beyaz Orkide',
      category: 'orkide',
      image: 'images/cift-dalli-beyaz-orkide.jpg',
      description: 'Bol tomurcuklu ve iri çiçekli çift dallı beyaz Phalaenopsis orkide; sadeliği ve zarafetiyle her özel ana yakışan zamansız bir klasik.',
      careTip: 'Yaprak göbeklerine su kaçırmadan haftada bir sulayın. Klima ve kalorifer gibi ani ısı değişimlerinden uzak tutun.',
    },
    {
      id: 26,
      name: 'Çift Katlı Kırmızı Gerbera Açılış Çelengi',
      category: 'acilis',
      image: 'images/cift-katli-kirmizi-gerbera-acilis-celengi.jpg',
      description: 'Taze kırmızı gerberalar ve kuşkonmaz yeşillikleriyle hazırlanan gösterişli çift katlı açılış ve düğün çelengi. Firma veya şahıs ismine özel şerit yazılır.',
      careTip: 'Açık alanda direkt öğle güneşinden koruyun; çiçeklerin canlı kalması için günde bir kez hafifçe su püskürtün.',
    },
    {
      id: 27,
      name: 'İki Katlı İhtişam Açılış & Düğün Çelengi',
      category: 'acilis',
      image: 'images/iki-katli-kirmizi-acilis-ve-dugun-celengi.jpg',
      description: 'Yoğun kırmızı gerbera dizilimi ve beyaz fırfırlı çerçevesiyle mekan açılışlarında ve törenlerde fark yaratan çift katlı ayaklı çelenk. Kuşak yazısı kişiye özel hazırlanır.',
      careTip: 'Rüzgar almayan düz bir zemine yerleştirin ve çiçek süngerinin kurumaması için günlük olarak su ile nemlendirin.',
    },
    {
      id: 28,
      name: 'Pudra Seramik Saksıda Çift Dallı Orkide',
      category: 'orkide',
      image: 'images/seramik-saksida-cift-dalli-pudra-orkide.jpg',
      description: 'Pastel pudra tonlarındaki mat seramik saksısıyla bütünleşen çift dallı açık pembe Phalaenopsis orkide; uzun ömürlü ve şık bir hediye.',
      careTip: 'Sulama yaparken iç saksıyı çıkarıp suyunu süzdürdükten sonra seramik saksıya geri yerleştirin; aylar boyunca çiçekli kalır.',
    },
    {
      id: 29,
      name: 'Kırmızı & Beyaz Çift Katlı Tören Çelengi',
      category: 'acilis',
      image: 'images/kirmizi-beyaz-gerbera-cift-katli-celenk.jpg',
      description: 'Kırmızı ve beyaz gerberaların harmonisi ve tropik yaprak detaylarıyla hazırlanan çift katlı özel çelenk. Kurdele yazısı isteğinize göre basılır.',
      careTip: 'Gölge ve serin bir noktada konumlandırın; gün içinde çiçek yapraklarına su spreyleyerek tazeliğini koruyabilirsiniz.',
    },
    {
      id: 30,
      name: 'Kırmızı Tül Detaylı Tek Katlı Açılış Çelengi',
      category: 'acilis',
      image: 'images/kirmizi-tullu-tek-katli-acilis-celengi.jpg',
      description: 'Yoğun kırmızı gerberalar, taze yeşillikler ve ayağını süsleyen zarif kırmızı tül fiyonk ile klasik tek katlı açılış çelengi. Firma adınız özel şeride yazılır.',
      careTip: 'Güneş altında bırakmamaya özen gösterin; günde bir kez çiçeklere su püskürterek canlı görünümünü sürdürün.',
    },
    {
      id: 31,
      name: 'Kırmızı Guzmanya Saksı Çiçeği',
      category: 'dogumgunu',
      image: 'images/kirmizi-guzmanya-saksi-cicegi.jpg',
      description: 'Canlı kırmızı tropik çiçeği ve parlak yeşil yapraklarıyla ev ve ofislere enerji katan, kırmızı dekoratif ambalajlı guzmanya bitkisi.',
      careTip: 'Toprağını hafif nemli tutun ve haftada bir yapraklarının ortasındaki huninin içine az miktarda dinlendirilmiş su ekleyin; yarı gölge ortamları sever.',
    },
    {
      id: 32,
      name: 'Tropik Esinti Kırmızı Guzmanya',
      category: 'dogumgunu',
      image: 'images/dekoratif-ambalajli-kirmizi-guzmanya.jpg',
      description: 'Gösterişli kırmızı çiçeği ve şık kırmızı saksı ambalajıyla yeni ev, terfi ve doğum günü kutlamaları için uzun ömürlü tropik salon bitkisi.',
      careTip: 'Aydınlık ama doğrudan yakıcı güneş almayan bir ortamda tutun; yaprak ortasındaki hazneye haftada bir dinlendirilmiş su ekleyin.',
    },
    {
      id: 33,
      name: 'Kırmızı Antoryum (Flamingo Çiçeği)',
      category: 'romantik',
      image: 'images/kirmizi-antoryum-saksi-cicegi.jpg',
      description: 'Kalp formundaki parlak kırmızı çiçekleri ve koyu yeşil yapraklarıyla aşkı ve zarafeti simgeleyen, kırmızı ambalajlı şık saksı çiçeği.',
      careTip: 'Toprağının üst yüzeyi kurudukça oda sıcaklığında su verin; nemli ortamları sever, yapraklarına ara sıra su püskürtebilirsiniz.',
    },
    {
      id: 34,
      name: 'Hoş Geldin Bebek Balonlu Mavi Orkide',
      category: 'orkide',
      image: 'images/balonlu-mavi-orkide-bebek-aranjmani.jpg',
      description: 'Çift dallı mavi Phalaenopsis orkide; bebek mavisi ve beyaz mini balonlar, "Hoş Geldin Bebeğim" kurdelesi ve nazar boncuklu not kartıyla hazırlanan neşeli tebrik aranjmanı.',
      careTip: 'Haftada bir 2-3 buz küpüyle veya az miktarda dinlendirilmiş suyla sulayın; dolaylı gün ışığı alan ferah bir odada muhafaza edin.',
    },
  ];

  /* ─────────────────────────────────────────
     DOM REFERANSLARI
  ───────────────────────────────────────── */
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  const navbar = $('#navbar');
  const mobileMenuToggle = $('#mobile-menu-toggle');
  const mobileMenu = $('#mobile-menu');
  const productsGrid = $('#products-grid');
  const productsPagination = $('#products-pagination');
  const faqAccordion = $('#faq-accordion');

  const ITEMS_PER_PAGE = 3;
  let currentFilter = 'all';
  let currentPage = 1;

  /* ─────────────────────────────────────────
     ÜRÜN KARTLARINI RENDER ET
  ───────────────────────────────────────── */
  function renderProducts(filter = 'all', page = 1, shouldScroll = false) {
    currentFilter = filter;
    const filtered = filter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);

    productsGrid.innerHTML = '';

    if (filtered.length === 0) {
      if (productsPagination) {
        productsPagination.innerHTML = '';
        productsPagination.classList.add('hidden');
        productsPagination.classList.remove('flex');
      }
      productsGrid.innerHTML = `
        <div class="col-span-full text-center py-12 px-4 bg-white/60 rounded-2xl border border-sage/10">
          <svg class="w-12 h-12 text-sage/40 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
          </svg>
          <p class="text-charcoal/70 font-medium mb-2">Bu kategoride şu anda listelenen hazır ürün bulunmuyor.</p>
          <p class="text-charcoal/50 text-sm mb-5">Özel sipariş ve stoktaki taze çeşitlerimiz için doğrudan WhatsApp üzerinden iletişime geçebilirsiniz.</p>
          <a href="https://wa.me/905050780924?text=${encodeURIComponent('Merhaba, özel tasarım veya farklı çiçek çeşitleriniz hakkında bilgi almak istiyorum.')}" target="_blank" rel="noopener" class="inline-flex items-center gap-2 bg-sage hover:bg-sage-dark text-white text-sm font-semibold py-2.5 px-5 rounded-full transition-all duration-300 shadow-sm">
            WhatsApp ile Özel Sipariş Ver
          </a>
        </div>
      `;
      return;
    }

    const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
    currentPage = Math.min(Math.max(1, page), totalPages);
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const paginatedItems = filtered.slice(startIndex, startIndex + ITEMS_PER_PAGE);

    paginatedItems.forEach((product) => {
      const card = document.createElement('div');
      card.className = `product-card group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col`;
      card.dataset.category = product.category;

      card.innerHTML = `
        <!-- Görsel -->
        <div class="relative overflow-hidden aspect-[4/5] bg-cream/30">
          <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105" loading="lazy">
          <div class="absolute top-3 left-3">
            <span class="bg-white/90 backdrop-blur-sm text-sage text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm">${getCategoryLabel(product.category)}</span>
          </div>
          <!-- WhatsApp'tan Sor -->
          <a href="https://wa.me/905050780924?text=${encodeURIComponent('Merhaba, "' + product.name + '" ürünü hakkında bilgi almak istiyorum.')}" target="_blank" rel="noopener" class="absolute top-3 right-3 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-[#25D366] hover:text-white text-sage shadow-sm" title="WhatsApp'tan Sor">
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm5.472 12.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/></svg>
          </a>
        </div>
        <!-- İçerik -->
        <div class="p-5 flex-1 flex flex-col justify-between">
          <div>
            <h3 class="font-serif text-lg font-semibold text-charcoal leading-tight mb-2">${product.name}</h3>
            <p class="text-charcoal/60 text-sm leading-relaxed mb-3">${product.description || ''}</p>
          </div>
          <div>
            <!-- Bakım İpucu -->
            <div class="care-tip inline-flex items-center gap-1.5 text-xs font-medium text-sage hover:text-sage-dark mb-4 cursor-help" tabindex="0">
              <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              <span>Bakım İpucu</span>
              <span class="tip-content">${product.careTip}</span>
            </div>
            <!-- Buton -->
            <a href="https://wa.me/905050780924?text=${encodeURIComponent('Merhaba, "' + product.name + '" ürününü sipariş etmek istiyorum.')}" target="_blank" rel="noopener" class="w-full bg-sage hover:bg-sage-dark text-white text-sm font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 hover:shadow-md">
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm5.472 12.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/></svg>
              WhatsApp'tan Sipariş Ver
            </a>
          </div>
        </div>
      `;

      productsGrid.appendChild(card);
    });

    renderPagination(filtered.length, totalPages);

    if (shouldScroll && productsGrid) {
      requestAnimationFrame(() => {
        const navHeight = navbar?.firstElementChild?.getBoundingClientRect().height || 80;
        const targetTop = productsGrid.getBoundingClientRect().top + window.scrollY - navHeight - 12;
        window.scrollTo({
          top: Math.max(0, targetTop),
          behavior: 'smooth',
        });
      });
    }
  }

  function getVisiblePageNumbers(current, total) {
    if (total <= 7) {
      return Array.from({ length: total }, (_, i) => i + 1);
    }

    const pages = [1];
    if (current > 3) pages.push('...');

    const start = Math.max(2, current - 1);
    const end = Math.min(total - 1, current + 1);
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (current < total - 2) pages.push('...');
    pages.push(total);
    return pages;
  }

  function renderPagination(totalItems, totalPages) {
    if (!productsPagination) return;

    if (totalPages <= 1) {
      productsPagination.innerHTML = '';
      productsPagination.classList.add('hidden');
      productsPagination.classList.remove('flex');
      return;
    }

    productsPagination.classList.remove('hidden');
    productsPagination.classList.add('flex');

    const startItem = (currentPage - 1) * ITEMS_PER_PAGE + 1;
    const endItem = Math.min(currentPage * ITEMS_PER_PAGE, totalItems);
    const pageNumbers = getVisiblePageNumbers(currentPage, totalPages);

    const pagesMarkup = pageNumbers
      .map((item) => {
        if (item === '...') {
          return '<span class="px-2 text-sm text-charcoal/40 select-none" aria-hidden="true">…</span>';
        }
        const isActive = item === currentPage;
        return `
          <button
            type="button"
            data-page="${item}"
            class="pagination-btn ${isActive ? 'active shadow-sm' : ''} min-w-[2.5rem] h-10 px-3 rounded-full text-sm font-medium transition-all duration-300 flex items-center justify-center"
            aria-label="Sayfa ${item}"
            ${isActive ? 'aria-current="page"' : ''}
          >
            ${item}
          </button>
        `;
      })
      .join('');

    productsPagination.innerHTML = `
      <nav aria-label="Ürün sayfalama" class="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          data-page="${currentPage - 1}"
          class="pagination-btn h-10 px-3.5 sm:px-4 rounded-full text-sm font-medium transition-all duration-300 inline-flex items-center gap-1.5"
          aria-label="Önceki sayfa"
          ${currentPage === 1 ? 'disabled' : ''}
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
          <span class="hidden sm:inline">Önceki</span>
        </button>

        ${pagesMarkup}

        <button
          type="button"
          data-page="${currentPage + 1}"
          class="pagination-btn h-10 px-3.5 sm:px-4 rounded-full text-sm font-medium transition-all duration-300 inline-flex items-center gap-1.5"
          aria-label="Sonraki sayfa"
          ${currentPage === totalPages ? 'disabled' : ''}
        >
          <span class="hidden sm:inline">Sonraki</span>
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </nav>
      <p class="text-xs sm:text-sm text-charcoal/50">${totalItems} üründen ${startItem}–${endItem} arası gösteriliyor</p>
    `;

    productsPagination.querySelectorAll('button[data-page]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.disabled) return;
        const targetPage = Number(btn.dataset.page);
        if (targetPage && targetPage !== currentPage) {
          renderProducts(currentFilter, targetPage, true);
        }
      });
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
      renderProducts(btn.dataset.filter, 1);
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
      renderProducts(cat, 1);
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
     KOLEKSİYON KARTLARI RASTGELE GÖRSEL
  ───────────────────────────────────────── */
  function getLastCategoryImages() {
    try {
      return JSON.parse(localStorage.getItem('damlam_category_images') || '{}');
    } catch (_) {
      return {};
    }
  }

  function saveLastCategoryImages(map) {
    try {
      localStorage.setItem('damlam_category_images', JSON.stringify(map));
    } catch (_) {
      // Depolama erişimi kısıtlıysa sessizce devam et
    }
  }

  function randomizeCategoryImages() {
    const lastImages = getLastCategoryImages();
    const nextImages = { ...lastImages };

    $$('.category-card[data-category]').forEach((card) => {
      const category = card.dataset.category;
      const img = card.querySelector('img');
      if (!category || !img) return;

      const candidates = [...new Set(
        PRODUCTS.filter((p) => p.category === category && p.image).map((p) => p.image)
      )];
      if (candidates.length === 0) return;

      const previous = lastImages[category];
      const pool = candidates.length > 1 && previous
        ? candidates.filter((src) => src !== previous)
        : candidates;

      const selected = pool[Math.floor(Math.random() * pool.length)];
      const tried = new Set([selected]);

      img.onerror = () => {
        const remaining = candidates.filter((src) => !tried.has(src));
        if (remaining.length === 0) {
          img.onerror = null;
          return;
        }
        const fallback = remaining[Math.floor(Math.random() * remaining.length)];
        tried.add(fallback);
        img.src = fallback;
        nextImages[category] = fallback;
        saveLastCategoryImages(nextImages);
      };

      img.src = selected;
      nextImages[category] = selected;
    });

    saveLastCategoryImages(nextImages);
  }

  /* ─────────────────────────────────────────
     INIT
  ───────────────────────────────────────── */
  function init() {
    randomizeCategoryImages();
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
