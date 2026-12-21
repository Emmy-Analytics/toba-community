/* TOBA COMMUNITY - premium editorial content & interactions (bilingual via i18n.js)
 Preserved: events filtering, merchandise filtering + demo cart, partnership form,
 toasts, gallery API glue, language re-render, reveal system.
 Added: editorial page compositions, parallax engine, croc-eye interaction. */
const ASSET = 'assets/';
/* Local, curated cinematic basketball photography (assets/img, Unsplash license).
 Replacing remote hotlinks keeps pages fast and stable. */
const IMG = 'assets/img/web/';
const photos = {
 /* real TOBA documentation (web-optimized derivatives in assets/img/web; originals untouched) */
 court: 'assets/img/court-wide.jpg',
 women: IMG + 'toba-052.jpg', /* Tobaladies game */
 women2: IMG + 'toba-053.jpg', /* Tobaladies session */
 women3: IMG + 'toba-017.jpg', /* Biru vs Pink game */
 men: IMG + 'toba-019.jpg', /* GameTime action */
 men2: IMG + 'toba-023.jpg', /* Pink vs Merah */
 team: IMG + 'toba-045.jpg', /* Misc group */
 ball: 'assets/img/ball-close.jpg',
 arena: IMG + 'toba-015.jpg', /* @abandmotret wide shot */
 hoop: IMG + 'toba-047.jpg', /* SHOWTIME moment */
 floor: 'assets/img/court-floor.jpg',
 training: IMG + 'toba-008.jpg', /* @abandmotret practice */
 founder: IMG + 'founder-cut.png',
 deli: IMG + 'toba-060.jpg', /* deli-hero portrait */
 game2: IMG + 'toba-026.jpg', /* Pink vs Hitam */
 ladies3: IMG + 'toba-056.jpg' /* Tobaladies Game 05 */
};
/* PROMPT 4-8: kategori & komunitas event sesuai data terverifikasi.
   - Fun Game: Kamis = Tobadeli, Minggu = Tobaladies
   - Workshop: COMING SOON, tanpa jadwal/detal tidak terkonfirmasi
   - Tournament PIVOT: 16 Jan 2027, Tobaladies */
const events = [
 /* PROMPT 31: event statis diberi eventId stabil - kartu membuka detail
    berdasarkan event_id, bukan posisi array (posisi berubah saat data
    Sheets tiba dan mengganti isi array). ID ini tidak bentrok dengan
    EVENT-00x dari Sheets. */
 { eventId: 'FG-DELI', date: 'KAM', month: 'weekly', year: '', title: 'Fun Game Tobadeli', type: 'Fun Game', community: 'Tobadeli', place: 'Brickhouse The East, Duren Sawit - Jakarta Timur', time: 'Every Thursday', img: photos.men, memberOnly: true, fee: 40000 },
 { eventId: 'FG-LADIES', date: 'MIN', month: 'weekly', year: '', title: 'Fun Game Tobaladies', type: 'Fun Game', community: 'Tobaladies', place: 'Brickhouse The East, Duren Sawit - Jakarta Timur', time: 'Every Sunday', img: photos.women, memberOnly: true, fee: 30000 },
 { eventId: 'PIVOT-2027', date: '16', month: 'JAN', year: '2027', title: 'PIVOT', type: 'Tournament', community: 'Tobaladies', place: 'tbc', time: 'tbc', img: photos.court, soon: false, fee: 100000 },
 { eventId: 'WORKSHOP', date: '', month: 'soon', year: '', title: 'Workshop', type: 'Workshop', community: 'All Community', place: 'tbc', time: 'tbc', img: photos.ball, comingSoon: true, fee: null }
];

const products = [
  {
    name: 'Tobaladies Jersey',
    price: 299000,
    cat: 'Jersey',
    tone: 'pink',
    img: 'https://p16-oec-general-useast5.ttcdn-us.com/tos-useast5-i-omjb5zjo8w-tx/250844b447424e5fa5a23c23d73b64bf~tplv-fhlh96nyum-resize-webp%3A674%3A680.webp?dr=12190&from=2378011839&idc=useast5&ps=933b5bde&shcp=e1be8f53&shp=8dbd94bf&t=555f072d'
  },
  {
    name: 'Tobadeli Jersey',
    price: 299000,
    cat: 'Jersey',
    tone: 'orange',
    img: 'https://images.teamswear.com/products/72652-01-195474.jpg'
  },
  {
    name: 'TOBA Community Tee',
    price: 179000,
    cat: 'T-Shirt',
    tone: 'neutral',
    img: 'https://www.gettyimages.com/'
  },
  {
    name: 'Tobaladies Tote Bag',
    price: 85000,
    cat: 'Accessories',
    tone: 'pink',
    img: 'https://p.globalsources.com/IMAGES/PDT/B6070689588/Cotton-Shopping-Bags.jpg'
  },
  {
    name: 'TOBA Cap',
    price: 129000,
    cat: 'Accessories',
    tone: 'neutral',
    img: 'https://images.puma.com/image/upload/f_auto%2Cq_auto%2Cb_rgb%3Afafafa%2Cw_2000%2Ch_2000/global/026620/01/fnd/JPN/fmt/png/%E3%83%A6%E3%83%8B%E3%82%BB%E3%83%83%E3%82%AF%E3%82%B9-%E3%83%90%E3%82%B9%E3%82%B1%E3%83%83%E3%83%88%E3%83%9C%E3%83%BC%E3%83%AB-%E3%83%97%E3%83%AD-BB%E3%82%AD%E3%83%A3%E3%83%83%E3%83%97'
  },
  {
    name: 'Court Crew Hoodie',
    price: 249000,
    cat: 'Limited Edition',
    tone: 'neutral',
    img: 'https://limalemon.com.co/cdn/shop/files/ChatGPT_Image_20_may_2025_20_59_04.png?v=1768162118&width=1200'
  },
  {
    name: 'Croc Keychain',
    price: 49000,
    cat: 'Accessories',
    tone: 'pink',
    img: 'https://i.etsystatic.com/63104490/r/il/6fb354/7635301856/il_fullxfull.7635301856_200h.jpg'
  },
  {
    name: 'TOBA Water Bottle',
    price: 99000,
    cat: 'Accessories',
    tone: 'orange',
    img: 'https://www.giftcampaign.co.uk/img/products/800px_30839_10_000.jpg'
  }
];

const money = n => 'Rp ' + Number(n || 0).toLocaleString('id-ID');

/* =====================================================================
   MERCHANDISE - KATALOG DINAMIS DARI GOOGLE SHEETS (tab "Merchandise")
   Kolom aktual sheet (header persis, tidak diubah):
   A product_id | B product_name | C category | D price | E image_url
   F description | G product_tone | H is_active | I sort_order
   - Hanya produk is_active yang tampil & masuk cart.
   - Urutan mengikuti sort_order (ascending).
   - image_url: URL langsung ATAU nama file lokal di assets/img.
   - Kategori dinormalisasi (kapitalisasi bebas) ke filter yang ada.
   - Jika API gagal: pesan error + tombol coba lagi (TANPA data statis lama).
   ===================================================================== */
/* FIX ReferenceError: EVENTS_API_URL dideklarasikan di bagian atas file
   (sebelum semua pemakainya, termasuk MERCH_API_URL) - sebelumnya const ini
   ada di baris ~813 sehingga baris 115 mengaksesnya dalam temporal dead
   zone ("Cannot access 'EVENTS_API_URL' before initialization").
   Endpoint tetap sama, tidak diubah. */
const EVENTS_API_URL = 'https://script.google.com/macros/s/AKfycbxgx0kHXRa7uR3PuADKiEgvs_sLHp0U9UbxHsxkPwWl9kjlCZnQWa6iZBa1NW9tjrcLvg/exec';
const MERCH_API_URL = EVENTS_API_URL; /* deployment Apps Script yang sama */
let merchApiState = 'idle'; /* idle | loading | ok | error */
let merchProducts = []; /* hasil mapping dari Sheets */

/* normalisasi kategori Sheets -> label filter yang sudah ada */
function merchCategory(raw){
  const c = String(raw || '').trim().toLowerCase();
  if (!c) return 'Aksesoris';
  if (c.includes('jersey')) return 'Jersey';
  if (c.includes('t-shirt') || c.includes('tshirt') || c.includes('t shirt') || c.includes('shirt') || c.includes('tee') || c.includes('kaos')) return 'T-Shirt';
  if (c.includes('aksesoris') || c.includes('accessor') || c.includes('aksesori')) return 'Aksesoris';
  if (c.includes('limited')) return 'Limited Edition';
  return String(raw).trim().replace(/\b\w/g, ch => ch.toUpperCase());
}
/* is_active bisa "TRUE"/"true"/"1"/"ya" - kosong TIDAK otomatis aktif
   kecuali pola datanya memang kosong utk semua (ditangani pemakai). */

function merchIsActive(v) {
  if (typeof v === 'boolean') return v;

  const s = String(v ?? '').trim().toLowerCase();

  if (s === '') return true;

  return ['true', '1', 'ya', 'yes', 'active', 'aktif', 'tampilkan'].includes(s);
}

/* tone produk untuk kelas warna card yang sudah ada (pink/orange/neutral) */

function merchTone(raw) {
  const s = String(raw || '').trim().toLowerCase();

  if (s.includes('pink')) return 'pink';
  if (s.includes('orange') || s.includes('oranye')) return 'orange';
  if (s.includes('green') || s.includes('hijau')) return 'green';

  return 'neutral';
}

/* image_url -> siap pakai: URL langsung, id Drive, atau nama file lokal */
function merchImage(raw){
  const s = String(raw || '').trim();
  if (!s) return '';
  if (/^(https?:|data:)/i.test(s)) return driveImageUrl(s, 800) || s;
  /* nama file lokal: petakan ke assets/img (spasi tetap dipertahankan) */
  return 'assets/img/' + s.replace(/^\.?\//, '');
}


function mapMerchRow(raw) {
  const toArray = value => {
    if (Array.isArray(value)) return value;
    if (!value) return [];

    if (typeof value === 'string') {
      try {
        const parsed = JSON.parse(value);
        if (Array.isArray(parsed)) return parsed;
      } catch (_) {}

      return value.split(',').map(x => x.trim()).filter(Boolean);
    }

    return [];
  };

  const mainImage = merchImage(
    raw.image_url || raw.imageurl || raw.img || ''
  );

  const extraImages = toArray(raw.images)
    .map(item => {
      const url = typeof item === 'string'
        ? item
        : item.image_url || item.imageUrl || item.url || '';

      return merchImage(url);
    })
    .filter(Boolean);

  const images = [...new Set(
    [mainImage, ...extraImages].filter(Boolean)
  )];


  const splitVariantValues = value => {
    if (Array.isArray(value)) return value;
    return String(value || "")
      .split(/[,;\n]/)
      .map(item => item.trim())
      .filter(Boolean);
  };

  const variants = toArray(raw.variants).flatMap(v => {
    const model = String(v.model || "").trim();
    const color = String(v.color || "").trim();
    const price = v.price === "" || v.price == null
      ? null
      : Number(v.price);

    const imageUrl = merchImage(
      v.imageUrl || v.image_url || ""
    );

    const variantSizes = splitVariantValues(v.size);

    // Satu baris Admin dapat berisi beberapa ukuran.
    return (variantSizes.length ? variantSizes : [""]).map(size => ({
      model,
      color,
      size,
      price: Number.isFinite(price) ? price : null,
      imageUrl,
      displayOrder: Number(
        v.displayOrder || v.display_order || 0
      )
    }));
  });

      const models = [
        ...new Set(variants.map(v => v.model).filter(Boolean))
      ];

      const colors = [
        ...new Set([
          ...toArray(raw.colors).map(x =>
            typeof x === "string" ? x.trim() : String(x.color || "").trim()
          ),
          ...variants.map(v => v.color)
        ].filter(Boolean))
      ];

      const sizes = [
        ...new Set([
          ...toArray(raw.sizes).flatMap(splitVariantValues),
          ...variants.map(v => v.size)
        ].filter(Boolean))
      ];


  return {
    id: String(
      raw.product_id || raw.productid || raw.productId || ''
    ).trim(),

    name: String(
      raw.product_name || raw.productname || raw.name || ''
    ).trim(),

    cat: merchCategory(raw.category || raw.cat),

    price: Number(
      String(raw.price ?? '').replace(/[^0-9]/g, '')
    ) || 0,

    img: mainImage,
    images,
    desc: String(raw.description || raw.desc || '').trim(),

    variants,
    models,
    colors,
    sizes,

    tone: merchTone(
      raw.productTone ||
      raw.product_tone ||
      raw.producttone ||
      raw.tone
    ),

    availabilityStatus: String(
      raw.availabilityStatus ||
      raw.availability_status ||
      "available"
    ).trim().toLowerCase(),

    active: (
      raw.is_active !== undefined
        ? merchIsActive(raw.is_active)
        : raw.isactive !== undefined
          ? merchIsActive(raw.isactive)
          : raw.isActive !== undefined
            ? raw.isActive === true
            : true
    ),

    order: Number(
      raw.sort_order ?? raw.sortorder ?? raw.sortOrder ?? 0
    ) || 0
  };
}


function renderMerchGrid(){
  const grid = document.getElementById('productGrid');
  if (!grid) return;
  const active = merchProducts.filter(p => p.active)
    .sort((a, b) => a.order - b.order);
  /* FIX: respons API sukses tapi KOSONG (tab Merchandise belum diisi / semua
     is_active = FALSE) sebelumnya membuat grid BLANK tanpa pesan apa pun. */
  grid.innerHTML = active.length
    ? active.map(productCardShop).join('')
    : '<p class="merch-status">' + (currentLang === 'id'
      ? 'Belum ada produk yang ditampilkan di katalog. Nantikan koleksi TOBA!'      : 'No products in the catalog yet. Stay tuned for TOBA releases!') + '</p>';
  /* sinkronkan cart: produk non-aktif / hilang dibuang dari tas */
  cart = cart.filter(l => { const p = products.find(x => x.name === l.p.name); return p && p.active; });
  renderCartUI();
}




function openMerchProductDetail(index) {
  const p = products[Number(index)];
  if (!p) return;

  const isPurchasable =
    !p.availabilityStatus ||
    p.availabilityStatus === "available";

  const availabilityLabel = {
    sold_out: "Sold Out",
    coming_soon: "Coming Soon"
  }[p.availabilityStatus] || "Tambah ke Keranjang";

  const variants = Array.isArray(p.variants) ? p.variants : [];
  const models = [...new Set(variants.map(v => v.model).filter(Boolean))];
  const description = String(p.desc || "").trim();



  const renderProductDescription = value => {
    const source = String(value || '').trim();
    if (!source) return '';

    const escapeText = text => String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

    // Deskripsi HTML dari editor baru.
    if (/<\/?[a-z][\s\S]*>/i.test(source)) {
      const parsed = new DOMParser().parseFromString(
        source,
        'text/html'
      );

      const allowedTags = new Set([
        'P', 'DIV', 'BR',
        'B', 'STRONG',
        'I', 'EM', 'U',
        'UL', 'OL', 'LI',
        'H3', 'H4',
        'BLOCKQUOTE'
      ]);

      const cleanNode = node => {
        if (node.nodeType === Node.TEXT_NODE) {
          return document.createTextNode(node.textContent);
        }

        if (node.nodeType !== Node.ELEMENT_NODE) {
          return document.createDocumentFragment();
        }

        const tag = node.tagName;

        // Tag yang tidak diizinkan dibuang,
        // tetapi teks di dalamnya tetap dipertahankan.
        if (!allowedTags.has(tag)) {
          const fragment = document.createDocumentFragment();

          [...node.childNodes].forEach(child => {
            fragment.appendChild(cleanNode(child));
          });

          return fragment;
        }

        const cleanElement = document.createElement(
          tag.toLowerCase()
        );

        // Tidak menyalin atribut, style, onclick, atau URL.
        [...node.childNodes].forEach(child => {
          cleanElement.appendChild(cleanNode(child));
        });

        return cleanElement;
      };

      const safeContainer = document.createElement('div');

      [...parsed.body.childNodes].forEach(node => {
        safeContainer.appendChild(cleanNode(node));
      });

      return safeContainer.innerHTML;
    }

    // Kompatibilitas dengan deskripsi teks produk lama.
    const lines = source
      .replace(/\r\n?/g, '\n')
      .split('\n');

    let html = '';
    let paragraph = [];
    let list = [];

    const flushParagraph = () => {
      if (!paragraph.length) return;

      html += `<p>${paragraph.map(escapeText).join('<br>')}</p>`;
      paragraph = [];
    };

    const flushList = () => {
      if (!list.length) return;

      html += '<ul class="merch-feature-list">';

      list.forEach(item => {
        html += `
          <li>
            <span class="feature-check" aria-hidden="true">?</span>
            <span>${escapeText(item)}</span>
          </li>
        `;
      });

      html += '</ul>';
      list = [];
    };

    lines.forEach(line => {
      const trimmed = line.trim();

      if (!trimmed) {
        flushParagraph();
        flushList();
        return;
      }

      const isFeature =
        /^[????]\s*/u.test(trimmed) ||
        /\s*[????]$/u.test(trimmed);

      if (isFeature) {
        flushParagraph();

        list.push(
          trimmed
            .replace(/^[????]\s*/u, '')
            .replace(/\s*[????]$/u, '')
            .trim()
        );

        return;
      }

      flushList();
      paragraph.push(trimmed);
    });

    flushParagraph();
    flushList();

    return html;
  };



  const images = p.images && p.images.length
    ? p.images
    : (p.img ? [p.img] : []);

  const escapeHtml = value => String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

  let modal = document.getElementById("merchProductDetail");

  if (!modal) {
    modal = document.createElement("div");
    modal.id = "merchProductDetail";
    modal.className = "merch-detail-overlay";
    modal.innerHTML = `
      <div class="merch-detail-panel"
           role="dialog"
           aria-modal="true"
           aria-label="Detail produk">
      </div>
    `;
    document.body.appendChild(modal);
  }

  const panel = modal.querySelector(".merch-detail-panel");
  panel.dataset.tone = p.tone || 'neutral';

  panel.innerHTML = `
    <button type="button" class="merch-detail-close"
      aria-label="Tutup">&times;</button>

    <div class="merch-detail-gallery">
      <div class="merch-detail-main-wrap">
        <img class="merch-detail-main-image"
          src="${escapeHtml(images[0] || p.img || "")}"
          alt="${escapeHtml(p.name)}"
          onerror="this.dataset.failed='true'">
      </div>

      ${images.length > 1 ? `
        <div class="merch-detail-thumbnails">
          ${images.map((src, i) => `
            <button type="button"
              data-detail-image="${i}"
              class="${i === 0 ? "active" : ""}">
              <img src="${escapeHtml(src)}"
                alt="${escapeHtml(p.name)} ${i + 1}"
                loading="lazy">
            </button>
          `).join("")}
        </div>
      ` : ""}
    </div>

    <div class="merch-detail-info">
      <h2>${escapeHtml(p.name)}</h2>
      <p class="merch-detail-price" id="merchDetailPrice">
        ${money(p.price)}
      </p>

      <section class="merch-detail-description">
        <h3>Tentang produk</h3>
        <div id="merchDetailDescription"
          class="is-collapsed">
          ${renderProductDescription(description)}
        </div>

        ${description.length > 120 ? `
          <button type="button"
            class="merch-description-toggle"
            id="merchDescriptionToggle"
            aria-expanded="false">
            Baca selengkapnya +
          </button>
        ` : ""}
      </section>

      ${models.length ? `
        <div class="merch-detail-option">
          <label for="detailModel">Model</label>
          <select id="detailModel">
            <option value="">Pilih model</option>
            ${models.map(model => `
              <option value="${escapeHtml(model)}">${escapeHtml(model)}</option>
            `).join("")}
          </select>
        </div>
      ` : ""}

      <div class="merch-detail-option" id="detailColorWrap" hidden>
        <label for="detailColor">Warna</label>
        <select id="detailColor">
          <option value="">Pilih warna</option>
        </select>
      </div>

      <div class="merch-detail-option" id="detailSizeWrap" hidden>
        <label for="detailSize">Ukuran</label>
        <select id="detailSize">
          <option value="">Pilih ukuran</option>
        </select>
      </div>


      <div class="merch-detail-option">
        <label>Jumlah</label>
        <div class="merch-quantity-control">
          <button type="button" id="detailQtyMinus"
            aria-label="Kurangi jumlah">-</button>
          <span id="detailQty">1</span>
          <button type="button" id="detailQtyPlus"
            aria-label="Tambah jumlah">+</button>
        </div>
      </div>


      <button
        type="button"
        class="pill merch-detail-add"
        ${!isPurchasable ? "disabled" : ""}
      >
        ${availabilityLabel}
      </button>
    </div>
  `;

  let detailQuantity = 1;

  const qtyDisplay = panel.querySelector('#detailQty');

  panel.querySelector('#detailQtyMinus').onclick = () => {
    detailQuantity = Math.max(1, detailQuantity - 1);
    qtyDisplay.textContent = detailQuantity;
  };

  panel.querySelector('#detailQtyPlus').onclick = () => {
    detailQuantity += 1;
    qtyDisplay.textContent = detailQuantity;
  };

  modal.hidden = false;
  document.body.style.overflow = "hidden";

  const modelSelect = panel.querySelector("#detailModel");
  const colorWrap = panel.querySelector("#detailColorWrap");
  const colorSelect = panel.querySelector("#detailColor");
  const sizeWrap = panel.querySelector("#detailSizeWrap");
  const sizeSelect = panel.querySelector("#detailSize");
  const priceEl = panel.querySelector("#merchDetailPrice");
  const mainImage = panel.querySelector(".merch-detail-main-image");

  let selectedVariant = null;

  const matchingVariants = () => {
    let list = variants.slice();

    if (modelSelect && modelSelect.value) {
      list = list.filter(v => v.model === modelSelect.value);
    }

    if (colorSelect && colorSelect.value) {
      list = list.filter(v => v.color === colorSelect.value);
    }

    return list;
  };


  const updateVariantOptions = () => {
    selectedVariant = null;

    // Produk dengan model: warna mengikuti model yang dipilih.
    // Produk tanpa model: tampilkan semua warna langsung.
    let colorVariants = variants;

    if (models.length) {
      colorVariants = modelSelect && modelSelect.value
        ? variants.filter(v => v.model === modelSelect.value)
        : [];
    }

    const colors = [...new Set(
      colorVariants.map(v => v.color).filter(Boolean)
    )];

    colorWrap.hidden = colors.length === 0;

    colorSelect.innerHTML =
      '<option value="">Pilih warna</option>' +
      colors.map(c =>
        `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`
      ).join('');

    colorSelect.value = '';

    updateSizesAndPrice();
  };

const updateSizesAndPrice = () => {
  const list = matchingVariants();

  const sizes = [...new Set(
    list.map(v => v.size).filter(Boolean)
  )];

  sizeWrap.hidden = sizes.length === 0;

  sizeSelect.innerHTML =
    '<option value="">Pilih ukuran</option>' +
    sizes.map(s =>
      `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`
    ).join('');

  // Cari varian berdasarkan ukuran yang dipilih.
  // Jika belum ada ukuran, gunakan varian pertama dari warna terpilih.
  selectedVariant = sizeSelect.value
    ? list.find(v => v.size === sizeSelect.value) || null
    : list[0] || null;

  const variantPrice = selectedVariant?.price != null
    ? Number(selectedVariant.price)
    : Number(p.price);

  priceEl.textContent = money(variantPrice);

  // Foto selalu mengikuti varian terpilih.
  if (mainImage) {
    mainImage.src =
      selectedVariant?.imageUrl ||
      images[0] ||
      p.img ||
      '';
  }
};

  if (modelSelect) {
    modelSelect.addEventListener("change", updateVariantOptions);
  }

  if (colorSelect) {
    colorSelect.addEventListener("change", updateSizesAndPrice);
  }
  // Inisialisasi pilihan varian saat detail produk dibuka.
  updateVariantOptions();

  if (sizeSelect) {
    sizeSelect.addEventListener("change", () => {
      const list = matchingVariants();
      selectedVariant = list.find(v => v.size === sizeSelect.value) || null;

      if (selectedVariant) {
        const variantPrice = selectedVariant.price == null
          ? p.price
          : selectedVariant.price;

        priceEl.textContent = money(variantPrice);

        if (selectedVariant.imageUrl && mainImage) {
          mainImage.src = selectedVariant.imageUrl;
        }
      }
    });
  }

  modal.onclick = e => {
    if (e.target === modal || e.target.closest(".merch-detail-close")) {
      modal.hidden = true;
      document.body.style.overflow = "";
    }
  };

  const descriptionText = panel.querySelector("#merchDetailDescription");
  const descriptionToggle = panel.querySelector("#merchDescriptionToggle");

  if (descriptionText && descriptionToggle) {
    descriptionToggle.onclick = () => {
      const expanded =
        descriptionToggle.getAttribute("aria-expanded") === "true";

      descriptionText.classList.toggle("is-collapsed", expanded);
      descriptionToggle.setAttribute("aria-expanded", String(!expanded));
      descriptionToggle.textContent = expanded
        ? "Baca selengkapnya +"
        : "Tutup deskripsi -";
    };
  }

  panel.querySelectorAll("[data-detail-image]").forEach(btn => {
    btn.addEventListener("click", () => {
      const imageIndex = Number(btn.dataset.detailImage);
      if (mainImage) mainImage.src = images[imageIndex];

      panel.querySelectorAll("[data-detail-image]")
        .forEach(item => item.classList.remove("active"));

      btn.classList.add("active");
    });
  });

  panel.querySelector(".merch-detail-add").onclick = () => {
    if (!isPurchasable) return;
    const model = modelSelect?.value || "";
    const color = colorSelect?.value || "";
    const size = sizeSelect?.value || "";

    const qty = detailQuantity;

    if (models.length && !model) {
      alert("Silakan pilih model terlebih dahulu.");
      return;
    }

    const available = variants.filter(v =>
      (!model || v.model === model) &&
      (!color || v.color === color)
    );

    const hasColors = available.some(v => v.color);
    if (hasColors && !color) {
      alert("Silakan pilih warna terlebih dahulu.");
      return;
    }

    const sizeOptions = available.map(v => v.size).filter(Boolean);
    if (sizeOptions.length && !size) {
      alert("Silakan pilih ukuran terlebih dahulu.");
      return;
    }

    selectedVariant = available.find(v =>
      (!v.size || v.size === size)
    ) || null;

    if (variants.length && !selectedVariant) {
      alert("Kombinasi varian belum tersedia.");
      return;
    }

    const unitPrice = selectedVariant && selectedVariant.price != null
      ? selectedVariant.price
      : p.price;

    const variantImage = selectedVariant?.imageUrl || p.img || "";

    const line = cart.find(l =>
      l.p === p &&
      (l.model || "") === model &&
      (l.color || "") === color &&
      (l.size || "") === size
    );

    if (line) {
      line.qty += qty;
    } else {
      cart.push({
        p,
        qty,
        model,
        color,
        size,
        unitPrice,
        imageUrl: variantImage
      });
    }

    saveCart();
    renderCartUI();

    toast(`${p.name} ${t("merch.added")}`);
  };
}



function merchLoadingUI(){
  const grid = document.getElementById('productGrid');
  if (grid) grid.innerHTML = '<p class="merch-status">' + (currentLang === 'id'
    ? 'Memuat katalog dari arsip TOBA...' : 'Loading the catalog from the TOBA archive...') + '</p>';
}
function merchErrorUI(){
  const grid = document.getElementById('productGrid');
  if (!grid) return;
  grid.innerHTML = `<div class="merch-status merch-status-error">
    <p>${currentLang === 'id'
      ? 'Katalog merchandise belum berhasil dimuat dari arsip.'
      : 'The merchandise catalog could not be loaded from the archive.'}</p>
    <button class="pill" id="merchRetry" type="button">${currentLang === 'id' ? 'Coba Lagi' : 'Retry'}</button>
  </div>`;
  document.getElementById('merchRetry')?.addEventListener('click', loadMerchProducts);
}

window.tobaMerchCallback = function(res){
  merchApiState = 'ok';

  const rows = res && Array.isArray(res.products) ? res.products
    : res && Array.isArray(res.data) ? res.data
    : res && Array.isArray(res.items) ? res.items
    : [];

  merchProducts = rows.map(mapMerchRow).filter(p => p.name);

  // Satu sumber data untuk Homepage dan Merchandise.
  products.length = 0;

  merchProducts
    .filter(p => p.active)
    .sort((a, b) => a.order - b.order)
    .forEach(p => products.push(p));

  // Render katalog lengkap di halaman Merchandise.
  renderMerchGrid();

  // Render maksimal 4 produk terbaru/berurutan di Homepage.
  if (document.body.dataset.page === 'home') {
    const homeGrid = document.querySelector(
      '.merch-section .product-grid'
    );

    if (homeGrid) {
      homeGrid.innerHTML = products.length
        ? products.slice(0, 4).map(productCard).join('')
        : '<p class="merch-status">Belum ada merchandise yang dipublikasikan.</p>';
    }
  }

  // Pertahankan sinkronisasi keranjang.
  loadCart();
  renderCartUI();
};


function loadMerchProducts(){
  merchApiState = 'loading';

  if (document.body.dataset.page === 'merchandise') {
    merchLoadingUI();
  }
  const old = document.getElementById('tobaMerchJsonp'); if (old) old.remove();
  const s = document.createElement('script');
  s.id = 'tobaMerchJsonp';
  let finished = false;
  s.onerror = () => { if (finished) return; finished = true; merchApiState = 'error'; merchErrorUI(); s.remove(); };
  setTimeout(() => { if (!finished && merchApiState === 'loading'){ finished = true; merchApiState = 'error'; merchErrorUI(); } }, 12000);
  window.tobaMerchCallbackWrapper = res => { if (finished) return; finished = true; window.tobaMerchCallback(res); };
  s.src = MERCH_API_URL + '?api=merchandise&callback=tobaMerchCallbackWrapper&_=' + Date.now();
  document.body.appendChild(s);
}

/* PROMPT 28: konversi URL Google Drive -> bentuk gambar-langsung yang bisa
  dirender browser. `drive.google.com/thumbnail?id=X` di-redirect ke
  lh3.googleusercontent.com yang sering di-block Chromium ORB bila diakses
  lintas origin (area kartu tampak kosong/alt-text). Bentuk
  `lh3.googleusercontent.com/d/<ID>=w<N>` membaca file image secara langsung
  dan sudah diverifikasi 200 image/png. Bukan sumber baru - file Drive yang
  sama, hanya bentuk URL yang browser sanggup tampilkan. */

function driveImageUrl(raw, size) {
  const sz = 'w' + (size || 1200);
  const url = String(raw || '').trim();

  if (!url) return '';

  const match =
    url.match(/drive\.google\.com\/file\/d\/([\w-]+)/) ||
    url.match(/[?&]id=([\w-]+)/) ||
    url.match(/drive\.usercontent\.google\.com\/download\?id=([\w-]+)/);

  if (match) {
    return `https://lh3.googleusercontent.com/d/${match[1]}=${sz}`;
  }

  return url;
}

/* PROMPT 4: tema warna Form Gabung TOBA mengikuti komunitas/event terpilih.
   Tobaladies = pink, Tobadeli = orange, keduanya/default = hijau TOBA
   (default panel). Taxa tema dipasang di elemen .join-panel yang ada. */
function applyJoinTheme(community) {
  const c = String(community || '').toLowerCase();
  const theme = c.includes('tobaladies') ? 'theme-join-pink'
    : c.includes('tobadeli') ? 'theme-join-deli'
    : ''; /* '' = default: hijau TOBA (gabungan / tanpa event) */
  document.querySelectorAll('.join-panel').forEach(p => {
    p.classList.remove('theme-join-pink', 'theme-join-deli');
    if (theme) p.classList.add(theme);
  });
}
/* PROMPT 4-5: badge tanggal sesuai status event (weekly/coming soon/tanggal) */
const dateBadgeHTML = e => {
  const m = (typeof EV_META !== 'undefined' && EV_META[currentLang]) || EV_META.id;
  if (e.comingSoon) return ``;   /* COMING SOON ditampilkan via pill, bukan badge tanggal */
  if (e.month === 'weekly') return `<div class="date-badge">${e.date}<small>${e.month === 'weekly' ? t('events.weekly') : e.month}</small></div>`;
  return `<div class="date-badge">${e.date}<small>${e.month} ${e.year}</small></div>`;
};


const escapeEventCardText = value =>
  String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[char]);

/* Prompt 18/24: tema warna aksen event card dari field `community` Sheets.
   Satu fungsi normalisasi - dipakai renderer kartu, bukan CSS override
   bertumpuk. Index/Events memakai kelas data-event-theme; halaman komunitas
   tetap memakai tema halaman (rule CSS .theme-* sudah ada). */
function eventCommunityTheme(raw) {
  const c = String(raw || '').trim().toUpperCase();
  if (c.includes('TOBALADIES')) return 'tobaladies';
  if (c.includes('TOBADELI')) return 'tobadeli';
  return 'general';   /* ALL COMMUNITY / BOTH / kosong / tak dikenal -> hijau */
}
const eventCard = (e, index) => {
  const title = escapeEventCardText(e.title);
  const community = escapeEventCardText(e.community);
  const category = escapeEventCardText(e.type);

  /* FIX D: fallback cover saat gambar GAGAL DIMUAT (bukan hanya URL kosong).
     onerror mengganti src ke foto komunitas sekali saja (data-fb mencegah
     loop fallback); onError juga sekali per foto. Cover asli dipakai bila
     berhasil dimuat - foto event tidak diubah. */
  const FALLBACK_IMG =
    String(e.community || '').toUpperCase().includes('TOBADELI') ? photos.men :
    String(e.community || '').toUpperCase().includes('TOBALADIES') ? photos.women :
    photos.court;
  /* FIX EVENT IMAGE FALLBACK: URL Drive dari Sheets sering berbentuk
  drive.google.com/thumbnail?id=... yang di-block Chromium ORB - onerror
  lama langsung menimpa dengan foto komunitas padahal foto event tersedia.
  Sekarang URL Dikonversi dulu ke bentuk lh3.googleusercontent.com/d/<id>
  yang terverifikasi tampil di browser (fungsi driveImageUrl sudah ada).
  Fallback hanya dipakai jika konversi gagal / URL kosong / gambar benar-
  benar gagal dimuat. */
  const resolvedImg = driveImageUrl(e.img, 1200) || '';
  const image = resolvedImg
  ? `<img src="${escapeEventCardText(resolvedImg)}"
        alt="${title}" loading="lazy"
        onerror="if(!this.dataset.fb){this.dataset.fb=1;this.src='${escapeEventCardText(FALLBACK_IMG)}';}">`
    : '';

  /* PROMPT 6 restore: kartu kembali COMPACT - foto + info ringkas saja
     (kategori, nama, harga). Deskripsi/venue/benefit/MAU IKUT hanya di
     detail event (klik kartu). Date badge kembali di atas foto. */
  const price = e.fee != null
    ? money(e.fee)
    : '';

  return `
    <article
      class="event-card event-card--visual theme-ev-${eventCommunityTheme(e.community)}"
      data-category="${category} ${community}"
      data-event-year="${escapeEventCardText(e.year || '')}"
      data-event-id="${escapeEventCardText(e.eventId || '')}"
      data-event-detail-index="${index}"
      role="button"
      tabindex="0"
      aria-label="Lihat detail ${title}"
    >
      <div class="event-media">
        ${image}
        ${dateBadgeHTML(e)}
      </div>

      <div class="event-card-visual-meta">
        <div class="event-card-visual-info">
          <p class="event-card-cat">${category}</p>
          <h3>${title}</h3>
        </div>
        ${e.comingSoon
          ? `<span class="event-card-coming">
              ${currentLang === 'id' ? 'SEGERA HADIR' : 'COMING SOON'}
            </span>`
          : price
            ? `<span class="event-card-visual-price">${price}</span>`
            : ''
        }
      </div>
    </article>
  `;
};

const eventScroller = cards => `<div class="event-scroll-wrap"><div class="event-grid events-scroll">${cards}</div></div>`;

/* Prompt 23: drag/swipe mouse pada carousel event card horizontal.
   Pointer events (mouse + touch konsisten); klik kartu tetap membuka
   detail bila TIDAK ada pergeseran (drag tidak dianggap klik).
   Scroll vertikal halaman tidak terganggu (touch-action: pan-y). */
(function eventCardDrag(){
 function bind(root){
  root.querySelectorAll('.events-scroll:not([data-drag-bound]), .event-detail-gallery:not([data-drag-bound])').forEach(sc => {
   sc.dataset.dragBound = '1';
   let down = null;   /* {x, scrollLeft, moved} */
   sc.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse') return;   /* touch sudah native scroll */
    down = { x: e.clientX, sl: sc.scrollLeft, moved: false, id: e.pointerId };
   });
   sc.addEventListener('pointermove', e => {
    if (!down || e.pointerId !== down.id) return;
    const dx = e.clientX - down.x;
    if (Math.abs(dx) > 6) {
     if (!down.moved) { down.moved = true; sc.classList.add('ev-dragging'); }
     sc.scrollLeft = down.sl - dx;
     e.preventDefault();
    }
   });
   const up = () => {
    if (down && down.moved) {
     /* blok klik kartu yang menyusul (drag, bukan klik) */
     sc.dataset.dragJustMoved = '1';
     setTimeout(() => { delete sc.dataset.dragJustMoved; }, 120);
    }
    if (down) sc.classList.remove('ev-dragging');
    down = null;
   };
   sc.addEventListener('pointerup', up);
   sc.addEventListener('pointercancel', up);
   sc.addEventListener('pointerleave', () => { if (down && down.moved) up(); });
   sc.addEventListener('click', e => {
    if (sc.dataset.dragJustMoved) { e.preventDefault(); e.stopPropagation(); }
   }, true);
  });
 }
 var run = function(){ bind(document); };
 if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, { once: true });
 else run();
 /* re-render bahasa & update Sheets membangun ulang grid - rebind */
 document.addEventListener('toba:langchange', () => bind(document));
 document.addEventListener('toba:heroPhotos', () => bind(document));
})();

/* =========================================
   TOBA EVENT DETAIL + GALLERY
========================================= */

let eventGalleryRequestId = 0;

function closeEventDetail() {
  const modal = document.getElementById('eventDetailOverlay');
  if (!modal) return;

  modal.hidden = true;
  document.body.style.overflow = '';
}

/* PROMPT 2: event yang sedang dibuka di detail modal � dipertahankan
   saat form pendaftaran dibuka/ditutup supaya "kembali" menampilkan
   detail yang sama, bukan daftar kartu. */
let currentDetailEventIndex = -1;

function ensureEventDetailModal() {
  let modal = document.getElementById('eventDetailOverlay');

  if (modal) return modal;

  modal = document.createElement('div');
  modal.id = 'eventDetailOverlay';
  modal.className = 'event-detail-overlay';
  modal.hidden = true;

  document.body.appendChild(modal);

  modal.addEventListener('click', e => {
    if (
      e.target === modal ||
      e.target.closest('[data-event-detail-close]') ||
      e.target.closest('.event-detail-register')
    ) {
      closeEventDetail();
    }
  });

  return modal;
}

function loadEventDetailGallery(event, gallery) {
  const requestId = ++eventGalleryRequestId;
  const callbackName = 'tobaEventGallery_' + requestId;
  const script = document.createElement('script');

  let finished = false;

  const renderPhotos = photos => {
    if (!gallery.isConnected) return;

    const urls = [...new Set(
      (photos || []).map(photo => {
        const archiveId =
          photo.archiveFileId ||
          photo.archive_file_id ||
          '';

        const url = driveImageUrl(
          photo.imageUrl ||
          photo.url ||
          (archiveId
            ? 'https://drive.google.com/thumbnail?id=' +
              encodeURIComponent(archiveId) + '&sz=w1000'
            : ''),
          1000
        );

        return /^https?:\/\//i.test(url) ? url : '';
      }).filter(Boolean)
    )];

    const finalPhotos = urls.length
      ? urls
      : (event.img ? [event.img] : []);

    gallery.innerHTML = finalPhotos.length
      ? finalPhotos.map((url, index) => `
          <figure class="event-detail-gallery-item">
            <img
              src="${escapeEventCardText(url)}"
              alt="${escapeEventCardText(event.title)} - ${index + 1}"
              loading="${index === 0 ? 'eager' : 'lazy'}"
            >
          </figure>
        `).join('')
      : `<p class="event-gallery-empty">
          Belum ada foto dokumentasi.
        </p>`;
  };

  function cleanup(photos) {
    if (finished) return;
    finished = true;

    clearTimeout(timeout);
    script.remove();
    delete window[callbackName];

    renderPhotos(photos);
  }

  window[callbackName] = response => {
    cleanup(
      response && Array.isArray(response.photos)
        ? response.photos
        : []
    );
  };

  script.onerror = () => cleanup([]);

  const timeout = setTimeout(() => cleanup([]), 12000);

  const community = /all community/i.test(event.community || '')
    ? ''
    : event.community || '';

  if (!event.eventId) {
    cleanup([]);
    console.warn('ID event tidak tersedia. Galeri tidak dimuat.');
    return;
  }

  script.src =
    `${EVENTS_API_URL}?api=gallery` +
    `&event=${encodeURIComponent(event.eventId)}` +
    `&callback=${callbackName}&_=${Date.now()}`;

  document.body.appendChild(script);
}

/* PROMPT 31: resolusi event via event_id stabil - posisi array berubah saat
   data Sheets tiba (splice) dan saat difilter per komunitas, sehingga index
   lama bisa menunjuk event komunitas lain. ID lebih diutamakan. */
function findEventById(id, fallbackIndex) {
  const key = String(id || '').trim();
  if (key) {
    const byId = events.find(e => String(e.eventId || '').trim() === key);
    if (byId) return byId;
  }
  if (fallbackIndex != null && fallbackIndex >= 0) {
    const byIndex = events[Number(fallbackIndex)];
    /* validasi index hanya boleh dipakai bila ID kartu memang kosong */
    if (byIndex && !key) return byIndex;
  }
  return null;
}

function openEventDetail(idOrIndex) {
  const isIndex = typeof idOrIndex === 'number' && !isNaN(idOrIndex);
  /* resolusi: panggilan lama pakai index (event tanpa id), baru pakai id */
  const event = isIndex ? events[idOrIndex] : findEventById(idOrIndex, null);
  if (!event) {
    /* PROMPT 31 �4: event tidak ditemukan - pesan jelas, JANGAN buka
       diam-diam event lain. */
    const modal = ensureEventDetailModal();
    modal.innerHTML = `
      <div class="event-detail-panel">
        <button class="event-detail-close" type="button" data-event-detail-close aria-label="Close">&times;</button>
        <div class="event-detail-content">
          <p class="event-detail-description" style="margin-block:32px">
            ${currentLang === 'id'
              ? 'Detail event tidak ditemukan. Coba muat ulang halaman.'
              : 'Event details could not be found. Please reload the page.'}
          </p>
        </div>
      </div>`;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    return;
  }

  currentDetailEventIndex = events.indexOf(event);   /* PROMPT 2/31: simpan event terpilih (posisi aktual) */
  const modal = ensureEventDetailModal();


  /* Prompt 18: pakai normalisasi yang sama dengan renderer kartu -
     komunitas dari field Sheets, bukan nama event. */
  const communityTheme = eventCommunityTheme(event.community);


  const includes = event.comingSoon
    ? []
    : (
        Array.isArray(event.includes)
          ? event.includes
          : String(event.includes || '').split(/[;,]/)
      )
        .map(item => String(item).trim())
        .filter(Boolean);



  const dateText = event.month === 'weekly'
    ? ''
    : [event.date, event.month, event.year]
        .filter(Boolean)
        .join(' ');


  const place = event.place === 'tbc'
    ? t('events.venue.tbc')
    : event.place;

  const eventStatus = event.status ||
    (event.comingSoon ? 'Coming Soon' : 'Available');

  const registration = eventStatus === 'Available'
    ? `
      <button
        type="button"
        class="event-interest event-detail-register"
        data-event="${escapeEventCardText(event.title)}"
        data-event-comm="${escapeEventCardText(event.community)}"
        data-event-date="${escapeEventCardText(
          [event.date, event.month, event.year].filter(Boolean).join(' ')
        )}"
      >
        ${t('ui.interest')}
      </button>
    `
    : `
      <p class="event-detail-status">
        ${eventStatus === 'Full'
          ? 'FULL'
          : eventStatus === 'Coming Soon'
            ? (currentLang === 'id' ? 'SEGERA HADIR' : 'COMING SOON')
            : eventStatus === 'Cancelled'
              ? (currentLang === 'id' ? 'EVENT DIBATALKAN' : 'CANCELLED')
              : ''}
      </p>
    `;

  modal.innerHTML = `
    <div class="event-detail-panel event-detail-panel--${communityTheme}">

      <button
        class="event-detail-close"
        type="button"
        data-event-detail-close
        aria-label="Close"
      >
        &times;
      </button>

      <div class="event-detail-gallery"
           id="eventDetailGallery">
        <p class="event-gallery-loading">Memuat foto...</p>
      </div>

      <div class="event-detail-content">

        <p class="event-detail-category">
          ${escapeEventCardText(event.type)}
          <span> / </span>
          <span class="event-detail-community">
            ${escapeEventCardText(event.community)}
          </span>
        </p>

        <div class="event-detail-title-row">
          <h2 id="eventDetailTitle">
            ${escapeEventCardText(event.title)}
          </h2>

          ${event.fee != null
            ? `<strong class="event-detail-price">${money(event.fee)}</strong>`
            : ''
          }
        </div>

        ${event.description
          ? `<p class="event-detail-description">
               ${escapeEventCardText(event.description)}
             </p>`
          : ''
        }

        <div class="event-detail-facts">

          ${event.date || event.month || event.year
            ? `<div class="event-detail-date">
                <span>TANGGAL</span>
                <strong>${escapeEventCardText(
                  [event.date, event.month, event.year]
                    .filter(Boolean)
                    .join(' ')
                )}</strong>
              </div>`
            : ''
          }

          ${event.time
            ? `<div class="event-detail-time">
                <span>WAKTU</span>
                <strong>${escapeEventCardText(event.time)}</strong>
              </div>`
            : ''
          }


          ${place
            ? `<div>
                <span>LOKASI</span>
                <strong>${escapeEventCardText(place)}</strong>
              </div>`
            : ''
          }

          <div>
            <span>KOMUNITAS</span>
            <strong class="event-detail-community">
              ${escapeEventCardText(event.community)}
            </strong>
          </div>
        </div>

        ${includes.length
          ? `<section class="event-detail-includes">
               <h3>${currentLang === 'id'
                 ? 'Yang termasuk'
                 : "What's included"}</h3>
               <ul>
                 ${includes.map(item =>
                   /* PROMPT 30: ikon centang lingkaran, warna mengikuti
                      tema komunitas panel (--event-accent), bukan strip hijau. */
                   `<li><span class="event-detail-check" aria-hidden="true"><svg viewBox="0 0 16 16" width="10" height="10" fill="none"><path d="M2.5 8.5l3.5 3.5 7-8" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span>${escapeEventCardText(item)}</span></li>`
                 ).join('')}
               </ul>
             </section>`
          : ''
        }


        <div class="event-detail-footer">
          ${registration}
        </div>


      </div>
    </div>
  `;
  
  modal.hidden = false;
  document.body.style.overflow = 'hidden';

  loadEventDetailGallery(
    event,
    modal.querySelector('#eventDetailGallery')
  );
}

/* PROMPT 2: semua mekanisme penutupan form pendaftaran (X, Batal/backdrop,
   Escape) memanggil closeModal() di join-community.js. Setelah form tertutup,
   kembalikan tampilan ke DETAIL EVENT yang sedang terpilih � bukan ke daftar
   kartu. Submit sukses tetap menutup semuanya (perilaku lama). */
window.__reopenEventDetailAfterForm = function () {
  if (currentDetailEventIndex < 0) return;
  const modal = document.getElementById('eventDetailOverlay');
  if (!modal) return;
  /* render ulang konten detail event yang sama (data events masih utuh) */
  openEventDetail(currentDetailEventIndex);
};

/* Klik kartu membuka detail berdasarkan event_id (Prompt 31), bukan posisi
   array yang berubah setelah data Sheets/filter. Fallback index hanya utk
   kartu lama tanpa eventId. */
document.addEventListener('click', e => {
  const card = e.target.closest(
    '.event-card[data-event-detail-index], .event-card[data-event-id]'
  );

  if (!card || e.target.closest('.event-interest')) return;

  const eid = card.dataset.eventId;
  if (eid) {
    openEventDetail(eid);                       /* sumber utama: event_id */
  } else {
    openEventDetail(Number(card.dataset.eventDetailIndex));
  }
});

/* Dukungan keyboard */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeEventDetail();
    return;
  }

  const card = e.target.closest?.(
    '.event-card[data-event-detail-index], .event-card[data-event-id]'
  );

  if (
    card &&
    (e.key === 'Enter' || e.key === ' ')
  ) {
    e.preventDefault();
    const eid = card.dataset.eventId;
    if (eid) openEventDetail(eid);
    else openEventDetail(Number(card.dataset.eventDetailIndex));
  }
});

/* ---------- GOOGLE SHEETS EVENTS API ---------- */
/* EVENTS_API_URL sudah dideklarasikan di bagian atas file (sebelum MERCH_API_URL). */

let publishedEventsFromApi = null;


function formatEventTime(value) {
  if (value == null || value === '') return '';

  const raw = String(value).trim();

  // Data dari input Admin atau Google Sheets berbentuk HH:mm.
  const directMatch = raw.match(/^([01]\d|2[0-3]):([0-5]\d)$/);
  if (directMatch) return raw;

  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '';

  return d.toLocaleTimeString(
    currentLang === 'id' ? 'id-ID' : 'en-US',
    { hour: '2-digit', minute: '2-digit', hour12: false }
  );
}


function mapApiEvent(raw) {
  const description = String(raw.description || '');
  const type = String(raw.type || '');
  const community = String(raw.community || '');

  // Nama event mengikuti identitas TOBA yang sudah digunakan website.
  const title = type.toLowerCase() === 'fun game'
    ? `Fun Game ${community}`
    : String(raw.title || '');

  // Jadwal Fun Game mengikuti deskripsi resmi dari Google Sheets.
  const isThursday = /setiap kamis|every thursday/i.test(description);
  const isSaturday = /setiap sabtu|every saturday/i.test(description);
  const isWeekly = type.toLowerCase() === 'fun game';

  let date = '';
  let month = '';
  let year = '';
  let time = '';


if (isWeekly) {
  // Ambil tanggal aktual dari Google Sheets
  const dateValue = String(raw.eventDate || '').trim();
  let eventDate = null;

  if (/^\d{4}-\d{2}-\d{2}$/.test(dateValue)) {
    const [y, m, d] = dateValue.split('-').map(Number);
    eventDate = new Date(y, m - 1, d);
  } else if (dateValue) {
    eventDate = new Date(dateValue);
  }

  if (eventDate && !Number.isNaN(eventDate.getTime())) {
    date = String(eventDate.getDate()).padStart(2, '0');
    month = eventDate.toLocaleDateString(
      currentLang === 'id' ? 'id-ID' : 'en-US',
      { month: 'short' }
    ).replace('.', '').toUpperCase();
    year = String(eventDate.getFullYear());
  }


  // Jam dari Admin menjadi prioritas.
  const start = formatEventTime(raw.startTime);
  const end = formatEventTime(raw.endTime);

  time = start && end
    ? `${start} - ${end}`
    : start || end || (
        isThursday
          ? (currentLang === 'id' ? 'Setiap Kamis' : 'Every Thursday')
          : isSaturday
            ? (currentLang === 'id' ? 'Setiap Sabtu' : 'Every Saturday')
            : description
      );


} else {
  const eventDate = new Date(raw.eventDate);

  if (!Number.isNaN(eventDate.getTime())) {
    date = String(eventDate.getDate()).padStart(2, '0');
    month = eventDate.toLocaleDateString(
      currentLang === 'id' ? 'id-ID' : 'en-US',
      { month: 'short' }
    ).replace('.', '').toUpperCase();
    year = String(eventDate.getFullYear());
  }

  const start = formatEventTime(raw.startTime);
  const end = formatEventTime(raw.endTime);

  time = start && end
    ? `${start} - ${end}`
    : start || end || '';
}


// Gunakan foto pertama dari EventPhotos sebagai cover.
  // Foto lama tetap menjadi fallback jika belum ada foto di Sheet.
  let img = driveImageUrl(
    raw.coverImageUrl || raw.cover_image_url || '',
    1200
  );

  if (!img) {
    img = photos.court;

    if (community.toLowerCase() === 'tobadeli') {
      img = photos.men;
    } else if (
      community.toLowerCase() === 'tobaladies' &&
      isWeekly
    ) {
      img = photos.women;
    }
  }

  const place = [raw.venue, raw.address]
    .map(value => String(value || '').trim())
    .filter(Boolean)
    .join(', ');

  const rawStatus = String(raw.status || 'Available').trim();

  const status = rawStatus === 'Published'
    ? 'Available'
    : rawStatus;

  return {
    eventId: String(
      raw.eventId ||
      raw.event_id ||
      raw.id ||
      ''
    ).trim(),
    date,
    month,
    year,
    title,
    description,
    type,
    community,
    place: place || 'tbc',
    time,
    img,
    fee: raw.fee == null || raw.fee === ''
      ? null
      : Number(raw.fee),
    includes: raw.includes || '',
    registrationUrl: raw.registrationUrl || '',
    status,
    comingSoon: status === 'Coming Soon'
  };
}


function renderApiEvents() {
  const html = events.map(eventCard).join('');

  const eventGrid = document.getElementById('eventGrid');
  const agendaGrid = document.getElementById('agendaGrid');

  if (eventGrid) eventGrid.innerHTML = html;
  const yearSelect = document.getElementById('eventYearFilter');

  if (yearSelect) {
    const selectedYear = yearSelect.value;

    const years = [...new Set(
      events
        .map(e => String(e.year || '').trim())
        .filter(year => /^\d{4}$/.test(year))
    )].sort((a, b) => Number(b) - Number(a));

    const allYearsLabel = currentLang === 'en'
      ? 'All Years'
      : 'Semua Tahun';

    yearSelect.innerHTML =
      `<option value="">${allYearsLabel}</option>` +
      years.map(year =>
        `<option value="${year}">${year}</option>`
      ).join('');

    if (years.includes(selectedYear)) {
      yearSelect.value = selectedYear;
    }
  }

  if (agendaGrid) {
    agendaGrid.classList.add('events-scroll');
    agendaGrid.innerHTML = html;
  }

  /* PROMPT 1: agenda komunitas (.tob-ed-agenda) ikut di-update saat data
     Sheets tiba - tanpa ini kartu komunitas hanya muncul setelah ganti
     bahasa (re-render halaman), karena dibangun sekali dari array events. */
  const commAgenda = document.querySelector('.tob-ed-agenda');
  if (commAgenda) {
    const myCommunity = document.body.dataset.page === 'tobaladies' ? 'TOBALADIES' : 'TOBADELI';
    const mine = events.filter(e => (e.community || '').toUpperCase() === myCommunity || (e.community || '').toUpperCase() === 'ALL COMMUNITY').slice(0, 3);
    commAgenda.innerHTML = mine.length
      ? mine.map(event => eventCard(event, events.indexOf(event))).join('')
      : `<p class="tob-ed-empty">${currentLang === 'en' ? 'No scheduled activities yet. Check back soon!' : 'Belum ada agenda terjadwal. Nantikan ya!'}</p>`;
  }

  initReveal();
}

function applyPublishedEvents() {
  if (!Array.isArray(publishedEventsFromApi)) return;

  // Identitas event berdasarkan kategori dan komunitas.
  const dupKey = e =>
    (
      String(e.type || '') +
      '|' +
      String(e.community || '')
    ).trim().toLowerCase();

  const apiIds = new Set(
    publishedEventsFromApi.map(e =>
      String(e.eventId || '').trim()
    )
  );

  const apiKeys = new Set(
    publishedEventsFromApi.map(dupKey)
  );

  // Workshop statis hanya dipakai jika belum ada
  // Workshop dari Google Sheets.
  const workshop = events.filter(event =>
    event.comingSoon &&
    !apiKeys.has(dupKey(event))
  );

  // Event statis lain tetap dipertahankan sebagai cadangan.
  const staticExtras = events.filter(e =>
    !e.comingSoon &&
    !String(e.eventId || '').startsWith('EVENT-')
  );

  events.splice(
    0,
    events.length,
    ...publishedEventsFromApi.map(mapApiEvent),
    ...staticExtras.filter(e =>
      !apiIds.has(e.eventId) &&
      !apiKeys.has(dupKey(e))
    ),
    ...workshop
  );

  renderApiEvents();
}


function loadPublishedEvents() {
  const script = document.createElement('script');
  let finished = false;

  const cleanup = () => {
    script.remove();
    delete window.tobaEventsCallback;
    clearTimeout(timeout);
  };

  const timeout = setTimeout(() => {
    if (finished) return;
    finished = true;
    cleanup();
    console.warn('Events API timeout. Data cadangan tetap digunakan.');
  }, 12000);

  window.tobaEventsCallback = response => {
    if (finished) return;
    finished = true;

    if (
      response &&
      response.success &&
      Array.isArray(response.events)
    ) {
      publishedEventsFromApi = response.events;
      applyPublishedEvents();
      console.log('TOBA Events berhasil diperbarui:', response.total);
    } else {
      console.warn('Respons Events API tidak valid. Data cadangan digunakan.');
    }

    cleanup();
  };

  script.onerror = () => {
    if (finished) return;
    finished = true;
    cleanup();
    console.warn('Events API gagal diakses. Data cadangan tetap digunakan.');
  };

  script.src =
    `${EVENTS_API_URL}?api=events&callback=tobaEventsCallback`;

  document.head.appendChild(script);
}

// Perbarui teks jadwal dan tanggal ketika bahasa diganti.
document.addEventListener('toba:langchange', applyPublishedEvents);

/* editorial facts block under the gallery - replaces flat info columns */
const infoEditorial = () => `<aside class="info-editorial"><div class="ie-lead"><p class="eyebrow">${t('info.eyebrow')}</p><h2>${t('info.h')}</h2><p>${t('info.p')}</p></div><dl class="ie-facts">
 <div class="ie-fact"><dt>${t('info.f1')}</dt><small>${t('info.f1s')}</small></div>
 <div class="ie-fact"><dt>${t('info.f2')}</dt><small>${t('info.f2s')}</small></div>
 <div class="ie-fact"><dt>${t('info.f3')}</dt><small>${t('info.f3s')}</small></div>
</dl></aside>`;

/* Prompt 9: closing CTA Gallery - singkat, santai, karakter TOBA.
   Section lama (LEBIH DARI SEKADAR FOTO + 3 fakta) dihapus total. */
const galleryClosingCta = () => `<aside class="gallery-cta">
 <p class="eyebrow accent-orange">${t('cta.eyebrow')}</p>
 <h2 class="gallery-cta-h">${t('cta.h')}</h2>
 <p class="gallery-cta-p">${t('cta.p')}</p>
</aside>`;

/* Prompt 10: Photography Partner - hanya deretan logo, gaya sama dengan
   deretan logo halaman Partnership (.hp-logos). Tanpa card, judul, atau CTA.
   Konfigurasi partner asli di sini - ganti/ tambah lewat array di bawah. */
const PHOTO_PARTNERS = [
 { name: 'D88 Sport Photography', logo: 'assets/img/d88 photographer.svg', url: 'https://www.instagram.com/d88sportphotography/' }
];
const photoPartnerCredit = () => `<aside class="photo-partner" aria-label="${t('photog.logo.aria')}">
 <div class="pp-logos" data-reveal-step>
  ${PHOTO_PARTNERS.map(p=>p.url
    ? `<a href="${p.url}" target="_blank" rel="noopener noreferrer" aria-label="${p.name}" translate="no"><img src="${p.logo}" alt="${p.name}" loading="lazy"></a>`
    : `<span aria-label="${p.name}" translate="no"><img src="${p.logo}" alt="${p.name}" loading="lazy"></span>`).join('')}
 </div>
</aside>`;
/* PROMPT HOMEPAGE-MERCH: homepage = preview saja.
 - Tombol + diganti ikon keranjang (navigasi ke Merchandise, BUKAN add-to-cart)
 - Kartu produk & "LIHAT PRODUK" juga navigasi ke Merchandise.
 - Halaman Merchandise memakai productCardShop dengan add-to-cart asli. */
const CART_ICON_SVG = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="20" r="1.6"/><circle cx="17" cy="20" r="1.6"/><path d="M3 3h2.2l2.2 12.2h11.2l2.2-9.2H6.4"/></svg>';

const productCard = (p, i) => `
  <article class="product-card product-preview"
    data-product-name="${p.name}">
    <div class="product-art ${p.tone}">
      ${
        p.img
          ? `<img src="${p.img}" alt="${p.name}" loading="lazy"
               onerror="this.style.display='none'">`
          : `<span class="product-word">${p.name.split(' ').slice(-1)[0].toUpperCase()}</span>`
      }
    </div>
    <div class="pad">
      <div class="product-name">${p.name}</div>
      <div class="price-row">
        <span class="price">${money(p.price)}</span>
        <button class="add-cart" type="button"
          aria-label="${t('home.merch.link')} ${p.name}">
          ${CART_ICON_SVG}
        </button>
      </div>
    </div>
  </article>`;

/* versi halaman Merchandise: tombol add-to-cart asli (data-product) */



const productCardShop = (p, i) => `
<article class="product-card" data-category="${p.cat}" data-tone="${p.tone || 'neutral'}">
  <button
    class="product-detail-trigger"
    type="button"
    data-product-detail="${i}"
    aria-label="Lihat detail ${p.name}"
  >
    <div class="product-art ${p.tone}">
      ${p.img
        ? `<img src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.style.display='none'">`
        : `<span class="product-word">${p.name.split(' ').slice(-1)[0].toUpperCase()}</span>`
      }
    </div>
    <div class="pad">
      <div class="product-name">${p.name}</div>
      <div class="price-row">
        <span class="price">${money(p.price)}</span>
        <span class="product-detail-label">Lihat Detail</span>
      </div>
    </div>
  </button>
</article>`;




/* ---------- HOME - cinematic scroll journey ---------- */
/* Bagian 3: master geometry lapangan dipindah ke court-geometry.js
 (satu sumber untuk Intro, Home, Tobaladies, Tobadeli).
 PX, HH, HW, COURT_MARKINGS, courtSVG tetap tersedia sebagai const global. */

function home() {
 return `
<section class="hero hero-home kinetic">
 <div class="hero-gradient-shift" aria-hidden="true"></div> <!-- Prompt 36: pergantian warna perlahan -->
 <div class="hero-atmosphere" aria-hidden="true" data-pointer-depth="7"></div>
 <!-- Prompt 54: cinematic photo collage - dokumentasi asli TOBA, layered editorial -->
 <div class="hero-collage" aria-hidden="true">
 <figure class="hc-photo hc-a" data-cine-h="0.22"><img src="${photos.training}" alt="" loading="eager"></figure>
 <figure class="hc-photo hc-b" data-cine-h="0.38"><img src="${photos.women}" alt="" loading="lazy"></figure>
 <figure class="hc-photo hc-c" data-cine-h="0.55"><img src="${photos.men}" alt="" loading="lazy"></figure>
 <figure class="hc-photo hc-d" data-cine-h="0.7"><img src="${photos.arena}" alt="" loading="lazy"></figure>
 </div>
 <!-- Prompt 37-38: multiple SVG cutout composition - di dalam kolom head/body flow -->
 <div class="hero-cut-slideshow" id="heroCutShow" aria-hidden="true"></div>
 <div class="hero-head"><p class="hero-identity brand-wordmark" translate="no"><span class="id-toba">TOBA</span><span class="id-comm">COMMUNITY</span></p><small class="hero-sub-identity">${t('hero.identity.sub')}</small></div>
 <div class="hero-body">
 <div class="hero-actions"><button class="pill hero-join-btn" type="button">${t('hero.cta1')}</button><a class="pill secondary" href="events.html">${t('hero.cta2')}</a></div>
 <div class="hero-info"><div class="hero-info-item"><strong>${t('hero.info.game')}</strong><span>${t('hero.info.time')}</span></div><div class="hero-info-item"><strong>${t('hero.info.place')}</strong><span>${t('hero.info.place.v')}</span></div><div class="hero-info-item"><strong>${t('hero.info.comm')}</strong><span>${t('hero.info.comm.v')}</span></div></div>
 </div>
 <div class="hero-group-slideshow" id="heroGroupShow" aria-hidden="true"></div>
</section>

<section class="section-wrap comm-cards"><div class="section-heading"><div><p class="eyebrow">${t('comm.cards.eyebrow')}</p><h2>${t('comm.cards.h')}</h2><p class="section-sub">${t('comm.cards.sub')}</p></div></div>
<div class="community-photo-grid">
 <a class="comm-photo-card card-pink" href="tobaladies.html">
 <div class="comm-photo comm-logo-stage">
  <img
    class="comm-team-logo"
    src="assets/img/web/tobaladies-logo.png"
    alt="Logo Tobaladies Basketball"
    loading="lazy"
  >
</div>
 <div class="comm-copy"><span class="comm-flag" aria-hidden="true"></span><h3>TOBALADIES</h3><p>${t('hero.sc.ladies.d')}</p><span class="comm-link">${t('comm.cards.link')}</span></div>
 </a>
 <a class="comm-photo-card card-orange" href="tobadeli.html">
 <div class="comm-photo comm-logo-stage">
  <img
    class="comm-team-logo"
    src="assets/img/web/tobadeli-logo.svg"
    alt="Logo Tobadeli Basketball"
    loading="lazy"
  >
</div>
 <div class="comm-copy"><span class="comm-flag" aria-hidden="true"></span><h3>TOBADELI</h3><p>${t('hero.sc.deli.d')}</p><span class="comm-link">${t('deli.meet')}</span></div>
 </a>
 </div>
  <div class="feature-strip feature-checklist" role="list">

    <div class="feature feature-check" role="listitem">
      <span class="check-ind" aria-hidden="true">
        <svg viewBox="0 0 16 16" width="10" height="10" fill="none">
          <path d="M2.5 8.5l3.5 3.5 7-8" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </span>
      <div class="check-copy"><strong>${t('home.f1')}</strong></div>
    </div>

    <div class="feature feature-check" role="listitem">
      <span class="check-ind" aria-hidden="true">
        <svg viewBox="0 0 16 16" width="10" height="10" fill="none">
          <path d="M2.5 8.5l3.5 3.5 7-8" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </span>
      <div class="check-copy"><strong>${t('home.f2')}</strong></div>
    </div>

    <div class="feature feature-check" role="listitem">
      <span class="check-ind" aria-hidden="true">
        <svg viewBox="0 0 16 16" width="10" height="10" fill="none">
          <path d="M2.5 8.5l3.5 3.5 7-8" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </span>
      <div class="check-copy"><strong>${t('home.f3')}</strong></div>
    </div>

    <div class="feature feature-check" role="listitem">
      <span class="check-ind" aria-hidden="true">
        <svg viewBox="0 0 16 16" width="10" height="10" fill="none">
          <path d="M2.5 8.5l3.5 3.5 7-8" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </span>
      <div class="check-copy"><strong>${t('home.f4')}</strong></div>
    </div>

    <div class="feature feature-check" role="listitem">
      <span class="check-ind" aria-hidden="true">
        <svg viewBox="0 0 16 16" width="10" height="10" fill="none">
          <path d="M2.5 8.5l3.5 3.5 7-8" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </span>
      <div class="check-copy"><strong>${t('home.f5')}</strong></div>
    </div>

  </div>
  </section>


<!-- Task 7: section "Dari Lapangan, Jadi Keluarga" (story-ed) dihapus
 sesuai permintaan. Informasi Tobaladies & Tobadeli tetap ada di
 comm-cards di atas dan halaman komunitas masing-masing. -->

<section class="section-wrap founder-story founder-block founder-parallax"><div class="founder-grid">
 <div class="photo-frame founder-photo"><img src="${photos.founder}" alt="${t('founder.name')}, ${t('founder.role')}" onerror="this.parentElement.classList.add('img-broken')"></div>
 <div class="founder-copy">
 <p class="eyebrow accent-green">${t('founder.eyebrow')}</p>
 <h2>${t('founder.name')}</h2>
 <p class="founder-role">${t('founder.role')}</p>
 <p class="story-copy">${t('founder.body')}</p>
 </div>
</div></section>

<section class="cine-reviews" id="cineReviews" aria-label="${t('cine.reviews.aria')}">
 <div class="cine-rbg" aria-hidden="true">
 ${cinePhotos.map((p,i)=>`<div class="cine-rbg-img${i===0?' active':''}" style="background-image:url('${p}')"></div>`).join('')}
 <!-- Prompt 57: starfield canvas - partikel berlapis depth, twinkle halus -->
 <div class="starfield-layer"><canvas id="tobaStars"></canvas></div>
 </div>
 <div class="cine-rbg-overlay" aria-hidden="true"></div>
 <div class="cine-rcenter">
 <h2 class="cine-rheadline">${t('cine.reviews.h')}</h2>
 <p class="cine-rsub">${t('cine.reviews.sub')}</p>
 <button class="pill cine-rform-btn" id="reviewOpenBtn" type="button">${t('reviews.write')}</button>
 </div>
 <div class="cine-rcards" aria-live="polite"></div>
</section>

<!-- Prompt 69: section hijau "LANGSUNG DARI LAPANGAN" dihapus -
 dokumentasinya sudah tampil di galeri bergerak di bawah -->

<section class="section-wrap agenda-section"><div class="section-heading"><div><p class="eyebrow">${t('home.events.eyebrow')}</p><h2>${t('home.events.h')}</h2></div><a class="text-link" href="events.html">${t('home.events.link')}</a></div>
 <!-- Prompt 9: filter kategori agenda - sistem & label sama dengan halaman Events -->
 <div class="filters agenda-filters" id="agendaFilters">${t('events.filters').split('|').map((x, i) => `<button class="filter-btn ${i === 0? 'active' : ''}" data-filter="${x}">${x}</button>`).join('')}</div>
 <div class="event-grid events-scroll" id="agendaGrid">${events.map(eventCard).join('')}</div>
</section>

<section class="cine-gallery" aria-label="${t('cine.gallery.aria')}">
 <div class="cine-g-head"><p class="eyebrow">${t('cine.gallery.eyebrow')}</p><h2 class="cine-g-title">${t('cine.gallery.h')}</h2><a class="text-link" href="gallery.html">${t('cine.gallery.cta')}</a></div>
 <div class="cine-g-row cine-g-r1"><div class="cine-g-track" data-dir="rtl" data-speed="12">${cineRow(cineRow1)}</div></div>
 <div class="cine-g-row cine-g-r2"><div class="cine-g-track" data-dir="ltr" data-speed="16">${cineRow(cineRow2)}</div></div>
 <div class="cine-g-row cine-g-r3"><div class="cine-g-track" data-dir="rtl" data-speed="20">${cineRow(cineRow3)}</div></div>
 <p class="cine-g-empty" hidden>${t('cine.gallery.empty')}</p>
</section>

<section class="cine-marquee" id="cineApparel" aria-label="TOBA APPAREL">
 <div class="cine-marquee-inner"></div>
</section>

<section class="section-wrap merch-section"><div class="section-heading"><div><p class="eyebrow">${t('home.merch.eyebrow')}</p><h2><span class="mw-ink">TOBA</span> <span class="accent-orange">MERCH.</span></h2></div><a class="text-link" href="merchandise.html">${t('home.merch.link')}</a></div><div class="product-grid">${products.slice(0, 4).map(productCard).join('')}</div></section>

<section class="section-wrap contact-section"><a class="contact-card part-card-inner" id="joinCtaBtn" href="partnership.html" aria-label="${t('home.call.btn')}"><div class="contact-copy"><p class="eyebrow">${t('home.call.label')}</p><h3>${t('home.call.h')}</h3><p class="lede">${t('home.call.d')}</p></div><span class="pill contact-cta">${t('home.call.btn')}</span></a></section>

`
}

/* ---------- PROMPT 1-10 - CINEMATIC MODULE (namespace.cine-) ---------- */
const cinePhotos = [photos.women, photos.men, photos.training, photos.women2, photos.arena, photos.game2];
const cineRow1 = [photos.game2, photos.men, photos.women, photos.men2, photos.women3, photos.arena, photos.training, photos.women2];
const cineRow2 = [photos.team, photos.women3, photos.hoop, photos.training, photos.ladies3, photos.men2, photos.ball, photos.floor, photos.women, photos.men, photos.game2]; /* Prompt 57: +3 foto agar kelompok cukup lebar untuk viewport */
const cineRow3 = [photos.hoop, photos.ladies3, photos.ball, photos.floor, photos.men2, photos.team, photos.women, photos.game2];
const cineReviews = []; /* isi dengan review asli berizin: {name:'-', text:'-'} - kosong = kartu disembunyikan, tidak ada data fiktif */
function cineRow(arr){
 const card = (src,i)=>`<figure class="cine-g-card"><img src="${src}" alt="${t('cine.gallery.alt')}" loading="lazy" onerror="this.parentElement.classList.add('cine-g-dead')"></figure>`;
 const seq = arr.map(card).join('');
 /* Prompt 30/42: spacer penutup di DALAM tiap seq - jarak antar-seq identik
 dengan jarak antar-card, sehingga wrap modulo tidak menyisakan celah kosong.
 Prompt 42: tiap baris diberi 3 kelompok identik - satu kelompok terlalu
 pendek utk viewport lebar membuat sisi kanan kosong saat animasi berjalan;
 engine memakai kelompok pertama sebagai satuan loop (half). */
 /* Prompt 57: 4 kelompok identik per baris - kelompok foto pendek (row2
 memakai foto landscape/kecil, lebar total < viewport) membuat sisi kanan
 kosong; menambah kelompok menjamin track total selalu > 2- viewport.
 Semua kelompok urutan/lebar/gap identik? wrap modulo tetap seamless. */
 const grp = `<div class="cine-g-seq">${seq}</div>`;
 return grp + `<div class="cine-g-seq" aria-hidden="true">${seq}</div><div class="cine-g-seq" aria-hidden="true">${seq}</div><div class="cine-g-seq" aria-hidden="true">${seq}</div>`;
}

/* ---------- COMMUNITY PAGES - distinct editorial rhythm ----------
   PROMPT 13/14: halaman komunitas dirender ulang minimal editorial.
   Tobaladies = pink + logo resmi, hero foto-foto foto-fokus, benefit
   editorial typography, penutup headline besar (bukan card).
   Tobadeli mengikuti struktur yang sama dgn identitas hijau+orange.
   Semua fitur lama (CTA gabung->modal, event card, data Sheets) utuh. */
function communityPage(which) {
 const women = which === 'tobaladies';
 const name = women? 'TOBALADIES' : 'TOBADELI', tone = women? 'pink' : 'orange';
 const heroHead = women
  ? (currentLang === 'en'? 'GIRLS JUST WANNA BALL.' : 'CEWEK JUGA MAU MAIN BASKET.')
  : (currentLang === 'en'? 'BALLERS, PULL UP.' : 'ANAK BASKET, MERAPAT.');
 const heroSub = women
  ? (currentLang === 'en'? 'Love basketball? Come meet Tobaladies.' : 'Mau main basket? Yuk, kenalan sama Tobaladies.')
  : (currentLang === 'en'? 'Love basketball? Come meet and play with Tobadeli.' : 'Anak basket? Yuk, kenalan dan main bareng Tobadeli.');
 const ctaJoinTxt = women? (currentLang === 'en'? 'JOIN THE COMMUNITY' : 'GABUNG KOMUNITAS')
  : (currentLang === 'en'? 'JOIN THE COMMUNITY' : 'GABUNG KOMUNITAS');
 const ctaAgendaTxt = women? t('comm.cta2') : t('deli.cta2');
 const logoAsset = women? 'assets/img/web/tobaladies-logo.png' : 'assets/img/web/tobadeli-logo.svg';
 const imgAbout = women? 'assets/img/web/toba-054.jpg' : photos.men;
  const benefitItems = [
    { id: 'comm.f1' },
    { id: 'comm.f2' },
    { id: 'comm.f3' },
    { id: 'comm.f4' },
    { id: 'comm.f5' }
  ];
 /* PROMPT 27: benefit komunitas memakai struktur centang-lingkaran yang
    SAMA dengan bagian benefit Index (.feature-strip/.feature-checklist),
    warna ikon mengikuti identitas halaman lewat CSS tema komunitas. */
 const CHECK_SVG = '<svg viewBox="0 0 16 16" width="10" height="10" fill="none"><path d="M2.5 8.5l3.5 3.5 7-8" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
 const benefitList = benefitItems.map(b =>
  `<div class="feature feature-check" role="listitem"><span class="check-ind" aria-hidden="true">${CHECK_SVG}</span><div class="check-copy"><span>${t(b.id)}</span></div></div>`
 ).join('');
 /* agenda: 2-3 event asli dari data Events (Google Sheets + statis).
    PROMPT 26 �3: filter memakai field `community` dari sumber data
    (case-insensitive), bukan tebakan nama event. */
 const myCommunity = women ? 'TOBALADIES' : 'TOBADELI';
 const myEvents = events.filter(e => (e.community || '').toUpperCase() === myCommunity || (e.community || '').toUpperCase() === 'ALL COMMUNITY').slice(0, 3);
 const agendaCards = myEvents.length
  ? myEvents.map(event => eventCard(event, events.indexOf(event))).join('')
  : `<p class="tob-ed-empty">${women
   ? (currentLang === 'en'? 'No scheduled activities yet. Check back soon!' : 'Belum ada agenda terjadwal. Nantikan ya!')
   : (currentLang === 'en'? 'No scheduled activities yet. Check back soon!' : 'Belum ada agenda terjadwal. Nantikan ya!')}</p>`;
 return `
<!-- ============ HERO: minimal editorial ============ -->
<section class="hero hero-community-flow section-wrap kinetic tob-ed-hero">
 <svg class="hero-court ${women? 'court-pink' : 'court-orange'}" viewBox="${-HW} ${-HH} ${HW * 2} ${HH * 2}" fill="none" aria-hidden="true" preserveAspectRatio="xMidYMid slice" data-parallax="0.05">
 ${COURT_MARKINGS}
 </svg>
 <div class="hero-copy tob-ed-hero-copy">
  <p class="eyebrow accent-${tone}">${women? t('intro.ladies.eyebrow') : t('intro.deli.eyebrow')}</p>
  <h1 class="tob-ed-hero-head">${heroHead}</h1>
  <p class="hero-subtitle tob-ed-hero-sub">${heroSub}</p>
  <div class="hero-actions">
  <a class="pill pill-${tone} tob-ed-cta"
    href="#joinModal"
    data-join-community>${ctaJoinTxt}</a>
   <a class="pill secondary" href="#community-schedule">${ctaAgendaTxt}</a>
  </div>
 </div>
 <div class="comm-photo comm-logo-stage tob-ed-logo-stage">
  <img class="comm-team-logo" src="${logoAsset}" alt="Logo resmi ${name}" loading="eager">
 </div>
</section>

<!-- ============ PROMPT 35: COMMUNITY STATS (rolling number) ============ -->
<section class="community-stats" id="communityStats" data-targets="${women ? '147,1,104' : '100,2,156'}">
 <div class="stats-inner"><div class="stats-row">
  <div class="stat-item"><strong class="stat-num" data-target="${women ? 147 : 100}">0</strong><span class="stat-label" data-stat-label="members"></span></div>
  <div class="stat-item"><strong class="stat-num" data-target="${women ? 1 : 2}">0</strong><span class="stat-label" data-stat-label="years"></span></div>
  <div class="stat-item"><strong class="stat-num" data-target="${women ? 104 : 156}">0</strong><span class="stat-label" data-stat-label="games"></span></div>
 </div></div>
</section>

<!-- ============ ABOUT: 1 foto kuat + judul editorial ============ -->
<section class="section-wrap tob-ed-about">
 <div class="two-col tob-ed-about-grid">
  <div class="photo-frame img-reveal tob-ed-photo">
   <img src="${imgAbout}" alt="${t('comm.illust')} ${name}" loading="lazy">
  </div>
  <div class="tob-ed-about-copy">
   <p class="eyebrow accent-${tone}">${t('comm.about')}</p>
   <h2>${women
    ? (currentLang === 'en'? 'MEET TOBALADIES.' : 'KENALAN SAMA TOBALADIES.')
    : (currentLang === 'en'? 'MEET TOBADELI.' : 'KENALAN SAMA TOBADELI.')}</h2>
   <p class="lede">${women
    ? (currentLang === 'en'? 'A place to play basketball, meet new friends, and have fun on the court.' : 'Tempat buat main basket, ketemu teman baru, dan seru-seruan di lapangan.')
    : (currentLang === 'en'? 'A place to play basketball, train, and meet new friends on the court.' : 'Tempat buat main basket, latihan, dan ketemu teman-teman baru di lapangan.')}</p>
  </div>
 </div>
</section>

<!-- ============ SCHEDULE: compact event preview dari data asli ============ -->
<section id="community-schedule" class="section-wrap tob-ed-schedule">
 <div class="section-heading">
  <div>
   <p class="eyebrow accent-${tone}">${women
    ? (currentLang === 'en'? 'ON OUR SCHEDULE' : 'JADWAL MAIN KAMI')
    : (currentLang === 'en'? 'ON OUR SCHEDULE' : 'JADWAL MAIN KAMI')}</p>
   <h2>${women
    ? (currentLang === 'en'? 'WHERE WE <span class="accent-pink">PLAY NEXT.</span>' : 'LAGI MAIN <span class="accent-pink">DI MANA.</span>')
    : (currentLang === 'en'? 'WHERE WE <span class="accent-orange">PLAY NEXT.</span>' : 'LAGI MAIN <span class="accent-orange">DI MANA.</span>')}</h2>
  </div>
  <a class="text-link" href="events.html">${t('home.events.link')}</a>
 </div>
 <div class="event-grid tob-ed-agenda">${agendaCards}</div>
</section>

<!-- ============ PROMPT 27: PRICING STRIP (Tobaladies saja) ============ -->
${women ? `<section class="section-wrap tob-ed-pricing">
 <p class="tob-ed-pricing-eyebrow">${currentLang === 'en' ? 'GAME PRICING' : 'HARGA PERMAINAN'}</p>
 <div class="tob-ed-pricing-row">
  <div class="tob-ed-price-block tob-ed-price-member">
   <span class="tob-ed-price-tag">${currentLang === 'en' ? 'MEMBERS' : 'KHUSUS MEMBER'}</span>
   <strong class="tob-ed-price-num">Rp30.000<small> / ${currentLang === 'en' ? 'game' : 'game'}</small></strong>
  </div>
  <div class="tob-ed-price-block tob-ed-price-new">
   <span class="tob-ed-price-tag">${currentLang === 'en' ? 'NEW MEMBERS' : 'MEMBER BARU'}</span>
   <strong class="tob-ed-price-num">Rp50.000<small> / ${currentLang === 'en' ? 'first game' : 'game pertama'}</small></strong>
   <p class="tob-ed-price-note">${currentLang === 'en'
    ? 'Second game onward Rp30.000 / game (member rate).'
    : 'Game kedua dan seterusnya Rp30.000 / game (mengikuti harga member).'}</p>
  </div>
 </div>
</section>` : ''}

<!-- ============ BENEFITS: editorial typography, bukan card ============ -->
<section class="section-wrap tob-ed-benefits">
 <p class="tob-ed-benefits-label">${women
  ? (currentLang === 'en'? "WHAT'S INCLUDED" : 'YANG KAMU DAPATKAN')
  : (currentLang === 'en'? "WHAT'S INCLUDED" : 'YANG KAMU DAPATKAN')}</p>
 <div class="feature-strip feature-checklist" role="list">${benefitList}</div>
</section>

<!-- ============ PROMPT 23: SEAMLESS CUTOUT PLAYER MARQUEE ============ -->
<section class="community-cutout-mq" id="communityCutoutMarquee" data-community="${women ? 'TOBALADIES' : 'TOBADELI'}" aria-label="${name} player showcase">
 <div class="cmq-mask">
  <div class="cmq-track" aria-hidden="false">
   <div class="cmq-inner"></div>
  </div>
 </div>
</section>

<!-- ============ CLOSING: headline besar editorial ============ -->
<section class="tob-ed-closing">
 <div class="section-wrap tob-ed-closing-inner">
  <h2 class="tob-ed-closing-head">${women
   ? (currentLang === 'en'? 'WANNA PLAY?' : 'MAU IKUT MAIN?')
   : (currentLang === 'en'? 'READY TO HIT THE COURT?' : 'SIAP TURUN KE LAPANGAN?')}</h2>
  <p class="tob-ed-closing-sub">${women
   ? (currentLang === 'en'? 'Come join us on the court.' : 'Yuk, gabung dan main bareng Tobaladies.')
   : (currentLang === 'en'? 'Come join us on the court.' : 'Yuk, gabung dan main bareng Tobadeli.')}</p>
  <a class="pill pill-${tone} tob-ed-cta" href="#joinModal" data-join-community>${women
   ? (currentLang === 'en'? 'JOIN TOBALADIES' : 'GABUNG TOBALADIES')
   : (currentLang === 'en'? 'JOIN TOBADELI' : 'GABUNG TOBADELI')}</a>
 </div>
</section>`;
 /* NOTE: CTA gabung pada bagian penutup TETAP membuka modal Gabung �
    join-community.js menangkap .callout a.pill; selector diperluas ke
    .tob-ed-cta di style binding lama melalui delegation document (tob-ed-cta
    juga class a.pill, sehingga match '.callout a.pill'? TIDAK � untuk itu
    join-community.js sudah diperbarui agar ikut menangkap .tob-ed-cta). */
}

/* =====================================================================
   PROMPT 23 - SEAMLESS CUTOUT PLAYER MARQUEE (Tobaladies & Tobadeli)
   Barisan foto cutout pemain bergerak kanan->kiri tanpa jeda (duplicated
   track, translateX(-50%)). Sumber = Hero JSONP API yang sudah ada,
   difilter Prompt 23A: community + is_cutout=TRUE + photo_type=PLAYER
   + active, urut display_order. Tanpa foto dummy/komunitas lain/card;
   transparansi asli dipertahankan.
   ===================================================================== */
(function communityCutoutMarquee(){
 var built = false;   /* host yang sudah terisi (Prompt 9/13: rebuild aman
    setelah re-render bahasa membangun ulang DOM) */

 function buildMarquee(host, photos, opts){
  opts = opts || {};
  /* Prompt 12 fix: host BARU setelah re-render bahasa harus bisa dibangun
     ulang; tolak hanya bila host yang sama sudah terisi (cegah duplikat). */
  /* FIX SWR: tolak hanya bila host sama DAN bukan pembaruan data (replace).
     Sebelumnya data-cmq-built membuat buildMarquee menolak SEMUA pembaruan -
     data API terbaru tak pernah mengganti marquee cache yang sudah tampil. */
  if (host.dataset.cmqBuilt && !opts.replace) return;
  host.dataset.cmqBuilt = '1';

  /* PROMPT 23: tinggi bervariasi sedikit tapi baseline bawah konsisten
     - lineup pemain basket, bukan grid gallery. */
  var AMP = [1, .94, 1.06, .97, 1.03, .92, 1.05, .96];
  var seq = photos.map(function (p, i) {
   var h = AMP[i % AMP.length];
   return '<figure class="cmq-item" style="--cmq-h:' + h.toFixed(2) + '" data-cmq-key="' +
    String(p.id || p.url || i) + '">' +
    '<img src="' + p.url + '" alt="' + (p.alt || 'Foto pemain TOBA') + '" decoding="async" draggable="false">' +
    '</figure>';
  }).join('');

  var inner = host.querySelector('.cmq-inner');
  inner.innerHTML = seq + seq;   /* duplicated track = seamless loop */

  /* FIX C: loading="lazy" dihapus dari track bergerak - di beberapa browser
     foto dalam track translateX tidak pernah dianggap "viewport" sehingga
     tak dimuat. Foto pertama di-sekuen EAGER (prioritas: yang segera
     terlihat), sisanya async biasa - tetap tampil tanpa menunggu semua. */
  var imgs = inner.querySelectorAll('.cmq-item img');
  imgs.forEach(function (im, i) {
   im.loading = i < 1 ? 'eager' : 'async';
  });

  /* FIX C: retry TERBATAS (maks 2x per foto) saat load gagal - jaringan
     buruk/sementara. Gagal permanen tetap disembunyikan, foto lain tetap
     tampil (tidak ada retry tanpa batas, tidak ada foto hilang 1x gagal). */
  imgs.forEach(function (im) {
   im.addEventListener('error', function () {
    var tries = Number(im.dataset.retry || 0);
    if (tries < 2) {
     im.dataset.retry = String(tries + 1);
     setTimeout(function () { im.src = im.src; }, 600 + tries * 900);
     return;
    }
    var fig = im.closest('.cmq-item');
    if (fig) fig.style.display = 'none';
   });
  });

  /* FIX MARQUEE INTERAKSI: satu sumber gerak = JS rAF transform pada track
     (menggantikan animasi CSS translateX(-50%)). Alasan:
     - rule CSS :hover mem-pause animasi -> kursor masuk = marquee berhenti;
     - inline transform drag TERTIMPA nilai animasi (paused pun tetap
       menahan transform) -> drag desktop tampak tidak berfungsi.
     Sekarang posisi di-drive satu variabel `mqPos`, di-wrap modulo lebar
     satu seq (duplicated track tetap seamless), auto berjalan lagi setelah
     drag/swipe lepas TANPA loncat posisi. Desain/foto tidak berubah. */
  var track = host.querySelector('.cmq-track');
  if (track && !track.dataset.mqMotionBound) {
   track.dataset.mqMotionBound = '1';
   track.classList.add('cmq-go');   /* penanda aktif (cursor grab dsb) */
   var seqW = function () { return (inner.scrollWidth / 2) || 1; };
   var mqPos = 0;                   /* posisi track saat ini (px, <= 0) */
   var dragging = null;             /* {pointerId, x, startPos, moved, horiz} */
   var pxPerSec = function () {
    return window.matchMedia('(max-width: 760px)').matches ? 16 : 22;
   };
   var wrap = function () {
    var w = seqW();
    /* posisi selalu dalam (-w, 0] -> duplicated track tetap mulus */
    mqPos = ((mqPos % w) - 0) % w;
    if (mqPos > 0) mqPos -= w;
   };
   var apply = function () {
    wrap();
    track.style.transform = 'translate3d(' + mqPos.toFixed(2) + 'px,0,0)';
   };
   var last = performance.now();
   var autoPaused = false;
   var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
   var tick = function (now) {
    if (!document.body.contains(track)) return;   /* host dibangun ulang */
    var dt = Math.min(64, now - last); last = now;
    if (!autoPaused && !dragging && !reduced && !document.hidden) {
     mqPos -= pxPerSec() * dt / 1000;
    }
    apply();
    requestAnimationFrame(tick);
   };
   requestAnimationFrame(tick);

   /* ---- pointer drag (mouse) + swipe (touch), satu handler ----
      touch-action: pan-y (CSS) -> scroll vertikal halaman tetap jalan;
      drag horizontal hanya aktif setelah gerak dominan horizontal. */
   track.addEventListener('pointerdown', function (e) {
    if (dragging) return;
    dragging = { id: e.pointerId, x: e.clientX, y: e.clientY,
      start: mqPos, moved: false, horiz: e.pointerType === 'mouse' };
    track.classList.add('cmq-drag');
    try { track.setPointerCapture(e.pointerId); } catch (_) {}
    if (e.pointerType === 'mouse') e.preventDefault();  /* cegah seleksi teks/img */
   });
   track.addEventListener('pointermove', function (e) {
    if (!dragging || e.pointerId !== dragging.id) return;
    var dx = e.clientX - dragging.x;
    var dy = e.clientY - dragging.y;
    if (!dragging.horiz && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
     dragging.horiz = true;   /* intent horizontal baru di-commit di sini */
    }
    if (!dragging.horiz) return;
    dragging.moved = dragging.moved || Math.abs(dx) > 4;
    mqPos = dragging.start + dx;
    apply();
    if (e.pointerType !== 'mouse' && e.cancelable) e.preventDefault();
   }, { passive: false });
   var endDrag = function (e) {
    if (!dragging || (e && e.pointerId !== dragging.id)) return;
    dragging = null;
    track.classList.remove('cmq-drag');
    /* auto-scroll berjalan lagi otomatis dari posisi SEKARANG
       (tanpa reset ke awal - wrap() menjaga batas loop tetap benar) */
   };
   track.addEventListener('pointerup', endDrag);
   track.addEventListener('pointercancel', endDrag);
   track.addEventListener('dragstart', function (e) { e.preventDefault(); });
   track.addEventListener('selectstart', function (e) { e.preventDefault(); });
  }
 }

 function fetchAndBuild(which){
  var host = document.getElementById('communityCutoutMarquee');
  if (!host) return;

  /* PROMPT 23A: data foto belum berkategori di Sheet - fallback EXPLICIT
     ROSTER LIST dari roster hero index yang sudah berjalan (aset cutout
     yang sama, pemain TOBA yang sama). TIDAK mengarang kepemilikan
     komunitas: hanya roster yang sudah dipublikasikan website yang dipakai.
     Setelah Sheet dimigrasi (kolom community/is_cutout diisi), data Sheet
     otomatis menimpa roster ini. */
  /* VERIFIKASI: aset cutout lokal tidak punya metadata komunitas, dan
     Tobadeli.svg ternyata LOGO komunitas (bukan cutout pemain) - lihat
     screenshot QA. Jadi TIDAK ADA fallback lokal: memasangkan foto pemain
     ke komunitas tanpa data = menebak (dilarang Prompt 23A). Marquee tampil
     hanya setelah tab Hero dikategorikan lewat kolom community/is_cutout.
     Isi di sini HANYA jika user memverifikasi kepemilikan aset sendiri. */
  var CMQ_FALLBACK = { TOBALADIES: [], TOBADELI: [] };

  /* ===== Prompt 22: CACHE PERSISTEN FOTO CUTOUT (IndexedDB) =====
      Payload foto berupa SVG base64 besar (ratusan KB per foto) - TIDAK
      disimpan di localStorage/sessionStorage (kuota & parsing berat).
      Pola stale-while-revalidate: tampilkan cache instan, lalu API terbaru
      menimpa bila berbeda. Cache dibedakan per komunitas. */
  var CMQ_DB = 'tobaCutoutCache.v1';
  /* FIX AUDIT: SATU object store tetap ('cmqPhotos') untuk TOBALADIES &
     TOBADELI. Sebelumnya nama store = nama komunitas pada DB version 1 yang
     sama - store hanya dibuat sekali saat DB pertama kali dibuat, sehingga
     komunitas kedua membuka DB tanpa store-nya -> transaction throw -> cache
     mati. Sekarang pemisahan data lewat KEY komunitas ('cmq:TOBALADIES' /
     'cmq:TOBADELI') pada store yang sama, jadi cache keduanya tidak saling
     menimpa dan selalu tersedia. Semua tahap (open/upgrade/tx/get/put)
     punya error handling; cache gagal -> cb(null) / no-op, marquee tetap
     jalan dari API/fallback. */
  var CMQ_STORE = 'cmqPhotos';
  function cmqDbOpen(cb){
    var rq;
    try { rq = indexedDB.open(CMQ_DB, 1); } catch (_) { cb(null); return; }
    rq.onupgradeneeded = function (e) {
     try {
      var db = e.target.result;
      if (!db.objectStoreNames.contains(CMQ_STORE)) db.createObjectStore(CMQ_STORE);
     } catch (_) {}
    };
    rq.onsuccess = function (e) { cb(e.target.result); };
    rq.onerror = function(){ cb(null); };
    rq.onblocked = function(){ cb(null); };
  }
  function cmqDbGet(key, cb){
    cmqDbOpen(function (db) {
     if (!db) { cb(null); return; }
     try {
      var tx = db.transaction(CMQ_STORE, 'readonly');
      var rq = tx.objectStore(CMQ_STORE).get(key);
      rq.onsuccess = function(){ try { db.close(); } catch (_) {} cb(rq.result || null); };
      rq.onerror = function(){ try { db.close(); } catch (_) {} cb(null); };
      tx.onerror = function(){ try { db.close(); } catch (_) {} cb(null); };
     } catch (_) { try { db.close(); } catch (_) {} cb(null); }
    });
  }
  function cmqDbSet(key, val){
    cmqDbOpen(function (db) {
     if (!db) return;
     try {
      var tx = db.transaction(CMQ_STORE, 'readwrite');
      tx.objectStore(CMQ_STORE).put(val, key);
      tx.oncomplete = function(){ try { db.close(); } catch (_) {} };
      tx.onerror = function(){ try { db.close(); } catch (_) {} };
      tx.onabort = function(){ try { db.close(); } catch (_) {} };
     } catch (_) { try { db.close(); } catch (_) {} }
    });
  }

  /* PROMPT 23: fallback ASET CUTOUT LOKAL TERVERIFIKASI dipakai LANGSUNG
     (tanpa menunggu Sheets - API bisa lambat/blokir). Begitu tab Hero punya
     kolom community/is_cutout (Prompt 23A) dan foto Sheets ter-validasi
     datang, buildMarquee dipanggil ulang dgn data Sheet (menggantikan). */
  var CUTDIR = 'assets/img/cutout/';
  var fb = (CMQ_FALLBACK[which] || []).map(function (f, i) {
   return { url: CUTDIR + encodeURIComponent(f), alt: 'Foto pemain ' + which, type: 'PLAYER',
    community: which, isCutout: true, order: i };
  });
  if (fb.length) buildMarquee(host, fb);

  /* Prompt 22: stale-while-revalidate - foto terakhir dari IndexedDB
     ditampilkan INSTAN saat halaman dibuka/refresh, lalu data API terbaru
     menimpa bila ada perubahan. Filter komunitas sama dengan API. */
  cmqDbGet('cmq:' + which, function (cachedList) {
   if (cachedList && cachedList.length && !host.dataset.cmqBuilt) {
    var cached = cachedList.filter(function (p) {
     var c = (p.community || '').toUpperCase();
     return (c === which || c === 'BOTH') && p.isCutout === true && p.type === 'PLAYER';
    });
    if (cached.length) buildMarquee(host, cached);
   }
  });

  var apiDone = function (list) {
   if (!list || !list.length) return;   /* FIX B6: respons kosong/gagal tidak menghapus foto cache/fallback yang sudah tampil */
   var mine = list.filter(function (p) {
    var c = (p.community || '').toUpperCase();
    if (c !== which && c !== 'BOTH') return false;  /* hanya komunitas ini */
    if (p.isCutout !== true) return false;          /* hanya cutout transparan */
    if (p.type !== 'PLAYER') return false;          /* GROUP/BALL tidak masuk */
    return true;
   });
   if (!mine.length) return;                        /* Sheet belum dikategorikan: fallback tetap */
   buildMarquee(host, mine, { replace: true });
   /* Prompt 22: simpan hasil valid (sudah difilter) ke cache persisten
      untuk tampilan instan pada kunjungan/refresh berikutnya. */
   cmqDbSet('cmq:' + which, mine);
  };

  /* Prompt 23A: hero JSONP module mengekspos foto beserta metadata
     community/is_cutout via window.__tobaHeroPhotos (dipasang di bawah). */
  if (window.__tobaHeroPhotos) {
   apiDone(window.__tobaHeroPhotos);
  } else {
   var tries = 0;
   var t = setInterval(function () {
    if (window.__tobaHeroPhotos) { clearInterval(t); apiDone(window.__tobaHeroPhotos); return; }
    if (++tries > 40) clearInterval(t);   /* fallback tetap tampil, tanpa hide */
   }, 250);
  }
 }

 var page = document.body.dataset.page;
 /* NOTE: script.js parse dulu, baru me-render innerHTML halaman (baris render
    renderer). IIFE ini berjalan SEBELUM slot marquee ada di DOM - jadi init
    ditunda sampai DOM siap (DOMContentLoaded / immediate bila sudah). */
 var initMq = function () {
  if (page !== 'tobaladies' && page !== 'tobadeli') return;
  var host = document.getElementById('communityCutoutMarquee');
  if (host) fetchAndBuild(page === 'tobaladies' ? 'TOBALADIES' : 'TOBADELI');
  /* PROMPT 23: data diperbarui -> rebuild bila foto hero berganti */
  window.addEventListener('toba:heroPhotos', function (e) {
   var host2 = document.getElementById('communityCutoutMarquee');
   if (!host2) return;
   var mine = (e.detail || []).filter(function (p) {
    var c = (p.community || '').toUpperCase();
    return (c === host2.dataset.community || c === 'BOTH') && p.isCutout === true && p.type === 'PLAYER';
   });
   if (mine.length) buildMarquee(host2, mine, { replace: true });
  });
  /* Prompt 12/13: re-render bahasa membangun ulang DOM - host baru belum
     berisi cmqBuilt, jadi rebuild dari data yang sudah ada (tanpa fetch). */
  document.addEventListener('toba:langchange', function () {
   var host2 = document.getElementById('communityCutoutMarquee');
   if (!host2 || host2.dataset.cmqBuilt || !window.__tobaHeroPhotos) return;
   var mine = window.__tobaHeroPhotos.filter(function (p) {
    var c = (p.community || '').toUpperCase();
    return (c === host2.dataset.community || c === 'BOTH') && p.isCutout === true && p.type === 'PLAYER';
   });
   if (mine.length) buildMarquee(host2, mine);
  });
 };
 if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initMq, { once: true });
 else initMq();
})();

/* =====================================================================
   PROMPT 35 - COMMUNITY STATS dengan ROLLING NUMBER ANIMATION
   Data statis per komunitas (Tobaladies 147/1/104, Tobadeli 100/2/156).
   Angka berjalan dari 0 ke target saat section masuk viewport (IO, sekali),
   berhenti TEPAT di target, hormati prefers-reduced-motion, dan label
   mengikuti sistem i18n EV_META (members/years/games - EN/ID).
   ===================================================================== */
(function communityStats(){
 var REDUCE = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 var animStarted = false;   /* Prompt 4: animasi hanya SEKALI sepanjang sesi,
   pergantian bahasa tidak boleh me-reset angka atau mengulang animasi. */

 function paintLabels(){
  var lang = (typeof currentLang !== 'undefined' && currentLang) || document.documentElement.lang || 'en';
  var meta = (typeof EV_META !== 'undefined') ? (EV_META[lang === 'en' ? 'en' : 'id'] || EV_META.en) : null;
  if (!meta) return;
  var map = { members: meta.statsMembers, years: meta.statsYears, games: meta.statsGames };
  document.querySelectorAll('[data-stat-label]').forEach(function (el) {
   var key = el.dataset.statLabel;
   if (map[key]) el.textContent = map[key];
  });
 }

 function runCount(el){
  var target = parseInt(el.dataset.target, 10) || 0;
  el.dataset.done = '1';
  if (REDUCE) { el.textContent = String(target); return; }   /* reduced-motion: angka final */
  var DUR = 1800;                                            /* 1.5-2 detik */
  var start = null;
  function frame(ts){
   if (start === null) start = ts;
   var p = Math.min((ts - start) / DUR, 1);
   /* easeOutCubic: mulai cepat, melambat halus, tanpa bounce */
   var eased = 1 - Math.pow(1 - p, 3);
   el.textContent = String(Math.round(target * eased));
   if (p < 1) requestAnimationFrame(frame);
   else el.textContent = String(target);                     /* berhenti TEPAT di target */
  }
  requestAnimationFrame(frame);
 }

 var initStats = function () {
  var box = document.getElementById('communityStats');
  if (!box) return;
  /* Prompt 4: re-render bahasa membangun ulang elemen - dataset Bound hilang,
     jadi init ulang aman; angka final di DOM baru di-set tanpa reset 0. */
  box.dataset.statsBound = '1';
  paintLabels();
  /* label ikut pergantian bahasa tanpa reload; angka TIDAK berubah */
  document.addEventListener('toba:langchange', paintLabels);

  var nums = box.querySelectorAll('.stat-num');
  if (!nums.length) return;

  if (!('IntersectionObserver' in window)) {
   nums.forEach(runCount);   /* fallback browser lama: langsung animasi */
   return;
  }
  /* animasi hanya SEKALI per kunjungan (unobserve setelah trigger) */
  var io = new IntersectionObserver(function (entries) {
   entries.forEach(function (en) {
    if (!en.isIntersecting) return;
    /* Prompt 4: re-render bahasa membangun ulang DOM dgn angka 0 -
       jalankan ulang count dari 0 ke target HANYA di DOM baru yang
       belum selesai; angka final & animasi berjalan tidak diganggu. */
    nums.forEach(function (el) { if (el.dataset.done !== '1') runCount(el); });
    io.disconnect();          /* tidak mengulang saat scroll naik-turun */
   });
  }, { threshold: 0.4 });
  if (animStarted) {
   /* animasi sudah pernah dijalankan: angka final langsung (bukan 0) */
   nums.forEach(function (el) {
    if (el.dataset.done !== '1') { el.textContent = String(parseInt(el.dataset.target, 10) || 0); el.dataset.done = '1'; }
   });
  } else {
   io.observe(box);
  }
 };
 if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initStats, { once: true });
 else initStats();
 /* re-render bahasa membangun ulang DOM (listener re-render terdaftar LEBIH
    AKHIR di file, jadi dijalankan SETELAH handler ini). Tunda init supaya
    angka di DOM BARU langsung diisi final value, bukan reset ke 0. */
 document.addEventListener('toba:langchange', function () {
  paintLabels();
  setTimeout(initStats, 0);
 });
})();

/* ---------- P25: FAQ - percakapan TOBA Assistant dipindah ke chatbot global
 (script.js, modul TOBI). Yang tersisa di halaman Events: kartu info
 Weekly Fun Game. Tanpa bubble percakapan statis lagi. ---------- */
/* Prompt 13: bagian Venue rutin (wfg-card) + FAQ + tabel kegiatan dihapus
   dari halaman Events. Data jadwal tetap ada di i18n.js (faq.wfg.*, faq.chat.*)
   dan tetap dipakai chatbot TOBI � hanya komponen tampilannya dihapus. */
function faqSection() {
 return '';
}

/* ---------- TOBALADIES storyline + founder (editorial) ----------
 Prompt 24/25: cerita komunitas kini dirender di communityPage (comm-story)
 untuk Tobaladies DAN Tobadeli; ladiesStory() lama tidak dipakai lagi. */
function ladiesStory() {
 return `
<section class="tl-story section-wrap"><div class="tl-story-grid">
 <div class="tl-story-copy">
 <p class="eyebrow accent-pink">${t('tl.story.eyebrow')}</p>
 <h2>${t('tl.story.h')}</h2>
 <p class="tl-lead">${t('tl.story.lead')}</p>
 <p>${t('tl.story.p1')}</p>
 <p>${t('tl.story.p2')}</p>
 </div>
</div></section>`
}

/* ---------- EVENTS - editorial timeline + preserved filters ---------- */
function eventsPage() {
 const labels = t('events.filters').split('|');
 const eventYears = [...new Set(
    events
      .map(e => String(e.year || '').trim())
      .filter(year => /^\d{4}$/.test(year))
  )].sort((a, b) => Number(b) - Number(a));

  const yearLabel = currentLang === 'en' ? 'Year' : 'Tahun';
  const allYearsLabel = currentLang === 'en'
    ? 'All Years'
    : 'Semua Tahun';
 return `
<section class="hero section-wrap" style="min-height:auto"><div class="hero-copy"><p class="eyebrow">${t('events.hero.eyebrow')}</p><h1>${t('events.hero.h')}</h1><p class="hero-subtitle">${t('events.hero.lede')}</p></div>
 <div class="page-hero" style="padding:0;grid-template-columns:1fr"><div class="photo-frame img-reveal" data-parallax="0.05"><img src="${photos.arena}" alt="${t('ui.illust.court')}"></div></div></section>
<section class="section-wrap"><div class="filters event-filters" id="eventFilters">
  ${labels.map((x, i) =>
    `<button class="filter-btn ${i === 0 ? 'active' : ''}"
      data-filter="${x}">${x}</button>`
  ).join('')}

  <label class="event-year-wrap">
    <span>${yearLabel}</span>
    <select id="eventYearFilter" class="event-year-filter">
      <option value="">${allYearsLabel}</option>
      ${eventYears.map(year =>
        `<option value="${year}">${year}</option>`
      ).join('')}
    </select>
  </label>
</div>
 <div class="event-grid events-scroll" id="eventGrid">${events.map(eventCard).join('')}</div>
 <div class="event-location" id="eventLocation">
 <div class="event-location-map">
  <iframe title="Lokasi Brickhouse The East, Duren Sawit - Google Maps"
   src="https://maps.google.com/maps?q=brickhouse%20the%20east%20duren%20sawit&z=16&output=embed"
   loading="lazy" referrerpolicy="no-referrer-when-downgrade"
   allowfullscreen></iframe>
 </div>
 <div class="event-location-info">
  <p class="eyebrow accent-orange">LOKASI</p>
  <h2>Brickhouse The East, Duren Sawit</h2>
  <p class="event-location-addr">Jl. Radin Inten II, Duren Sawit, Jakarta Timur</p>
  <a class="pill" href="https://www.google.com/maps/place/brickhouse+the+east+duren+sawit/data=!4m2!3m1!1s0x2e698d00550cb987:0xa95be3ee86524fc7" target="_blank" rel="noopener noreferrer">Lihat Lokasi</a>
  <div class="loc-facilities">
   <p class="loc-sub">Fasilitas venue</p>
   <ul class="loc-facility-list">
    <li><span class="loc-ico">??</span> Shower Facility</li>
    <li><span class="loc-ico">??</span> Canteen</li>
    <li><span class="loc-ico">???</span> Parking Spot</li>
    <li><span class="loc-ico">??</span> Musholla</li>
   </ul>
  </div>
  <div class="loc-nearby">
   <p class="loc-sub">Nearby Places</p>
   <ul class="loc-nearby-list">
    <li><a href="https://www.google.com/maps/search/?api=1&query=McDonald%27s+Duren+Sawit" target="_blank" rel="noopener noreferrer"><span class="loc-ico">??</span> McDonald's Duren Sawit</a></li>
    <li><a href="https://www.google.com/maps/search/?api=1&query=Burger+King+Duren+Sawit" target="_blank" rel="noopener noreferrer"><span class="loc-ico">??</span> Burger King Duren Sawit</a></li>
    <li><a href="https://www.google.com/maps/search/?api=1&query=Mie+Gacoan+Jakarta" target="_blank" rel="noopener noreferrer"><span class="loc-ico">??</span> Mie Gacoan</a></li>
    <li><a href="https://www.google.com/maps/search/?api=1&query=Kaizen+Heritage+Jakarta" target="_blank" rel="noopener noreferrer"><span class="loc-ico">?</span> Kaizen Heritage</a></li>
   </ul>
  </div>
 </div>
</div></section>`
}

/* ---------- MERCH - product focus, preserved filters + cart ---------- */
function merchPage() {
 const labels = t('merch.filters').split('|');
 return `
<section class="hero section-wrap" style="min-height:auto"><div class="hero-copy"><p class="eyebrow">${t('home.merch.eyebrow')}</p><h1>TOBA<br><span class="accent-orange">MERCH.</span></h1><p class="hero-subtitle">${t('merch.hero.lede')}</p></div></section>
<section class="section-wrap merch-page-wrap"><div class="filters merch-toolbar" id="productFilters">${labels.map((x, i) => `<button class="filter-btn ${i === 0? 'active' : ''}" data-filter="${x}">${x}</button>`).join('')}<button class="pill cart-toggle" id="toggleCart" type="button" aria-expanded="false" aria-controls="cartModal">${t('merch.cart.label')} <span id="cartCount">0</span></button></div>
 <div class="product-grid" id="productGrid">${products.map(productCardShop).join('')}</div>
 <!-- Prompt 23: order card - terpisah proporsional dari produk terakhir -->
 <aside class="gallery-cta merch-collab-cta"><p class="eyebrow accent-orange">${t('merch.collab.eyebrow')}</p><h2 class="gallery-cta-h">${t('merch.collab.h')}</h2><p class="gallery-cta-p">${t('merch.collab.p')}</p></aside><div class="order-actions"><a class="pill secondary" href="partnership.html">${t('merch.order.cta2')}</a></div></div>
</section>
<!-- FLOATING CART MODAL OVERLAY (bukan inline): panel tetap di atas halaman,
     backdrop gelap transparan, konten scroll mandiri. Keranjang + form
     pesanan + summary + CTA PESAN SEKARANG di dalam SATU modal. -->
<div class="cart-overlay" id="cartOverlay" hidden>
 <div class="cart-modal" role="dialog" aria-modal="true" aria-label="${t('merch.cart.label')}">
  <header class="cart-head">
   <h3>${t('merch.cart.title')}</h3>
   <span class="cart-head-count" id="cartHeadCount">0</span>
   <button class="cart-close" id="cartClose" type="button" aria-label="${t('merch.cart.close')}">&times;</button>
  </header>
  <div class="cart-body" id="cartBody"></div>
  <footer class="cart-foot">
    <div class="cart-sum">
      <span>${t('merch.cart.totalqty')} <b id="cartSumQty">0</b></span>
      <span>${t('merch.total')} <b id="cartSumTotal">Rp 0</b></span>
      <span class="cart-ship-note">${t('merch.cart.shipnote')}</span>
    </div>

    <p class="cart-send-instruction">${t('merch.cart.sendnote')}</p>

    <button class="cart-cta" id="checkoutIG" type="button">
      ${t('merch.cart.cta')}
    </button>
  </footer>
 </div>
</div>
<div class="cart-clipboard-fallback" id="cartClipboardFallback" hidden><textarea readonly id="cartClipboardText" rows="10"></textarea><p><small>${t('merch.cart.copyfail')}</small></p></div>`
}

/* ---------- GALLERY - editorial, live API ---------- */
function renderGalleryPageShell() {
 const labels = t('gallery.filters').split('|');
 const phOpts = t('gallery.ph.all');
 /* Foto/hal: 12/24/50/100 � default 100 (terlihat lebih banyak sekaligus). */
 const perOpts = [12, 24, 50, 100].map(n => `<option value="${n}"${n === 100 ? ' selected' : ''}>${n}</option>`).join('');
 const searchHint = t('gallery.search.hint');
 return `
<section class="gallery-hero-blur">
 <section class="hero gallery-hero section-wrap" style="min-height:auto">
   <div class="hero-copy gallery-hero-copy">
    <p class="eyebrow">${t('gallery.hero.eyebrow')}</p>
    <h1 class="gallery-hero-title" id="galleryHeroTitle" title="${t('gallery.hero.hint')}">${t('gallery.hero.h1')} <span class="gh-accent" data-gh-accent>${t('gallery.hero.h2')}</span></h1>
    <p class="hero-subtitle">${t('gallery.hero.lede.live')}</p>
   </div>
   <!-- MOMEN SERU Highlight: satu foto dinamis (API, acak dari terbaru)
        DI BAWAH teks. Daftar foto samping (broken image/alt text) dihapus. -->
   <div class="gh-highlight" id="ghHighlight" aria-live="polite"></div>
 </section>
</section>
 <!-- section Momen Pilihan (5 foto kanan + label) dihapus: grid koleksi
      di bawah sudah menampilkan semua foto; judul hero dipindah ke tengah -->
<section class="gallery-shell"><div class="section-wrap wide" style="padding-top:clamp(28px,4vh,56px)">
 <div class="filters filters-scroll" id="galleryFilters">${labels.map((x, i) => `<button class="filter-btn ${i === 0? 'active' : ''}" data-filter="${x}">${x}</button>`).join('')}</div>
 <div class="gallery-tools">
   <div class="gallery-search-wrap">
    <input class="gallery-search" id="gallerySearch" type="search" placeholder="${t('gallery.search.ph')}" aria-label="${t('gallery.search.ph')}">
    <p class="gallery-search-hint">${searchHint}</p>
   </div>
   <select class="gallery-select" id="galleryEvent" aria-label="${t('gallery.ev.all')}"><option value="">${t('gallery.ev.all')}</option></select>
   <select class="gallery-select" id="galleryPhotographer" aria-label="${t('gallery.ph.all')}"><option value="">${phOpts}</option></select>
   <label class="gallery-perpage" id="galleryPerPageWrap"><span>Halaman</span><select class="gallery-select gallery-select-sm" id="galleryPerPage" aria-label="Halaman">${perOpts}</select></label>
 </div>
 <div class="gallery-meta"><p class="gallery-count" id="galleryCount" aria-live="polite"></p></div>
 <div id="galleryStatus"></div><div class="gallery-grid" id="galleryGrid"></div>
 <div class="gallery-pager" id="galleryPager" hidden>
   <button class="gallery-pbtn" id="galleryPrev" type="button" aria-label="${t('gallery.prev')}">�</button>
   <label class="gallery-jump"><span>${t('gallery.page')}</span><select class="gallery-select gallery-select-sm" id="galleryJump" aria-label="${t('gallery.page')}"></select></label>
   <p class="gallery-pageinfo" id="galleryPageInfo"></p>
   <button class="gallery-pbtn" id="galleryNext" type="button" aria-label="${t('gallery.next')}">�</button>
 </div>
 <div class="venue-note" style="margin-top:35px">${t('gallery.hero.lede')}</div></div>${galleryClosingCta()}${photoPartnerCredit()}</section>`
}

/* ---------- PARTNERSHIP - simple premium - cinematic sports ---------- */
function partnershipPage() {
 const pImg = 'assets/img/partnership/';
 return `
<section class="hero-p">
 <div class="hp-inner section-wrap">
 <p class="eyebrow hp-eyebrow">${t('part.hero.eyebrow')}</p>
 <h1>
 ${t('part.hero.h1')}
 <br>
 <span class="accent-orange">
 ${currentLang === 'en'
? t('part.hero.h2').replace(' WITH TOBA!', '')
 : t('part.hero.h2')}
 </span>
 ${currentLang === 'en'
? '<br><span class="accent-orange">WITH TOBA!</span>'
 : ''}
 </h1>
 <p class="hero-subtitle">${t('part.hero.lede')}</p>
 <div class="hero-actions"><a class="pill" href="#partnerForm">${t('part.cta.submit')}</a></div>
 <div class="hp-prev">
 <p class="hp-prev-label">${t('part.prev.label')}</p>
 <div class="hp-logos" data-reveal-step>
 <img src="${pImg}Logo Decathlon - Blue@2x.png" alt="Decathlon" loading="lazy">
 <img src="${pImg}SUMMAREON MALL BEKASI LOGO.png" alt="Summarecon Mall Bekasi" loading="lazy">
 </div>
 </div>
 </div>
</section>

<section class="part-opp-wrap" id="collabOpps">
 <div class="section-wrap">
 <div class="po-head" data-reveal-step>
 <p class="eyebrow">${t('part.ways')}</p>
 <h2>${t('part.h')}</h2>
 </div>
 <div class="po-court" aria-hidden="true" data-reveal-step>
 <div class="pc-layer pc-back" data-parallax="0.06"><svg class="pc-svg" viewBox="${-HW} ${-HH} ${HW*2} ${HH*2}" fill="none" stroke="#315A3B" stroke-opacity=".28" stroke-width="2.2" preserveAspectRatio="xMidYMid slice">${COURT_MARKINGS}</svg></div>
 <div class="pc-layer pc-mid" data-parallax="0.1"><svg class="pc-svg" viewBox="${-HW} ${-HH} ${HW*2} ${HH*2}" fill="none" stroke="#E8722A" stroke-opacity=".4" stroke-width="2" preserveAspectRatio="xMidYMid slice">${COURT_MARKINGS}</svg></div>
 <div class="pc-layer pc-front"><svg class="pc-svg" viewBox="${-HW} ${-HH} ${HW*2} ${HH*2}" fill="none" stroke="#242522" stroke-opacity=".5" stroke-width="1.6" preserveAspectRatio="xMidYMid slice">${COURT_MARKINGS}</svg></div>
 </div>
 <div class="po-tabs" data-reveal-step>
 <div class="po-tablist" role="tablist">${['k1','k2','k3','k4'].map((k,i)=>`<button class="po-tab${i===0?' active':''}" role="tab" data-cat="${k}" aria-selected="${i===0}">${t('part.'+k+'.t')}</button>`).join('')}</div>
 <div class="po-panels">${['k1','k2','k3','k4'].map((k,i)=>`<div class="po-panel${i===0?' active':''}" data-cat="${k}" role="tabpanel"><ul>${t('part.'+k+'.d').split('|').map(b=>`<li>${b}</li>`).join('')}</ul></div>`).join('')}</div>
 </div>
 <p class="po-more" data-reveal-step><span class="pm-1">${t('part.opp.more1')}</span><br><span class="pm-2">${t('part.opp.more2')}</span></p>
 </div>
</section>

<section class="section-wrap collab-showcase" id="pastCollabs">
 <div class="cs-intro" data-reveal-step>
 <p class="eyebrow">${t('cs.label')}</p>
 <h2>3X3 AUGUST RUSH</h2>
 <div class="cs-brands">
 <img src="${pImg}Logo Decathlon - Blue@2x.png" alt="Decathlon" loading="lazy">
 <img src="${pImg}SUMMAREON MALL BEKASI LOGO.png" alt="Summarecon Mall Bekasi" loading="lazy">
 </div>
 </div>
 <div class="cs-event" data-reveal-step>
 <figure class="cs-photo cs-a photo-frame"><img src="${pImg}IMG_4124.JPG" alt="${t('cs.alt')}"></figure>
 <figure class="cs-photo cs-b photo-frame"><img src="${pImg}IMG_4109.JPG" alt="${t('cs.alt')}" loading="lazy"></figure>
 <figure class="cs-photo cs-poster photo-frame"><img src="${pImg}fix poster smb.jpeg" alt="${t('cs.poster.alt')}"></figure>
 </div>
</section>

<section class="section-wrap part-inquiry" id="partnerForm">
 <div class="pi-grid">
 <div class="pi-copy" data-reveal-step>
 <p class="eyebrow">${t('part.form.eyebrow')}</p>
 <h2>${t('part.form.h')}</h2>
 <p class="lede">${t('part.form.lede')}</p>
 <div class="pi-contact">
 <a
 href="https://wa.me/6281285704946?text=Halo%20TOBA%20Community%2C%20saya%20tertarik%20untuk%20membahas%20peluang%20partnership%20atau%20kolaborasi%20bersama%20TOBA.%20Saya%20ingin%20berdiskusi%20lebih%20lanjut%20mengenai%20kemungkinan%20kerja%20sama%20ini.%20Terima%20kasih."
 target="_blank"
 rel="noopener noreferrer"
 >${t('part.contact.h')}</a>
 </div>
 </div>
 <form class="form-card" id="partnerInquiryForm"><div class="form-grid"><div class="field"><label for="name">${t('part.name')}</label><input id="name" name="name" required placeholder="${t('part.name.ph')}"></div><div class="field"><label for="org">${t('part.org')}</label><input id="org" name="org" placeholder="${t('part.org.ph')}"></div><div class="field"><label for="email">${t('part.contact')}</label><input id="email" name="email" required placeholder="${t('part.contact.ph')}"></div><div class="field"><label for="interest">${t('part.interest')}</label><select id="interest" name="interest"><option value="brand_product">${t('part.opt1')}</option><option value="event_tournament">${t('part.opt2')}</option><option value="coaching">${t('part.opt3')}</option><option value="official_crew">${t('part.opt4')}</option></select></div><div class="field"><label for="timing">${t('part.timing')}</label><input id="timing" name="timing" placeholder="${t('part.timing.ph')}"></div><div class="field"><label for="location">${t('part.location')}</label><input id="location" name="location" placeholder="${t('part.location.ph')}"></div><div class="field full"><label for="message">${t('part.message')}</label><textarea id="message" name="message" rows="4" required placeholder="${t('part.message.ph')}"></textarea></div><div class="field full"><button class="btn" type="submit">${t('part.send')}</button></div></div></form>
 </div>
</section>`
}

const page = document.body.dataset.page; const appEl = document.getElementById('app');
const renderers = { home, tobaladies: () => communityPage('tobaladies'), tobadeli: () => communityPage('tobadeli'), events: eventsPage, merchandise: merchPage, gallery: renderGalleryPageShell, partnership: partnershipPage };
if (page!== 'game') { appEl.innerHTML = (renderers[page] || home)(); }
document.querySelector(`[data-nav="${page}"]`)?.classList.add('active'); document.getElementById('year').textContent = new Date().getFullYear();

/* ---------- partnership: interactive categories (one-time binding) ----------
 Bind via delegation so it survives language re-renders. */
document.addEventListener('click', e => {
 const tab = e.target.closest('.po-tab');
 if (!tab) return;
 const scope = tab.closest('.po-tabs');
 if (!scope) return;
 scope.querySelectorAll('.po-tab').forEach(b => { b.classList.toggle('active', b === tab); b.setAttribute('aria-selected', b === tab? 'true' : 'false'); });
 scope.querySelectorAll('.po-panel').forEach(p => p.classList.toggle('active', p.dataset.cat === tab.dataset.cat));
});

/* ---------- partnership: automatic tab rotation ---------- */
(() => {
 const ROTATION_DELAY = 4000;

 setInterval(() => {
 const scope = document.querySelector('.po-tabs');

 if (!scope ||!scope.getClientRects().length) return;

 // Jangan berpindah ketika pengunjung sedang berinteraksi
 if (
 scope.matches(':hover') ||
 scope.contains(document.activeElement)
 ) return;

 const tabs = [...scope.querySelectorAll('.po-tab')];

 if (tabs.length < 2) return;

 const activeIndex = tabs.findIndex(tab =>
 tab.classList.contains('active')
 );

 const nextIndex = (activeIndex + 1) % tabs.length;

 tabs[nextIndex].click();
 }, ROTATION_DELAY);
})();

/* ---------- nav: mega menu (desktop) + accordion drawer (mobile) ---------- */
(function () {
 const explore = document.getElementById('navExplore');
 const mega = document.getElementById('megaMenu');
 if (!explore ||!mega) return;
 const header = explore.closest('.site-header');
 const mq = window.matchMedia('(max-width: 1000px)');

 function openMega() { mega.hidden = false; requestAnimationFrame(() => { mega.classList.add('open'); explore.setAttribute('aria-expanded', 'true'); header?.classList.add('menu-context') }) }
 function closeMega() { mega.classList.remove('open'); explore.setAttribute('aria-expanded', 'false'); header?.classList.remove('menu-context'); setTimeout(() => { if (!mega.classList.contains('open')) mega.hidden = true }, 300) }

 explore.addEventListener('click', e => { e.stopPropagation(); e.preventDefault(); mega.classList.contains('open')? closeMega() : openMega() });
 document.addEventListener('click', e => { if (mega.classList.contains('open') &&!e.target.closest('.main-nav') &&!e.target.closest('#navExplore')) closeMega() });
 document.addEventListener('keydown', e => { if (e.key === 'Escape' && mega.classList.contains('open')) { closeMega(); explore.focus() } });
})();

const menuToggle = document.getElementById('menuToggle'), nav = document.getElementById('mainNav');
const backdrop = document.createElement('div');
backdrop.className = 'nav-backdrop';
/* the scrollable middle of the drawer - head + footer stay fixed */
nav.querySelector('.mega')?.classList.add('drawer-scroll');
document.body.appendChild(backdrop);

function setGroup(group, open) {
 group.classList.toggle('open', open);
 group.querySelector('.mega-label')?.setAttribute('aria-expanded', String(open));
}

function closeNav() {
 nav.classList.remove('open');
 menuToggle.classList.remove('open');
 menuToggle.setAttribute('aria-expanded', 'false');
 backdrop.classList.remove('show');
 document.documentElement.style.overflow = '';
 document.body.style.overflow = '';
 /* reset accordion state so no group stays open for the next visit */
 nav.querySelectorAll('.mega-group.open').forEach(g => setGroup(g, false));
}
window.closeNav = closeNav;

menuToggle.addEventListener('click', () => {
 const open = nav.classList.toggle('open');
 menuToggle.classList.toggle('open', open);
 menuToggle.setAttribute('aria-expanded', String(open));
 /* lock the page behind the drawer */
 document.documentElement.style.overflow = open? 'hidden' : '';
 document.body.style.overflow = open? 'hidden' : '';
 backdrop.classList.toggle('show', open);
 if (open) {
 /* the mega markup renders as the drawer accordion - always visible */
 const megaMenu = document.getElementById('megaMenu');
 if (megaMenu) megaMenu.hidden = false;
 nav.querySelector('.drawer-close')?.focus();
 } else {
 menuToggle.focus();
 }
});

/* accordion drawer: buka-tutup sederhana (klik lagi = tutup).
   Wrapper .acc-panel tetap dibuat untuk struktur CSS, tapi tanpa
   animasi tinggi yang bikin jarak kategori melebar. */
nav.querySelectorAll('.mega-group').forEach(group => {
 if (!group.querySelector('.acc-panel')) {
 const panel = document.createElement('div');
 panel.className = 'acc-panel';
 const links = [...group.querySelectorAll('.nav-link')];
 links.forEach(l => panel.appendChild(l));
 group.appendChild(panel);
 }
 const label = group.querySelector('.mega-label');
 if (!label) return;
 label.setAttribute('role', 'button');
 label.setAttribute('tabindex', '0');
 label.setAttribute('aria-expanded', 'false');
 const toggle = () => {
 const wasOpen = group.classList.contains('open');
 nav.querySelectorAll('.mega-group.open').forEach(g => setGroup(g, false));
 if (!wasOpen) setGroup(group, true);
 };
 label.addEventListener('click', toggle);
 label.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle() } });
});

/* backdrop click closes */
backdrop.addEventListener('click', () => closeNav());
nav.querySelector('.drawer-close')?.addEventListener('click', () => closeNav());
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeNav));
/* Escape also closes the drawer */
document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { closeNav(); menuToggle.focus() } });

/* REDESIGN TOBI: tombol TOBI/HELP di drawer navbar dihapus (dari HTML &
handler) - chatbot cukup diakses lewat SATU launcher floating kanan-bawah. */

/* PROMPT 2 Mobile Flip: orientasi berubah saat drawer terbuka - nav-scroll
 menyesuaikan ulang lewat resize; tidak ada yang tertutup header/CTA. */
window.addEventListener('orientationchange', () => {
 if (nav.classList.contains('open')) {
 nav.style.height = '100dvh';
 setTimeout(() => { nav.style.height = ''; }, 120);
 }
});

/* ---------- toast ---------- */
let toastTimer; function toast(msg) { const el = document.getElementById('toast'); el.textContent = msg; el.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 2600) }

/* ---------- filters (preserved behavior) ----------
 Task 3 fix: filter kini di-scope per container (agenda vs events), pakai
 closest() pada container itu sendiri, dan language re-render memasang ulang
 listener lewat setFilterButtons() sehingga tombol tetap berfungsi. */
const ALL_FILTERS = ['all', 'all events', 'semua event', 'semua acara', 'semua'];
function setFilter(container, selector, filter) {
  if (container) container.querySelectorAll('[data-filter]').forEach(b => b.classList.toggle('active', b.dataset.filter === filter));
  const cards = container ? container.closest('section').querySelectorAll(selector) : document.querySelectorAll(selector);
  cards.forEach(card => {
    const category = (card.dataset.category || '').toLowerCase();
    const f = filter.toLowerCase();
    const show = ALL_FILTERS.includes(f) || category === f || category.includes(f);
    card.style.display = show ? '' : 'none';
  });
}

let activeEventCategoryFilter = '';

function applyEventPageFilters() {
  const year = document.getElementById('eventYearFilter')?.value || '';

  document.querySelectorAll('#eventGrid .event-card').forEach(card => {
    const category = (card.dataset.category || '').toLowerCase();

    const matchesCategory =
      !activeEventCategoryFilter ||
      category.includes(activeEventCategoryFilter);

    const matchesYear =
      !year || card.dataset.eventYear === year;

    card.style.display =
      matchesCategory && matchesYear ? '' : 'none';
  });
}

function setFilterButtons() {
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-filter]'); if (!b) return;
    const container = b.closest('.filters'); if (!container) return;
    /* PROMPT 6: label dipetakan ke kategori/komunitas data yang sesungguhnya. */
    const FILTER_MAP = {
      'All Events': null, 'Semua Event': null, 'All': null, 'Semua': null,
      'Fun Game': 'fun game',
      'Workshop': 'workshop',
      'Tournament': 'tournament'
    };
    const raw = b.dataset.filter;
    const mapped = Object.prototype.hasOwnProperty.call(FILTER_MAP, raw)
      ? FILTER_MAP[raw]
      : raw.toLowerCase();

    if (container.id === 'eventFilters') {
      activeEventCategoryFilter = mapped || '';

      container.querySelectorAll('[data-filter]').forEach(button => {
        button.classList.toggle('active', button === b);
      });

      applyEventPageFilters();
      return;
    }

    setFilter(container, '.event-card, .product-card', mapped || raw);
  });
}
setFilterButtons();
document.addEventListener('change', e => {
  if (e.target.id === 'eventYearFilter') {
    applyEventPageFilters();
  }
});
/* Prompt 9 / Task 3: semua filter (events, agenda, merch) kini pakai
 setFilterButtons() di atas - satu mekanisme, re-bind aman setelah re-render. */
if (document.body.dataset.page === 'events' ||
    document.body.dataset.page === 'home' ||
    /* PROMPT 26: halaman komunitas ikut memuat data event dari Sheets yang
       sama, supaya agenda komunitas sinkron dengan Admin Event. */
    document.body.dataset.page === 'tobaladies' ||
    document.body.dataset.page === 'tobadeli') {
  loadPublishedEvents();
}
/* PROMPT MERCH: katalog produk dari tab Sheets "Merchandise" (bukan statis).
   Dimuat hanya di halaman merchandise; jika gagal, error UI + retry. */
if (
  document.body.dataset.page === 'merchandise' ||
  document.body.dataset.page === 'home'
) {
  loadMerchProducts();
}
/* ---------- P22: keranjang belanja + checkout WhatsApp ----------
 Nomor WA resmi TOBA yang sudah ada di konfigurasi (footer): 6281285704946.
 Tidak ada klaim pembayaran/pesanan - hanya template pesan rapi ke admin. */
const TOBA_WA = '6281285704946';

let cart = []; // { p, qty, color, size }
const CART_KEY = 'toba.cart.v1';
const CART_FORM_KEY = 'toba.cart.form';
const SIZES = ['S', 'M', 'L', 'XL', 'XXL'];


const getLinePrice = line => {
  if (
    line.unitPrice != null &&
    Number.isFinite(Number(line.unitPrice))
  ) {
    return Number(line.unitPrice);
  }

  const variants = Array.isArray(line.p?.variants)
    ? line.p.variants
    : [];

  const variant = variants.find(v =>
    (v.model || '') === (line.model || '') &&
    (v.color || '') === (line.color || '') &&
    (v.size || '') === (line.size || '')
  );

  return variant?.price != null
    ? Number(variant.price)
    : Number(line.p?.price) || 0;
};

const isLinePurchasable = line =>
  !line.p?.availabilityStatus ||
  line.p.availabilityStatus === "available";

const cartTotal = () =>
  cart.reduce((sum, line) =>
    sum + (isLinePurchasable(line)
      ? getLinePrice(line) * line.qty
      : 0), 0
  );

// Jumlah seluruh produk yang tersimpan di keranjang.
  const cartCount = () =>
    cart.reduce((sum, line) => sum + line.qty, 0);

  // Jumlah produk yang benar-benar bisa dipesan.
  const orderCartCount = () =>
    cart.reduce((sum, line) =>
      sum + (isLinePurchasable(line) ? line.qty : 0), 0
    );


function saveCart() {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(
      cart.map(line => ({
        id: line.p.name,
        qty: line.qty,
        model: line.model || '',
        color: line.color || '',
        size: line.size || '',
        unitPrice: getLinePrice(line),
        imageUrl: line.imageUrl || ''
      }))
    ));
  } catch (_) {}
}

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (!raw) return;

    const rows = JSON.parse(raw) || [];

    cart = rows.map(row => {
      const p = products.find(item => item.name === row.id);
      if (!p) return null;

      const variants = Array.isArray(p.variants) ? p.variants : [];

      const model = row.model || '';
      const color = row.color || '';
      const size = row.size || '';

      const variant = variants.find(v =>
        (v.model || '') === model &&
        (v.color || '') === color &&
        (v.size || '') === size
      );

      return {
        p,
        qty: Math.max(1, Number(row.qty) || 1),
        model,
        color,
        size,
        unitPrice: variant?.price != null
          ? Number(variant.price)
          : (row.unitPrice != null
              ? Number(row.unitPrice)
              : Number(p.price) || 0),
        imageUrl: variant?.imageUrl || row.imageUrl || p.img || ''
      };
    }).filter(Boolean);
  } catch (_) {
    cart = [];
  }
}


loadCart();

const isMerchPage = () =>
  document.body.dataset.page === 'merchandise';

function cartVariantOptions(options, selected) {
  return options.map(value => `
    <option value="${value}" ${value === selected ? 'selected' : ''}>
      ${value}
    </option>
  `).join('');
}

function getMerchVariantImage(product, color) {
  if (!product) return '';

  const images = Array.isArray(product.images)
    ? product.images
    : [];

  const mainImage = product.img || images[0] || '';

  if (!color) return mainImage;

  const colorOrder = ['Blue', 'Pink', 'Purple', 'Red'];

  const index = colorOrder.findIndex(
    c => c.toLowerCase() === String(color).trim().toLowerCase()
  );

  if (index === -1) return mainImage;

  return images[index] || mainImage;
}



function renderCartUI() {
  document.querySelectorAll('#cartCount').forEach(el => {
    el.textContent = cartCount();
  });

  const head = document.getElementById('cartHeadCount');
  if (head) head.textContent = cartCount();

  if (!isMerchPage()) return;

  const body = document.getElementById('cartBody');
  if (!body) return;

  const previousScrollTop = body.scrollTop;

  const escapeCart = value => String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

  if (!cart.length) {
    /* PROMPT 2 FIX: empty cart = CTA belanja, BUKAN kolaborasi.
       Label dari key baru merch.cart.buy (BELI SEKARANG / BUY NOW) dan
       tujuan katalog Merchandise (merchandise.html) - bukan partnership. */
    body.innerHTML = `
      <div class="cart-empty-state">
        <p class="cart-empty">${t('merch.empty')}</p>
        <a class="pill cart-browse" href="merchandise.html">
          ${t('merch.cart.buy')}
        </a>
      </div>
    `;
    /* sembunyikan form + tombol PESAN SEKARANG saat keranjang kosong:
       tidak ada order Rp 0, tidak membuka IG DM. */
    const footEmpty = document.querySelector('.cart-foot');
    if (footEmpty) footEmpty.hidden = true;
    const formEl = body.querySelector('.cart-form');
    if (formEl) formEl.hidden = true;
    return;
  } else {
    body.innerHTML = `
      <div class="cart-items">
        ${cart.map((line, i) => {
          const purchasable = isLinePurchasable(line);
          const price = getLinePrice(line);
          const image = line.imageUrl || line.p.img || '';
          const unavailableLabel =
            line.p.availabilityStatus === "sold_out"
              ? "Sold Out"
              : "Coming Soon";

          const variants = [
            line.model ? `
              <div class="cart-variant">
                <span>Model</span>
                <strong>${escapeCart(line.model)}</strong>
              </div>
            ` : '',
            line.color ? `
              <div class="cart-variant">
                <span>Warna</span>
                <strong>${escapeCart(line.color)}</strong>
              </div>
            ` : '',
            line.size ? `
              <div class="cart-variant">
                <span>Ukuran</span>
                <strong>${escapeCart(line.size)}</strong>
              </div>
            ` : ''
          ].filter(Boolean).join('');

          return `
            <article class="cart-line" data-tone="${escapeCart(line.p.tone || 'neutral')}">
              ${image ? `
                <img
                  class="cart-thumb"
                  src="${escapeCart(image)}"
                  alt="${escapeCart(line.p.name)}"
                  loading="lazy"
                  onerror="this.style.display='none'"
                >
              ` : ''}

              <div class="cart-info">
                <div class="cart-product-heading">
                  <strong>${escapeCart(line.p.name)}</strong>
                  <span class="cart-item-price">
                    ${purchasable ? money(price) : 'Tidak dihitung'}
                  </span>
                </div>

                <div class="cart-variants">
                  ${variants || '<span>Varian standar</span>'}
                </div>

                <div class="cart-item-actions">
                  ${purchasable ? `
                    <div class="cart-qty">
                      <button
                        type="button"
                        class="cart-step"
                        data-cart-step="-1"
                        data-cart-line="${i}"
                      >−</button>

                      <span>${line.qty}</span>

                      <button
                        type="button"
                        class="cart-step"
                        data-cart-step="1"
                        data-cart-line="${i}"
                      >+</button>
                    </div>
                  ` : `
                    <strong class="cart-unavailable-label">
                      ${unavailableLabel}
                    </strong>
                  `}

                  <button
                    type="button"
                    class="cart-del"
                    data-cart-del="${i}"
                  >Hapus</button>
                </div>

                  ${purchasable ? `
                    <div class="cart-line-subtotal">
                      Subtotal
                      <strong>${purchasable ? money(price * line.qty) : '—'}</strong>
                    </div>
                  ` : `
                    <div class="cart-line-subtotal cart-line-unavailable">
                      <strong>Produk tidak tersedia untuk dibeli</strong>
                    </div>
                  `}
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;

    restoreCartForm();
  }

  const q = document.getElementById('cartSumQty');
  const total = document.getElementById('cartSumTotal');

  if (q) q.textContent = cartCount();
  if (total) total.textContent = money(cartTotal());

  requestAnimationFrame(() => {
  body.scrollTop = previousScrollTop;
});
}

function restoreCartForm(){
 const body = document.getElementById('cartBody');
 if (!body) return;
 body.querySelector('.cart-form')?.remove();
 const saved = (() => { try { return JSON.parse(localStorage.getItem(CART_FORM_KEY) || '{}'); } catch(_){ return {}; } })();
 const val = v => String(v || '').replace(/"/g, '&quot;');
 const el = document.createElement('form');
 el.className = 'cart-form';
 el.innerHTML = `
  <p class="cart-form-title">${t('merch.cart.formtitle')}</p>
  <label>${t('merch.cart.name')} <input type="text" name="name" required value="${saved.name || ''}"></label>
  <label>${t('merch.cart.wa')} <input type="tel" name="wa" required value="${saved.wa || ''}"></label>
  <label>${t('merch.cart.ig')} <input type="text" name="ig" value="${saved.ig || ''}"></label>
  <label>${t('merch.cart.addr')} <input type="text" name="addr" required value="${saved.addr || ''}"></label>
  <label>${t('merch.cart.note')} <textarea name="note" rows="2">${saved.note || ''}</textarea></label>`;
 el.addEventListener('input', () => {
  const f = new FormData(el);
  try { localStorage.setItem(CART_FORM_KEY, JSON.stringify({ name: f.get('name'), wa: f.get('wa'), ig: f.get('ig'), addr: f.get('addr'), note: f.get('note') })); } catch(_){}
 });
 body.appendChild(el);
}

function buildOrderMsg(data) {
  const maxChars = 850;

  const header = [
    "PESANAN TOBA COMMUNITY",
    `Nama: ${data.name}`,
    `WhatsApp: ${data.wa}`,
    `Instagram: ${data.ig || "-"}`,
    `Alamat: ${data.addr}`,
    "",
    "DETAIL PESANAN:"
  ].join("\n");

  const items = cart
    .filter(isLinePurchasable)
    .map(line => {
      const variants = [
        line.model,
        line.color,
        line.size
      ].filter(Boolean);

      const name = variants.length
        ? `${line.p.name} (${variants.join(", ")})`
        : line.p.name;

      const subtotal = getLinePrice(line) * line.qty;

      return `${name} x${line.qty} — ${money(subtotal)}`;
    });

  const total = [
    "",
    `Total: ${orderCartCount()} item`,
    money(cartTotal()),
    `Catatan: ${data.note || "-"}`
  ].join("\n");

  const parts = [];
  let current = header;

  items.forEach(item => {
    const candidate = `${current}\n${item}`;

    if (candidate.length > maxChars && current !== header) {
      parts.push(current);
      current = `LANJUTAN PESANAN:\n${item}`;
    } else {
      current = candidate;
    }
  });

  current += total;

  if (current.length <= maxChars) {
    parts.push(current);
  } else {
    parts.push(current);
  }

  return parts.map((part, i) =>
    `PESANAN ${i + 1}/${parts.length}\n${part}`
  );
}
let cartSubmitting = false;
/* expose utk debugging/QA - tidak mempengaruhi perilaku produksi */
window.__buildOrderMsg = buildOrderMsg;
async function submitOrder(){
 if (!cart.length){ toast(t('merch.empty')); return; }
const availableCart = cart.filter(isLinePurchasable);

if (!availableCart.length) {
  toast("Belum ada produk yang tersedia untuk dipesan.");
  return;
}
 if (cartSubmitting) return; /* cegah submit ganda */
 const body = document.getElementById('cartBody');
 const f = body && body.querySelector('.cart-form');
 if (!f){ toast(t('merch.cart.errform')); return; }
 const data = Object.fromEntries(new FormData(f).entries());
 
const missing = [];

if (!String(data.name || '').trim()) {
  missing.push({
    field: 'name',
    label: t('merch.cart.name')
  });
}

if (!String(data.wa || '').trim()) {
  missing.push({
    field: 'wa',
    label: t('merch.cart.wa')
  });
}

if (!String(data.addr || '').trim()) {
  missing.push({
    field: 'addr',
    label: t('merch.cart.addr')
  });
}

const oldError = f.querySelector('.cart-validation-note');
if (oldError) oldError.remove();

f.querySelectorAll('[aria-invalid="true"]').forEach(el => {
  el.removeAttribute('aria-invalid');
});

if (missing.length) {
  const error = document.createElement('div');
  error.className = 'cart-validation-note';
  error.setAttribute('role', 'alert');
  error.textContent =
    'Mohon lengkapi data berikut: ' +
    missing.map(item => item.label).join(', ') + '.';

  const firstLabel = f.querySelector('label');
  f.insertBefore(error, firstLabel);

  missing.forEach(item => {
    const field = f.querySelector(`[name="${item.field}"]`);
    if (field) field.setAttribute('aria-invalid', 'true');
  });

  const firstMissing = f.querySelector(
    `[name="${missing[0].field}"]`
  );

  error.scrollIntoView({
    behavior: 'smooth',
    block: 'center'
  });

  if (firstMissing) {
    firstMissing.focus({ preventScroll: true });
  }

  return;
}

cartSubmitting = true;
const msg = buildOrderMsg(data);
const btn = document.getElementById('checkoutIG');
const oldLabel = btn.textContent;

// Buka tab Instagram langsung saat tombol diklik.
const igWindow = window.open('about:blank', '_blank');

btn.disabled = true;

try {
  const firstMessage = msg[0];

  await navigator.clipboard.writeText(firstMessage);

  const fb = document.getElementById('cartClipboardFallback');
  const ta = document.getElementById('cartClipboardText');

  if (fb && ta) {
    fb.hidden = false;

    fb.innerHTML = `
      <strong>Pesan pesanan berhasil dibuat (${msg.length} bagian).</strong>
      <p>Bagian pertama sudah disalin. Salin bagian berikutnya secara berurutan.</p>
      <div id="cartMessageParts"></div>
    `;

    const container = fb.querySelector('#cartMessageParts');

    msg.forEach((message, index) => {
      const copyButton = document.createElement('button');
      copyButton.type = 'button';
      copyButton.className = 'cart-cta';
      copyButton.textContent = `Salin Pesan ${index + 1}/${msg.length}`;

      copyButton.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(message);
          toast(`Pesan ${index + 1} berhasil disalin.`);
        } catch (_) {
          ta.value = message;
          ta.focus();
          ta.select();
          toast('Silakan salin teks yang ditampilkan.');
        }
      });

      container.appendChild(copyButton);
    });

    ta.value = firstMessage;
  }

  toast('Pesan pertama berhasil disalin.');
} catch (_) {
  toast('Gagal menyalin pesan. Periksa izin clipboard browser.');
} finally {
  btn.disabled = false;
  btn.textContent = oldLabel;
  cartSubmitting = false;
}

window.open(
  'https://www.instagram.com/tobaladies.basketball/',
  '_blank',
  'noopener'
);

 /* langkah terakhir: buka IG resmi Tobaladies - user paste & kirim manual.
   JANGAN klaim terkirim otomatis. URL asli dari konfigurasi footer. */
 if (igWindow && !igWindow.closed) {
  igWindow.location.href =
    'https://www.instagram.com/tobaladies.basketball/';
}
}
function openCart(){
 const ov = document.getElementById('cartOverlay');
 if (!ov || !isMerchPage()) return;
 ov.hidden = false;
 document.body.style.overflow = 'hidden';
 renderCartUI();
 restoreCartForm();
}
function closeCart(){
 const ov = document.getElementById('cartOverlay');
 if (!ov) return;
 ov.hidden = true;
 document.body.style.overflow = '';
 const fb = document.getElementById('cartClipboardFallback');
 if (fb) fb.hidden = true;
}
document.addEventListener('click', e => {
  const detailButton = e.target.closest('[data-product-detail]');
  if (detailButton && isMerchPage()) {
    e.preventDefault();
    openMerchProductDetail(detailButton.dataset.productDetail);
    return;
  }
  const cartToggle = e.target.closest('#toggleCart');
  const checkoutButton = e.target.closest('#checkoutIG');

  if (checkoutButton) {
    e.preventDefault();
    submitOrder();
    return;
  }

  if (cartToggle) {
    e.preventDefault();
    openCart();
    return;
  }
 /* Homepage merch preview: kartu / ikon keranjang / LIHAT PRODUK ?
   navigasi ke halaman Merchandise. TIDAK menambah ke keranjang. */
 const goMerch = e.target.closest('.product-preview') || e.target.closest('.product-preview .add-cart') || e.target.closest('.product-preview .pill-view');
 if (goMerch && document.body.dataset.page !== 'merchandise'){ e.preventDefault(); location.href = 'merchandise.html'; return; }
 const add = e.target.closest('[data-product]');
 if (add && isMerchPage()) {
  const p = products[Number(add.dataset.product)];
  const line = cart.find(l => l.p === p && l.size === (p.sizes ? p.sizes[0] : null)); line? line.qty++ : cart.push({ p, qty: 1, size: p.sizes ? p.sizes[0] : null });
  saveCart();
  document.querySelectorAll('#cartCount').forEach(el => el.textContent = cartCount()); renderCartUI();
  toast(`${p.name} ${t('merch.added')}`);
 }
 const step = e.target.closest('[data-cart-step]');
 if (step) { const i = Number(step.dataset.cartLine); const l = cart[i]; l.qty += Number(step.dataset.cartStep); if (l.qty <= 0) cart.splice(i, 1); saveCart(); renderCartUI(); }
 const del = e.target.closest('[data-cart-del]');
 if (del) { cart.splice(Number(del.dataset.cartDel), 1); saveCart(); renderCartUI(); }
/* modal close / backdrop click */
 if (e.target.closest('#cartClose')) closeCart();
 const overlay = e.target.id === 'cartOverlay';
 if (overlay) closeCart();
 /* PROMPT 2: empty-cart BELI SEKARANG di dalam modal kart -> navigasi
    katalog Merchandise (bukan Partnership, bukan submit order Rp 0). */
 const buyNow = e.target.closest('.cart-empty-state .cart-browse');
 if (buyNow && isMerchPage()) { e.preventDefault(); closeCart(); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
 const interest = e.target.closest('.event-interest');
 if (interest) {
   /* PROMPT 7: tombol MAU IKUT membuka form pendaftaran (bukan toast demo).
      Event & komunitas dikirim ke modal via konteks untuk pesan DM IG. */
   const ev = { title: interest.dataset.event, comm: interest.dataset.eventComm, date: interest.dataset.eventDate };
   /* PROMPT 4: tema warna form mengikuti komunitas event yang dibuka */
   applyJoinTheme(ev.comm);
   const regBtn = document.getElementById('joinModal')?.querySelector('#joinForm button[type="submit"]');
   const m = (typeof EV_META !== 'undefined' && EV_META[currentLang]) || EV_META.id;
   if (regBtn) regBtn.textContent = m.igCta;
   const note = document.getElementById('joinModal')?.querySelector('.join-note');
   if (note) note.textContent = m.igNote;
   window.__tobaEventContext = ev;
   if (typeof window.__openEventRegistration === 'function') window.__openEventRegistration(ev);
   else { const mm = document.getElementById('joinModal'); if (mm) { mm.hidden = false; document.body.style.overflow = 'hidden'; if (mm.querySelector('input')) mm.querySelector('input').focus(); } }
 }
});


document.addEventListener('change', e => {
  const colorSelect = e.target.closest('[data-cart-color]');
  const sizeSelect = e.target.closest('[data-cart-size]');

  if (colorSelect) {
    const line = cart[Number(colorSelect.dataset.cartColor)];
    if (!line) return;

    line.color = colorSelect.value;
    saveCart();

    const cartLine = colorSelect.closest('.cart-line');
    const thumbnail = cartLine?.querySelector('.cart-thumb');

    if (thumbnail) {
      thumbnail.src = getMerchVariantImage(line.p, line.color);
    }
  }

  if (sizeSelect) {
    const line = cart[Number(sizeSelect.dataset.cartSize)];
    if (!line) return;
    line.size = sizeSelect.value;
    saveCart();
  }
});


document.getElementById('checkoutWA')?.addEventListener('click', () => {
 if (!cart.length) { toast(t('merch.empty')); return; }
 
const availableCart = cart.filter(isLinePurchasable);

const lines = availableCart.map((line, i) => {
  const price = getLinePrice(line);

  return `
${i + 1}. ${line.p.name}
   Model: ${line.model || '-'}
   Warna: ${line.color || '-'}
   Ukuran: ${line.size || '-'}
   Jumlah: ${line.qty}
   Harga: ${money(price)}
   Subtotal: ${money(price * line.qty)}
`;
}).join('\n');

 const msg = `${t('merch.msg.hello')}\n\n${t('merch.msg.detail')}:\n${lines}\n\n${t('merch.msg.total')}: ${money(cartTotal())}\n\n${t('merch.msg.confirm')} ${t('merch.msg.thanks')}!`;
 window.open('https://wa.me/' + TOBA_WA + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
 toast(t('merch.wa.open'));
});
/* FIX CART OPEN: indicator TAS di toolbar membuka floating modal (bukan
 toggle hidden inline box). Restore scroll saat ditutup. */
document.getElementById('checkoutIG')?.addEventListener('click', submitOrder);
/* FIX: badge keranjang ikut terisi saat halaman pertama dimuat
 (sebelumnya 0 sampai modal dibuka pertama kali). */
if (document.getElementById('cartCount')) renderCartUI();
document.getElementById('partnerForm')?.addEventListener('submit', e => { e.preventDefault(); toast(t('part.sent')); e.target.reset() });document.getElementById('partnerInquiryForm')?.addEventListener('submit', e => {
 e.preventDefault();

 const form = e.target;
 const data = new FormData(form);

 const nama = data.get('name')?.trim() || '-';
 const organisasi = data.get('org')?.trim() || '-';
 const kontak = data.get('email')?.trim() || '-';
 const minat = data.get('interest')?.trim() || '-';
 const waktu = data.get('timing')?.trim() || '-';
 const lokasi = data.get('location')?.trim() || '-';
 const pesan = data.get('message')?.trim() || '-';

 const message = `Halo Tim TOBA Community!

Saya ingin mengajukan permintaan kolaborasi / partnership bersama TOBA Community.

Berikut detail pengajuan saya:

Nama: ${nama}
Organisasi / Brand: ${organisasi}
Email / WhatsApp: ${kontak}
Jenis Kolaborasi: ${minat}
Rencana Waktu: ${waktu}
Lokasi: ${lokasi}

Detail Kebutuhan:
${pesan}

Saya berharap kita bisa berdiskusi lebih lanjut mengenai peluang kerja sama ini.

Terima kasih!
`;

 const waUrl = 'https://wa.me/6281285704946?text=' + encodeURIComponent(message);

 window.open(waUrl, '_blank', 'noopener');
});
/* Prompt 9/21: "Kembali ke atas" dihapus dari semua halaman - guard agar error tidak muncul jika markup sisa */
document.getElementById('backTop')?.addEventListener('click', e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) });

/* ---------- live gallery: fetch after render (preserved) ---------- */
if (page === 'gallery') { loadGallery(); }

/* ---------- Homepage photo highlights: random picks dari API Gallery ----------
   Sumber data = endpoint & dataset yang SAMA dengan halaman Gallery
   (api=gallery, JSONP). Semua kategori (Tobaladies, Tobadeli, event,
   training, komunitas) dicampur jadi satu pool, di-shuffle tiap load/
   revisit, tanpa duplikat dalam satu seleksi. Layout & mekanisme cine
   (loop 4 kelompok identik + lightbox) dipertahankan - hanya sumber foto
   kartu yang diganti. Jika API gagal/lambat, foto lokal existing tetap
   tampil (tidak ada layout rusak atau placeholder kosong). */
if (page === 'home') {
  const HOME_GAL_API = 'https://script.google.com/macros/s/AKfycbxgx0kHXRa7uR3PuADKiEgvs_sLHp0U9UbxHsxkPwWl9kjlCZnQWa6iZBa1NW9tjrcLvg/exec';
  const HOME_ROW_SIZES = [cineRow1.length, cineRow2.length, cineRow3.length]; /* 8 / 11 / 8 */
  let homeGalPool = null;

  function applyHomeGalleryPhotos(){
    if (!homeGalPool || !homeGalPool.length) return;
    const rows = document.querySelectorAll('.cine-gallery .cine-g-row');
    if (!rows.length) return;
    /* shuffle pool penuh - komposisi baru tiap load (tidak berubah saat
       pengunjung masih melihat halaman; hanya re-shuffle on load/revisit) */
    const pool = homeGalPool.slice();
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    /* anti-duplikat dalam satu seleksi (dedupe by URL) */
    const seen = new Set(); const picks = [];
    for (const u of pool) { if (!seen.has(u)) { seen.add(u); picks.push(u); } }
    if (picks.length < HOME_ROW_SIZES[0]) return; /* terlalu sedikit: biarkan foto lokal */

    let cursor = 0;
    rows.forEach((row, r) => {
      const track = row.querySelector('.cine-g-track');
      if (!track || cursor >= picks.length) return;
      const n = HOME_ROW_SIZES[r] || 8;
      const take = picks.slice(cursor, cursor + n);
      if (!take.length) return;
      cursor += take.length;
      const seq = '<div class="cine-g-seq">' + take.map(u =>
        '<figure class="cine-g-card"><img src="' + u + '" alt="' + t('cine.gallery.alt') + '" loading="lazy" decoding="async"></figure>'
      ).join('') + '</div>';
      /* 4 kelompok identik per baris - struktur loop seamless engine cine
         dipertahankan persis seperti cineRow() yang lama */
      track.innerHTML = seq + seq + seq + seq;
      track.querySelectorAll('.cine-g-seq').forEach((s, idx) => { if (idx) s.setAttribute('aria-hidden', 'true'); });
      /* foto gagal dimuat -> kartu disembunyikan, layout tidak rusak */
      track.querySelectorAll('img').forEach(img => {
        img.addEventListener('error', () => { img.parentElement.classList.add('cine-g-dead'); }, { once: true });
      });
    });
    /* engine cine: re-measure lebar track setelah DOM foto berganti */
    if (window.__cineReset) window.__cineReset();
  }

  window.tobaHomeGalleryCallback = function (res) {
    if (!res || res.success === false || !Array.isArray(res.photos)) return;
    const urls = res.photos
      .map(p => {
        const arch = p.archiveFileId || p.archive_file_id || '';
        const u = String(p.imageUrl || p.url || (arch ? 'https://drive.google.com/thumbnail?id=' + encodeURIComponent(arch) + '&sz=w800' : ''))
          .replace(/=w\d+/i, '=w800');
        return u && (/^https?:/.test(u) || /^data:/.test(u)) ? u : '';
      })
      .filter(Boolean);
    if (!urls.length) return;
    homeGalPool = urls;
    applyHomeGalleryPhotos();
  };

  function requestHomeGalleryPhotos(){
    const old = document.getElementById('tobaHomeGalleryJsonp'); if (old) old.remove();
    const s = document.createElement('script');
    s.id = 'tobaHomeGalleryJsonp';
    s.src = HOME_GAL_API + '?api=gallery&community=&callback=tobaHomeGalleryCallback&_=' + Date.now();
    s.onerror = () => { s.remove(); }; /* gagal: foto lokal existing tetap tampil */
    document.body.appendChild(s);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', requestHomeGalleryPhotos, { once: true });
  else requestHomeGalleryPhotos();
  /* re-render bahasa membangun ulang DOM home -> terapkan ulang (shuffle baru)
     Prompt 12: pool Sheets TIDAK di-fetch ulang saat ganti bahasa - hanya
     di-shuffle ulang dari data yang sudah ada (fetch rutin tetap via initial
     load; data baru diambil saat reload halaman). */
  document.addEventListener('toba:langchange', () => {
    if (page !== 'home') return;
    if (!homeGalPool || !homeGalPool.length) { requestHomeGalleryPhotos(); return; }
    applyHomeGalleryPhotos();
  });
}

/* ---------- FAQ accordion behavior (single-open, keyboard friendly) ---------- */
function initFaq() {
 document.querySelectorAll('.faq-item').forEach(item => {
 const q = item.querySelector('.faq-q');
 if (!q || q.dataset.bound) return;
 q.dataset.bound = '1';
 q.addEventListener('click', () => {
 const open = q.getAttribute('aria-expanded') === 'true';
 document.querySelectorAll('.faq-q[aria-expanded="true"]').forEach(other => {
 if (other!== q) {
 other.setAttribute('aria-expanded', 'false');
 other.parentElement.classList.remove('open');
 }
 });
 q.setAttribute('aria-expanded', String(!open));
 item.classList.toggle('open',!open);
 });
 });
}

/* ---------- language re-render (preserved) ---------- */
document.addEventListener('toba:langchange', () => { if (page === 'game') return; appEl.innerHTML = (renderers[page] || home)(); if (page === 'merchandise') { if (merchApiState === 'ok') renderMerchGrid(); else if (merchApiState === 'error') merchErrorUI(); else loadMerchProducts(); renderCartUI(); } document.querySelector(`[data-nav="${page}"]`)?.classList.add('active'); if (page === 'gallery') { galleryState === 'ok'? renderGalleryUI() : loadGallery(); } setFilterButtons(); initReveal(); initStorySteps(); initParallax(); initKinetic(); initPointerScene(); initMerchTilt(); initFaq(); window.__cineReset && window.__cineReset(); window.__starsReset && window.__starsReset(); });

/* ---------- reveal system (preserved + clip reveal for images) ----------
   Prompt 16/17 FIX: elemen .img-reveal punya clip-path inset(0 0 100% 0) =
   area interseksi 0px -> IntersectionObserver TIDAK PERNAH melihatnya
   (IO menghitung clip-path) -> class 'in' tak pernah diberikan -> deadlock.
   Solusi: observe SECTION INDUK (tanpa clip); saat terlihat, reveal semua
   .img-reveal/.reveal di dalamnya. */
const revealObserver = ('IntersectionObserver' in window)? new IntersectionObserver(es => { es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); revealObserver.unobserve(en.target) } }) }, { threshold:.12 }) : null;
const revealHostObserver = ('IntersectionObserver' in window)? new IntersectionObserver(es => {
 es.forEach(en => {
  if (!en.isIntersecting) return;
  revealHostObserver.unobserve(en.target);
  en.target.querySelectorAll('.img-reveal:not(.in),.reveal:not(.in)').forEach(kid => kid.classList.add('in'));
 });
}, { threshold:.06, rootMargin: '60px' }) : null;
function initReveal() {
 const els = document.querySelectorAll('.section-wrap,.event-card,.product-card,.community-card,.photo-frame,.dark-section,.tl-founder-photo,.tl-story-photo');
 els.forEach((el, i) => {
 if (!revealObserver) { el.classList.add('in'); return }
 /* never stack.reveal on elements that already carry img-reveal (would double-hide) */
 if (!el.classList.contains('img-reveal')) el.classList.add(el.classList.contains('photo-frame')? 'img-reveal' : 'reveal');
 if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('in');
 else { el.style.transitionDelay = (Math.min(i % 6, 5) * 60) + 'ms'; revealObserver.observe(el) }
 })
 /* Prompt 16/17: host tanpa clip di-observe, anak yang ter-clip di-reveal
    lewat host. Elemen .reveal biasa (opacity, bukan clip) tetap pakai
    observer lama karena aman dari deadlock. */
 document.querySelectorAll('.img-reveal:not(.in)').forEach(el => {
  const host = el.closest('.section-wrap, .two-col, main.page-content') || el.parentElement;
  if (revealHostObserver && !host.dataset.revealHost) { host.dataset.revealHost = '1'; revealHostObserver.observe(host); }
 });
 /* re-check after images/layout settle so late-shifted elements also reveal */
 setTimeout(() => {
 document.querySelectorAll('.img-reveal:not(.in),.reveal:not(.in)').forEach(el => {
 if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('in');
 });
 }, 1200);
 setTimeout(() => {
 document.querySelectorAll('.img-reveal:not(.in),.reveal:not(.in)').forEach(el => {
 if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('in');
 });
 }, 3500);
}
initReveal();

/* ---------- Prompt 40: staged reveal untuk editorial storytelling ---------- */
const stepObserver = ('IntersectionObserver' in window)? new IntersectionObserver(es => {
 es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('step-in'); stepObserver.unobserve(en.target) } })
}, { threshold:.08 }) : null;
function initStorySteps() {
 document.querySelectorAll('[data-reveal-step]').forEach(el => {
 if (el.dataset.stepBound) return;
 el.dataset.stepBound = '1';
 if (!stepObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { el.classList.add('step-in'); return }
 stepObserver.observe(el);
 });
}
initStorySteps();

/* ---------- advanced parallax engine (multi-axis, transform-only, no scroll lock) ----------
 data-parallax vertical speed (e.g. 0.08 = moves 8% of viewport offset)
 data-parallax-x horizontal drift speed
 data-parallax-rotate slow rotation (degrees per viewport of progress)
 data-parallax-scale subtle scale change at viewport edges
 Touch devices get half intensity; prefers-reduced-motion disables everything. */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const softTouch = window.matchMedia('(pointer: coarse)').matches? 0.5 : 1;
let pxEls = [], pTick = false;
function initParallax() {
 pxEls = [...document.querySelectorAll('[data-parallax]')].map(el => ({
 el,
 sp: (parseFloat(el.dataset.parallax) || 0) * softTouch,
 sx: (parseFloat(el.dataset.parallaxX) || 0) * softTouch,
 rot: (parseFloat(el.dataset.parallaxRotate) || 0) * softTouch,
 sc: (parseFloat(el.dataset.parallaxScale) || 0) * softTouch
 }));
 if (reduceMotion ||!pxEls.length) return;
 updateParallax();
}
function updateParallax() {
 if (!pxEls.length) return;
 const vh = window.innerHeight;
 pxEls.forEach(p => {
 const r = p.el.getBoundingClientRect();
 if (r.bottom < -260 || r.top > vh + 260) return;
 const progress = (r.top + r.height / 2 - vh / 2) / vh;
 let tf = `translate3d(${(progress * p.sx * 100).toFixed(2)}px, ${(progress * p.sp * 100).toFixed(2)}px, 0)`;
 if (p.rot) tf += ` rotate(${(progress * p.rot).toFixed(2)}deg)`;
 if (p.sc) tf += ` scale(${(1 + p.sc * Math.min(1, Math.abs(progress))).toFixed(4)})`;
 p.el.style.transform = tf;
 });
 pTick = false;
}
window.addEventListener('scroll', () => { if (!pTick &&!reduceMotion) { pTick = true; requestAnimationFrame(updateParallax) } }, { passive: true });
window.addEventListener('resize', () => { if (!pTick &&!reduceMotion) { pTick = true; requestAnimationFrame(updateParallax) } }, { passive: true });
initParallax();

/* ---------- kinetic typography: per-line reveal (scoped by.kinetic parent) ----------
 Splits only the hero H1s into masked lines - headings stay semantic (H1/H2). */
function initKinetic() {
 if (reduceMotion) return;
 document.querySelectorAll('.kinetic h1,.kinetic.hero-subtitle').forEach(node => {
 if (node.dataset.kineticDone) return;
 node.dataset.kineticDone = '1';
 const lines = node.innerHTML.split(/<br\s*\/?>(?:\s*)/i);
 node.innerHTML = lines.map((l, i) =>
 `<span class="kline" style="animation-delay:${0.12 + i * 0.14}s"><span class="kline-inner">${l}</span></span>`).join('');
 node.classList.add('kinetic-ready');
 });
}

/* ---------- pointer parallax for atmosphere + court geometry (fine pointers only) ---------- */
function initPointerScene() {
 if (reduceMotion ||!window.matchMedia('(pointer: fine)').matches) return;
 const scene = document.querySelector('.hero-home');
 if (!scene || scene.dataset.pointerScene) return;
 scene.dataset.pointerScene = '1';
 let tx = 0, ty = 0, cx = 0, cy = 0, raf = null;
 const loop = () => {
 cx += (tx - cx) *.05; cy += (ty - cy) *.05;
 scene.querySelectorAll('[data-pointer-depth]').forEach(layer => {
 const d = parseFloat(layer.dataset.pointerDepth) || 0;
 layer.style.translate = `${(cx * d).toFixed(2)}px ${(cy * d).toFixed(2)}px`;
 });
 if (Math.abs(tx - cx) >.05 || Math.abs(ty - cy) >.05) raf = requestAnimationFrame(loop); else raf = null;
 };
 scene.addEventListener('mousemove', e => {
 tx = (e.clientX / window.innerWidth -.5) * 2;
 ty = (e.clientY / window.innerHeight -.5) * 2;
 if (!raf) raf = requestAnimationFrame(loop);
 }, { passive: true });
}

/* ---------- crocodile-eye cursor interaction (hero, pointer devices only) ---------- */
if (!reduceMotion && window.matchMedia('(pointer: fine)').matches) {
 const croc = document.querySelector('.hero-croc img');
 if (croc) {
 let cx = 0, cy = 0, tx = 0, ty = 0, raf = null;
 const loop = () => { cx += (tx - cx) *.06; cy += (ty - cy) *.06; croc.style.translate = `${cx.toFixed(1)}px ${cy.toFixed(1)}px`; if (Math.abs(tx - cx) >.1 || Math.abs(ty - cy) >.1) raf = requestAnimationFrame(loop); else raf = null };
 document.addEventListener('mousemove', e => {
 const nx = e.clientX / window.innerWidth -.5, ny = e.clientY / window.innerHeight -.5;
 tx = nx * 18; ty = ny * 12;
 if (!raf) raf = requestAnimationFrame(loop);
 }, { passive: true });
 }
}

/* first paint: run after all definitions (no TDZ issues) */
 /* first paint: run after all definitions (no TDZ issues) */
initKinetic();
initPointerScene();
initFaq();
/* Prompt 16/17: initial render selesai di sini (renderers dijalankan di atas)
   - jalankan reveal SEKALI LAGI setelah seluruh DOM halaman ada, supaya
   photo-frame aktivitas komunitas yang dirender oleh communityPage()
   ter-observe & ter-reveal saat halaman pertama dibuka (tanpa refresh). */
initReveal();

/* =====================================================================
 PROMPT 54-55 - CINEMATIC SCROLL ENGINE - hero collage drifts RIGHT
 as the user scrolls (no hijack: pure rAF + scrollY). Layer speeds come
 from data-cine-h (0=still, 1=fast). Reduced-motion skips everything.
 ===================================================================== */
(function cineHeroScroll(){
 if (document.body.dataset.page!== 'home') return;
 if (reduceMotion) return;
 const layers = [...document.querySelectorAll('.hc-photo[data-cine-h]')].map(el => ({
 el, h: parseFloat(el.dataset.cineH) || 0
 }));
 if (!layers.length) return;
 let ticking = false;
 function update(){
 ticking = false;
 const y = window.scrollY;
 layers.forEach(l => {
 /* drift to the right proportional to scroll; cap so layers stay inside hero */
 const x = Math.min(y * l.h * 0.42, 260);
 const rise = Math.min(y * l.h * 0.06, 36); /* slight upward lift */
 l.el.style.transform = `translate3d(${x.toFixed(1)}px, ${(-rise).toFixed(1)}px, 0)`;
 });
 }
 window.addEventListener('scroll', () => {
 if (!ticking) { ticking = true; requestAnimationFrame(update); }
 }, { passive: true });
 update();
})();


/* ---------- merch tilt + event stagger (re-runnable) ---------- */
function initMerchTilt() {
 if (!reduceMotion && window.matchMedia('(pointer: fine)').matches) {
 document.body.classList.add('tilt-on');
 document.querySelectorAll('.product-card').forEach(card => {
 if (card.dataset.tiltBound) return;
 card.dataset.tiltBound = '1';
 card.addEventListener('mousemove', e => {
 const r = card.getBoundingClientRect();
 const nx = (e.clientX - r.left) / r.width -.5, ny = (e.clientY - r.top) / r.height -.5;
 card.style.transform = `perspective(700px) rotateY(${(nx * 7).toFixed(2)}deg) rotateX(${(-ny * 7).toFixed(2)}deg) translateY(-4px)`;
 }, { passive: true });
 card.addEventListener('mouseleave', () => { card.style.transform = '' });
 });
 }
 document.querySelectorAll('.event-grid').forEach(grid => {
 [...grid.children].forEach((card, i) => card.style.transitionDelay = (Math.min(i, 5) * 90) + 'ms');
 });
}
initMerchTilt();


/* =====================================================================
 PROMPT 57 - STARFIELD ENGINE - cinematic depth particles (canvas)
 ===================================================================== */
(function starfield(){
 if (document.body.dataset.page!== 'home') return;
 if (reduceMotion) return;
 let canvas = null, ctx = null, raf = 0, running = false, stars = [], W = 0, H = 0;
 const mobile = window.matchMedia('(max-width: 760px)').matches;
 const COUNT = mobile? 55 : 130;
 const COLORS = ['255,255,255', '214,234,222', '190,220,200'];

 function init(){
 canvas = document.getElementById('tobaStars');
 if (!canvas) return;
 if (canvas.dataset.bound) return;
 canvas.dataset.bound = '1';
 ctx = canvas.getContext('2d');
 resize(); seed();
 window.addEventListener('resize', onResize, { passive: true });
 const sec = document.getElementById('cineReviews');
 if ('IntersectionObserver' in window && sec) {
 new IntersectionObserver(es => es.forEach(en => {
 en.isIntersecting? wake() : sleep();
 }), { rootMargin: '60px' }).observe(sec);
 } else wake();
 document.addEventListener('visibilitychange', () => document.hidden? sleep() : wake());
 }
 function resize(){
 const r = canvas.parentElement.getBoundingClientRect();
 const dpr = Math.min(window.devicePixelRatio || 1, 2);
 W = r.width; H = r.height;
 canvas.width = W * dpr; canvas.height = H * dpr;
 ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
 }
 function onResize(){ clearTimeout(starfield._rz); starfield._rz = setTimeout(() => { resize(); seed(); if (!running) draw(0); }, 160); }
 function seed(){
 stars = Array.from({ length: COUNT }, (_, i) => ({
 x: Math.random() * W,
 y: Math.random() * H,
 z: 0.25 + Math.random() * 0.75,
 r: (0.6 + Math.random() * 1.7) * (mobile? 0.85 : 1),
 baseA: 0.18 + Math.random() * 0.5,
 tw: 0.4 + Math.random() * 1.6,
 ph: Math.random() * Math.PI * 2,
 vy: 2 + Math.random() * 7,
 c: COLORS[i % COLORS.length]
 }));
 }
 let lastT = 0;
 function draw(t){
 raf = 0;
 const dt = lastT? Math.min((t - lastT) / 1000,.05) :.016;
 lastT = t;
 ctx.clearRect(0, 0, W, H);
 for (const s of stars) {
 s.y -= s.vy * s.z * dt;
 if (s.y < -4) { s.y = H + 4; s.x = Math.random() * W; }
 const a = s.baseA * (0.72 + 0.28 * Math.sin(s.ph + t / 1000 * s.tw));
 ctx.beginPath();
 ctx.arc(s.x, s.y, s.r * (0.5 + s.z * 0.5), 0, Math.PI * 2);
 ctx.fillStyle = `rgba(${s.c},${a.toFixed(3)})`;
 ctx.fill();
 }
 if (running) raf = requestAnimationFrame(draw);
 }
 function wake(){ if (running || reduceMotion) return; running = true; lastT = 0; raf = requestAnimationFrame(draw); }
 function sleep(){ running = false; if (raf) cancelAnimationFrame(raf); raf = 0; }
 window.__starsReset = () => { sleep(); if (canvas) delete canvas.dataset.bound; init(); };
 init();
})();

/* =====================================================================
 HERO SVG CUTOUT - CENTER STAGE PLAYER CAROUSEL (redesign 2026-11)
 =====================================================================
 Konsep visual baru: PLAYER CUTOUT CENTER STAGE.
 . SATU pemain utama besar di tengah (main), dua pemain preview lebih
 kecil (~50%) di kiri & kanan sebagai depth/preview.
 . Satu sistem index + satu timer autoplay (~4.5s), looping tanpa jeda.
 . Swipe (mobile) & drag (desktop) mengganti pemain; interaksi manual
 mereset timer autoplay.
 . GROUP PHOTO slideshow landscape terpisah - timer sendiri (7s).
 . BOLA BASKET tetap elemen persisten + modul fisika interaktif lama
 (.hero-cut-img.cut-ball) tidak disentuh.
 Arsitektur:
 - renderPlayerCarousel() : 1 sumber DOM (stage.tier-main/left/right)
 - applyCarousel() : transform/opacity by tier - smooth, loop
 - startPlayerAuto/stopPlayerAuto : SATU timer autoplay pemain
 - groupTimer : SATU timer slideshow grup (7s)
 - restartHeroCut() : kompatibel event 'toba:langchange'
 - buildLocal()/prepareApiPhotos() : fallback lokal + Google Sheets API
 (endpoint, cache & JSONP TIDAK diubah)
 ===================================================================== */
(function heroCutShow() {
let heroApiDone = null;   /* PROMPT 25: dipindah ke atas agar MARQUEE_ONLY jalur dapat memakainya */
 /* PROMPT 23/23A: modul JUGA aktif di halaman komunitas - hanya untuk
    mengambil & memvalidasi foto Sheets (window.__tobaHeroPhotos) agar
    cutout marquee punya sumber yang sama dengan homepage. Komposisi hero
    (carousel, group slideshow, bola) tetap home-only. */
 const MARQUEE_ONLY = document.body.dataset.page === 'tobaladies' || document.body.dataset.page === 'tobadeli';
 if (document.body.dataset.page !== 'home' && !MARQUEE_ONLY) return;
 const CUT = 'assets/img/cutout/';
 let box = document.getElementById('heroCutShow');
 let groupBox = document.getElementById('heroGroupShow');
 /* ---- GOOGLE SHEETS API (api=hero, JSONP) - TIDAK DIUBAH ----
    DIPINDAH KE ATAS: MARQUEE_ONLY jalur juga butuh fetch ini (Prompt 25). */
 const HERO_API = 'https://script.google.com/macros/s/AKfycbxgx0kHXRa7uR3PuADKiEgvs_sLHp0U9UbxHsxkPwWl9kjlCZnQWa6iZBa1NW9tjrcLvg/exec';
 const HERO_CACHE_KEY = 'tobaHeroCache.v5';
 const HERO_CACHE_TTL = 5 * 60 * 1000;

 /* PROMPT FIX: deklarasi heroJsonp, heroSvgRequestSeq & window.tobaHeroCallback
    HARUS sebelum pemanggilan heroFetchApi di jalur MARQUEE_ONLY - sebelumnya
    pemanggilan TDZ membuat fetch api=hero gagal (ReferenceError 'heroJsonp' /
    'heroSvgRequestSeq' before initialization) sehingga marquee &
    window.__tobaHeroPhotos tak pernah terisi di halaman komunitas. */
 let heroJsonp = null;
 let heroSvgRequestSeq = 0;

 window.tobaHeroCallback = async function (res) {
   if (heroJsonp) {
     clearTimeout(heroJsonp.timeout);
     heroJsonp.script.remove();
     heroJsonp = null;
   }

   const out = [];

   if (res && res.success && Array.isArray(res.photos)) {
     const photos = res.photos.filter(p =>
       p &&
       (p.active === undefined ||
         p.active === true ||
         p.active === 'TRUE' ||
         p.active === 'true') &&
       p.photoId
     );

     /* Prompt 12: fetch SVG per foto PARALEL (sebelumnya berurutan via
        await loop - 13 foto = 13 request berantai). Hasil tetap diurut
        displayOrder; foto gagal dibuang. */
     const raws = await Promise.all(photos.map(p => heroFetchSvg(p.photoId)));
     photos.forEach((p, i) => {
       const raw = raws[i];
       const imageDataUrl = raw && typeof raw === 'object'
         ? (raw.imageDataUrl || raw.imageUrl || raw.url || null)
         : raw;
       console.log('[TOBA Hero] svg result', p.photoId, imageDataUrl ? ('OK url=' + String(imageDataUrl).slice(0, 60)) : 'NULL');
       if (!imageDataUrl) {
         console.warn('[TOBA Hero] SVG gagal:', p.photoId);
         return;
       }
       if (window.__tobaHeroDebug !== false) console.log('[TOBA Hero] foto:', p.photoId, 'type=' + (p.photoType || '?'), 'community=' + (p.community === undefined ? 'TIDAK DIKIRIM API' : p.community), 'isCutout=' + (p.isCutout === undefined ? 'TIDAK DIKIRIM API' : p.isCutout));
       out.push({
         id: p.photoId,
         title: String(p.title || '').trim(),
         type: (p.photoType || 'PLAYER').toUpperCase(),
         role: (p.displayRole || 'SECONDARY').toUpperCase(),
         order: Number(p.displayOrder) || 99,
         alt: p.altText || p.title || 'Foto TOBA Community',
         community: String(p.community || '').trim().toUpperCase() || null,
         isCutout: (p.isCutout === true || String(p.isCutout).trim().toUpperCase() === 'TRUE') ? true
           : (p.isCutout === false || String(p.isCutout).trim().toUpperCase() === 'FALSE') ? false : null,
         url: imageDataUrl
       });
     });

     out.sort((a, b) => a.order - b.order);
     heroCacheWrite(out);
   }

   if (out.length) {
     window.__tobaHeroPhotos = out.slice();
     try { window.dispatchEvent(new CustomEvent('toba:heroPhotos', { detail: window.__tobaHeroPhotos })); } catch (_) { }
   }

   if (heroApiDone) {
     heroApiDone(out.length ? out : null, out.length ? 'api' : 'empty');
   }
 };

 if (!box && MARQUEE_ONLY) {
  /* halaman komunitas: tidak ada DOM hero - jalankan fetch Sheets saja */
  /* Prompt 12: cache segar (=5 menit) langsung dipakai - marquee tidak
    menunggu validasi semua SVG. Fetch tetap jalan untuk data terbaru. */
  const cachedPhotos = heroCacheRead();
  if (cachedPhotos && cachedPhotos.length) {
  window.__tobaHeroPhotos = cachedPhotos.slice();
  try { window.dispatchEvent(new CustomEvent('toba:heroPhotos', { detail: window.__tobaHeroPhotos })); } catch (_) { }
  }
 heroFetchApi(function (list) {
  if (!list || !list.length) return;
  validatePhotos(list, ok => {
   if (ok.length) {
    window.__tobaHeroPhotos = ok.slice();
    try { window.dispatchEvent(new CustomEvent('toba:heroPhotos', { detail: window.__tobaHeroPhotos })); } catch (_) { }
   }
  });
 });
 return;
 }
 if (!box) return;
 const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

 function heroCacheRead() {
 try {
 const raw = sessionStorage.getItem(HERO_CACHE_KEY);
 if (!raw) return null;
 const obj = JSON.parse(raw);
 if (!obj ||!Array.isArray(obj.photos) || (Date.now() - obj.ts) > HERO_CACHE_TTL) return null;
 return obj.photos;
 } catch (_) { return null; }
 }
 function heroCacheWrite(photos) {
 try { sessionStorage.setItem(HERO_CACHE_KEY, JSON.stringify({ ts: Date.now(), photos: photos })); } catch (_) { }
 }

  function heroFetchApi(cb) {
    heroApiDone = cb;
    // Cache hanya digunakan sebagai cadangan jika API gagal.
    const cached = heroCacheRead();

    if (heroJsonp) {
      clearTimeout(heroJsonp.timeout);
      heroJsonp.script.remove();
      heroJsonp = null;
    }

    const old = document.getElementById('tobaHeroJsonp');
    if (old) old.remove();

    const script = document.createElement('script');
    script.id = 'tobaHeroJsonp';

    // Timestamp membantu mencegah respons API lama dari cache browser.
    script.src = HERO_API + '?api=hero&callback=tobaHeroCallback&_=' + Date.now();

    heroJsonp = {
      script: script,
      timeout: setTimeout(() => {
        if (!heroJsonp || heroJsonp.script !== script) return;

        heroJsonp = null;
        script.remove();
        cb(cached, 'cache-fallback');
      }, 15000)
    };

    script.onerror = () => {
      if (!heroJsonp || heroJsonp.script !== script) return;

      clearTimeout(heroJsonp.timeout);
      heroJsonp = null;
      script.remove();
      cb(cached, 'cache-fallback');
    };

    document.body.appendChild(script);
  }


  function heroFetchSvg(photoId) {
    return new Promise(resolve => {
      const callbackName =
        'tobaHeroSvgCallback_' + Date.now() + '_' + (++heroSvgRequestSeq);

      const script = document.createElement('script');
      let finished = false;

      function cleanup(result) {
        if (finished) return;
        finished = true;
        clearTimeout(timeout);
        script.remove();
        delete window[callbackName];
        resolve(result);
      }

      window[callbackName] = function(res) {
        console.log('[TOBA Hero] svg cb', photoId, res && res.success, res && Array.isArray(res.photos) ? res.photos.length : 'no-photos');
        const photo = res && res.success &&
          Array.isArray(res.photos)
          ? res.photos.find(p =>
              p.photoId === photoId && (p.imageDataUrl || p.imageUrl)
            )
          : null;

        cleanup(photo || null);
      };

      script.onerror = () => { console.log('[TOBA Hero] svg script error', photoId); cleanup(null); };

      const timeout = setTimeout(() => { console.log('[TOBA Hero] svg timeout', photoId); cleanup(null); }, 20000);

      script.src = HERO_API +
        '?api=hero&photoId=' + encodeURIComponent(photoId) +
        '&callback=' + callbackName +
        '&_=' + Date.now();

      document.body.appendChild(script);
    });
  }



  
 /* preload + validasi gambar; gagal load ? dibuang */

function validatePhotos(list, cb) {
  if (!list || !list.length) {
    cb([]);
    return;
  }

  let left = list.length;
  const ok = [];

  list.forEach(p => {
    const im = new Image();
    im.decoding = 'async';

    let settled = false;

    // Pastikan sumber gambar berupa string.
    let src = p.url;

    if (typeof src !== 'string') {
      if (typeof p.imageDataUrl === 'string') {
        src = p.imageDataUrl;
      } else if (src && typeof src === 'object') {
        src = src.imageDataUrl || src.url || src.src || '';
      } else {
        src = '';
      }
    }

    const done = good => {
      if (settled) return;
      settled = true;

      if (good) {
        ok.push(Object.assign({}, p, { img: im, url: src }));
      } else {
        console.warn(
          '[TOBA Hero] gambar gagal dimuat:',
          p.id,
          p.title,
          'Sumber:',
          typeof src === 'string' ? src.slice(0, 100) : src
        );
      }

      left--;

      if (left === 0) {
        cb(ok.sort((a, b) => a.order - b.order));
      }
    };

    im.onload = () => done(true);
    im.onerror = () => done(false);

    if (!src || typeof src !== 'string') {
      done(false);
      return;
    }

    im.src = src;

    setTimeout(() => {
      if (!im.complete) done(false);
    }, 12000);
  });
}


 /* fallback aset lokal (dipakai bila API gagal/kosong) */
 const PLAYER_PLAN = [
 { file: 'fuzisal.svg', cls: 'cut-p2' },
 { file: 'bola basket.svg', cls: 'cut-p3', ball: true },
 { file: 'vina.svg', cls: 'cut-p4' },
 { file: 'yuki.svg', cls: 'cut-p5' },
 { file: 'mandy.svg', cls: 'cut-p6' },
 { file: 'dw nai.svg', cls: 'cut-p7' },
 { file: 'zia.svg', cls: 'cut-p8' },
 { file: 'yuiii.svg', cls: 'cut-p10' },
 { file: 'dw.svg', cls: 'cut-p11' },
 { file: 'anon.svg', cls: 'cut-p12' }
 ];
 const GROUP_PLAN = [
 { file: 'grup dina.svg', cls: 'cut-p1', type: 'group' },
 { file: 'grup lastri.svg', cls: 'cut-p9', type: 'group' },
 { file: 'grup karel.svg', cls: 'cut-p13', type: 'group' }
 ];
 const PLAN = PLAYER_PLAN.concat(GROUP_PLAN);

 /* preload semua aset sekali */
 const cache = {};
 PLAN.forEach(p => {
 const i = new Image();
 i.src = CUT + encodeURIComponent(p.file);
 i.decoding = 'async';
 cache[p.file] = i;
 });

 let ball = null; /* bola: elemen persisten, di luar carousel */
 let playerSources = []; /* daftar foto pemain { img, alt, id } */
 let groupPhotos = [];
 let groupTimer = 0;
 let groupIndex = 0;
 let playerIndex = 0;
 let playerTimer = 0;

 const AUTO_MS = 4500; /* autoplay player carousel */
 const GROUP_MS = 4500; /* slideshow foto grup */
 const isDesktop = () => window.matchMedia('(min-width: 761px)').matches;

 /* ---------- GROUP SLIDESHOW (landscape, timer terpisah 7s) ---------- */
 /* ---------- GROUP SLIDESHOW (landscape, timer terpisah 7s) ---------- */
function renderGroupSlideshow(list) {
  if (!groupBox) return;

  clearTimeout(groupTimer);
  groupTimer = 0;

  if (!list || !list.length) {
    groupBox.innerHTML = '';
    return;
  }

  groupBox.innerHTML = '';

  const nodes = list.map(photo => {
    const img = photo.img.cloneNode(false);

    img.className = 'hero-group-img';
    img.alt = photo.alt || 'Foto kegiatan TOBA Community';
    img.setAttribute('aria-hidden', 'true');
    img.style.opacity = '0';

    img.addEventListener('error', () => {
      img.style.opacity = '0';
      img.dataset.failed = 'true';
    }, { once: true });

    groupBox.appendChild(img);
    return img;
  });

  if (!nodes.length) return;

  // Pertahankan indeks agar slideshow tidak selalu kembali ke foto pertama.
  groupIndex = ((groupIndex % nodes.length) + nodes.length) % nodes.length;

  // Tampilkan foto sesuai indeks aktif.
  nodes.forEach((img, i) => {
    img.decoding = 'async';
    img.style.transition = 'opacity 700ms ease';
    img.style.opacity = i === groupIndex ? '1' : '0';
  });

  if (reduce || nodes.length < 2) return;

  function rotateGroup() {
    if (!groupBox || !groupBox.isConnected) {
      clearTimeout(groupTimer);
      return;
    }

    let next = groupIndex;
    let attempts = 0;

    // Lewati foto yang gagal dimuat.
    do {
      next = (next + 1) % nodes.length;
      attempts++;
    } while (
      nodes[next].dataset.failed === 'true' &&
      attempts < nodes.length
    );

    if (attempts >= nodes.length) return;

    if (nodes[groupIndex]) {
      nodes[groupIndex].style.opacity = '0';
    }

    nodes[next].style.opacity = '1';
    groupIndex = next;

    groupTimer = setTimeout(rotateGroup, GROUP_MS);
  }

  groupTimer = setTimeout(rotateGroup, GROUP_MS);
}

 /* ---------- CENTER STAGE PLAYER CAROUSEL ---------- */
 function makePlayerNode(src) {
 const node = src.img.cloneNode(false);
 node.className = 'hero-cut-img player-img';
 node.alt = src.alt || '';
 node.setAttribute('aria-hidden', 'true');
 node.loading = 'eager';
 node.decoding = 'async';
 node.draggable = false;
 return node;
 }

 function makeBallNode(src) {
 const node = src.img.cloneNode(false);
 node.className = 'hero-cut-img cut-ball';
 node.alt = '';
 node.setAttribute('aria-hidden', 'true');
 node.loading = 'eager';
 node.decoding = 'async';
 return node;
 }

 function findBallSource(list) {
 const apiBall = list.find(p => p.type === 'BALL');
 if (apiBall) return { img: apiBall.img, alt: apiBall.alt };
 const f = PLAN.find(p => p.ball);
 return f && cache[f.file] && cache[f.file].complete && cache[f.file].naturalWidth > 0
? { img: cache[f.file], alt: '' } : null;
 }

 function renderPlayerCarousel() {
 if (!box) return;
 ball = null;

 /* stage + ball layer PERSISTEN: dibuat sekali per BOX. Listener gesture
 menempel di box? tidak pernah ter-drop saat re-render pemain. */
 let stage = box.querySelector('.cut-stage');
 if (!stage) {
 box.innerHTML = '';
 stage = document.createElement('div');
 stage.className = 'cut-stage';
 box.appendChild(stage);
 }
 let ballLayer = box.querySelector('.cut-ball-layer');
 if (!ballLayer) {
 ballLayer = document.createElement('div');
 ballLayer.className = 'cut-ball-layer';
 box.appendChild(ballLayer);
 }

  const bs = findBallSource(currentList);
  const existingBall = ballLayer.querySelector('.hero-cut-img.cut-ball');

  if (bs) {
    if (existingBall) {
      // Pertahankan elemen agar listener animasi dan drag tidak terputus.
      ball = existingBall;

      // Perbarui gambar hanya jika sumbernya memang berubah.
      if (ball.src !== bs.img.src) {
        ball.src = bs.img.src;
      }
    } else {
      ball = makeBallNode(bs);
      ballLayer.appendChild(ball);
    }
  } else {
    ball = null;
    if (existingBall) existingBall.remove();
  }
 applyCarousel(true);
 }

 let currentList = [];
 function applyCarousel(instant) {
 const stage = box? box.querySelector('.cut-stage') : null;
 if (!stage) return;
 const n = playerSources.length;
 if (!n) { stage.innerHTML = ''; return; }
 const idx = ((playerIndex % n) + n) % n;
 const at = k => playerSources[((idx + k) % n + n) % n];

 stage.innerHTML = '';
 /* FIX foto Karel: foto tier yang gagal dimuat dari Drive tidak boleh
 tinggal kosong � beri error handler agar kelas cut-on tetap di-set
 pada foto yang berhasil, dan stage tidak kehilangan tier utamanya. */
 const tiers = [
 { src: at(-1), cls: 'tier-side tier-left' },
 { src: at(0), cls: 'tier-main' },
 { src: at(1), cls: 'tier-side tier-right' }
 ];
 const showAll = n >= 3;
 tiers.forEach((t, pos) => {
 if (!showAll && pos!== 1) return; /* <3 foto ? hanya main */
 const el = makePlayerNode(t.src);
 el.classList.add(...t.cls.split(' '));
 el.addEventListener('error', () => { el.classList.add('img-failed'); }, { once: true });
 if (t.cls === 'tier-main') el.classList.add('cut-on');
 else if (!instant) requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('cut-on')));
 else el.classList.add('cut-on');
 stage.appendChild(el);
 });
 }

 function nextPlayer(dir) {
 const n = playerSources.length;
 if (!n) return;
 playerIndex = (((playerIndex + dir) % n) + n) % n;
 applyCarousel(false);
 }

 function startPlayerAuto() {
 stopPlayerAuto();
 if (reduce || playerSources.length < 2) return;
 playerTimer = setInterval(() => nextPlayer(1), AUTO_MS);
 }
 function stopPlayerAuto() {
 if (playerTimer) { clearInterval(playerTimer); playerTimer = 0; }
 }
 function resetPlayerAuto() { stopPlayerAuto(); startPlayerAuto(); }

 /* --- swipe (mobile) + drag (desktop): pointer events, threshold 40px --- */
 function bindGestures() {
 if (!box || box.dataset.heroGestures) return;
 box.dataset.heroGestures = '1';
 let startX = 0, startY = 0, active = false, moved = false;
 box.addEventListener('pointerdown', e => {
 if (e.target.closest('.hero-cut-img.cut-ball')) return; /* bola = fisika lama */
 startX = e.clientX; startY = e.clientY; active = true; moved = false;
 }, { passive: true });
 box.addEventListener('pointermove', e => {
 if (!active) return;
 const dx = e.clientX - startX, dy = e.clientY - startY;
 if (!moved && Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy)) moved = true;
 }, { passive: true });
 const end = e => {
 if (!active) return;
 active = false;
 const dx = e.clientX - startX, dy = e.clientY - startY;
 if (moved && Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.4) {
 nextPlayer(dx < 0? 1 : -1);
 resetPlayerAuto();
 }
 };
 box.addEventListener('pointerup', end, { passive: true });
 box.addEventListener('pointercancel', () => { active = false; }, { passive: true });
 }

 /* ---------- DATA SOURCES: lokal dulu, API Sheets menyusul ---------- */
 function buildLocal() {
 /* preload SVG lokal bisa belum selesai di first paint - retry sampai
 aset siap (biasanya <1s, aset sudah dipreload oleh cache[]) */
 const okImg = i => i && i.complete && i.naturalWidth > 0;
 const localPlayers = PLAN
.filter(p =>!p.type &&!p.ball)
.map(p => ({ img: cache[p.file], alt: '', id: p.file }))
.filter(p => okImg(p.img));
 const localGroups = PLAN
.filter(p => p.type === 'group')
.map(p => ({ img: cache[p.file], alt: 'Foto kegiatan TOBA Community' }))
.filter(p => okImg(p.img));
 if (!localPlayers.length ||!localGroups.length) {
 if (buildLocal.tries === undefined) buildLocal.tries = 0;
 if (++buildLocal.tries < 40) { setTimeout(buildLocal, 250); return; }
 console.warn('[TOBA Hero] aset lokal belum siap - tampilkan apa adanya');
 }
 buildLocal.tries = 0;
 /* FIX bug "gambar grup baru muncul setelah refresh": kalau grup lokal
 masih belum siap tapi pemain sudah, render yang ada dulu - lalu pantau
 image yang belum selesai dan render ulang begitu grup siap. Tanpa ini,
 group slideshow dirender kosong dan hanya pulih setelah API (bisa 15s+
 atau gagal) - refresh manual jadi satu-satunya jalan keluar. */
 if (!localGroups.length && localPlayers.length) {
 const pending = PLAN.filter(p => p.type === 'group')
.map(p => cache[p.file]).filter(i => i &&!okImg(i));
 if (pending.length) {
 pending.forEach(i => { i.onload = i.onerror = () => { buildLocal.tries = 99; }; });
 const recheck = setInterval(() => {
 const ready = PLAN.filter(p => p.type === 'group')
.map(p => cache[p.file]).filter(okImg);
 if (ready.length) { clearInterval(recheck); buildLocal(); }
 }, 400);
 setTimeout(() => clearInterval(recheck), 15000);
 }
 }
 playerSources = localPlayers;
 currentList = localPlayers.concat(localGroups);
 renderGroupSlideshow(localGroups);
 renderPlayerCarousel();
 bindGestures();
 startPlayerAuto();
 }

 function prepareApiPhotos(list) {
  groupPhotos = list
    .filter(p => p.type === 'GROUP')
    .sort((a, b) => a.order - b.order);

  if (groupPhotos.length) {
    renderGroupSlideshow(groupPhotos);
  }
 const players = list.filter(p => p.type === 'PLAYER');
 if (players.length) {
 /* PRIMARY dari Sheet jadi titik awal carousel */
 const pi = players.findIndex(p => p.role === 'PRIMARY');
 if (pi > 0) players.unshift(players.splice(pi, 1)[0]);
 playerSources = players.map(p => ({ img: p.img, alt: p.alt, id: p.id }));
 currentList = list;
 playerIndex = 0;
 renderPlayerCarousel();
 resetPlayerAuto();
 console.info('[TOBA Hero] carousel memuat', players.length, 'pemain dari Google Sheets');
 } else if (list.some(p => p.type === 'BALL')) {
 /* hanya bola baru dari API ? refresh bola saja */
 renderPlayerCarousel();
 }
 }

 function startComposition() {
 stopPlayerAuto();
 clearTimeout(groupTimer); groupTimer = 0;
 buildLocal();
 heroFetchApi(list => {
 if (list && list.length) {
 validatePhotos(list, ok => {
 if (ok.length) prepareApiPhotos(ok);
 else console.warn('[TOBA Hero] gambar API gagal dimuat - tetap pakai aset lokal');
 });
 } else {
 console.warn('[TOBA Hero] API tidak merespons - tetap pakai aset lokal');
 }
 });
 }

 /* ---- kompatibilitas pergantian bahasa ('toba:langchange') ----
 re-render bahasa membangun ulang DOM home ? elemen lama hilang.
 restartHeroCut(): stop semua timer, ambil elemen BARU, render ulang.
 Timer listener dipasang SEKALI di luar (tidak bertambah). */
 function restartHeroCut() {
 stopPlayerAuto();
 clearTimeout(groupTimer); groupTimer = 0;
 box = document.getElementById('heroCutShow');
 groupBox = document.getElementById('heroGroupShow');
 if (!box) return;
 ball = null;
 playerSources = [];
 groupPhotos = [];
 groupIndex = 0;
 playerIndex = 0;
 if (groupBox) groupBox.innerHTML = '';
 if (isDesktop() &&!box.classList.contains('hero-cut-desktop')) box.classList.add('hero-cut-desktop');
 startComposition();
 }

 // AUTO REFRESH HERO DARI GOOGLE SHEETS SETIAP 60 DETIK
let heroRefreshBusy = false;

setInterval(() => {
  if (document.hidden || heroRefreshBusy) return;

  heroRefreshBusy = true;

  heroFetchApi(list => {
    if (!list || !list.length) {
      heroRefreshBusy = false;
      return;
    }

    validatePhotos(list, validPhotos => {
      if (validPhotos.length) {
        prepareApiPhotos(validPhotos);
        console.info('[TOBA Hero] Data terbaru berhasil dimuat dari Sheets');
      }

      heroRefreshBusy = false;
    });
  });
}, 60000);

 /* Prompt 12: render dari cache Sheets yang sudah ada - TANPA fetch ulang.
    Fetch rutin tetap jalan lewat interval refresh 60 detik di atas. */
 const restartFromCache = () => {
  if (document.body.dataset.page !== 'home') return;
  if (!window.__tobaHeroPhotos || !window.__tobaHeroPhotos.length) return;
  stopPlayerAuto();
  clearTimeout(groupTimer); groupTimer = 0;
  box = document.getElementById('heroCutShow');
  groupBox = document.getElementById('heroGroupShow');
  if (!box) return;
  ball = null;
  playerSources = [];
  groupPhotos = [];
  groupIndex = 0;
  playerIndex = 0;
  if (groupBox) groupBox.innerHTML = '';
  if (isDesktop() && !box.classList.contains('hero-cut-desktop')) box.classList.add('hero-cut-desktop');
  validatePhotos(window.__tobaHeroPhotos.slice(), ok => { if (ok.length) prepareApiPhotos(ok); });
 };
 document.addEventListener('toba:langchange', restartFromCache);

 if (isDesktop() &&!box.classList.contains('hero-cut-desktop')) box.classList.add('hero-cut-desktop');

 if (reduce) {
 /* reduced-motion: satu frame statis, tanpa autoplay, tanpa gesture timer */
 buildLocal();
 stopPlayerAuto();
 return;
 }

 startComposition();

 /* hemat resource: tab tersembunyi ? timer berhenti; kembali ? lanjut */
 document.addEventListener('visibilitychange', () => {
 if (document.hidden) { stopPlayerAuto(); clearTimeout(groupTimer); groupTimer = 0; }
 else {
 startPlayerAuto(); if (groupPhotos.length > 1 || groupBox?.children.length > 1) {
 clearTimeout(groupTimer);
 groupTimer = setTimeout(() => {
 const imgs = groupBox? [...groupBox.querySelectorAll('.hero-group-img')] : [];
 if (imgs.length > 1) {
 const prev = groupIndex;
 groupIndex = (groupIndex + 1) % imgs.length;
 imgs[prev].style.opacity = '0';
 imgs[groupIndex].style.opacity = '1';
 groupTimer = setTimeout(arguments.callee, GROUP_MS);
 }
 }, GROUP_MS);
 }
 }
 });
 window.addEventListener('pagehide', () => { stopPlayerAuto(); clearTimeout(groupTimer); });
})();
/* ---------- home hero entrance: staged reveal after the welcome intro ----------
 The river + copy fade in as one choreographed moment; if the intro is skipped
 or reduced-motion is on, the hero settles immediately. */
(function () {
 if (document.body.dataset.page!== 'home') return;
 const hero = document.querySelector('.hero-home');
 if (!hero) return;
 const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const settle = () => requestAnimationFrame(() => hero.classList.add('in'));
 if (reduce ||!document.getElementById('tobaIntro')) settle();
 else {
 document.addEventListener('toba:introdone', settle, { once: true });
 /* safety nets: intro removed externally, or its script never fires */
 const poll = setInterval(() => { if (!document.getElementById('tobaIntro')) { clearInterval(poll); settle(); } }, 300);
 setTimeout(() => { clearInterval(poll); settle(); }, 3000);
 }
})();

/* ---------- P11/P12: marquee TOBA APPAREL - kalimat seamless, warna orange.
 Dibangun di sini (bukan inline HTML) supaya tiap item identik: loop modulo
 tanpa celah, teks tidak pernah terpotong di tengah kalimat. ---------- */
(function marqueeApparel(){
 const inner = document.querySelector('.cine-marquee-inner');
 if (!inner) return;
 
 const shirtIcon = '<svg class="cm-product-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4 4 6 2 11l4 2 2-3v10h8V10l2 3 4-2-2-5-4-2c-1 2-7 2-8 0Z"/></svg>';

 const ballIcon = '<svg class="cm-product-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3c-2 5-2 13 0 18M3 12h18M5.6 5.6c4 2 8.8 2 12.8 0M5.6 18.4c4-2 8.8-2 12.8 0"/></svg>';

 const sockIcon = '<svg class="cm-product-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3h7v10l5 4c1 1 0 4-2 4H7c-3 0-4-3-2-5l3-3Z"/><path d="M8 7h7"/></svg>';

 const phrase =
 '<span class="cm-toba">TOBA APPAREL</span>' +
 shirtIcon +
 '<span class="cm-apparel">GET YOURS NOW</span>' +
 ballIcon +
 '<span class="cm-other">WEAR YOUR COMMUNITY ANYTIME, ANYWHERE</span>' +
 sockIcon;

 inner.innerHTML = '<div class="cine-m-track" data-dir="rtl" data-speed="38"><div class="cine-m-inner">'
 + `<span class="cine-m-item">${phrase}</span>`
 + `<span class="cine-m-item" aria-hidden="true">${phrase}</span>`
 + `<span class="cine-m-item" aria-hidden="true">${phrase}</span>`
 + `<span class="cine-m-item" aria-hidden="true">${phrase}</span>`
 + '</div></div>';
})();

/* =====================================================================
 PROMPT 1-10 - CINEMATIC ENGINE - namespace.cine-, lifecycle-controlled
 All loops are IntersectionObserver-gated, rAF-driven, and cleaned up.
 Marquee/gallery never mutate DOM; position accumulates continuously so
 a pause/resume never causes a jump. Reduced-motion disables everything.
 ===================================================================== */
(function cineEngine(){
 if (document.body.dataset.page!== 'home') return;
 if (reduceMotion) return; /* reduced motion: konten tetap tampil statis */

 const sec = sel => document.querySelector(sel);
 const cineGal = sec('.cine-gallery');
 const cineApp = sec('.cine-apparel') || sec('.cine-marquee');
 const cineRev = sec('.cine-reviews');

 /* ---------- SHARED STATE ---------- */
 const tracks = []; /* {el, dir, speed, pos, half} - marquee + gallery rows */
 const vis = new Map(); /* section element -> visible flag */
 let lastT = 0, rafId = 0;
 const clamp = (v,a,b)=>Math.min(b,Math.max(a,v));
 const dpr = () => clamp(window.devicePixelRatio || 1, 1, 2);
 /* Prompt 42/43: ukur ulang saat semua aset siap (font/gambar) */
 window.addEventListener('load', () => { cineEngine._measured = false; }, { once: true });

 function measureTrack(tr){
 const seq = tr.el.querySelector('.cine-g-seq,.cine-m-item');
 if (!seq) return;
 /* Prompt 42/43: ukur pitch penuh satu kelompok (lebar + gap antar-seq),
 bukan hanya scrollWidth - scrollWidth bisa meleset bila font belum
 siap / gambar belum render, dan itulah penyebab celah kosong di
 baris kedua & pada titik pergantian kelompok marquee. */
 
 // Lebar satu kelompok foto termasuk padding-right.
 // Jangan tambahkan padding lagi agar titik loop tetap presisi.
 const w = seq.getBoundingClientRect().width;

 if (w > 40) tr.half = w; /* jangan menurunkan half ke nilai sampah */
 }
 function makeTracks(){
 tracks.length = 0;
 document.querySelectorAll('.cine-g-track,.cine-m-track').forEach(el => {
 const tr = { el, dir: el.dataset.dir === 'rtl'? -1 : 1, speed: Number(el.dataset.speed)||30, pos: 0, half: 0, paused:false };
 measureTrack(tr); tracks.push(tr);
 });
 }

 /* scroll velocity influences marquee subtly (clamped, never reverses) */
 let scrollBoost = 0;
 window.addEventListener('scroll', () => {
 scrollBoost = clamp(((window.scrollY - (cineEngine._lastY||window.scrollY))), -120, 120) *.06;
 cineEngine._lastY = window.scrollY;
 }, { passive: true });

 function tick(t){
 rafId = 0;
 const dt = lastT? clamp((t - lastT)/1000, 0,.05) :.016; /* clamp tab-jumps */
 lastT = t;
 let any = false;
 tracks.forEach(tr => {
 if (!tr.half) measureTrack(tr);
 if (!tr.half || tr.paused) return;
 /* Prompt 42/43: re-measure ketika viewport/font berubah - half yang
 basi membuat wrap melompat atau menyisakan celah kosong */
 /* re-measure sekali setelah window 'load' (font & gambar siap) dan
 saat lebar viewport berubah - half basi membuat wrap menyisakan celah */
 if (!cineEngine._measured || tr._remW!== window.innerWidth) {
 tr._remW = window.innerWidth; measureTrack(tr);
 }
 if (!(vis.get(tr.section))) return; /* hanya saat section terlihat */
 any = true;
 /* pos selalu naik (akumulator unsigned) - tanda arah hanya di transform,
 sehingga wrap modulo tetap seamless untuk kedua arah */
 tr.pos += (tr.speed * dt) * (tr.speedMul || 1) * (1 + Math.abs(scrollBoost) * (tr.isMarquee?.5 :.15));
 /* wrap around half-width? seamless, tanpa lompatan */
 tr.pos = ((tr.pos % tr.half) + tr.half) % tr.half;
 /* dir=1 (ltr)? bergerak ke kanan (+x); dir=-1 (rtl)? bergerak ke kiri (-x) */
 const offset = tr.dir === 1
? tr.pos - tr.half
 : -tr.pos;

 tr.el.style.transform =
 'translate3d(' + offset.toFixed(2) + 'px,0,0)';
 });
 scrollBoost *=.9;
 if (any) rafId = requestAnimationFrame(tick);
 }
 function wake(){
 if (rafId || reduceMotion) return;
 lastT = 0;
 rafId = requestAnimationFrame(tick);
 }

 function trackSections(){
 tracks.forEach(tr => {
 tr.section = tr.el.closest('.cine-gallery,.cine-marquee,.cine-apparel');
 tr.isMarquee =!!tr.el.closest('.cine-marquee,.cine-apparel');
 tr.el.parentElement.style.overflow = 'hidden'; /* cegah horizontal overflow */
 });
 }

 /* ---------- IntersectionObserver: jalankan hanya saat terlihat ---------- */
 const io = ('IntersectionObserver' in window)? new IntersectionObserver(entries => {
 entries.forEach(en => {
 vis.set(en.target, en.isIntersecting);
 if (en.isIntersecting) {
 tracks.forEach(tr => tr.paused = false);
 wake();
 } else if ([...vis.values()].every(v =>!v)) {
 if (rafId) cancelAnimationFrame(rafId); /* cleanup rAF saat tak ada yg terlihat */
 rafId = 0;
 }
 });
 }, { rootMargin: '80px' }) : null;

 function bindIO(){
 if (!io) return;
 [cineGal, cineApp, cineRev].forEach(el => { if (el) io.observe(el); });
 }

 /* ================================================================
 PROMPT 7 - CINEMATIC FADE BG + FLOATING REVIEWS
 Crossfade timer gagal-aman: foto gagal diload dilewati, rotasi tak
 pernah berhenti permanen, tanpa rekur antar pergantian.
 ================================================================ */
 let revIdx = 0, revTimer = 0, revPaused = false;
 const POSITIONS = ['pos-bl','pos-br','pos-c','pos-bl2','pos-br2'];

 function startRevolving(){
 if (!cineRev || cineRev.dataset.cineBound) return;
 cineRev.dataset.cineBound = '1';
 const slides = [...cineRev.querySelectorAll('.cine-rbg-img')];
 const cardsBox = cineRev.querySelector('.cine-rcards');
 const valid = (cineReviews||[]).filter(r => r && r.name && r.text);

 /* review cards: hanya dirender jika ada data asli - tanpa placeholder palsu */
 let cards = [];
 if (valid.length && cardsBox) {
 cardsBox.innerHTML = valid.map((r,i) =>
 `<figure class="cine-rcard ${POSITIONS[i % POSITIONS.length]}"><blockquote>${r.text}</blockquote><figcaption>${r.name}</figcaption></figure>`
 ).join('');
 cards = [...cardsBox.children];
 cards[0]?.classList.add('show');
 } 

 /* preload berikutnya secara terkontrol (maks 1 slot) */
 const pre = new Set();
 slides.forEach((s,i) => {
 const url = s.style.backgroundImage.slice(5,-2);
 const img = new Image();
 img.onerror = () => { s.classList.add('cine-bg-dead'); }; /* gagal: lewati, rotasi jalan terus */
 img.src = url; pre.add(url);
 });

 function advance(){
 const alive = slides.filter(s =>!s.classList.contains('cine-bg-dead'));
 if (!alive.length) return; /* semua foto gagal: diamkan, tak crash */
 const cur = alive.findIndex(s => s.classList.contains('active'));
 const nxt = alive[(cur+1) % alive.length];
 cur >= 0 && alive[cur].classList.remove('active');
 nxt.classList.add('active');
 revIdx++;
 if (cards.length) {
 const ci = revIdx % cards.length;
 cards.forEach(c => c.classList.remove('show'));
 cards[ci].classList.add('show');
 }
 schedule();
 }
 function schedule(){
 clearTimeout(revTimer);
 revTimer = setTimeout(advance, revPaused? 0 : 6000); /* 6s per foto, crossfade 1.2s di CSS */
 }



 schedule();
 }

 /* ================================================================
 REVIEWS FRONTEND - Google Sheets (endpoint deployment yang sama
 dengan Hero/Gallery). Published: JSONP GET api=reviews (callback
 tobaReviewsCallback, shape terverifikasi: success/total/reviews[]
 dengan displayName, group, reviewText, rating, publishedAt).
 Submit: POST api=submitReview (name, group, rating, reviewText,
 consent)? tersimpan PENDING, tidak langsung ditampilkan.
 ================================================================ */
 function initReviewsApi(){
 const REV_API = 'https://script.google.com/macros/s/AKfycbxgx0kHXRa7uR3PuADKiEgvs_sLHp0U9UbxHsxkPwWl9kjlCZnQWa6iZBa1NW9tjrcLvg/exec';
 const sec = document.getElementById('cineReviews');
 if (!sec) return;

 /* modal review - dibuat sekali, dirender ke body (di luar section) */
 if (!document.getElementById('reviewModalWrap')) {
 document.body.insertAdjacentHTML('beforeend', `
 <div id="reviewModalWrap" hidden>
 <div class="rev-modal" role="dialog" aria-modal="true" aria-label="${t('reviews.modal.aria')}">
 <button class="rev-close" type="button" aria-label="Close">&#10005;</button>
 <h3>${t('reviews.modal.title')}</h3>
 <form id="reviewForm" novalidate>
 <label>${t('reviews.name')}<input id="revName" type="text" maxlength="40" autocomplete="name"></label>
 <label>${t('reviews.group')}<select id="revGroup">
 <option value="Tobaladies">Tobaladies</option>
 <option value="Tobadeli">Tobadeli</option>
 <option value="Weekly Fun Game">Weekly Fun Game</option>
 <option value="Event TOBA">Event TOBA</option>
 <option value="Lainnya">Lainnya</option>
 </select></label>
 <div class="rev-stars" role="radiogroup" aria-label="${t('reviews.rating')}">
 ${[1,2,3,4,5].map(i=>`<span class="rev-star" role="radio" aria-checked="false" tabindex="0" data-v="${i}">&#9733;</span>`).join('')}
 </div>
 <label>${t('reviews.text')}<textarea id="revText" rows="4" maxlength="500"></textarea><span class="rev-count" id="revCount">0/500</span></label>
 <label class="rev-consent"><input id="revConsent" type="checkbox"> ${t('reviews.consent')}</label>
 <p class="rev-msg" id="revMsg" aria-live="polite"></p>
 <button class="pill" id="revSubmit" type="submit">${t('reviews.submit')}</button>
 </form>
 </div>
 </div>`);
 }

 /* ---- published reviews via JSONP (pola sama dengan Hero API) ---- */
 window.tobaReviewsCallback = function(res){
 if (!res ||!res.success ||!Array.isArray(res.reviews)) return;
 const published = res.reviews.filter(r => r && r.displayName && r.reviewText)
.map(r => ({ name: r.displayName, text: r.reviewText, group: r.group || '', rating: r.rating }));
 if (!published.length) return;
 const cardsBox = sec.querySelector('.cine-rcards');
 if (!cardsBox || sec.dataset.reviewsBound) return;
 sec.dataset.reviewsBound = '1';
 
 const POS = ['pos-bl', 'pos-br', 'pos-bl2', 'pos-br2'];

 // Siapkan empat slot kartu tetap
 const slotCount = Math.min(4, published.length);

 cardsBox.innerHTML = Array.from(
 { length: slotCount },
 (_, i) => `
 <figure class="cine-rcard ${POS[i]}">
 <blockquote></blockquote>
 <figcaption></figcaption>
 </figure>
 `
 ).join('');

 const cards = [...cardsBox.children];

 // Bagi seluruh review PUBLISHED ke empat posisi
 const reviewQueues = cards.map((_, slotIndex) =>
 published.filter((_, reviewIndex) =>
 reviewIndex % slotCount === slotIndex
 )
 );

 // Tampilkan isi review
 function renderReview(card, review) {
 card.querySelector('blockquote').textContent = review.text;

 card.querySelector('figcaption').textContent =
 review.name + (review.group? ' - ' + review.group : '');
 }

 // Animasi independen untuk setiap posisi
 cards.forEach((card, slotIndex) => {
 const queue = reviewQueues[slotIndex];
 let currentIndex = 0;

 function showReview() {
 renderReview(card, queue[currentIndex]);
 card.classList.add('show');
 }

 function rotateReview() {
 if (queue.length < 2) return;

 card.classList.remove('show');

 setTimeout(() => {
 currentIndex = (currentIndex + 1) % queue.length;
 showReview();

 setTimeout(rotateReview, 6500 + slotIndex * 500);
 }, 1300); /* PROMPT 6: durasi fade-in 1.2s + buffer */
 }

 setTimeout(() => {
 showReview();

 if (queue.length > 1) {
 setTimeout(rotateReview, 6500 + slotIndex * 650);
 }
 }, 800 + slotIndex * 700); /* PROMPT 6: jeda antar-bubble 0.5-0.8s */
 });


 };
 const s = document.createElement('script');
 s.src = REV_API + '?api=reviews&callback=tobaReviewsCallback';
 s.onerror = () => console.warn('[TOBA Reviews] published reviews tidak dapat dimuat');
 document.body.appendChild(s);

 /* ---- modal & form ---- */
 const openBtn = document.getElementById('reviewOpenBtn');
 const wrap = document.getElementById('reviewModalWrap');
 if (!openBtn ||!wrap) return;
 const form = document.getElementById('reviewForm');
 const nameEl = document.getElementById('revName');
 const groupEl = document.getElementById('revGroup');
 const textEl = document.getElementById('revText');
 const consentEl = document.getElementById('revConsent');
 const countEl = document.getElementById('revCount');
 const stars = [...wrap.querySelectorAll('.rev-star')];
 const msg = document.getElementById('revMsg');
 const submitBtn = document.getElementById('revSubmit');
 let rating = 0;

 function paintStars(){ stars.forEach((st,i) => st.classList.toggle('on', i < rating)); }
 stars.forEach((st,i) => {
 st.addEventListener('click', () => { rating = i + 1; paintStars(); });
 st.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); rating = i + 1; paintStars(); } });
 });

 textEl.addEventListener('input', () => { countEl.textContent = textEl.value.length + '/500'; });

 function open(){ wrap.hidden = false; document.body.style.overflow = 'hidden'; setTimeout(() => nameEl.focus(), 50); }
 function close(){ wrap.hidden = true; document.body.style.overflow = ''; }
 openBtn.addEventListener('click', open);
 wrap.querySelector('.rev-close').addEventListener('click', close);
 wrap.addEventListener('click', e => { if (e.target === wrap) close(); }); /* klik backdrop saja */
 document.addEventListener('keydown', e => { if (e.key === 'Escape' &&!wrap.hidden) close(); });

 function feedback(ok, text){ msg.textContent = text; msg.className = 'rev-msg ' + (ok? 'rev-ok' : 'rev-err'); }

 form.addEventListener('submit', e => {
 e.preventDefault();
 const name = nameEl.value.trim();
 const text = textEl.value.trim();
 if (!name) { feedback(false, t('reviews.err.name')); nameEl.focus(); return; }
 if (!rating) { feedback(false, t('reviews.err.rating')); return; }
 if (!text) { feedback(false, t('reviews.err.text')); textEl.focus(); return; }
 if (!consentEl.checked) { feedback(false, t('reviews.err.consent')); consentEl.focus(); return; }
 
 const body = new URLSearchParams({
 display_name: name,
 group: groupEl.value,
 rating: String(rating),
 review_text: text,
 consent: 'true'
 }).toString();

 submitBtn.disabled = true;
 feedback(true, t('reviews.sending'));
 fetch(REV_API, {
 method: 'POST',
 headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8' },
 body, redirect: 'follow'
 }).then(r => r.json()).then(res => {
 if (res && res.success) {
 feedback(true, t('reviews.ok.pending'));
 form.reset(); rating = 0; paintStars(); countEl.textContent = '0/500';
 setTimeout(close, 2600);
 } else {
 feedback(false, (res && res.message) || t('reviews.err.generic'));
 }
 }).catch(() => feedback(false, t('reviews.err.generic')))
.finally(() => { submitBtn.disabled = false; });
 });
 }

 /* ================================================================
 REVEAL: blur-to-focus typography + image clip reveal (IO satu kali)
 ================================================================ */
 const rio = ('IntersectionObserver' in window)? new IntersectionObserver(es => {
 es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('cine-in'); rio.unobserve(en.target); } });
 }, { threshold:.18 }) : null;
 function bindReveal(){
 document.querySelectorAll('.cine-g-head,.cine-rheadline,.cine-rsub,.cine-m-sub,.comm-cards.section-heading').forEach(el => {
 el.classList.add('cine-focus');
 rio? rio.observe(el) : el.classList.add('cine-in');
 });
 }

 /* ---------- resize: re-measure tracks (debounced, no re-init) ---------- */
 let rzT = 0;
 window.addEventListener('resize', () => {
 clearTimeout(rzT);
 rzT = setTimeout(measureTracksAll, 180);
 });
 function measureTracksAll(){ tracks.forEach(measureTrack); wake(); }

 /* ================================================================
 PROMPT 56 - GALLERY INTERAKSI - drag/swipe + image preview lightbox
 Drag menggeser track (pointer events), auto-motion lanjut setelah
 lepas. Klik foto membuka lightbox premium (close: X, backdrop, Esc,
 navigasi prev/next + arrow keys). Touch swipe tidak mengganggu
 scroll vertikal (touch-action: pan-y).
 ================================================================ */
 function bindDragAndPreview(){
 document.querySelectorAll('.cine-g-track').forEach(track => {
 if (track.dataset.dragBound) return;
 track.dataset.dragBound = '1';
 let startX = 0, startPos = 0, dragging = false, moved = false;
 const down = e => {
 if (e.button!== undefined && e.button!== 0) return;
 dragging = true; moved = false;
 startX = (e.touches? e.touches[0].clientX : e.clientX);
 const tr = tracks.find(t => t.el === track);
 startPos = tr? tr.pos : 0;
 track.classList.add('dragging');
 };
 const move = e => {
 if (!dragging) return;
 const x = (e.touches? e.touches[0].clientX : e.clientX);
 const dx = x - startX;
 if (Math.abs(dx) > 6) moved = true;
 const tr = tracks.find(t => t.el === track);
 if (tr && tr.half) {
 tr.pos = ((startPos + dx * tr.dir) % tr.half + tr.half) % tr.half;

 const offset = tr.dir === 1
? tr.pos - tr.half
 : -tr.pos;

 tr.el.style.transform =
 'translate3d(' + offset.toFixed(2) + 'px,0,0)';
 }
 if (e.cancelable && e.type === 'touchmove' && moved) e.preventDefault();
 };
 const up = () => {
 if (!dragging) return;
 dragging = false;
 track.classList.remove('dragging');
 /* auto-motion continues naturally on next rAF - pos already synced */
 };
 track.addEventListener('mousedown', down);
 window.addEventListener('mousemove', move, { passive: true });
 window.addEventListener('mouseup', up, { passive: true });
 track.addEventListener('touchstart', down, { passive: true });
 track.addEventListener('touchmove', move, { passive: false });
 track.addEventListener('touchend', up, { passive: true });
 /* klik foto - buka preview (kecuali itu adalah drag) */
 track.addEventListener('click', e => {
 if (moved) { moved = false; return; }
 const card = e.target.closest('.cine-g-card');
 if (card) openCineLightbox(card);
 }, true);
 });
 }

 /* ------- cine lightbox (modal preview premium) ------- */
 let lbEl = null;
 function openCineLightbox(card){
 const img = card.querySelector('img');
 if (!img ||!img.src) return;
 if (!lbEl) {
 lbEl = document.createElement('div');
 lbEl.className = 'cine-lightbox';
 lbEl.setAttribute('role', 'dialog');
 lbEl.setAttribute('aria-modal', 'true');
 lbEl.innerHTML = '<button class="cine-lb-x" aria-label="Close">\u2715</button>' +
 '<button class="cine-lb-prev" aria-label="Previous">\u2190</button>' +
 '<figure><img src="" alt=""><figcaption></figcaption></figure>' +
 '<button class="cine-lb-next" aria-label="Next">\u2192</button>';
 document.body.appendChild(lbEl);
 lbEl.addEventListener('click', e => {
 if (e.target === lbEl || e.target.closest('.cine-lb-x')) closeCineLightbox();
 else if (e.target.closest('.cine-lb-prev')) stepCineLightbox(-1);
 else if (e.target.closest('.cine-lb-next')) stepCineLightbox(1);
 });
 document.addEventListener('keydown', e => {
 if (!lbEl ||!lbEl.classList.contains('open')) return;
 if (e.key === 'Escape') closeCineLightbox();
 if (e.key === 'ArrowLeft') stepCineLightbox(-1);
 if (e.key === 'ArrowRight') stepCineLightbox(1);
 });
 /* PROMPT 12: swipe gesture di area foto/lightbox.
     Sebelumnya tidak ada: pengunjung hanya bisa pindah foto lewat tombol
     panah. Sekarang: touch swipe (mobile/tablet) + pointer drag (desktop).
     Threshold 48px horizontal, gesture dominan vertikal diabaikan agar
     tidak konflik dgn scroll, satu gesture = satu pindah foto. */
 let swX = 0, swY = 0, swActive = false, swDone = false;
 lbEl.addEventListener('touchstart', e => {
 swX = e.touches[0].clientX; swY = e.touches[0].clientY;
 swActive = true; swDone = false;
 }, { passive: true });
 lbEl.addEventListener('touchmove', e => {
 if (!swActive || swDone) return;
 const dx = e.touches[0].clientX - swX;
 const dy = e.touches[0].clientY - swY;
 /* hanya dominan-horizontal yang dianggap swipe; vertical tetap boleh scroll */
 if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
 swDone = true;
 dx < 0? stepCineLightbox(1) : stepCineLightbox(-1);
 }
 }, { passive: true });
 lbEl.addEventListener('touchend', () => { swActive = false; }, { passive: true });
 /* desktop: pointer drag pada foto (klik biasa tetap lewat) */
 let pdX = 0, pdY = 0, pdDrag = false, pdDone = false;
 lbEl.addEventListener('pointerdown', e => {
 if (e.pointerType === 'touch') return; /* touch lewat jalur swipe di atas */
 if (e.target.closest('.cine-lb-x,.cine-lb-prev,.cine-lb-next')) return;
 pdX = e.clientX; pdY = e.clientY; pdDrag = true; pdDone = false;
 });
 lbEl.addEventListener('pointermove', e => {
 if (!pdDrag || pdDone) return;
 const dx = e.clientX - pdX, dy = e.clientY - pdY;
 if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
 pdDone = true;
 dx < 0? stepCineLightbox(1) : stepCineLightbox(-1);
 }
 });
 lbEl.addEventListener('pointerup', () => { pdDrag = false; });
 lbEl.addEventListener('pointercancel', () => { pdDrag = false; });
 }
 const imgs = [...document.querySelectorAll('.cine-g-card img')].filter(i => i.src &&!i.closest('.cine-g-dead'));
 lbEl.dataset.current = String(imgs.indexOf(img));
 showCineImage(imgs, Number(lbEl.dataset.current));
 lbEl.classList.add('open');
 document.body.style.overflow = 'hidden';
 }
 function cineImgs(){
 return [...document.querySelectorAll('.cine-g-card img')].filter(i => i.src &&!i.closest('.cine-g-dead'));
 }
 function showCineImage(list, idx){
 if (!lbEl ||!list.length) return;
 lbEl.dataset.current = String((idx + list.length) % list.length);
 const im = lbEl.querySelector('img');
 const src = list[Number(lbEl.dataset.current)].src;
 im.style.opacity = '0';
  im.onload = () => {
    im.style.opacity = '1';
    requestAnimationFrame(positionCineLightboxArrows);
  };
 im.src = src;
 im.alt = list[Number(lbEl.dataset.current)].alt || 'TOBA community basketball photo';
 }

 function positionCineLightboxArrows() {
  if (!lbEl || !window.matchMedia('(pointer: fine)').matches) return;

  const img = lbEl.querySelector('figure img');
  const figure = lbEl.querySelector('figure');
  const prev = lbEl.querySelector('.cine-lb-prev');
  const next = lbEl.querySelector('.cine-lb-next');

  if (!img || !figure || !prev || !next || !img.complete) return;

  const photo = img.getBoundingClientRect();
  const overlay = lbEl.getBoundingClientRect();
  const gap = 14;

  const left = Math.max(8, photo.left - overlay.left - prev.offsetWidth - gap);
  const right = Math.max(8, overlay.right - photo.right - next.offsetWidth - gap);

  prev.style.left = `${left}px`;
  next.style.right = `${right}px`;
}

window.addEventListener('resize', () => {
  requestAnimationFrame(positionCineLightboxArrows);
});

 function stepCineLightbox(d){ if (lbEl) showCineImage(cineImgs(), Number(lbEl.dataset.current) + d); }
 function closeCineLightbox(){
 if (lbEl) lbEl.classList.remove('open');
 document.body.style.overflow = '';
 }

 
 /* ---------- INIT (idempotent, dipanggil juga saat re-render bahasa) ---------- */
 function init(){
 makeTracks(); trackSections(); bindIO(); bindReveal(); startRevolving(); bindDragAndPreview(); initReviewsApi();
 /* hover memperlambat marquee di desktop */
 if (window.matchMedia('(pointer: fine)').matches) {
 const mq = sec('.cine-marquee');
 mq?.addEventListener('mouseenter', () => tracks.forEach(tr => { if (tr.isMarquee) tr.speedMul =.25; }), { passive: true });
 mq?.addEventListener('mouseleave', () => tracks.forEach(tr => { if (tr.isMarquee) tr.speedMul = 1; }), { passive: true });
 }
 wake();
 }
 /* saat re-render bahasa, DOM baru: reset bound-state lalu init ulang */
 window.__cineReset = () => {
 if (rafId) cancelAnimationFrame(rafId); rafId = 0;
 clearTimeout(revTimer); vis.clear();
 document.querySelectorAll('[data-cine-bound],[data-drag-bound]').forEach(el => { delete el.dataset.cineBound; delete el.dataset.dragBound; });
 if (lbEl) { lbEl.remove(); lbEl = null; } /* re-render bahasa: lightbox ikut di-render ulang */
 init();
 };
 init();
})();

/* =====================================================================
 PROMPT - INTERACTIVE BASKETBALL (easter egg physics)
 Bola basket cutout (.hero-cut-img.cut-ball) di Hero menjadi objek
 fisika ringan: tap = bounce, drag = ikut pointer, lepas = lempar
 (velocity gesture), gravity + bounce + friction natural, rotasi
 mengikuti momentum. Tanpa canvas, tanpa library - DOM + rAF saja.
 Area gerak DIBATASI ke stage foto (.hero-cut-slideshow) sehingga
 bola tidak mungkin menutupi CTA, navbar, teks, atau Music Player.
 prefers-reduced-motion? bola tetap statis (modul tidak aktif).
 ===================================================================== */
(function interactiveBall(){
 const box = document.getElementById('heroCutShow');
 if (!box) return;
 if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

 const BALL_SEL = '.hero-cut-img.cut-ball';
 let ballEl = null;

 /* bola dirender asinkron oleh modul komposisi? poll sampai ada.
 Node bola bisa DIGANTI saat API Sheets mengadopsi foto - re-bind bila
 node aktif tidak lagi terhubung ke dokumen. */
 let tries = 0;
 const find = setInterval(() => {
 ballEl = box.querySelector(BALL_SEL);
 if (ballEl) { clearInterval(find); init(); }
 else if (++tries > 80) clearInterval(find); /* ~8s, lalu menyerah */
 }, 100);

 function init(){
 const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if (reduce) return;

 /* --- state fisika (satuan: px & px/frame ~60fps) --- */
 const GRAVITY = 0.45, BOUNCE = 0.62, FRICTION = 0.992, WALL_FRICTION = 0.85;
 const AIR_DRAG = 0.995, MAX_V = 34, MIN_IDLE_V = 0.06;
 let x = 0, y = 0, vx = 0, vy = 0, rot = 0, vrot = 0;
 let grabDX = 0, grabDY = 0;
 let W = 0, H = 0, BW = 0;
 let dragging = false, pointerId = null;
 let lastPX = 0, lastPY = 0, lastT = 0, velX = 0, velY = 0;
 let idleTimer = 0, idleKick = Math.random() < 0.5? 1 : -1;
 let rafId = 0, running = false, userTouched = false;
 ballEl.style.pointerEvents = 'auto';
 ballEl.style.touchAction = 'none';
 ballEl.draggable = false;

 const size = () => {
 const r = box.getBoundingClientRect();
 W = r.width; H = r.height;
 BW = ballEl.getBoundingClientRect().width || 44;
 if (!userTouched) { /* posisi awal: lantai kanan (sesuai CSS) */
 x = W * 0.82; y = H - BW * 0.6;
 }
 x = Math.min(Math.max(x, BW / 2), W - BW / 2);
 y = Math.min(Math.max(y, BW / 2), H - BW / 2);
 };
 size();
 window.addEventListener('resize', () => { size(); }, { passive: true });
 if ('ResizeObserver' in window) new ResizeObserver(size).observe(box);


const apply = () => {
  if (!ballEl || !ballEl.isConnected) {
    running = false;
    cancelAnimationFrame(rafId);
    return;
  }

  // Posisikan bola langsung berdasarkan koordinat area Hero.
  const layer = ballEl.parentElement;
  if (layer) {
    layer.style.position = 'absolute';
    layer.style.inset = '0';
    layer.style.width = '100%';
    layer.style.height = '100%';
    layer.style.pointerEvents = 'none';
    layer.style.overflow = 'visible';
  }

  ballEl.style.position = 'absolute';
  ballEl.style.left = x + 'px';
  ballEl.style.top = y + 'px';
  ballEl.style.right = 'auto';
  ballEl.style.bottom = 'auto';
  ballEl.style.margin = '0';
  ballEl.style.pointerEvents = 'auto';
  ballEl.style.touchAction = 'none';
  ballEl.style.zIndex = '20';
  ballEl.style.transform =
    `translate(-50%, -50%) rotate(${rot}deg)`;
};


 /* --- loop fisika --- */
 function step(){
 if (!dragging) {
 vy += GRAVITY;
 vx *= AIR_DRAG; vy *= AIR_DRAG;
 vx = Math.min(Math.max(vx, -MAX_V), MAX_V);
 vy = Math.min(Math.max(vy, -MAX_V), MAX_V);
 x += vx; y += vy;
 rot += vrot;

 const half = BW / 2, floor = H - half, ceil = half,
 left = half, right = W - half;
 if (y > floor) { y = floor; vy = -vy * BOUNCE; vx *= WALL_FRICTION;
 vrot = vx * 1.4;
 if (Math.abs(vy) < 1.1) vy = 0;
 }
 if (y < ceil) { y = ceil; vy = -vy * BOUNCE; }
 if (x < left) { x = left; vx = -vx * BOUNCE; vrot = -Math.abs(vrot) * 0.7; }
 if (x > right) { x = right; vx = -vx * BOUNCE; vrot = Math.abs(vrot) * 0.7; }

 /* gesekan tanah + redam rotasi */
 if (y >= floor - 0.5) vx *= FRICTION;
 vrot *= 0.985;

 /* IDLE: kalau hampir diam, drift/bounce kecil berkala -
 bola tidak pernah "stuck" di satu posisi */
 if (Math.abs(vx) < MIN_IDLE_V && Math.abs(vy) < MIN_IDLE_V && y >= floor - 2) {
 idleTimer++;
 if (idleTimer > 150 + Math.random() * 180) { /* ~3-5.5s */
 idleTimer = 0;
 ensureRun();
 vx = idleKick * (1.6 + Math.random() * 1.8);
 vy = -(3.4 + Math.random() * 2.2);
 vrot = vx * 2;
 idleKick *= -1;
 }
 }
 apply();
 }
 rafId = requestAnimationFrame(step);
 }
 const ensureRun = () => {
 if (!running) { running = true; rafId = requestAnimationFrame(step); }
 };
 /* hemat resource: pause saat tab/hero tak terlihat */
 document.addEventListener('visibilitychange', () => {
 if (document.hidden) { running = false; cancelAnimationFrame(rafId); }
 else ensureRun();
 });
 if ('IntersectionObserver' in window) {
 new IntersectionObserver(en => {
 if (en[0].isIntersecting) ensureRun();
 else { running = false; cancelAnimationFrame(rafId); }
 }).observe(box);
 } else ensureRun();

 /* --- pointer interaksi (mouse + touch via Pointer Events) --- */
 const toLocal = e => {
 const r = box.getBoundingClientRect();
 return { x: e.clientX - r.left, y: e.clientY - r.top };
 };
 ballEl.addEventListener('pointerdown', e => {
 e.preventDefault();
 e.stopPropagation();
 dragging = true; pointerId = e.pointerId; userTouched = true;
 const p = toLocal(e);
 lastPX = p.x; lastPY = p.y; lastT = performance.now();
 velX = 0; velY = 0;
 grabDX = x - p.x; grabDY = y - p.y; /* bola tidak melompat ke titik sentuh */
 x = p.x + grabDX; y = p.y + grabDY;
 idleTimer = 0;
 ballEl.classList.add('cut-ball-grab');
 try { ballEl.setPointerCapture(e.pointerId); } catch (_) {}
 apply();
 });
 ballEl.addEventListener('pointermove', e => {
 if (!dragging || e.pointerId!== pointerId) return;
 /* Prompt-fix drag stuck: pindahkan koordinat pada SETIAP move,
    jangan bergantung ke output fisika frame agar bola mengikuti pointer
    secara responsif; velX/velY dihitung di sini agar lemparan terasa. */
 const p = toLocal(e), now = performance.now();
 const dt = Math.max(now - lastT, 1);
 /* rotasi mengikuti gerakan horizontal drag (momentum) */
 rot += (p.x - lastPX) * 0.45;
 /* velocity gesture (px/frame dinormalisasi 60fps), dieksponansi agar lemparan terasa */
 velX = ((p.x - lastPX) / dt) * 10.5;
 velY = ((p.y - lastPY) / dt) * 10.5;
 lastPX = p.x; lastPY = p.y; lastT = now;
 x = Math.min(Math.max(p.x + grabDX, BW / 2), W - BW / 2);
 y = Math.min(Math.max(p.y + grabDY, BW / 2), H - BW / 2);
 apply();
 });
 const release = e => {
 if (!dragging || (e.pointerId!== undefined && e.pointerId!== pointerId)) return;
 dragging = false; pointerId = null;
 ballEl.classList.remove('cut-ball-grab');
 vx = Math.min(Math.max(velX, -MAX_V), MAX_V);
 vy = Math.min(Math.max(velY, -MAX_V), MAX_V);
 vrot = vx * 1.6;
 idleTimer = 0;
 };
 ballEl.addEventListener('pointerup', release);
 ballEl.addEventListener('pointercancel', release);
 ballEl.addEventListener('lostpointercapture', release);
 /* Prompt-fix drag stuck: pastikan pointer capture dilepas lewat fungsi
    resmi setelah drag selesai supaya gerakan tetap lancar dan tidak ada
    pointer yang "nyangkut" pada bola. */
 const originalRelease = release;
 ballEl.addEventListener('pointerup', e => {
 try { ballEl.releasePointerCapture(e.pointerId); } catch (_) {}
 });

 /* TAP (tanpa drag berarti): bounce responsif ke atas */
 let downT = 0, downCX = 0, downCY = 0;
 ballEl.addEventListener('pointerdown', e => {
 downT = performance.now(); downCX = e.clientX; downCY = e.clientY;
 }, true);
 ballEl.addEventListener('pointerup', e => {
 if (performance.now() - downT < 240 &&
 Math.abs(e.clientX - downCX) < 12 &&
 Math.abs(e.clientY - downCY) < 12) {
 vy = -(6.5 + Math.random() * 2);
 vx = (Math.random() - 0.5) * 3;
 vrot = vx * 2;
 idleTimer = 0;
 }
 });

 ballEl.classList.add('cut-ball-live'); /* matikan transisi CSS posisi */
 apply();
 ensureRun();
 }
})();


/* =====================================================================
 TOBA AI ASSISTANT (TOBI) - GLOBAL FLOATING CHATBOT
 Satu instance global untuk semua halaman (di-inject via JS, bukan HTML).
 - Launcher: maskot buaya setengah badan mengintip dari tepi kanan
 (aset existing: assets/crocodile-head-trans.png), peek-a-boo anim,
 drag VERTIKAL sepanjang tepi kanan, klik = buka chat.
 - Panel: header + area percakapan + suggested questions + input.
 - Knowledge base: matcher lokal terhadap i18n.js faq.chat.q1-q7 /
 a1-a7 (jawaban resmi TOBA, dua bahasa). Tanpa AI provider.
 - Persistensi posisi via localStorage + validasi bounds + re-clamp
 saat resize; default kembali ke posisi awal.
 - Music player (#tobaMusicRoot, z-index 9990) TIDAK disentuh; TOBI
 memakai z-index 9980 dan posisi tepi kanan atas-tengah.
 ===================================================================== */
(function tobiAssistant(){
 if (window.__tobiLoaded) return;
 window.__tobiLoaded = true;

 const OPEN_KEY = 'tobi.greeted';
 const REDUCE = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

 /* ---------- FAQ knowledge base: matcher kata kunci vs faq.chat.* ----------
 Semua jawaban HANYA dari string resmi i18n.js - tidak ada info tambahan. */
 /* CORRECTION: FAQ lama dipensiunkan - jadwal di faq.chat.a3 salah
 ("Thursday/Sunday") dan keyword 'di mana/lokasi/alamat' menimpa LOCATION
 dengan jawaban SCHEDULE. Semua pertanyaan sekarang lewat persona engine
 (INTENTS di bawah) yang punya pemisahan LOCATION vs SCHEDULE yang benar,
 plus tipe baru: maps follow-up (link lokasi) dan penjawab lokasi per tim. */
 const FAQ_KEYS = [];

 /* ---------- Tugas 7: kontak resmi TOBA (hanya data yang benar-benar ada) ----------
 Sumber: footer index.html + form partnership (wa.me) + email di i18n.js. */
 const CONTACTS = [
 { label: 'Instagram Tobaladies', url: 'https://www.instagram.com/tobaladies.basketball/' },
 { label: 'Instagram Tobadeli', url: 'https://www.instagram.com/tobadeli.basketball/' },
 { label: 'WhatsApp admin TOBA', url: 'https://wa.me/6281285704946?text=Halo%20TOBA%20Community!' },
 { label: 'Email Tobaladies', url: 'mailto:tobaladiesbasketball@gmail.com' },
 { label: 'Email Tobadeli', url: 'mailto:tobadeli.basketball@gmail.com' }
 ];
 function detectContactIntent(q){
 /* FIX: \bdm\b / \big\b - tanpa word boundary "dmna" tertangkap sebagai dm
 dan "latian dmna" salah dikirim ke jawaban kontak sosmed. */
 /* Prompt 39 (kontak): lebih dulu GUARD lokasi/jadwal supaya pertanyaan
 "Latihan TOBA di mana?" tidak terdeteksi sebagai kontak (kata "di mana"
 memang bisa muncul bersama "hubungi/kontak" di pertanyaan lain). */
 /* FIX ROOT CAUSE "cara menuju Brickhouse The East?": guard lokasi/arah
 diperluas ke semua variasi pertanyaan petunjuk arah (menuju, arah,
 petunjuk, maps, venue, brickhouse, where, get to, directions). Tanpa ini
 pertanyaan lokasi lolos guard dan jatuh ke catch-all 'all' di bawah,
 yang menampilkan daftar kontak Instagram/WA. */
 if (/(latihan|lapangan|lokasi|alamat|dimana|di mana|dmna|jadwal|kapan|schedule|menuju|arah|petunjuk|maps|map\b|venue|brickhouse|duren sawit|tempat|arah ke|get to|getting to|how do i get|how can i get|directions?|where)/i.test(q)) return null;
 /* PROMPT 33 FIX: pertanyaan permainan (pantun/teka-teki/joke) BUKAN kontak -
    sebelumnya baris broad "/(kontak|hubungi|contact|reach|touch)/" + default
    'all' menelan "Pantun yuk!" dan "Main teka-teki!" sebagai kontak. */
 if (/(pantun|teka[- ]?teki|tebak|joke|poem|rhyme|riddle)/i.test(q)) return null;
 /* INTENT KONTAK UMUM: "menghubungi tim TOBA", "cara kontak TOBA",
 "ngobrol sama admin", "contact the TOBA team", "reach the admin",
 "cara chat admin" - pertanyaan luas -> tampilkan SEMUA opsi resmi. */
 /* Prompt 39: "cara chat admin", "reach the admin", "hubungi admin",
 "chat admin" - admin eksplisit sebagai tujuan ngobrol -> jalur tercepat WA admin.
 Diperiksa SEBELUM aturan broad agar tidak tertangkap 'all'. */
 if (/(chat admin|chat(ing)? (the )?admin|reach(ing)? (the )?admin|contact(ing)? (the )?admin|hubungi admin|kontak admin|admin toba)/i.test(q)) return 'wa';
 const broadContact = /(menghubungi|mengontak|menghubung|ngontak|cara kontak|cara chat|bisa chat|mau kontak|kontak toba|kontak komunitas|kontak (tim|admin)|hubungi(?! admin)|ngobrol sama|obrolan sama|bicara sama|ngomong sama|reach(ing)? (the )?(admin|team|toba)|contact(ing)? (the )?(admin|team|toba)|get in touch|speak(ing)? (to|with)|talk(ing)? (to|with)|chat with)/i;
 if (broadContact.test(q) || /(kontak|hubungi|contact|reach|touch)/i.test(q)) return 'all';
 if (/(nomor|nomer|no\.?|phone|telepon|tel\b)/i.test(q) && /(wa|whatsapp|admin|kontak|contact|telp|telepon)/i.test(q)) return 'wa';
 if (/(whatsapp|\bwa\b)/i.test(q)) return 'wa';
 /* Sisanya "kontak/hubungi admin" tanpa nomor/kata WA -> semua opsi. */
 if (/(instagram|\big\b|\bdm\b|ig-nya|dm-nya)/i.test(q)) return 'ig';
 if (/(email|mail)/i.test(q)) return 'email';
 /* FIX ROOT CAUSE: tidak ada lagi catch-all 'all'. Kalau pesan tidak
 menyebut kontak sama sekali (contoh: "cara menuju Brickhouse The East?"),
 BUKAN pertanyaan kontak -> kembalikan null supaya persona engine yang
 mengklasifikasi intent yang benar (LOCATION/SCHEDULE/JOIN/dll). */
 return null;
 }
 function contactAnswer(q){
 const kind = detectContactIntent(q);
 if (!kind) return null;
 const id = isId2();
 if (kind === 'all') {
 /* Pertanyaan luas: tampilkan semua opsi kontak resmi (IG, WA, email). */
 return {
 answer: id
 ? 'Tentu! Ini semua kanal resmi TOBA Community:'
 : 'Sure! Here are all of TOBA Community\'s official channels:',
 contacts: CONTACTS
 };
 }
 if (kind === 'ig') {
 /* Prompt 39: kalau pertanyaan menyebut komunitas tertentu ("Instagram
 Tobaladies?" / "IG Tobadeli apa?"), prioritaskan IG komunitas itu saja. */
 const isLadies = /tobaladies|ladies/i.test(q);
 const isDeli = /tobadeli|deli(?!cious)/i.test(q);
 const picked = (isLadies || isDeli)
 ? CONTACTS.filter(c => c.label.includes(isLadies &&!isDeli ? 'Tobaladies' : isDeli &&!isLadies ? 'Tobadeli' : 'Instagram'))
 : CONTACTS.filter(c => c.label.includes('Instagram'));
 const wa = CONTACTS.find(c => c.label.startsWith('WhatsApp'));
 return {
 answer: id
 ? 'Ada dong! Ini akun resminya:'
 : 'Sure! Here are the official channels:',
 contacts: picked,
 extra: (isLadies !== isDeli) ? null : wa
 };
 }
 if (kind === 'wa') {
 return {
 answer: id
 ? 'Boleh! Cara tercepat ngobrol langsung sama admin TOBA lewat WhatsApp resmi di bawah ini.'
 : 'Of course! The fastest way to reach the TOBA admins is the official WhatsApp below.',
 contacts: CONTACTS.filter(c => c.label.startsWith('WhatsApp'))
 };
 }
 return {
 answer: id
 ? 'Ini email resmi TOBA:'
 : 'Here are TOBA\'s official emails:',
 contacts: CONTACTS.filter(c => c.label.startsWith('Email'))
 };
 }
 function tobiAnswer(msg){
 const q = msg.toLowerCase();
 let best = null, bestScore = 0;
 FAQ_KEYS.forEach(([aKey, words], idx) => {
 let score = 0;
 words.forEach(w => { if (q.includes(w)) score += w.length; });
 if (score > bestScore) { bestScore = score; best = { aKey, qKey: 'faq.chat.q' + (idx + 1) }; }
 });
 if (best) return { answer: t(best.aKey), qKey: best.qKey };
 return null;
 }

 /* ---------- improvement 4+: konteks FAQ - ingat topik & jawaban singkat ----------
 "iya/boleh/mau" setelah jawaban FAQ melanjutkan topik yang sama;
 "belum" setelah pertanyaan pengalaman? arahkan ke FAQ pertama. */
 let faqPendingQuestion = null; /* faq.chat.qN terakhir yang dijawab */

 /* ---------- improvement 4: contextual engine + navigasi halaman ----------
 - ingat topik terakhir: jawaban pendek ("di mana?", "kalau gitu biayanya?")
 memakai konteks topik sebelumnya.
 - deteksi halaman tujuan? arahkan ke halaman terkait. */
 /* PROMPT 20 FIX: PAGE_HINTS TIDAK BOLEH menangkap keyword FAQ umum
    ("event", "biaya", "foto", "how can i join") - itu pertanyaan
    informasi yang harus dijawab persona engine. Nav pendek hanya untuk
    PERMINTAAN NAVIGASI EKSPLISIT (buka/show/take me/link). */
 const PAGE_HINTS = [
 ['events.html', ['events page','halaman event','buka event','buka events','open the event','show the event','events link','link events','events.dong','halaman events']],
 ['gallery.html', ['gallery page','halaman galeri','buka gallery','buka galeri','open the gallery','show the gallery','link galeri']],
 ['merchandise.html', ['merchandise page','halaman merch','buka merchandise','open the merch','show the merch','link merchandise']],
 ['partnership.html', ['partnership page','halaman partnership','buka partnership','open the partnership','show the partnership','link partnership']],
 ['tobaladies.html', ['tobaladies page','halaman tobaladies','buka tobaladies','open tobaladies','take me to tobaladies','show me tobaladies']],
 ['tobadeli.html', ['tobadeli page','halaman tobadeli','buka tobadeli','open tobadeli','take me to tobadeli','show me tobadeli']],
 ['game.html', ['game page','halaman game','buka game','open the game']]
 ];
 let lastTopic = null; /* index FAQ 1-7 yang terakhir dijawab */
 function tobiReply(msg){
 const q = msg.toLowerCase().trim();
 /* FIX CONTEXT SWITCH: pesan BARI yang jelas topiknya (lokasi/arah,
 jadwal, kontak, join) TIDAK BOLEH dipaksa memakai topik FAQ lama.
 Konteks lastTopic hanya boleh dipakai untuk pesan ambigu/pendek
 ("iya", "tempat itu", "jadwalnya") yang memang merujuk konteks. */
 const NEW_TOPIC = /(lokasi|dimana|di ?mana|alamat|venue|brickhouse|maps|menuju|arah|petunjuk|direction|get to|where|kontak|hubungi|contact|instagram|whatsapp|email|jadwal|kapan|schedule|biaya|berapa|price|cost|daftar|gabung|join|merch|galeri|gallery|foto|partnership|kolaborasi)/i;
 if (NEW_TOPIC.test(q)) { lastTopic = null; faqPendingQuestion = null; }
 /* FAQ knowledge base dulu - pertanyaan FAQ harus dijawab, bukan diarahkan */
 let hit = tobiAnswer(q);
 /* Prompt 20: NAVIGASI eksplisit saja - keyword FAQ umum tidak lagi
    menangkap pesan di sini (persona engine yang menjawab informatif).
    Kosongkan keyword generic di PAGE_HINTS (sudah diganti nav-eksplisit). */
 if (!hit) for (const [page, words] of PAGE_HINTS) {
 if (words.some(w => q.includes(w))) {
 const base = document.documentElement.lang === 'id'
? 'Bisa kamu lihat di halaman ' : 'You can find that on the ';
 const tail = document.documentElement.lang === 'id'? ' ya!' : ' page!';
 return { answer: base + page.replace('.html','').toUpperCase() + tail, pageLink: page };
 }
 }
 /* konteks: pertanyaan lanjutan yang pendek/tidak jelas? pakai topik terakhir.
 Jawaban SANGAT pendek (iya/belum/mau/nggak/boleh) juga diarahkan ke
 topik FAQ terakhir supaya percakapan tetap nyambung. */
 if (!hit && NEW_TOPIC.test(q) === false && lastTopic && q.split(/\s+/).length <= 4) {
 const shortAck = /^(iya|iyah|yeah|yes|belum|nggak|gak|tidak|mau|boleh|oke|ok|sip)[\s!.]*$/i.test(q);
 if (!shortAck || faqPendingQuestion === lastTopic) {
 hit = { answer: t('faq.chat.a' + lastTopic), qKey: 'faq.chat.q' + lastTopic };
 } else if (lastTopic === 1) {
 /* konteks pengalaman: "belum"? jawaban FAQ pemula */
 hit = { answer: t('faq.chat.a1'), qKey: 'faq.chat.q1' };
 }
 }
 if (hit) {
 const idx = hit.qKey? parseInt(hit.qKey.replace('faq.chat.q',''), 10) : 0;
 if (idx >= 1 && idx <= 7) { lastTopic = idx; faqPendingQuestion = idx; }
 return hit;
 }
 return null;
 }

 /* ---------- markup (sekali, global) ----------
 REDESIGN TOBI: SATU launcher bulat hijau dengan ikon bola basket inline
 (SVG, bukan <img>) - tidak bergantung aset eksternal, jadi logo tidak
 mungkin hilang. Posisi fixed kanan-bawah, di atas music player.
 Tanpa drag, tanpa tombol glass tambahan: hide/show hanya mengubah
 visibilitas panel - DOM tidak pernah dibuat ulang. */
 const root = document.createElement('div');
 root.id = 'tobiRoot';
 const TOBI_BALL_SVG = '<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false"><circle cx="24" cy="24" r="20" fill="#F28C28" stroke="#17301F" stroke-width="2.4"/><path d="M4 24h40M24 4v40M9.2 11c7.6 7 7.6 19 0 26M38.8 11c-7.6 7-7.6 19 0 26" fill="none" stroke="#17301F" stroke-width="2.4" stroke-linecap="round"/></svg>';
 /* Varian ikon untuk HEADER chat: bola basket oranye tanpa outline luar
 (tanpa lingkaran ganda) supaya tampil bersih langsung di atas header hijau. */
 const TOBI_BALL_SVG_PLAIN = '<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false"><circle cx="24" cy="24" r="21" fill="#F28C28"/><path d="M5 24h38M24 5v38M10 12c7 6.8 7 17.2 0 24M38 12c-7 6.8-7 17.2 0 24" fill="none" stroke="#17301F" stroke-width="2.4" stroke-linecap="round"/></svg>';
 root.innerHTML = `
 <div class="tobi-balloon" id="tobiBalloon" hidden role="status"></div>
 <section class="tobi-panel" id="tobiPanel" role="dialog" aria-label="TOBA Assistant" aria-modal="false" hidden>
 <header class="tobi-head">
 <span class="tobi-head-avatar" aria-hidden="true">${TOBI_BALL_SVG_PLAIN}</span>
 <div class="tobi-head-copy">
 <strong id="tobiName">TOBI</strong>
 <small><span class="tobi-dot" aria-hidden="true"></span><span id="tobiSub">Toba Assistant</span><span class="tobi-sep" aria-hidden="true">�</span><span id="tobiStatus"></span></small>
 </div>
 <!-- PROMPT 6: hanya SATU kontrol - tombol X (minimize dihapus) -->
 <button class="tobi-head-btn" id="tobiClose" type="button" aria-label="Tutup chat">&times;</button>
 </header>
 <div class="tobi-log" id="tobiLog" role="log" aria-live="polite"></div>
 <div class="tobi-chips" id="tobiChips"></div>
 <form class="tobi-inputbar" id="tobiForm">
 <input id="tobiInput" type="text" autocomplete="off" maxlength="300" placeholder="">
 <button class="tobi-send" id="tobiSend" type="submit" aria-label="Kirim">
 <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true"><path d="M3 11.5L21 3l-7 18-2.5-7.5L3 11.5z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>
 </button>
 </form>
  </section>`;
 /* intro gate: launcher chatbot hanya di-append SETELAH intro selesai
 (home / Tobaladies / Tobadeli). Inisialisasi internal tetap berjalan
 normal; hanya kehadiran DOM-nya yang ditunda supaya intro tidak
 tertutup launcher. Kontrak yang sama dipakai music.js. */
 const showRoot = () => {
 document.body.appendChild(root);
 /* Task 5: kontrol panggil TOBI juga harus tersedia di semua halaman,
 termasuk halaman SPA-like yang tidak punya data-page. */
 if (!document.body.dataset.page) document.body.dataset.page = 'home';
 };
 if (document.documentElement.classList.contains('intro-running')) {
 document.addEventListener('toba:introdone', showRoot, { once: true });
 setTimeout(() => { if (!root.isConnected) showRoot(); }, 9000);
 } else showRoot();

 /* CORRECTION: launcher dihapus - chat dibuka dari HELP (drawer & footer).
 launcher variable kept as a harmless no-op element so no other code breaks */
 const launcher = { setAttribute(){}, classList: { toggle(){}, add(){}, remove(){} }, addEventListener(){}, remove(){} };
 const balloon = root.querySelector('#tobiBalloon');
 const panel = root.querySelector('#tobiPanel');
 const log = root.querySelector('#tobiLog');
 const chips = root.querySelector('#tobiChips');
 const form = root.querySelector('#tobiForm');
 const input = root.querySelector('#tobiInput');
 const statusEl = root.querySelector('#tobiStatus');
 let open = false, peekIdleTimer = 0;

 /* ---------- show (chat selalu bisa dibuka lagi dari launcher) ----------
 Tidak ada lagi state hide permanen: launcher bulat TOBI selalu ada.
 (restoreTobi disimpan sebagai no-op legacy; semuanya via toggleChat.) */

 /* ---------- posisi: launcher fixed kanan-bawah (diatur CSS) ----------
 Panel & balon di-anchor CSS fixed relatif launcher. */
 function positionPanel(){ /* anchor via CSS .tobi-panel */ }
 function placeBalloon(){ /* anchor via CSS .tobi-balloon */ }
 /* launcher click handler dihapus (launcher tidak ada lagi) */
 window.addEventListener('resize', () => { if (open) positionPanel(); });
 /* ---------- Prompt 12: variasi template - pilih acak, tidak berulang dua kali ---------- */
 const lastPick = {};
 function pickVar(cat, keys){
 const opts = keys.map(k => { try { return t(k); } catch(_) { return ''; } }).filter(Boolean);
 if (!opts.length) return '';
 let s = Math.floor(Math.random() * opts.length);
 if (opts.length > 1 && lastPick[cat] === s) s = (s + 1) % opts.length;
 lastPick[cat] = s;
 return opts[s];
 }



 /* ---------- balloon sapaan ----------
 (peek-a-boo drag/away engine dihapus; sapaan pendek tetap ada)
 GREETING PENDEK: via tobiGreeting() dari engine percakapan
 (3-7 kata, variasi acak, tidak berulang berturut-turut).
 Wrapper sinkron: balloon selalu digambar ulang oleh placeBalloon()
 relatif terhadap posisi launcher terbaru (posY/posX). */
 async function greetText(){
 if (typeof window.tobiGreeting === 'function') {
 const short = await window.tobiGreeting();
 if (short) return short;
 }
 return isId2()? 'Halo! Ada yang bisa dibantu?' : 'Hey! What can I do for you?';
 }
 const isId2 = () => document.documentElement.lang!== 'en';
 function showBalloon(){ return; /* sapaan otomatis/peek-a-boo dihapus */
 if (open || document.hidden) return;

 greetText().then(res => {
   if (open || document.hidden) return;
 const txt = typeof res === 'object' && res? res.text : res;
 const act = typeof res === 'object' && res? res.act : null;
 balloon.textContent = txt;
 balloon.classList.toggle('tobi-balloon-act',!!act);
 if (act) balloon.dataset.act = act; else delete balloon.dataset.act;
 balloon.hidden = false;
 clearTimeout(peekIdleTimer);
 peekIdleTimer = setTimeout(() => { balloon.hidden = true; }, 4200);
 });
 }
 /* Balloon interaktif: klik greeting beraksi (mis. "Tebak emoji yuk!") ?
 buka chatbot & langsung mulai permainannya. */
 balloon.addEventListener('click', () => {
 const act = balloon.dataset.act;
 if (!act) return;
 balloon.hidden = true;
 delete balloon.dataset.act;
 try { sessionStorage.setItem('tobi.greetAction', act); } catch(_){}
 toggleChat(true);
 /* welcome sudah jalan ? aksi diproses langsung di sini; kalau belum, welcome engine membacanya */
 if (window.tobiPersona && window.tobiPersona.startGame) {
 setTimeout(() => { try { if (sessionStorage.getItem('tobi.greetAction')) { sessionStorage.removeItem('tobi.greetAction'); addMsg(window.tobiPersona.startGame(act), 'bot'); } } catch(_){} }, 600);
 }
 });
 /* Prompt 14: peek-a-boo berkala selagi panel tertutup.
 - Default mode (belum pernah dipindah): TOBI sembunyi ke balik tepi,
 lalu mengintip lagi disertai balon sapaan.
 - User-Placed mode (sudah di-drag): posisi dihormati, hanya balon sapaan.
 - Reduced motion: tanpa animasi otomatis. */
 /* peek-a-boo berkala & sapaan pertama per sesi: DIHAPUS (tanpa sapaan otomatis) */

 /* ---------- chat log ---------- */
 function esc(s){ const d = document.createElement('div'); d.textContent = s; return d.innerHTML; }
 /* Layout respons (readability): teks panjang dari TOBI dipecah menjadi
 paragraf pendek & bullet list ringan - tanpa kartu bersarang, tanpa ikon.
 - Baris kosong  = pemisah paragraf
 - "**teks**"     = penekanan tipografis ringan (strong)
 PROMPT 1/2: pemisah dekoratif (bullet "-" di awal baris) tidak lagi
 dirender sebagai list - semua baris jadi paragraf/line break. */
 function renderRich(node, raw){
  const lines = String(raw).split(/\r?\n/);
  let buf = [];
  let para = null;
  /* label kelompok = baris pendek ALL-CAPS/diakhiri ':', atau nama venue
     2-3 kata Title Case tanpa tanda baca akhir - diberi spacing lega. */
  const isGroupLabel = s =>
   (/^[A-Z0-9 &.']{3,24}$/.test(s) && s === s.toUpperCase()) ||
   (/^[A-Z][\w&.' -]{2,38}:$/.test(s)) ||
   (s.split(/\s+/).length <= 3 && /^["A-Z]/.test(s) && !/[.!?]$/.test(s) && s.length <= 30);
  const flushPara = () => {
   if (!buf.length) return;
   const isGrp = buf.length === 1 && isGroupLabel(buf[0]);
   para = document.createElement('p');
   if (isGrp) para.className = 'tobi-grp';
   para.innerHTML = buf.map(esc).join('<br>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
   node.appendChild(para); buf = []; para = null;
  };
  lines.forEach(line => {
   const t = line.trim();
   if (!t) { flushPara(); return; }
   buf.push(t);
  });
  flushPara();
 }
 function addMsg(text, who){
 const el = document.createElement('div');
 el.className = 'tobi-msg tobi-' + who;
 el.innerHTML = (who === 'bot'? '<span class="tobi-label"></span>' : '') +
 /* Prompt 15: label pengirim selalu TOBI */
 '<div class="tobi-bubble"></div>';
 if (who === 'bot') {
  renderRich(el.querySelector('.tobi-bubble'), text);
 } else {
  el.querySelector('.tobi-bubble').innerHTML = esc(text);
 }
 if (who === 'bot') el.querySelector('.tobi-label').textContent = t('tobi.name');
 if (who === 'bot') el.querySelector('.tobi-label').textContent = t('tobi.name');
 /* CORRECTION: link Maps yang ada di balasan TOBI dibuat klikable -
 hanya URL yang memang valid (http/https), tidak ada URL fabrikasi. */
 if (who === 'bot') {
 const bubble = el.querySelector('.tobi-bubble');
 const walk = node => {
 [...node.childNodes].forEach(n => {
 if (n.nodeType === 3 && /https?:\/\//.test(n.textContent)) {
 const frag = document.createDocumentFragment();
 n.textContent.split(/(https?:\/\/[^\s]+)/).forEach(part => {
 if (/^https?:\/\//.test(part)) {
 const a = document.createElement('a');
 a.href = part; a.target = '_blank'; a.rel = 'noopener noreferrer';
 /* CORRECTION: label link tidak selalu "Buka di Google Maps" - link IG/WA/email
 diberi label netral "Buka Link" supaya tidak menyesatkan. */
 const isMaps = /google\.com\/maps|maps\.google/i.test(part);
 a.textContent = isMaps ? (document.documentElement.lang === 'en' ? 'View on Google Maps' : 'Lihat di Google Maps') : 'Buka Link';
 a.className = isMaps ? 'tobi-maps-link' : 'tobi-page-link';
 frag.appendChild(a);
 } else if (part) frag.appendChild(document.createTextNode(part));
 });
 n.replaceWith(frag);
 } else if (n.nodeType === 1 && n.tagName !== 'A') walk(n);
 });
 };
 walk(bubble);
 }
 log.appendChild(el);
 log.scrollTop = log.scrollHeight;
 return el;
 }
 function typing(on){
 let el = log.querySelector('.tobi-typing');
 if (on &&!el) {
 el = document.createElement('div');
 el.className = 'tobi-msg tobi-bot tobi-typing';
 el.innerHTML = '<div class="tobi-bubble"><span class="tobi-dots"><i></i><i></i><i></i></span></div>';
 log.appendChild(el);
 log.scrollTop = log.scrollHeight;
 } else if (!on && el) el.remove();
 }

 function send(text){
 const msg = text.trim();
 if (!msg || send._busy) return; /* cegah kirim ganda saat klik berulang */
 send._busy = true;
 addMsg(msg, 'user');
 input.value = '';
 typing(true);
 /* D: setiap pesan user -> rotasi chips untuk giliran berikutnya */
 try { window.__tobiRotateChips && window.__tobiRotateChips(); } catch(_){}
 setTimeout(() => {
 try {
 typing(false);
 /* Task 7: kontak & sosmed TOBI (Instagram / WhatsApp / Email) - diproses
 SEBELUM persona engine supaya pertanyaan kontak tidak tertangkap
 oleh persona/small talk. */
 /* 0) KONTAK TOBI (Task 7): diproses SEBELUM persona engine - tetap, tapi
 sekarang hanya KETIKA pesannya benar-benar tanya kontak (detectContactIntent
 tidak lagi punya catch-all 'all'). Ini akar perbaikan "Bagaimana cara
 menuju Brickhouse The East?" - pesan lokasi tidak lagi ditangkap kontak. */
 const contact = contactAnswer(msg);
 if (contact) {
 const elC = addMsg(contact.answer, 'bot');
 const bubbleC = elC.querySelector('.tobi-bubble');
 /* SOCIAL LINKS UI: baris ikon resmi + label, tanpa panah/kartu.
 URL asli dari CONTACTS - tidak diubah fungsinya. */
 const IG_SVG = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true" focusable="false"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4.2" stroke="currentColor" stroke-width="1.8"/><circle cx="17.2" cy="6.8" r="1.3" fill="currentColor"/></svg>';
 const WA_SVG = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true" focusable="false"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4.1 14.9l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 0 1 12 4zm-3.5 4c-.2 0-.5 0-.7.4-.3.4-.9 1-.9 2.3 0 1.4 1 2.7 1.2 2.9.1.2 1.9 3 4.7 4.1 2.3.9 2.8.8 3.3.7.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3l-2-.9c-.3-.1-.5-.1-.7.1l-.9 1.1c-.1.2-.3.2-.6.1-.3-.2-1.2-.5-2.3-1.5-.9-.8-1.4-1.7-1.6-2-.1-.3 0-.4.1-.6l.5-.5c.1-.2.2-.3.3-.5v-.4c0-.2-.6-1.6-.9-2.1-.2-.5-.4-.4-.6-.4h-.5z"/></svg>';
 const EMAIL_SVG = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>';
 const iconFor = label => label.startsWith('Instagram') ? IG_SVG : label.startsWith('WhatsApp') ? WA_SVG : EMAIL_SVG;
 const all = contact.contacts.concat(contact.extra ? [contact.extra] : []);
 const box = document.createElement('div');
 box.className = 'tobi-social';
 all.forEach(c => {
 const a = document.createElement('a');
 a.href = c.url;
 a.target = c.url.startsWith('mailto:') ? null : '_blank';
 a.rel = 'noopener noreferrer';
 a.className = 'tobi-social-row';
 a.innerHTML = iconFor(c.label) + '<span>' + c.label + '</span>';
 box.appendChild(a);
 });
 bubbleC.appendChild(box);
 renderChips();
 return;
 }
 /* 0) PERSONA ENGINE (Prompt 7) - nama pengunjung, typo/slang, jadwal
 resmi Tobadeli & Tobaladies, partnership, percakapan santai.
 Menangani dulu; jika null? small talk lama & FAQ engine tetap jalan. */
 const persona = (window.tobiPersona && window.tobiPersona.handle(msg)) || null;
 if (persona) {
 const elP = addMsg(persona, 'bot');
 /* PROMPT 7 + Prompt 16: jawaban JOIN ? link klik-langsung ke Form Gabung TOBA
 (modal #joinModal di homepage, tombol #joinCtaBtn di halaman lain).
 PROMPT 16: intent lain mendapat CTA halaman/form yang sesuai:
 - eventReg ? Daftar Event (form event via mekanisme __tobaEventContext)
 - partnershipInfo ? Lihat Partnership (halaman partnership.html)
 - merchAsk ? Lihat Merchandise - galleryAsk ? Lihat Gallery
 - difference ? CTA Tobaladies DAN Tobadeli (dua-duanya). */
 const pIntent = window.tobiPersona.lastIntent;
 if (pIntent === 'join' || pIntent === 'eventReg' || pIntent === 'partnershipInfo' || pIntent === 'merchAsk' || pIntent === 'galleryAsk' || pIntent === 'difference') {
 const en = document.documentElement.lang === 'en';
 let linkUrl = null, linkLabel = null, linkAct = null;
 if (pIntent === 'join') {
 const onHome = document.body.dataset.page === 'home';
 linkAct = () => {
 if (onHome) {
 const btn = document.getElementById('joinCtaBtn');
 /* PROMPT 17 FIX: homepage #joinCtaBtn = card Partnership. Form Gabung
 dibuka LANGSUNG lewat modal #joinModal (mekanisme header-cta yang sama),
 bukan klik card yang mengarah ke halaman Partnership. */
 const modal = document.getElementById('joinModal');
 if (modal) { modal.hidden = false; document.body.style.overflow = 'hidden'; const f2 = modal.querySelector('input'); if (f2) f2.focus(); }
 else if (btn) { btn.scrollIntoView({ behavior: REDUCE? 'auto' : 'smooth', block: 'center' }); }
 } else {
 try { sessionStorage.setItem('tobi.openJoin', '1'); } catch(_){}
 location.href = 'index.html';
 }
 };
 linkLabel = en? 'REGISTER NOW' : 'DAFTAR SEKARANG';
 } else if (pIntent === 'eventReg') {
 linkAct = () => {
 /* PROMPT 16: pendaftaran event memakai FORM EVENT yang benar-benar ada:
 mekanisme sama dengan tombol Daftar di kartu event (mode
 __tobaEventContext di join-community.js -> form + IG DM resmi). */
 const onEvents = document.body.dataset.page === 'events';
 if (onEvents) {
 const regBtn = document.querySelector('.ev-card .pill, [data-event-register], .event-card button');
 if (regBtn) { regBtn.scrollIntoView({ behavior: REDUCE? 'auto' : 'smooth', block: 'center' }); regBtn.click(); return; }
 }
 try { sessionStorage.setItem('tobi.openEventReg', '1'); } catch(_){}
 location.href = 'events.html';
 };
 linkLabel = en? 'REGISTER FOR EVENT' : 'DAFTAR EVENT';
 } else if (pIntent === 'partnershipInfo') {
 linkUrl = 'partnership.html';
 linkLabel = en? 'VIEW PARTNERSHIP' : 'LIHAT PARTNERSHIP';
 } else if (pIntent === 'merchAsk') {
 linkUrl = 'merchandise.html';
 linkLabel = en? 'VIEW MERCHANDISE' : 'LIHAT MERCHANDISE';
 } else if (pIntent === 'galleryAsk') {
 linkUrl = 'gallery.html';
 linkLabel = en? 'VIEW GALLERY' : 'LIHAT GALLERY';
 } else if (pIntent === 'difference') {
 /* PROMPT 18: dua CTA - Tobaladies & Tobadeli, bukan satu halaman saja */
 const bub = elP.querySelector('.tobi-bubble');
 bub.appendChild(document.createElement('br'));
 [['tobaladies.html', en? 'EXPLORE TOBALADIES' : 'LIHAT TOBALADIES'], ['tobadeli.html', en? 'EXPLORE TOBADELI' : 'LIHAT TOBADELI']].forEach(([u, lb], i) => {
 if (i) bub.appendChild(document.createElement('br'));
 const a2 = document.createElement('a');
 a2.href = u; a2.className = 'tobi-page-link'; a2.textContent = lb;
 bub.appendChild(a2);
 });
 renderChips();
 return;
 }
 if (!linkAct && !linkUrl) { renderChips(); return; }
 const link = document.createElement('a');
 link.href = linkUrl || '#';
 link.className = 'tobi-page-link';
 link.textContent = linkLabel;
 link.addEventListener('click', e => {
 e.preventDefault();
 if (linkAct) { linkAct(); }
 else if (linkUrl) { location.href = linkUrl; }
 closeNav?.(); toggleChat(false);
 });
 elP.querySelector('.tobi-bubble').appendChild(document.createElement('br'));
 elP.querySelector('.tobi-bubble').appendChild(link);
 }
 renderChips(); /* PROMPT 9: chips kontekstual juga setelah balasan persona */
 return;
 }
 /* 1) small talk & konteks dulu - jawaban friendly, bukan FAQ mentah */
 const small = (typeof window.tobiSmallTalk === 'function')? window.tobiSmallTalk(msg) : null;
 if (small) { addMsg(small, 'bot'); renderChips(); return; }
 /* 2) FAQ / navigasi / fallback engine lama */
 const hit = tobiReply(msg);
 if (hit) {
 window.tobiPersona.lastIntent = null; /* FAQ engine bukan jalur JOIN */
 const el = addMsg(hit.answer, 'bot');
 if (hit.pageLink) {
 const link = document.createElement('a');
 link.href = hit.pageLink;
 link.className = 'tobi-page-link';
 link.textContent = t('tobi.link');
 el.querySelector('.tobi-bubble').appendChild(document.createElement('br'));
 el.querySelector('.tobi-bubble').appendChild(link);
 }
 renderChips();
 return;
 }
 /* 3) fallback ramah - variasi, tidak template kaku */
 const q0 = msg.toLowerCase();
 if (/\bbasket(ball)?\b/.test(q0)) {
 addMsg(t('tobi.basket.1'), 'bot');
 } else if (q0.split(/\s+/).length <= 3) {
 addMsg(pickVar('fallback', ['tobi.fallback.1', 'tobi.fallback.2']), 'bot');
 } else {
 addMsg(pickVar('out', ['tobi.out.1', 'tobi.out.2']), 'bot');
 }
 renderChips(); /* PROMPT 9: chips mengikuti konteks setelah setiap balasan */
 } catch (err) {
 console.error('[TOBI] handler error:', err);
 /* error handling: jangan pura-pura AI paham pesan - tampilkan
 kendala jujur + opsi coba lagi, bukan fallback seolah jawaban AI */
 typing(false);
 const elErr = addMsg(document.documentElement.lang !== 'en'
 ? 'Aduh, aku lagi kena kendala teknis nih. Coba kirim ulang pesannya ya! '
 : 'Oops, I\'m having a technical hiccup. Try sending that again! ', 'bot');
 const retry = document.createElement('a');
 retry.href = '#';
 retry.className = 'tobi-page-link';
 retry.textContent = document.documentElement.lang !== 'en'? 'Kirim ulang' : 'Retry';
 retry.addEventListener('click', e => { e.preventDefault(); send._busy = false; send(msg); });
 elErr.querySelector('.tobi-bubble').appendChild(document.createElement('br'));
 elErr.querySelector('.tobi-bubble').appendChild(retry);
 } finally {
 send._busy = false;
 }
 }, REDUCE? 80 : 650);
 }

 form.addEventListener('submit', e => { e.preventDefault(); send(input.value); });

 /* suggested questions (Prompt 7): contextual chips dari persona engine -
 bervariasi per konteks; klik chip = kirim pertanyaan lewat pipeline normal
 (persona? small talk? FAQ) supaya jadwal & partnership juga terjawab. */
 function renderChips(){
 /* PROMPT 2 (Master 1-10): chips TETAP TAMPIL sepanjang percakapan
 (sebelumnya disembunyikan setelah user mengirim pesan pertama).
 Persona engine sudah memutar konteks via chipOffset, jadi rotasi
 alami tanpa berubah acak tiap render. */
 let list = null;
 try { list = (window.tobiPersona && window.tobiPersona.chips()) || null; } catch(_){ list = null; }
 /* fallback: persona belum siap -> rekomendasi awal tetap tampil (fitur tidak hilang) */
 if (!list ||!list.length) {
 list = isId2()
 ? [
 { q: 'Apa itu TOBA Community?' },
 { q: 'Bagaimana cara bergabung?' },
 { q: 'Apa perbedaan Tobaladies dan Tobadeli?' },
 { q: 'Kapan jadwal latihan berikutnya?' },
 { q: 'Berapa biaya untuk bergabung?' },
 { q: 'Di mana lokasi kegiatan TOBA?' }
 ]
 : [
 { q: 'What is TOBA Community?' },
 { q: 'How do I join?' },
 { q: 'Tobaladies vs Tobadeli - what\'s the difference?' },
 { q: 'When is the next session?' },
 { q: 'How much does it cost?' },
 { q: 'Where do you play?' }
 ];
 }
 chips.innerHTML = list.map(c => `<button class="tobi-chip" type="button" data-send="${esc(c.q)}"${c.act? ` data-act="${c.act}"` : ''}${c.link? ` data-link="${c.link}"` : ''}>${esc(c.q)}</button>`).join('');
 }
 chips.addEventListener('click', e => {
 const b = e.target.closest('.tobi-chip'); if (!b) return;
 /* Task 8: chip Partnership / Form Kolaborasi membuka langsung halaman
 partnership di section form resmi (#partnerForm) - URL asli, bukan Google Form palsu */
 if (b.dataset.link) {
 addMsg(b.dataset.send, 'user'); input.value = '';
 typing(true);
 setTimeout(() => {
 typing(false);
 addMsg(document.documentElement.lang !== 'en'? 'Oke, aku antar kamu ke form kolaborasinya ya!' : 'Okay, taking you to the collaboration form!', 'bot');
 setTimeout(() => { location.href = b.dataset.link; }, 800);
 }, REDUCE? 80 : 650);
 return;
 }
 /* chip permainan (Tebak emoji) langsung memulai game, bukan sekadar kirim teks */
 if (b.dataset.act && window.tobiPersona && window.tobiPersona.startGame) {
 addMsg(b.dataset.send, 'user'); input.value = '';
 typing(true);
 setTimeout(() => { typing(false); addMsg(window.tobiPersona.startGame(b.dataset.act), 'bot'); }, REDUCE? 80 : 650);
 return;
 }
 send(b.dataset.send);
 });

 /* ---------- open / close panel ----------
 Riwayat chat TIDAK dibersihkan saat panel ditutup - percakapan tetap
 utuh saat dibuka lagi, dan welcome TIDAK dikirim ulang. */
 function toggleChat(force){
 open = force!== undefined? force :!open;
 panel.hidden =!open;
 /* CORRECTION: launcher dihapus - tidak ada aria/posisi yang perlu diubah */
 document.dispatchEvent(new CustomEvent('tobi:panelchange'));
 balloon.hidden = true;
 balloon.classList.remove('tobi-balloon-act');
 delete balloon.dataset.act;
 if (open) {
 /* D: setiap chat dibuka, kombinasi chip bisa berbeda (rotasi interaksi) */
 try { window.__tobiRotateChips && window.__tobiRotateChips(); } catch(_){}
 positionPanel();
 /* CORRECTION: intro chat TETAP ADA di dalam jendela chat (bukan di homepage).
 Dikirim sekali per percakapan: tidak dikirim ulang saat minimize/reopen,
 dan tidak ada greeting otomatis di luar chat. */
 const hasIntro = log.querySelector('.tobi-intro');
 const userCount = log.querySelectorAll('.tobi-msg.tobi-user').length;
 if (!hasIntro && userCount === 0) {
 const introText = isId2()
 ? 'Hai! Aku Tobi, asisten TOBA Community. Mau cari tahu tentang jadwal, lokasi latihan, kegiatan, atau cara bergabung? Tanya aja di sini!'
 : 'Hi! I\'m Tobi, the TOBA Community assistant. Want to know about schedules, training locations, events, or how to join? Just ask!';
 const elI = addMsg(introText, 'bot');
 elI.classList.add('tobi-intro');
 }
 renderChips();
 setTimeout(() => input.focus(), 120);
 }
 }
 root.querySelector('#tobiClose').addEventListener('click', () => toggleChat(false));
 /* PROMPT 6: referensi minimize dihapus bersih - tidak ada handler yatim */
 document.addEventListener('keydown', e => { if (e.key === 'Escape' && open) toggleChat(false); });

 /* ---------- CORRECTION: auto-hide launcher saat scroll dihapus ----------
 (launcher tidak ada lagi, tidak ada yang perlu disembunyikan) */

 /* ---------- label ikut bahasa aktif ----------
 CORRECTION: riwayat chat tidak dibersihkan & intro TIDAK dikirim ulang
 saat chat dibuka ulang - toggleChat di atas sudah aman. */
 function refreshLang(){
 /* Prompt 15: seluruh teks branding TOBI ikut bahasa aktif */
 root.querySelector('#tobiName').textContent = t('tobi.name');
 root.querySelector('#tobiSub').textContent = t('tobi.sub');
 statusEl.textContent = t('tobi.status');
 launcher.setAttribute('aria-label', t('tobi.aria'));
 panel.setAttribute('aria-label', t('tobi.name') + ' - ' + t('tobi.sub'));
 input.placeholder = t('tobi.ph');
 /* CORRECTION: chat bisa dibuka dari HELP (drawer / footer) - expose API global */
 window.toggleChat = toggleChat;
 window.tobiAssistantToggle = toggleChat;
 if (open) renderChips();
 /* balloon yang sedang tampil: teks ikut bahasa baru (greeting pendek),
 posisi tetap sinkron dengan launcher */
 if (!balloon.hidden) {
 greetText().then(res => {
 if (!balloon.hidden){
 const txt = typeof res === 'object' && res? res.text : res;
 const act = typeof res === 'object' && res? res.act : null;
 balloon.textContent = txt;
 balloon.classList.toggle('tobi-balloon-act',!!act);
 if (act) balloon.dataset.act = act; else delete balloon.dataset.act;
 }
 });
 }
 }
 document.addEventListener('toba:langchange', refreshLang);
 refreshLang();

 /* key hide lama dihapus: launcher TOBI selalu ada di kanan-bawah. */
 try { localStorage.removeItem('tobi.hidden'); } catch(_){}
})();

/* =====================================================================
 TOBI CONVERSATION ENGINE - friendly, contextual, small talk
 (MASTER PROMPT: mascot interaction, greeting, conversational intel)
 =====================================================================
 Catatan bahasa: QA di browser tanpa localStorage 'toba-lang'=id
 memakai default EN (konsisten dengan seluruh situs, default EN).
 Greeting pendek memakai TOBI_GREETINGS di i18n.js - mengikuti
 documentElement.lang, jadi tetap berganti bersama language switch.
 - SHORT GREETINGS via 'toba:tobiGreet' event (listener di i18n.js,
 per bahasa, tanpa pengulangan berturut-turut)? balloon mascot pendek.
 - CONTEXT: riwayat intent + slot (nama topik, minat gabung, pengalaman)
? jawaban singkat seperti "iya/belum/mau" tetap nyambung.
 - SMALL TALK intents: sapaan, kabar, siapa TOBI, terima kasih, oke,
 rasa takut/pemula/jauh, ketertarikan - dengan variasi jawaban.
 - FAKTA hanya dari faq.chat.* (biaya, jadwal, lokasi, member, daftar)
 - tidak pernah mengarang harga/jadwal.
 ===================================================================== */
(function tobiConversation(){
 if (window.__tobiConv) return; /* anti duplikat listener/engine */
 window.__tobiConv = true;

 const GREET_EVENT = 'toba:tobiGreet';
 let lastGreetIdx = null;

 /* ---------- API publik untuk modul TOBI lama ---------- */
 window.tobiGreeting = function(){
 return new Promise(resolve => {
 let done = false;
 const reply = (text, idx, act) => { if (!done) { done = true; lastGreetIdx = idx; resolve(act? { text, act } : text); } };
 const detail = { last: lastGreetIdx, reply };
 document.dispatchEvent(new CustomEvent(GREET_EVENT, { detail }));
 setTimeout(() => { if (!done) { done = true; resolve(null); } }, 250); /* fallback: tidak ada listener */
 });
 };

 /* ---------- konteks percakapan ----------
 intentLog: urutan intent; slots: info yang sudah diketahui. */
 window.__tobiCtx = { intents: [], slots: {} };
 const ctx = window.__tobiCtx;

 const isId = () => document.documentElement.lang!== 'en';
 const pick = arr => arr[Math.floor(Math.random() * arr.length)];

 /* ---------- intent matchers (ID + EN keywords) ----------
 PROMPT 18/19 FIX: pertanyaan FAQ informatif (jadwal/lokasi/biaya/merch/
 gallery/partnership/eligibility) JANGAN ditelan sebagai obrolan santai -
 kembalikan null supaya persona engine yang lebih detail menjawab. */
 /* Prompt 21 FIX: tambah kata eligibility/komunitas - "Siapa saja yang
    boleh ikut komunitas ini?" sebelumnya lolos guard dan ditelan intent
    small-talk 'interestJoin' (jawaban salah sasaran). Kata siapa/boleh/
    komunitas/pengalaman/experience wajib dijawab persona eligibility. */
 /* PROMPT 33: pantun/teka-teki/riddle BUKAN FAQ - jangan ditelan FAQ_LIKE,
    serahkan ke persona engine (wantsGame) lewat detectIntent = null. */
 const GAME_LIKE = /(pantun|teka[- ]?teki|tebak[- ]?tebakan|riddle|poem|rhyme|quiz)/i;
 const FAQ_LIKE = /(jadwal|kapan|dimana|di mana|lokasi|alamat|venue|biaya|harga|berapa|daftar|gabung|merch|merchandise|jersey|foto|dokumentasi|galeri|gallery|partnership|sponsor|kolaborasi|kerja sama|pemain baru|pemula|tournament|turnamen|event|kegiatan|schedule|where|price|cost|membership|member|photo|siapa|boleh (ikut|gabung|bergabung|jadi)|komunitas|community|toba|tobaladies|tobadeli|yang boleh|who can|welcome|experience|bergabung)/i;
 const INTENTS = [
 { id: 'greet', re: /^(halo|hallo|hai|hei|hi|hello|hey|woi|^p$|pagi|siang|sore|malam|good\s?(morning|afternoon|evening))\b/i },
 { id: 'who', re: /(kamu siapa|siapa kamu|siapa sih kamu|who are you|kamu apa|apa ini|lu siapa)/i },
 { id: 'howru', re: /(apa kabar|gimana kabar|how are you|kabarmu|kabar kamu)/i },
 { id: 'thanks',re: /(makasih(ya)?|makasi(h)?|terima kasih|terimakasih|thanks|thank you|thx|sip ya)/i },
 { id: 'ok', re: /^(oke|ok|okay|sip|siap|oke deh|udah|done|siyap|siappp+|sippp+|ohh? begitu|oh begitu|gitu ya|oh i see|ohh? i see)[\s,.!]*$/i },
 { id: 'never', re: /(belum pernah|nggak pernah|tidak pernah|belum\s?(ikut|main)|never (played|joined)|baru mau mulai)/i },
 { id: 'beginner', re: /(pemula|masih (belajar|nggak jago|tidak jago)|belum jago|beginner|amateur|baru belajar)/i },
 { id: 'scared',re: /(takut|canggung|malu|sendirian|sendiri|nervous|shy|afraid)/i },
 { id: 'far', re: /(tinggal jauh|jauh dari|daerah lain|luar kota|far (away|from)|rumahku jauh)/i },
 { id: 'interested', re: /(kayaknya seru|seru banget|menarik|keren|pengen (coba|ikut)|gas ikut|sounds fun)/i },
 { id:'interestJoin', re:/(mau ikut|ikut dong|gas ikut|aku mau ikut|mau gabung|mau join|want to join|join us)/i, unless:/(event|kapan|jadwal|when|next|berikutnya|minggu ini|this week|cara|how|daftar|register|siapa|boleh|komunitas ini|who can)/i },
 { id: 'yes', re: /^(iya|iyah|yeah|yes|yoi|betul|benar|bener|setuju|boleh|mau|gas)[\s!.]*$/i },
 { id: 'no', re: /^(nggak|gak|ngga|tidak|no|nggak dulu|ga dulu)[\s!.]*$/i },
 /* filler: pesan super pendek tanpa makna - jawab sesuai konteks,
 bukan template nameSkip generik */
 { id: 'filler', re: /^(emm+|em+|hmm+|hm+|hmm+|ohh+|oo+|ah+|eh+|\.\.\.+|\.\.|\.)[\s!.?]*$/i }
 ];

 function detectIntent(msg){
 for (const it of INTENTS) {
 const matched = it.re.test(msg);
 if (matched && it.unless && it.unless.test(msg)) continue;
 if (matched) {
 /* PROMPT 19 FIX: SEMUA intent small talk diguard FAQ_LIKE - pertanyaan
 informatif TOBA (join/event/lokasi/biaya/galeri/partnership) tidak boleh
 dijawab template obrolan santai; serahkan ke persona engine. */
 if (FAQ_LIKE.test(msg) &&!GAME_LIKE.test(msg)) return null;
 return it.id;
 }
 }
 return null;
 }

 /* ---------- balasan small talk (ID + EN), variasi acak ----------
 PROMPT 19: FAQ_LIKE guard berlaku untuk SEMUA intent small talk, bukan
 hanya beberapa - pertanyaan informatif TOBA tidak boleh ditelan sini. */
 function faqLike2(msg){ return FAQ_LIKE.test(msg); }
 const SMALLTALK = {
 greet: {
 id: ['Halo juga! Lagi cari info tentang TOBA atau mau ngobrol dulu?','Hai! Senang kamu mampir. Mau tanya-tanya soal TOBA?','Halo! Ada yang bisa TOBI bantu?'],
 en: ['Hey there! Looking for TOBA info or just chatting?','Hi! Great to see you. Anything about TOBA?','Hello! What can I help with?']
 },
 who: {
 id: ['Hai! Aku TOBI, asisten virtual TOBA Community. Aku bisa bantu kamu cari info kegiatan, jadwal main, biaya, dan cara gabung!'],
 en: ['Hi! I\'m TOBI, the virtual assistant of TOBA Community - schedules, fees, and how to join!']
 },
 howru: {
 id: ['Aku baik, siap nemenin kamu ngobrol soal basket! Kamu sendiri gimana?','Kabar aku mantap! Kamu gimana?'],
 en: ['Doing great, ready to talk hoops! How about you?','All good here! You?']
 },
 thanks: {
 id: ['Sama-sama! Senang bisa bantu kamu.','Anytime! Kalau ada lagi, panggil aja ya.','Siap! Semoga makin semangat mainnya.'],
 en: ['You\'re welcome! Happy to help.','Anytime! Ping me again.','Got it - happy hooping.']
 },
 ok: {
 /* FIX: respons netral - tidak berasumsi user sedang main basket /
 ikut kegiatan apa pun tanpa konteks percakapan yang mendukung. */
 id: ['Oke, siap! Kalau ada lagi yang mau ditanya, tanya aja.','Baik, sip! Ada yang bisa aku bantu lagi?'],
 en: ['Got it, okay! Just ask if anything else comes up.','Alright, sure! Anything else I can help with?']
 },
 never: {
 id: ['Wah, nggak apa-apa! Justru bisa jadi awal yang seru. Kamu tertarik mulai belajar basket dari dasar?','Belum pernah ikut TOBA atau belum pernah main basket sama sekali?'],
 en: ['No worries! That could be a fun start. Want to learn from the basics?','Never joined TOBA or never played basketball at all?']
 },
 beginner: {
 id: ['Tenang, nggak harus jago dulu kok. Yang penting mau mencoba dan belajar bareng!','Pemula juga welcome banget di TOBA. Banyak yang mulai dari nol kok.'],
 en: ['Relax, no need to be great first. Trying and learning together is what counts!','Beginners are super welcome at TOBA.']
 },
 scared: {
 id: ['Relate banget! Datang pertama kali memang bisa bikin canggung. Kalau mau, aku bantu jelaskan dulu suasana dan kegiatan TOBA.','Tenang, anak TOBA ramah kok. Kamu bisa datang bareng teman dulu kalau lebih nyaman.'],
 en: ['Totally relatable! First visits can feel awkward - want me to walk you through the vibe first?','Don\'t worry, TOBA folks are friendly. You can bring a friend too.']
 },
 far: {
 id: ['Oh begitu. Kamu dari daerah mana? Kita bisa coba cek informasi lokasi kegiatan yang tersedia.','Jauh memang tantangan. Kalau kebetulan lewat Jakarta Timur, sesi Sabtu malam jadi pilihan yang pas.'],
 en: ['I see. Where are you from? We can check the session locations.','That\'s a trek. Saturday evening sessions might fit if you pass East Jakarta.']
 },
 interested: {
 id: ['Seru banget kalau bisa main dan kenalan sama teman baru! Mau aku kasih tahu cara ikut kegiatan TOBA?','Wah, asik! Kamu sudah pernah ikut kegiatan TOBA sebelumnya atau ini pertama kalinya?'],
 en: ['So much fun meeting new people on court! Want to know how to join a session?','Nice! First time with TOBA or have you joined before?']
 },
 interestJoin: {
 id: ['Wah, asik! Kamu sudah pernah ikut kegiatan TOBA sebelumnya atau ini pertama kalinya? Kalau mau langsung daftar, tombol pendaftaran juga tersedia di halaman ini.'],
 en: ['Nice! First time with TOBA or joined before? The signup button on this page works anytime too.']
 },
 yes: {
 id: ['Mantap! Ada yang spesifik mau ditanyain - jadwal, biaya, atau cara daftar?','Oke! Aku bantu jelaskan dari jadwal dulu ya.'],
 en: ['Awesome! Anything specific - schedule, fees, or how to sign up?','Cool! Let me start with the schedule then.']
 },
 no: {
 id: ['Oke, nggak masalah. Kalau nanti berubah pikiran, aku di sini.'],
 en: ['No problem. I\'m here if you change your mind.']
 },
 filler: {
 id: [
 'Hmm, ada yang bisa aku bantu? Mau tanya soal TOBA, jadwal main, atau cara gabung?',
 'Hehe, sambil mikir ya? Santai aja - kalau sudah ada yang mau ditanya, gas! ',
 'Aku standby di sini nih. Mau bahas jadwal, biaya, atau kegiatan TOBA?'
 ],
 en: [
 'Hmm, anything I can help with? TOBA, schedule, or how to join?',
 'Thinking it over? No rush - ask away when ready! ',
 'Standing by here. Schedule, fees, or activities - what\'s on your mind?'
 ]
 }
 };

 /* ---------- jawab berbasis konteks + small talk ----------
 Return null jika bukan small talk? modul TOBI lanjut ke FAQ engine. */
 window.tobiSmallTalk = function(msg){
 const intent = detectIntent(msg);
 const q = msg.toLowerCase().trim();
 const words = q.split(/\s+/).length;

 /* CORRECTION: "Oh, begitu." & "Maksudnya?" - context ack/explain di sini
 (engine ini jalan SEBELUM persona engine, jadi harus ditangkap duluan). */
 const pctx = window.__tobiPersonaCtx || {};
 if (/^(ohh?|oalah+|ooo|gitu ya|gitu yaa|paham|ngerti|ohh gitu|ohh? gitu|oh begitu|ohh? begitu|oh i see|ok deh)[\s,.!]*$/i.test(q)){
 return pctx.lastBotAnswer
 ? pick(SMALLTALK.thanks[isId()? 'id' : 'en'])
 : pick(SMALLTALK.filler[isId()? 'id' : 'en']);
 }
 if (/^(maksudnya|maksudnya apa|maksudnya gimana|bisa jelaskan lagi|jelaskan lagi|explain again|what do you mean)[\s?.!]*$/i.test(q)){
 if (pctx.lastBotAnswer){
 return (isId()? 'Maksudku, ' : 'I mean, ') + pctx.lastBotAnswer.replace(/^(nahh,|ohh,|okee?,|sipp,|siap,|i mean,)\s*/i, '');
 }
 return isId()? 'Maksudku bagian yang mana ya? Coba tanya lebih spesifik, aku bantu jelaskan.' : 'Which part do you mean? Ask me specifically and I\'ll explain.';
 }

 if (intent) {
 ctx.intents.push(intent);
 if (ctx.intents.length > 12) ctx.intents.shift();
 /* filler ("emm", "hmm") ? jawab sesuai konteks: kalau lagi menunggu
 nama, ajak nanya; kalau sudah ada topik, arahkan ke topik itu. */
 if (intent === 'filler') {
 const lastT = ctx.topics[ctx.topics.length - 1] || '';
 if (lastT && !ctx.askedName) {
 const cont = (lastT.startsWith('sched')) ? 'Soal jadwal ya? Mau ikut sesi kapan nih - Tobaladies atau Tobadeli? '
 : (lastT === 'pricing') ? 'Soal biaya ya? Ada lagi yang mau ditanya - jadwal atau cara gabung? '
 : (lastT === 'location') ? 'Mau sekalian tahu jadwal main di venue itu? '
 : null;
 if (cont) return cont;
 }
 return pick(SMALLTALK.filler[isId()? 'id' : 'en']);
 }
 /* konteks: "iya/belum" menjawab pertanyaan small talk sebelumnya */
 if ((intent === 'yes' || intent === 'no') && ctx.slots.pendingQuestion) {
 const prev = ctx.slots.pendingQuestion;
 ctx.slots.pendingQuestion = null;
 if (prev === 'never' && intent === 'yes') {
 ctx.slots.knowsBasics = true;
 return pick(SMALLTALK.beginner[isId()? 'id' : 'en']);
 }
 }
 /* simpan slot konteks penting */
 if (intent === 'never') ctx.slots.pendingQuestion = 'never';
 if (intent === 'interested') ctx.slots.wantsJoin = true;

 const bank = SMALLTALK[intent];
 if (bank) return pick(bank[isId()? 'id' : 'en']);
 if (intent === 'interestJoin') {
 ctx.slots.wantsJoin = true;
 return pick(SMALLTALK.interestJoin[isId()? 'id' : 'en']);
 }
 }

 /* pernyataan pengalaman singkat tanpa keyword jelas? respon empatik */
 if (words >= 3 && /(aku|saya|gw|gue|w)\b/.test(q) && /(takut|malu|bingung|canggung|bingun|ragu)/.test(q)) {
 return pick(SMALLTALK.scared[isId()? 'id' : 'en']);
 }
 return null;
 };
})();






/* =====================================================================
 TOBI PERSONA ENGINE v2 - REVISI PROMPT 7
 (perkenalan singkat, prioritas intent - identity paling atas,
 anti-repetisi, gaya Gen Z natural, session name memory)

 JADWAL RESMI (KOREKSI):
 Tobadeli = Kamis, 20.00-22.00 WIB
 Tobaladies = SABTU, 18.00-20.00 WIB (bukan Minggu lagi)
 ===================================================================== */
(function tobiPersonaEngineV2(){
 if (window.__tobiPersonaLoaded) return;
 window.__tobiPersonaLoaded = true;

 const isId = () => document.documentElement.lang!== 'en';
 /* FIX: deteksi bahasa PER-PESAN - site lang hanya default. Pesan Indonesia
    dijawab Indonesia, pesan Inggris dijawab Inggris, ambigu ikuti situs.
    Ini akar masalah jawaban berbahasa campur. */
 const ID_MARKS = /\b(aku|saya|kamu|gimana|dimana|di mana|berapa|kapan|dong|sih|nih|bisa|mau|boleh|jadwal|biaya|gabung|latihan|tempat|halo|hai|pagi|siang|sore|malam|terima kasih|makasih|pantun|tebak|teka|nyerah|petunjuk|lagi|sama|kenalan|oke|sip)\b/g;
 const EN_MARKS = /\b(what|where|when|how much|how can|how do|tell me|give me|show me|do you|can you|could you|thanks|thank you|please|hello|hey|about|want|need|know|let's|let us|another|one more|play|join|cost|price|schedule)\b/g;
 function langId(raw){
   const q = String(raw||'').toLowerCase();
   /* PROMPT 21: conversation language override - kalau pengguna eksplisit
   meminta bahasa, ikuti pilihan itu sampai mereka minta ganti lagi. */
   if (ctx && ctx.convLang === 'en') return false;
   if (ctx && ctx.convLang === 'id') return true;
   /* STRONG: kata Inggris khas tidak ada di ID, dan sebaliknya - menang
      mutlak. Menyelesaikan pesan pendek seperti "Kamu siapa?" vs "Who
      are you?" yang sebelumnya ambigu di jalur normalisasi. */
   const STRONG_EN = /\b(who|are|you|your|what|where|when|how|much|tell|give|show|thanks|thank|please|hello|hey|about|want|need|know|play|join|cost|price|schedule|map|another|more)\b/i;
   const STRONG_ID = /\b(kamu|siapa|aku|saya|apa(itu)?|dimana|di mana|berapa|kapan|gimana|dong|sih|nih|mau|boleh|bisa|jadwal|biaya|gabung|latihan|tempat|halo|hai|pagi|siang|sore|malam|terima kasih|makasih|pantun|tebak|teka|nyerah|petunjuk|lagi|kenalan|bedanya|beda|cara|punya|foto|kegiatan|komunitas|ada|dokumentasi|pertandingan|terbaru|melihat|boleh|ikut|boleh ikut)\b/i;
   const sE = STRONG_EN.test(q), sI = STRONG_ID.test(q);
   /* DOMINANCE-FIX: kata tanya khas ID (apa itu/kapan/dimana/berapa/cara/
      punya/kegiatan) vs EN (what/when/where/how much/does/can i) - sebelumnya
      pesan seperti "Berapa biaya membership?" / "Jadwal latihan di mana?"
      dianggap EN hanya karena satu kata Inggris, jawaban jadi campur. */
   const DOM_EN = /\b(what|where|when|does|do you|can i|is the|is it|the difference|give me|tell me)\b/i;
   const DOM_ID = /\b(apa|itu|kapan|dimana|di mana|berapa|cara|gimana|punya|kegiatan|jadwal|biaya|yang mana|komunitas|latihan|toba|tobaladies|tobadeli|membership|kasih|petunjuk|dong|lagi|nyerah|menyerah)\b/i;
   if (DOM_EN.test(q) &&!DOM_ID.test(q)) return false;
   if (DOM_ID.test(q) &&!DOM_EN.test(q)) return true;
   if (sE &&!sI) return false;
   if (sI &&!sE) return true;
   /* FIX STATEFUL REGEX: ID_MARKS/EN_MARKS memakai flag g -> lastIndex
      tersimpan antar panggilan, hitungan bisa 0 pada pesan yang sama
      (akar jawaban campur ID/EN bergantian). Buat instance baru per call. */
   const i = (q.match(new RegExp(ID_MARKS.source,'gi'))||[]).length;
   const e = (q.match(new RegExp(EN_MARKS.source,'gi'))||[]).length;
   if (i > e) return true;
   if (e > i) return false;
   return isId();
 }
 const NAME_KEY = 'tobi.name';
 const DELI = 'Tobadeli', LADIES = 'Tobaladies';
 const JAM_DELI = '20.00-22.00 WIB', JAM_LADIES = '18.00-20.00 WIB';
 const HARI_DELI = 'Kamis', HARI_LADIES = 'Sabtu';

 /* ---------- session context ---------- */
 const ctx = { name: null, topics: [], lastSchedule: null, askedName: false,
 lastAnswers: [], newbie: null, wantsJoin: null };
 try { ctx.name = sessionStorage.getItem(NAME_KEY) || null; } catch(_){}

 /* ---------- variasi tanpa berulang (global: tidak sama dengan 6 jawaban terakhir) ----------
 Ditambah TONE MODE (Adaptive Persona): gaya bahasa TOBI mengikuti gaya
 pengunjung - formal / santai / playful - dari riwayat pesan terakhir. */
 let tone = 'casual'; /* 'formal' | 'casual' | 'playful' */
 function detectTone(q, raw){
 const s = q.trim();
 /* formal: kata baku/sopan/proses/komersial - cek SEBELUM playful */
 if (/(selamat (pagi|siang|sore|malam)|saya (ingin|mau|ingin mengetahui|mohon)|apakah|informasi mengenai|mohon|prosedur|terima kasih atas|dapatkah|bisakah|mengenai|kesempatan kerja sama|terbuka untuk|dengan hormat|kegiatan komunitas|latihan( yang)?|jika berkenan|ingin mengetahui)/i.test(s)){
 return 'formal';
 }
 /* playful: tawa/ngakak/emoji bercanda */
 if (/(haha|ngakak|lol|lmao|wkwk)/i.test(s)) return 'playful';
 return 'casual';
 }
 function pick(cat, arr){
 if (!arr ||!arr.length) return '';
 /* jika ada varian formal utk kategori ini & tone formal ? pakai itu */
 if (tone === 'formal' && arr._formal && arr._formal.length){
 let s2 = Math.floor(Math.random() * arr._formal.length);
 for (let k2 = 0; k2 < 6; k2++){
 if (!ctx.lastAnswers.includes(arr._formal[s2])) break;
 s2 = (s2 + 1) % arr._formal.length;
 }
 ctx.lastAnswers.push(arr._formal[s2]);
 if (ctx.lastAnswers.length > 6) ctx.lastAnswers.shift();
 return arr._formal[s2];
 }
 let s = Math.floor(Math.random() * arr.length);
 for (let k = 0; k < 6; k++){
 if (!ctx.lastAnswers.includes(arr[s])) break;
 s = (s + 1) % arr.length;
 }
 /* FIX: kalau varian terpilih adalah objek {_formal:[...]} (bank campuran),
    JANGAN kembalikan objek mentah - sebelumnya handle() crash
    "handled.trim is not a function" dan pesan jadi error teknis.
    Ambil satu varian dari bank formal sebagai gantinya. */
 if (arr[s] && typeof arr[s] === 'object' && Array.isArray(arr[s]._formal)){
 return pick(cat + 'F', arr[s]._formal);
 }
 ctx.lastAnswers.push(arr[s]);
 if (ctx.lastAnswers.length > 6) ctx.lastAnswers.shift();
 return arr[s];
 }
 const nama = () => ctx.name || '';
 const sapa = () => nama()? nama() : 'kamu'; /* sisipan natural */

 /* ---------- normalisasi: slang, singkatan, typo ---------- */
 const SLANG = [
 [/\bgmn\b/gi,'gimana'],[/\bgimane\b/gi,'gimana'],[/\bgmana\b/gi,'gimana'],[/\bgmn2\b/gi,'gimana'],
 [/\bjm\b/gi,'jam'],[/\bjadwl\b/gi,'jadwal'],[/\bhr\b/gi,'hari'],[/\bcwe\b/gi,'cewek'],[/\bcwo\b/gi,'cowok'],
 [/\bgmna\b/gi,'gimana'],[/\bgmna2\b/gi,'gimana'],[/\bikt\b/gi,'ikut'],[/\bga\?/gi,'tidak'],
 [/\bbrp\b/gi,'berapa'],[/\bbrapa\b/gi,'berapa'],
 [/\bdmna\b/gi,'dimana'],[/\bdmana\b/gi,'dimana'],[/\bdmn\b/gi,'dimana'],
 [/\bklo\b/gi,'kalau'],[/\bkalo\b/gi,'kalau'],[/\bklu\b/gi,'kalau'],
 [/\budh\b/gi,'sudah'],[/\bblm\b/gi,'belum'],[/\bbsk\b/gi,'besok'],
 [/\bskrg\b/gi,'sekarang'],[/\bgpp\b/gi,'gapapa'],[/\bgpp2\b/gi,'gapapa'],
 [/\bbgt\b/gi,'banget'],[/\bbsa\b/gi,'bisa'],[/\bpngen\b/gi,'pengen'],[/\bpngin\b/gi,'pengen'],
 [/\bjoin\b/gi,'gabung'],[/\bikutan\b/gi,'ikut'],
 [/\bnggak\b/gi,'tidak'],[/\bngga\b/gi,'tidak'],[/\bgak\b/gi,'tidak'],[/\bgk\b/gi,'tidak'],[/\btdk\b/gi,'tidak'],[/\bga\b/gi,'tidak'],
 [/\bsndiri\b/gi,'sendiri'],[/\btemen\b/gi,'teman'],[/\btemen2\b/gi,'teman-teman'],
 [/\bdr\b/gi,'dari'],[/\bdgn\b/gi,'dengan'],[/\bsy\b/gi,'saya'],
 [/\baku\b/gi,'saya'],[/\bgw\b/gi,'saya'],[/\bgue\b/gi,'saya'],
 [/\bnih\b/gi,'ini'],[/\btuh\b/gi,'itu'],[/\bnhi\b/gi,'ini'],
 [/\bmsh\b/gi,'masih'],[/\bjd\b/gi,'jadwal'],[/\bjdl\b/gi,'jadwal'],
 [/\bbyr\b/gi,'bayar'],[/\bbya\b/gi,'biaya'],
 [/\bkolaborasi\b/gi,'kolaborasi'],[/\bpartnership\b/gi,'partnership'],
 /* FIX LOCATION ROUTING: bentuk pertanyaan arah/lokasi harus dinormalisasi
    agar tidak tersangkut matchers JOIN atau CONTACT yang lain. */
 [/\bmenuju\b/gi,'ke'],[/\bpetunjuk arah\b/gi,'arah'],
 [/\bgimana caranya\b/gi,'gimana'],[/\bbagaimana caranya\b/gi,'gimana'],
 [/\bbagaimana\b/gi,'gimana'],[/\bbagaimanakah\b/gi,'gimana'],
 [/\bgmn caranya\b/gi,'gimana'],[/\bgimana cara\b/gi,'gimana'],
 /* ABOUT TOBA: "Apa itu TOBA Community?" dinormalisasi ke bentuk yang
    dikenali matcher aboutToba - sebelumnya 'community' ekstra membuat
    pertanyaan paling dasar jatuh ke fallback. */
 [/\btoba community\b/gi,'toba']
 ];
 const TEAM_FIX = [
 [/tobadel[il1]y?\b/gi,'tobadeli'],[/tobadli\b/gi,'tobadeli'],[/tobadely\b/gi,'tobadeli'],
 [/tobaladis\b/gi,'tobaladies'],[/tobaladi\b/gi,'tobaladies'],[/tobaladie\b/gi,'tobaladies'],
 [/tobalady\b/gi,'tobaladies'],[/tobaladieis\b/gi,'tobaladies'],
 /* PROMPT 6: typo umum pilihan komunitas - 'tobaladeis', 'tobladies', 'toba ladies', 'toba deli' */
 [/toba ?lad(ie|ye|y|i)(e?s|ys)\b/gi,'tobaladies'],[/tobladi?e?s\b/gi,'tobaladies'],
 [/toba ?del([iy]|ly|li)\b/gi,'tobadeli'],
 [/\btobaladeis\b/gi,'tobaladies'],[/\btobladies\b/gi,'tobaladies'],[/\btobalady\b/gi,'tobaladies'],
 [/\btobadeliy\b/gi,'tobadeli'],[/\btobadelly\b/gi,'tobadeli']
 ];
 function normalize(msg){
 let q = ' ' + msg.toLowerCase().trim() + ' ';
 try { window.__normLog = window.__normLog || []; window.__normLog.push(String(msg).slice(0, 50)); } catch(_){}
 SLANG.forEach(([re, rep]) => { q = q.replace(re, rep); });
 TEAM_FIX.forEach(([re, rep]) => { q = q.replace(re, rep); });
 return q.replace(/\s+/g, ' ').trim();
 }
 function looksLike(word, target){
 if (Math.abs(word.length - target.length) > 2) return false;
 let diff = 0;
 for (let i = 0; i < Math.max(word.length, target.length); i++)
 if (word[i]!== target[i]) diff++;
 return diff <= 2;
 }

 /* ---------- INTENT - urutan array = prioritas (identity paling atas) ---------- */
 const INTENTS = [
 /* 1. IDENTITY - harus paling atas, tidak boleh tertimpa keyword lain */
 { id:'whoami', re:/^(kamu siapa|siapa kamu|kamu apa|ini siapa|siapa sih kamu|lu siapa|kamu ini siapa|kamu orang|kamu bot|kamu ai|kamu robot)[\s?!.]*$/i },
 { id:'whoami', re:/^(siapa|apa) (kamu|ini|tobi)\b[\s?!.]*$/i },
 { id:'whoami', re:/^(kamu siapa|siapa kamu|who are you)[\s?!.]*$/i },
 { id:'aboutAdmin',re:/^(kamu admin|kamu adminnya|admin ya|ini bot ya|kamu manusia|kamu asisten|adminnya)[\s?!.]*$/i },
 { id:'aboutAdmin',re:/(bisa dihubungin admin|kasih kontak admin|kontak admin|hubungin ke admin)/i },
 { id:'aboutToba', re:/(informasi mengenai|bertanya mengenai|tentang kegiatan|tentang komunitas|informasi.*(toba|komunitas))/i, need:/(toba|komunitas|kegiatan)/i },
 { id:'aboutToba', re:/^(toba itu apa|toba apa|apa itu toba|toba itu komunitas apa|kenalan sama toba|ceritain toba|toba community itu|komunitas toba itu apa|toba komunitas apa|apa itu toba community|ceritakan tentang toba|what('s| is) toba( community)?|tell me about toba)/i },
  { id:'aboutToba', re:/^(apa|apaan) (itu )?toba\b/i },
 { id:'aboutToba', re:/^(toba itu apa|toba apa|apa itu toba|toba itu komunitas apa|kenalan sama toba|ceritain toba|toba community itu|komunitas toba itu apa|toba komunitas apa|apa itu toba community|ceritakan tentang toba|what('s| is) toba( community)?|tell me about toba|apa (itu )?toba community)/i },
 /* quick reply "Mau kenalan sama TOBA!" ? pengenalan komunitas, BUKAN ngobrol santai */
 { id:'aboutToba', re:/(mau kenalan sama toba|kenalan sama toba|mau kenal toba|mau kenalan sama komunitas)/i },

 /* 2. GREETING */
 { id:'greet', re:/^(halo+|hai+|heii+|hei|hi|hey|woi|woy|hallo|haloo|assalamualaikum|pagi|siang|sore|malam|good (morning|afternoon|evening))(\s+(lagi|bro|gan|kak|cuy|bre|om|min|tobi))?\b[\s!?.]*$/i },
 { id:'makan', re:/(udah makan belum\?|sudah makan belum\?|udah makan|sudah makan|belum makan|belum lapar|masih kenyang|baru makan|udah makan belum hari ini)/i },
 { id:'makanBalik', re:/^(kamu udah\??|kamu udah makan\??|kamu makan\??|kamu lapar\??|kamu ya\?|aku nanya ke kamu)[\s!.?]*$/i },

 /* 3. VISITOR INTRODUCTION (nama) */
 { id:'nameIntro', re:/(namaku|nama saya|nama aku|saya dipanggil|aku dipanggil|panggil aku|panggil saya|boleh dipanggil|call me|kenalin dulu|kenalkan)\b/i },

 /* 4. CASUAL + FUN MODE */
 { id:'laugh', re:/^(wkw*k+|wk(wk)+k*|(ha)+h?|(he)+h?|lol+|lmao+|xixi+|awokawok+|asuu+|anjir|anjrit|bjir|wihh+|woww?|buset|buset\!|gokil|kocak|ngakak|receh banget|ada-ada aja|ada ada aja|yaelah|yaelah\.|lahh|lah kok|waduh)[\s!.]*$/i },
 { id:'laugh', re:/(anjir bisa aja|bisa aja|anjir|ngakak|kocak banget|lucu banget|ngakak banget)/i, need:/^(?!.*(jadwal|biaya|daftar|gabung|lokasi|partnership|sponsor))/i },
 /* FIX CREATIVE RESTORE: "ada pantun?"/"pantun"/"teka-teki"/"riddle"/
    "poem" tidak tertangkap regex lama (hanya "pantun dong") -> jatuh ke
    fallback santai. Diperluas ke variasi natural ID+EN. */
 { id:'gameAsk', re:/(tebak[- ]tebakan|tebak dong|tebakan|main tebak|jokes dong|pantun\b|pantun ada|ada pantun|mau pantun|buat pantun|pantun lagi|minta pantun|kasih jokes|tebak emoji|emoji|main game|main dong|buat joke|garing dong|mau quiz|quiz basket|quiz dong|teka[- ]?teki|teki teka|play a riddle|tell me a riddle|tell me a rhyme|give me a riddle|guessing game|write a (poem|rhyme)|basketball poem|make me a poem|do you have a poem)/i },
 { id:'sad', re:/(sedih|nangis|kecewa|patah hati|hilang semangat|nggak semangat|ga semangat|putus asa|down banget|galau)/i },
 { id:'confirmOhh', re:/^(ohh?\s*\w+\s*ya\??|ohh?\s*ya\??|oh iya|ohh iya|gitu ya|betul ya|ya betul|sama ya|jadwalnya sama|sama\?|sama bukan|sama nggak)[\s!.?]*$/i },
 { id:'confused2', re:/^(hah\??|hah\s+serius\??|serius\??|masa sih\??|kok bisa\??|maksudnya gimana\??|terus gimana\??|lahh?|loh|lah kok|ohh pantes|oh pantes|oalahh?)[\s!.?]*$/i },
 { id:'agree2', re:/^(gas|gaskeun|gasskeun|sabi|kuy|hayuk|boleh juga|setuju|aman|ok deh|sip banget)[\s!.]*$/i },
 { id:'decline2', re:/^(males ah|males|ogah|gak pengen|nggak pengen|mikir dulu|lihat nanti|nanti lagi|ga dulu nggak jadi|skip dulu)[\s!.]*$/i },
 { id:'gabut', re:/(gabut|nganggur|gak ada kerjaan|bosan|bosen|bingung mau ngapain)/i },
 { id:'capek', re:/(capek|cape|lelah|penat|burnout|stres|stress|kerjaan berat|padat banget)/i },
 { id:'lagiApa', re:/(lagi apa|lagi ngapain|ngapain kamu|kamu lagi ngapain|what are you doing)/i },
 { id:'pindah', re:/(baru pindah|pindah ke jakarta|baru di jakarta|pindahan|new to jakarta)/i },
 { id:'sukaBasket', re:/(suka basket|penggemar basket|basket dari kecil|hobi basket|nonton basket)/i },

 /* PROMPT 1: kegiatan TOBA & Tobaladies/Tobadeli - "Apa saja kegiatan
    TOBA?"/"Kegiatan Tobaladies biasanya apa saja?" harus dijawab kegiatan,
    bukan jatuh ke intent lain atau fallback. Ditaruh sebelum sched* karena
    "kegiatan" tanpa kata jadwal bukan pertanyaan jam. */
  /* PROMPT 5: pertanyaan FOTO/DOKUMENTASI kegiatan = Gallery, bukan activities.
     unless ini memastikan "Di mana saya bisa melihat foto kegiatan TOBA?" tidak ditelan
     oleh kata "kegiatan" dan jatuh ke jawaban kegiatan / lokasi venue. */
  { id:'activities', re:/(kegiatan apa|kegiatan apa aja|kegiatan( toba| tobaladies| tobadeli)?( biasanya)?( apa| aja| saja)?|apa (saja|aja) kegiatannya?|aktivitas|ngapain aja|apa aja kegiatannya|aktivitas apa|what activities|activities does toba|hanya latihan( basket)?|cuma latihan|bukan cuma latihan|apakah toba hanya)/i, unless:/(foto|dokumentasi|galeri|gallery|photos?)/i },

  /* 5. SCHEDULE - kontekstual, kata "jadwal/kapan/main" wajib kecuali follow-up */
 /* CORRECTION: "jadwalnya di mana?" / "lokasi jadwal" = LOCATION, bukan
 SCHEDULE - regex schedBoth lama menangkap 'jadwalnya' lalu hanya di-unless
 jika ada kata lokasi eksplisit. unless diperluas ke SEMUA bentuk lokasi. */
 { id:'schedBoth', re:/(jadwal latihan|jadwal main|jadwal basket|jadwal.*(toba|komunitas)|jadwalnya|schedule)/i, need:/(jadwal|kapan|jam|hari|main|sesi|waktu|schedule|when|kpan)/i, unless:/(lokasi|di ?mana|dimana|alamat|venue|tempat|maps?|map|link)/i },
 /* CORRECTION: schedLadies/Deli TIDAK boleh menelan pertanyaan LOKASI -
 "Di mana Tobaladies latihan?" harus jawab lokasi Tobaladies. */
 { id:'schedLadies', re:/(tobaladies|cewek|cwe|ceweknya|perempuan|women|ladies|female)/i, need:/(jadwal|kapan|jam|hari|\bmain\b|sesi|waktu|schedule|when|kpan|dlm|weekend)/i, unless:/(dimana|di ?mana|lokasi|alamat|venue|tempat|maps|where)/i },
 { id:'schedDeli', re:/(tobadeli|cowok|cwo|cowoknya|laki|pria|men|male|deli)/i, need:/(jadwal|kapan|jam|hari|\bmain\b|sesi|waktu|schedule|when|kpan|dlm)/i, unless:/(dimana|di ?mana|lokasi|alamat|venue|tempat|maps|where)/i },
 { id:'schedThisWeek', re:/(minggu ini|week ini|this week|ada main|besok main|weekend ada main)/i },
 { id:'schedFollowUp', re:/^(kalau (yang )?(cowok|cewek|laki|perempuan)|(yang )?(cowok|cewek|laki|perempuan)(nya)?|yang deli|yang ladies|kalau deli|kalau ladies|kalau yang deli|kalau yang ladies|laki[\s!.?]*|perempuan[\s!.?]*|cowok[\s!.?]*|cewek[\s!.?]*)[\s?!.]*$/i },

 /* PROMPT 16: EVENT REGISTRATION - pendaftaran event tertentu, BEDA dari
 join membership. Dicek SEBELUM intent join supaya "daftar tournament"
 tidak tertelan sebagai pendaftaran member. */
 { id:'eventReg', re:/(daftar (event|tournament|turnamen|fun ?game|kegiatan|pertandingan|pivot)|ikut (event|tournament|turnamen|pivot)|ikut event|mau ikut event|daftar event|register for (the )?(event|tournament)|join (the )?(tournament|event)|sign up for (the )?(event|tournament)|ikut pertandingan|ikut kegiatan( ini| tertentu)?)/i },
 /* PROMPT 16/17: ELIGIBILITY - siapa yang boleh gabung. Dicek sebelum join
 & beginner supaya "siapa saja yang boleh ikut" tidak jatuh ke intent lain. */
 { id:'eligibility', re:/(siapa saja|who can join|boleh ikut|boleh gabung|boleh jadi member|boleh (ikut )?bergabung|harus (punya )?pengalaman|harus jago|harus (sudah )?jago|sudah jago dulu|pernah main dulu|batasan (untuk|buat) (jadi )?member|syarat (jadi |menjadi )?(member|anggota)|any experience|need experience|open for beginners|terbuka untuk siapa|yang boleh ikut|yang boleh gabung)/i },
 /* PROMPT 17: MERCHANDISE - intent informatif, bukan sekadar nav halaman.
 Dicek SEBELUM partnership (partnership re memuat 'apparel|clothing'). */
 { id:'merchAsk', re:/(merchandise|merch\b|jersey|tote|hoodie|keychain|water bottle|kaos|punya merch|boleh beli|cara (pesan|order|beli) (merch|jersey|kaos)|ada jersey|does toba (have|sell))/i },
 /* PROMPT 4: ELIGIBILITY per komunitas - "terbuka untuk pemain baru?",
     "pemula boleh ikut Tobadeli?" dst. Ditaruh SEBELUM sched* & nav supaya
     tidak tertelan jadwal maupun ditelan halaman navigasi. */
 { id:'eligibility', re:/(terbuka (untuk|buat|to)|open (to|for)|pemain baru|baru boleh|boleh (gabung|ikut|masuk)|pemula boleh|belum jago.*(boleh|gabung)|can (beginners|new players)|need (basketball )?experience|harus (punya )?pengalaman|who can join|siapa saja yang boleh|siapa (aja |saja )?yang (boleh|bisa) (ikut|gabung|bergabung|join)|apakah.*(boleh|bisa) (ikut|gabung|bergabung)|can i join|may i join|boleh ikut toba|boleh gabung toba)/i },
 /* PROMPT 18: GALLERY - foto kegiatan dijawab informatif + CTA Gallery.
 Dicek SEBELUM intent event (event re lama menelan 'dokumentasi|foto kegiatan'). */
 { id:'galleryAsk', re:/(foto( kegiatan| pertandingan| tobaladies| tobadeli| toba)?|dokumentasi|galeri|gallery|photos?)/i },

 /* 6-9. JOIN (Form Gabung TOBA, bukan Partnership!) / Pricing / Location / Membership */
 /* CORRECTION: 'yang mana'/'ikut latihan'/'ikut main' dihapus dari intent JOIN -
 pola ini menelan pertanyaan lokasi ("lokasi ... yang mana?") dan
 pertanyaan jadwal ("ikut latihan / ikut main di mana?") sebagai JOIN.
 'ikut latihan/main' kembali ke intent SCHEDULE/LOCATION yang lebih relevan. */
 { id:'join', re:/(cara daftar|gimana daftar|cara gabung|gimana gabung|mau daftar( member| tobaladies| tobadeli| komunitas)|mau gabung|mau masuk|bisa gabung|bisa ikut|ikut dong|mau ikut( latihan| main| komunitas| kegiatan rutin)?|cara ikut|mau masuk komunitas|bergabung|mau bergabung|mau jadi member|mau jadi anggota|jadi member|daftar member|mau daftar member|want to join|i want to join|how (do|can) i join|join the community|become a member|ikut fun game|mau ikut fun game|ikut fun game|daftar tobaladies|daftar tobadeli|mau ikut tobaladies|mau ikut tobadeli|ikut tobaladies|ikut tobadeli|gabung tobaladies|gabung tobadeli|gabung toba|join toba|daftar anggota|mau ikut latihan|mau ikut main|main bareng toba|ikut komunitas)/i },
 { id:'funGame', re:/(info fun game|fun game info|apa itu fun game|what is fun game|fun game)/i },
 { id:'pricing', re:/(biaya|harga|berapa|bayar|bayarnya|cost|price|fee|tarif|rupiah|rp|gratis|free|menanyakan biaya|biaya kegiatan)/i },
 /* CORRECTION: 'di mana' hanya boleh jadi LOCATION saat pesannya memang
 tanya tempat. Kalau pesannya 'jadwalnya di mana?' / 'kapan & di mana?',
 TOBI jangan langsung kasih lokasi - ini ambigus (bisa jam, bisa tempat).
 Ditangani lewat intent khusus di bawah. */
 { id:'locationAmbiguous', re:/(jadwalnya di ?mana|di ?mana.*jadwal|jadwal.*(di ?mana|dimana))/i, unless:/(lokasi|alamat|venue|tempat|maps)/i },
 /* 9.5 VENUE FACILITY - pertanyaan fasilitas venue (parkiran, kamar mandi,
 musholla, dll). Ditaruh SEBELUM intent location supaya "di venue ada
 parkiran?" tidak tertangkap sebagai pertanyaan lokasi. Dibedakan dari
 fasilitas yang DIBERIKAN TOBA ke peserta (air minum, dokumentasi). */
 { id:'venueFacility', re:/(fasilitas|kamar mandi|toilet|ruang ganti|ganti baju|tempat duduk|penonton|tribun|parkiran|parkir|tempat tunggu|musholla|mushola|mesjid|masjid|shower|kantin|canteen|indoor|outdoor|kondisi lapangan|lapangannya|lapangan)/i, need:/(ada nggak|ada gak|ada tidak|ada saja|apa saja|fasilitas|kamar mandi|toilet|ruang ganti|ganti baju|tempat duduk|penonton|tribun|parkiran|parkir|tempat tunggu|musholla|mushola|mesjid|masjid|shower|kantin|canteen|indoor|outdoor|lapangan)/i },
 /* FIX LOCATION ROUTING: 'menuju', 'arah', 'petunjuk arah', 'cara ke',
 'get to', 'directions' ditambahkan. Tanpa ini "Bagaimana cara menuju
 Brickhouse The East?" tidak match LOCATION dan jatuh ke intent lain
 (sebelumnya tertangkap catch-all CONTACT). 'sana|situ|itu' untuk
 referensi konteks ("tempat itu", "lokasi yang tadi"). */
 { id:'location', re:/(lokasi|dimana|di ?mana|alamat|venue|tempat main|tempat latihan|tempatnya|tempat itu|tempat itu saja|brickhouse|duren sawit|maps|link maps|kirim maps|menuju|menuju ke|arah ke|arahnya|petunjuk|cara ke|cara menuju|get to|getting to|how (do|can) i get|directions?|where is|where's|share the (google )?maps)/i },
 { id:'membership',re:/(harus jadi member|harus member|jadi member dulu|wajib member|keanggotaan|membership)/i },

 /* 10. BEGINNER SUPPORT */
 { id:'alone', re:/(malu|canggung|sendiri|sendirian|gapunya teman|tidak punya teman|nggak punya teman|takut nggak ada teman|takut ga ada temen|alone|shy)/i },
 { id:'beginner', re:/(belum jago|nggak jago|tidak jago|pemula|masih belajar|baru belajar|dribble|belum bisa main|nggak bisa main|nggak bisa basket|tidak bisa basket|amateur|beginner|belum pernah main|baru mau mulai|belum pernah main basket|baru mau belajar)/i },
  { id:'notSure', re:/(masih ragu|ragu dulu|bingung mau| belum yakin|belum pasti|pikir-pikir dulu|mikir dulu ya|takut nggak bisa ngikutin|takut nggak bisa)/i },
 { id:'confidence',re:/(takut|ragu|gugup|nervous|afraid|kurang percaya diri|percaya diri)/i },

 /* 11. PARTNERSHIP - kolaborasi, sparing, event, sponsor (BEDA dari join) */
 { id:'partnership', re:/(cara kerja sama|gimana cara kerja sama|cara kolaborasi|mau kerja sama|mau kolaborasi|how can i collaborate|how to collaborate|i want to collaborate|let's collaborate|cara kerjasama|kolaborasi|collab|kerja sama|kerjasama|partnership|sponsor|sponsorship|mitra|proposal|brand|apparel|clothing|event bareng|bikin event|media partner|support toba|dukung toba|kerja bareng|sparring|sparing|friendly match|event crew|table official|wasit|butuh wasit|butuh crew|butuh table|komunitas lain|punya komunitas)/i },

 /* 12. EVENT & activities */
 { id:'funGame', re:/(fun game|fungame|weekly fun|open run)/i },
 { id:'event', re:/(event|tournament|turnamen|kompetisi|competition|3x3|sparring|friendly game|agenda|kegiatan minggu|dokumentasi|foto kegiatan)/i },
 { id:'activities', re:/(kegiatan apa|kegiatan apa aja|aktivitas|ngapain aja|apa aja kegiatannya|aktivitas apa)/i },
 { id:'vibe', re:/(suasana|seru nggak|asik nggak|vibe|atmosphere|worth it)/i },

 /* 13. Trial / age / difference / misc */
 { id:'trial', re:/(trial|coba dulu|sekali dulu|coba ikut|try out|coba lihat dulu)/i },
 { id:'age', re:/(umur|usia|batas usia|age limit)/i },
 /* PROMPT 18 FIX: 'perbedaan' ditambahkan - chip "Apa perbedaan Tobaladies
 dan Tobadeli?" sebelumnya tidak tertangkap & jatuh ke navigasi TOBALADIES. */
 { id:'difference', re:/(bedanya|beda apa|beda tobaladies|beda tobadeli|perbedaan|what('s| is) the difference|difference between)/i },

 /* 14. OUT OF TOPIC */
 { id:'jagoNonton', re:/(jago nonton|jago basket tapi|jago kok|jago nonton aja|cuma jago nonton)/i },
 { id:'cariGebetan', re:/(cari gebetan|nyari gebetan|buat cari pacar|cari chemistry)/i },
 { id:'outOfTopic', re:/(resep|masakan|makanan|berita|politik|matematika|cuaca|hotel|tiket|film|movie|lagu|musik.*(bukan|selain)|sekolah|rumah sakit|bpjs|ktp|pajak)/i }
 ];

 /* fuzzy fallback untuk kata penting yang salah eja */
 function fuzzyIntent(q){
 const w = q.replace(/[^\w\s]/g,' ').split(/\s+/).filter(Boolean);
 /* FIX TYPO: "kamu siaoa" -> intent identitas. Cek kata tanya
 (kamu/siapa/who) yang salah eja SEBELUM map keyword di bawah. */
 if (w.length <= 3){
 const hasKamu = w.some(x => looksLike(x, 'kamu') || looksLike(x, 'siapa') || looksLike(x, 'who'));
 const hasSapa = w.some(x => looksLike(x, 'siapa'));
 if ((w.some(x => looksLike(x, 'kamu')) && hasSapa) || (hasKamu && hasSapa)) return 'whoami';
 }
 const map = [
 ['jadwal','schedule', q => q.includes('kapan') || q.includes('main') || q.includes('tobadeli') || q.includes('tobaladies')],
 /* CORRECTION: 'di mana'/'dimana' = lokasi, bukan jadwal - pesan seperti
 "Di mana Tobaladies latihan?" tidak boleh jatuh ke schedLadies. */
 ['lokasi','location', q => q.includes('dimana') || q.includes('di mana') || q.includes('main') || q.includes('latihan') || q.includes('tempat')],
 ['biaya','pricing', () => true],
 ['daftar','join', () => true],
 ['gabung','join', () => true],
 ['sponsor','partnership', () => true],
 ['kolaborasi','partnership', () => true]
 ];
 for (const [word, intent, need] of map){
 if (w.some(x => looksLike(x, word)) && need(q)) return intent;
 }
 return null;
 }

 /* ---------- JAWABAN (ID) - gaya Gen Z natural, singkat dulu ---------- */
 const A_EN_DIFF = {}; /* marker: EN banks ada di objek A_EN */
 const A = {
 whoami: [
 'Aku TOBI! Teman ngobrol dari TOBA. Soal komunitas, jadwal main, atau cara gabung, tanya aja yaa!',
 'Aku TOBI, asisten virtual TOBA. Bukan manusia beneran, tapi bisa bantu kamu kenal TOBA lebih dalam.',
 'TOBI nih, teman ngobrol dari TOBA! Ada yang pengen kamu tanyain?',
 { _formal: [
 'Selamat datang! Saya TOBI, asisten virtual TOBA Community. Silakan tanyakan informasi seputar komunitas, jadwal, atau cara bergabung.',
 'Saya TOBI, asisten virtual dari TOBA. Dengan senang hati saya bantu informasi seputar komunitas kami.'
 ] }
 ],
 aboutAdmin: [
 'Aku asisten virtual TOBA, bukan admin manusia langsung. Tapi aku bisa arahin kamu ke admin kalau perlu.',
 'Bukan admin sungguhan nih, aku cuma TOBI. Tapi informasi komunitas tanya aku aja dulu!',
 { _formal: [
 'Saya TOBI, asisten virtual TOBA, bukan admin secara langsung. Namun saya dengan senang hati membantu informasi komunitas dan dapat mengarahkan Anda ke admin bila diperlukan.'
 ] }
 ],
 aboutToba: [
 'TOBA itu komunitas basket di Jakarta Timur. Tempat ketemu teman main baru, latihan, dan ikut kegiatan bareng. Kita punya Tobaladies dan Tobadeli. Mau aku ceritain kegiatan kita?',
 'TOBA itu komunitas basket di Jakarta Timur! Tempat cari teman main, latihan, dan ikut kegiatan bareng.',
 'TOBA itu tongkrongan basket di Duren Sawit sekitarnya. Ada dua kelompok, ' + LADIES + ' dan ' + DELI + '.',
 'Komunitas basket Jakarta Timur! Kegiatannya dari Weekly Fun Game sampai latihan skill rutin.',
 /* variasi saat quick reply sama dipilih lagi - informasi lanjutan, bukan jawaban sama */
 'Masih penasaran ya. Oke, aku ceritain lebih banyak. Di TOBA ada kegiatan basket untuk Tobaladies dan Tobadeli. Kamu juga bisa ikut kegiatan komunitas dan berkenalan dengan teman-teman baru.',
 { _formal: [
 'TOBA merupakan komunitas basket yang terbuka untuk orang-orang yang ingin bermain, berkembang, dan membangun koneksi melalui basket. Ada dua kelompok: ' + LADIES + ' dan ' + DELI + '.',
 'TOBA adalah komunitas basket di Jakarta Timur dengan kegiatan rutin seperti Weekly Fun Game, latihan skill, dan event bersama.'
 ] }
 ],
 greet: [
 'Haii! Ada yang bisa dibantu soal TOBA?',
 'Heii! Seneng kamu mampir. Mau tanya apa hari ini?',
 'Halo! Lagi cari info TOBA atau sekadar mampir?',
 { _formal: [
 'Selamat datang! Ada informasi mengenai TOBA yang bisa saya bantu?',
 'Senang sekali Anda mampir. Silakan, ada yang ingin ditanyakan mengenai komunitas kami?'
 ] }
 ],
 nameIntroGot: [
 /* Task 7B: setelah tahu nama, tanya kebutuhan - bukan FAQ mentah */
 'Senang kenalan dengan kamu, {name}! Lagi ingin tahu tentang kegiatan TOBA, jadwal main, cara bergabung, atau ingin berkolaborasi?',
 'Hai {name}! Salam kenal ya. Kamu mau cari info apa nih - jadwal, cara gabung, atau kerja sama?',
 'Wah, seru kenalan sama {name}! Ada yang bisa TOBI bantu hari ini? Kegiatan, jadwal, atau kolaborasi?',
 'Salam kenal, {name}! Ada yang bisa aku bantu seputar TOBA?'
 ],
 nameIntroAsk: [
 'BTW, kamu biasa dipanggil siapa nih?',
 'Btw, panggilan kamu apa ya? Biar nggak kaku hehe.'
 ],
 /* FIX NAME STATE: nameIntroAsk harus menandai bahwa TOBI sedang
 menunggu jawaban nama, supaya pesan berikutnya ("Emmy", "aku Emmy",
 "panggil aku Em") diekstrak sebagai nama, BUKAN dibuang ke fallback. */
 nameIntroAskEN: [
 'By the way, what should I call you?',
 'So, what can I call you? Keep it casual.'
 ],
 nameSkip: [
 'Gapapa kok! Kita lanjut ngobrol aja ',
 'Oke santai aja. Jadi, mau tanya apa hari ini?'
 ],
 /* E: humanize - variasi klarifikasi saat TOBI belum paham */
 clarify: [
 'Hmm, kayaknya aku belum menangkap maksudmu. Bisa ceritain sedikit lagi?',
 'Bentar, aku mau memastikan supaya nggak salah kasih informasi. Maksudmu yang bagian mana, ya?',
 'Wah, aku belum terlalu paham pertanyaanmu. Coba jelasin dengan cara lain, yuk.',
 'Boleh kasih sedikit konteks? Biar aku bisa bantu lebih tepat.'
 ],
 /* E: empati - pengguna belum pernah main / ragu */
 neverPlayed: [
 'Ohh, baru mau mulai belajar basket, ya? Nggak masalah kok. Semua orang juga punya titik awal.',
 'Hehe, santai. Belum pernah main itu bukan masalah sama sekali. Justru seru kalau bisa belajar bareng dari basic!',
 'Ohh begitu! Semua anggota TOBA juga pernah jadi pemula kok. Yang penting semangat buat belajar dan berkembang.'
 ],
 notSure: [
 'Nggak apa-apa, kamu bisa cari tahu dulu sebelum memutuskan. Santai aja, nggak perlu buru-buru.',
 'Wajar banget kalau masih ragu. Kalau ada yang bikin penasaran, boleh banget tanya ke aku.',
 'Hehe, nggak apa-apa. Kamu bisa tanya dulu, lihat keseruannya, baru putusin mau ikut atau belum.'
 ],
 thanksMore: [
 'Sama-sama! Senang bisa bantu.',
 'Anytime! Kalau ada pertanyaan lagi, tinggal panggil aku ya.',
 'Dengan senang hati!'
 ],
 nameChange: [
 'Siap! Mulai sekarang aku panggil kamu {name} ya ',
 'Oke, noted! {name} ya. Btw, tadi mau tanya apa?'
 ],
 laugh: [
 'Hahaha, ada-ada aja kamu.',
 'HAHAHA masa baru tahu sekarang. Tenang, aku bisa diajak ngobrol juga kok!',
 'Jangan sampai ketawa sendirian, nanti dikira lagi chat sama buaya beneran.',
 'LAHHH, aku cuma menjalankan tugas sebagai buaya penghibur.',
 'Wkwk, seru banget kayanya obrolannya.',
 /* apresiasi candaan - anjir bisa aja / buset / gokil / kocak / ngakak */
 'Wkwk, sesekali harus mengeluarkan jokes berkualitas.',
 'HAHAHA, kepikiran aja kan.',
 'Lahh, baru tahu aku punya bakat tersembunyi jadi pelawak.',
 'HAHAHA, yang penting berhasil bikin kamu ketawa.',
 'HAHAHA, berarti misi menghibur berhasil hari ini!',
 'NAHH, akhirnya ada yang mengapresiasi buaya satu ini.',
 'HAHAHA, kenapa lagi nih? Ada yang mau dikomentarin?',
 'Wkwk, jangan overthinking dulu, kita santuy aja.'
 ],
 gabut: [
 'Wkwk, lagi nggak ada kerjaan nih? Biasanya kalau gabut kamu ngapain?',
 'Gabut mode on ya. Mau sekalian cari kegiatan seru?'
 ],
 capek: [
 'Wah, semangat yaa. Hari ini berat banget kayaknya. Istirahat dulu juga nggak apa-apa.',
 'Kadang emang gitu, recharge pelan-pelan ya. Kalau nanti pengen lepas penat lewat basket, aku kasih tau jadwalnya '
 ],
 lagiApa: [
 'Standby doang nih, nunggu kamu chat Kamu sendiri gimana?',
 'Lagi nunggu jadwal main berikutnya hehe. Kamu lagi ngapain?'
 ],
 pindah: [
 'Ohh, welcome ke Jakarta! Lagi cari teman baru juga?',
 'Welcome to Jakarta! Sini aja kenalan sama kita, pindahan biasanya butuh lingkaran baru '
 ],
 sukaBasket: [
 'Wihh, berarti udah lama dekat sama basket! Sekarang masih sering main?',
 'Serius? Asik juga! Kamu biasanya main di posisi apa?'
 ],
 schedLadies: [
 LADIES + ' main tiap ' + HARI_LADIES + ', jam ' + JAM_LADIES + '. ' + HARI_LADIES + ' sore waktunya basket bareng nih!',
 LADIES + '? Tiap ' + HARI_LADIES + ' jam ' + JAM_LADIES + '. Catat ya!',
 'Jadwal ' + LADIES + ' tiap ' + HARI_LADIES + ' sore, ' + JAM_LADIES + '.',
 { _formal: [
 LADIES + ' memiliki jadwal latihan setiap ' + HARI_LADIES + ', pukul ' + JAM_LADIES + '.',
 'Baik, untuk ' + LADIES + ' jadwal latihannya setiap ' + HARI_LADIES + ' pukul ' + JAM_LADIES + '.'
 ] }
 ],
 schedDeli: [
 'Kalau ' + DELI + ' tiap ' + HARI_DELI + ', jam ' + JAM_DELI + '.',
 DELI + ' latihan tiap ' + HARI_DELI + ' malam, jam ' + JAM_DELI + '.',
 'Jadwal ' + DELI + ': ' + HARI_DELI + ', ' + JAM_DELI + '.',
 { _formal: [
 DELI + ' memiliki jadwal latihan setiap ' + HARI_DELI + ', pukul ' + JAM_DELI + '.',
 'Baik, untuk ' + DELI + ' jadwal latihannya setiap ' + HARI_DELI + ' pukul ' + JAM_DELI + '.'
 ] }
 ],
 schedThisWeek: [
 'Jadwal rutinnya ' + LADIES + ' ' + HARI_LADIES + ' dan ' + DELI + ' ' + HARI_DELI + '. Sesi minggu ini sebaiknya dicek pengumuman TOBA ya, biar nggak salah info.',
 LADIES + ' ' + HARI_LADIES + ' sore, ' + DELI + ' ' + HARI_DELI + ' malam. Kalau ada perubahan pasti diumumkan di kanal resmi TOBA.'
 ],
 schedFollowUp: [
 'Bedanya ' + DELI + ' ' + HARI_DELI + ' malam (' + JAM_DELI + '), ' + LADIES + ' ' + HARI_LADIES + ' sore (' + JAM_LADIES + ').',
 LADIES + ' ' + HARI_LADIES + ' sore, ' + DELI + ' ' + HARI_DELI + ' malam. Beda hari, satu komunitas!'
 ],
 join: [
 'Senang banget kamu mau gabung TOBA! Isi Form Gabung TOBA lewat tombol di bawah pesanku yaa, nanti pengurus yang follow up.',
 'Gas! Klik tombol Isi Form Gabung TOBA di bawah pesanku, langsung buka formulirnya.',
 'Boleh banget! Form Gabung TOBA udah aku siapin - klik tombolnya di bawah ya.',
 'Santaiii, bisa langsung dari chat ini kok. Isi Form Gabung TOBA lewat tombol di bawah, nanti pengurus yang follow up.',
 { _formal: [
 'Tentu! Anda dapat mengisi Form Gabung TOBA langsung melalui tautan di bawah pesan ini. Prosesnya mudah, dan tim pengurus akan menindaklanjuti.',
 'Baik, silakan klik tombol Isi Form Gabung TOBA di bawah pesan ini untuk membuka formulir pendaftaran. Setelah itu tim pengurus akan menghubungi Anda.'
 ] }
 ],
 joinShort: [
 'Wihh, gaskeun! Isi Form Gabung TOBA lewat tombol di bawah pesanku yaa!',
 'Gas! Isi Form Gabung TOBA lewat tombol ini yaa.'
 ],
 pricing: [
 'Peserta baru Rp50.000 per sesi. Kalau udah pernah ikut, jadi Rp30.000 per sesi.',
 'Rp50.000 buat pertama kali, setelah itu Rp30.000 per sesi. Berdasarkan catatan kehadiran yang diverifikasi admin.',
 { _formal: [
 'Untuk peserta pertama kali, biayanya Rp50.000 per sesi. Untuk sesi berikutnya, biayanya menjadi Rp30.000 per sesi berdasarkan catatan kehadiran yang diverifikasi admin.',
 'Baik, informasi biaya: peserta baru Rp50.000 per sesi, dan setelah itu Rp30.000 per sesi. Konfirmasi lebih lanjut dapat dilakukan melalui pengurus.'
 ] }
 ],
 /* CORRECTION: data lokasi dipisah dari jadwal - TOBI jangan jawab
 pertanyaan LOKASI dengan jadwal. Maps: hanya link Google Maps terverifikasi
 yang sudah dipakai di halaman Events (iframe embedded), TIDAK fabrikasi. */
 MAPS_URL: 'https://www.google.com/maps/search/?api=1&query=Brickhouse+The+East+Rukan+Mahligai+Jl.+Radin+Inten+II+Duren+Sawit+Jakarta+Timur',
 location: [
 'Latihan rutin TOBA (Tobaladies & Tobadeli) di Brickhouse The East, Duren Sawit, Jakarta Timur. Link Google Maps ada di bawah ini ya.',
 'Venue latihan rutin: Brickhouse The East, Duren Sawit, Jakarta Timur. Maps aku lampirkan di bawah.',
 { _formal: [
 'Lokasi latihan rutin TOBA berada di Brickhouse The East, Duren Sawit, Jakarta Timur. Tautan Google Maps dapat dilihat di bawah pesan ini.'
 ] }
 ],
 locationLadies: [
 LADIES + ' latihan di venue yang sama, Brickhouse The East, Duren Sawit, Jakarta Timur. Maps-nya di bawah ya.',
 { _formal: [
 LADIES + ' berlatih di Brickhouse The East, Duren Sawit, Jakarta Timur. Tautan Google Maps tersedia di bawah pesan ini.'
 ] }
 ],
 locationDeli: [
 DELI + ' juga latihan di Brickhouse The East, Duren Sawit, Jakarta Timur. Maps-nya di bawah ya.',
 { _formal: [
 DELI + ' berlatih di Brickhouse The East, Duren Sawit, Jakarta Timur. Tautan Google Maps tersedia di bawah pesan ini.'
 ] }
 ],
 locationMapsAgain: [
 'Ini link Maps-nya ya:',
 'Maps-nya ini ya:',
 { _formal: [
 'Berikut tautan Google Maps-nya:'
 ] }
 ],
 /* "jadwalnya di mana?" - bisa maksudnya waktu ATAU tempat, tanya dulu */
 locationAskScheduleAmbiguous: [
 'Maksudnya jam berapa jadwalnya, atau tempat latihannya di mana? Biar aku kasih info yang tepat.',
 'Ini tanya jadwal jamnya atau lokasi tempatnya ya? Aku kasih dua-duanya juga boleh: ' + LADIES + ' ' + HARI_LADIES + ' sore & ' + DELI + ' ' + HARI_DELI + ' malam, keduanya di Brickhouse The East, Duren Sawit, Jakarta Timur.'
 ],
 membership: [
 'Nggak harus member dulu kok, bisa mulai dari ikut Fun Game aja.',
 'Boleh langsung ikut tanpa jadi member dulu.'
 ],
 alone: [
 'Wajar kok kalau masih malu. Datang sendiri juga nggak masalah, nanti bisa kenalan sama yang lain pelan-pelan.',
 'Gapapa banget! Datang sendiri itu wajar. Anak-anak TOBA ramah kok, banyak yang pertama kali juga datang sendiri.',
 'Datang sendiri bukan masalah Nanti bisa kenalan sama teman-teman pelan-pelan.'
 ],
 beginner: [
 /* Task 7D: "Aku masih pemula" ? respons ramah + tanya pengalaman,
 lalu jelaskan pilihan kegiatan - bukan FAQ mentah. */
 'Gapapa banget! Semua juga mulai dari nol. Kamu udah pernah pegang bola sebelumnya, atau beneran baru mau coba?',
 'Nggak masalah! TOBA terbuka buat semua level. Biasanya pemula mulai dari Weekly Fun Game - santai, sambil kenalan. Mau aku jelasin kegiatannya?',
 'Tenang, nggak harus jago dulu kok. Kamu lagi cari latihan rutin atau sekadar main santai bareng teman-teman?'
 ],
 confidence: [
 'Ragu itu wajar kok. Kalau mau, aku ceritain dulu suasana kegiatan TOBA biar kamu kebayang.',
 'Relate banget! Yang penting berani datang, sisanya berjalan pelan-pelan.'
 ],
 partnership: [
 /* Task 7D: "Aku mau kerja sama" ? klarifikasi jenis kolaborasi dulu */
 'Boleh! Kerja samanya untuk sponsorship, event, media, atau bentuk kolaborasi lainnya?',
 'Wah, seru! Ceritain bentuk kerja samanya dong - sponsorship, event bareng, media partner, atau yang lain?',
 'Gas! Kamu mau ngajak TOBA kerja sama dalam bentuk apa - sponsorship, event, media, atau kolaborasi lain?'
 ],
 partnershipEvent: [
 'Bisa kita obrolin nih! Kamu lagi butuh bantuan crew, table official, atau wasit?',
 'Okeee! Boleh ceritain tanggal dan lokasi event-nya? Nanti bisa diteruskan ke pengurus TOBA buat dicek.',
 'Boleh diajukan juga! Nanti perlu dicek dulu ketersediaannya yaa. Detail event-nya lewat halaman Partnership TOBA ya.'
 ],
 partnershipFollow: [
 'Seru tuh! Ceritain konsep event-nya ya, atau kirim aja lewat form di halaman Partnership.',
 'Asik juga! Kalau serius mau kerja sama, halaman Partnership adalah jalurnya. Ada form inquiry di situ.'
 ],
 funGame: [
 'Weekly Fun Game itu sesi main rutin TOBA di Brickhouse The East, Duren Sawit. Banyak anggota mulai dari sini.',
 'Itu kegiatan inti TOBA, game mingguan buat ketemu dan main bareng '
 ],
 event: [
 'Agenda terdekat ada di halaman Events ya, dari friendly game sampai tournament.',
 'Di halaman Events ada semua event TOBA. Mau cari yang kapan?'
 ],
 activities: [
 'Di TOBA ada Weekly Fun Game, latihan skill, friendly game, dan event seperti tournament.',
 'Kegiatannya variatif, mulai dari game rutin sampai sparring. Cek halaman Events buat detailnya.'
 ],
 vibe: [
 'Seru banget! Suasananya friendly, main sambil kenalan.',
 'Asik kok! Santai tapi tetap kompetitif kalau mau serius '
 ],
 trial: [
 'Bisa banget ikut sekali dulu, nggak wajib komit.',
 'Boleh kok coba dulu. Bisa mulai dari Weekly Fun Game.'
 ],
 age: [
 'Batas usia aku belum punya info pastinya. Mending tanya langsung ke admin TOBA ya biar jawabannya bener.',
 'Info batas usia nggak tersedia di data aku. Tanya admin TOBA langsung ya.'
 ],
 venueCompareSame: [
 'Iya! Tobaladies dan Tobadeli sama-sama pakai venue ini:\n\n**Brickhouse The East**\nDuren Sawit, Jakarta Timur.\n\nJadwal latihan:\n\nTOBALADIES\nSabtu\n' + JAM_LADIES + '\n\nTOBADELI\nKamis\n' + JAM_DELI,
 { _formal: [
 'Iya. Tobaladies dan Tobadeli menggunakan venue yang sama:\n\n**Brickhouse The East**\nDuren Sawit, Jakarta Timur.\n\nJadwal latihan:\n\n**TOBALADIES**\nSabtu\n' + JAM_LADIES + '\n\n**TOBADELI**\nKamis\n' + JAM_DELI
 ] }
 ],
 venueCompareDiff: [
 'Berdasarkan data yang tersedia, venue keduanya bisa berbeda - venue yang terkonfirmasi dari jadwal adalah Brickhouse The East, Duren Sawit. Kegiatan lainnya belum mempublikasikan venue.'
 ],
 venueCompareUnknown: [
 'Aku belum punya data venue lengkap untuk kedua komunitas, jadi nggak bisa mastiin apakah mereka latihan di tempat yang sama. Venue yang terkonfirmasi dari jadwal: Brickhouse The East, Duren Sawit, Jakarta Timur.'
 ],
 schedCompare: [
 'Jadwal latihan:\n\n**TOBALADIES**\n' + HARI_LADIES + '\n' + JAM_LADIES + '\n\n**TOBADELI**\n' + HARI_DELI + '\n' + JAM_DELI + '\n\nVenue sama, hari berbeda.'
 ],
 activitiesCompare: [
 'Kegiatan masing-masing komunitas:\n\n' + LADIES + '\nWeekly Fun Game tiap ' + HARI_LADIES + ' sore, plus event komunitas\n\n' + DELI + '\nWeekly Fun Game tiap ' + HARI_DELI + ' malam, plus event komunitas\n\nDetail dan pendaftaran ada di halaman Events.'
 ],
 difference: [
 /* PROMPT 18: jawaban informatif dua komunitas, bukan sekadar nav satu halaman */
 LADIES + ' dan ' + DELI + ' sama-sama bagian dari TOBA Community, tapi punya komunitas dan kegiatan masing-masing. '
   + LADIES + ' itu komunitas basket perempuan (latihan ' + HARI_LADIES + ', ' + JAM_LADIES + '), sedangkan ' + DELI + ' komunitas basket laki-laki (' + HARI_DELI + ', ' + JAM_DELI + '). '
   + 'Keduanya punya jadwal latihan dan aktivitas basket masing-masing, jadi kamu bisa pilih yang sesuai minatmu. Kalau mau mengenal lebih jauh, kamu bisa lihat halaman masing-masing komunitas.',
 'Dua kelompok, satu komunitas! ' + LADIES + ' buat cewek (' + HARI_LADIES + ' sore), ' + DELI + ' buat cowok (' + HARI_DELI + ' malam).',
 { _formal: [
 LADIES + ' merupakan komunitas basket perempuan dengan latihan rutin ' + HARI_LADIES + ' pukul ' + JAM_LADIES + ', sedangkan ' + DELI + ' merupakan komunitas basket laki-laki dengan latihan rutin ' + HARI_DELI + ' pukul ' + JAM_DELI + '. Keduanya bagian dari TOBA Community dan masing-masing memiliki kegiatan serta sesi latihan sendiri.'
 ] }
 ],
 /* PROMPT 17: jawaban eligibility - sesuai informasi resmi website, tanpa
 mengarang batas usia/persyaratan khusus. */
 eligibility: [
 'TOBA terbuka untuk kamu yang suka basket dan ingin ikut kegiatan komunitas. Tidak harus sudah jago atau punya pengalaman bermain. Kamu bisa mengenal komunitas, ikut kegiatan, dan bermain bersama anggota lainnya. Kalau tertarik, kamu bisa langsung mengisi form pendaftaran.',
 'Bisa! Semua orang yang tertarik basket bisa ikut TOBA - nggak harus jago atau punya pengalaman. Banyak anggota juga mulai dari nol. Kalau mau langsung daftar, ada Form Gabung TOBA di bawah pesanku ya.',
 { _formal: [
 'TOBA Community terbuka bagi siapa saja yang menyukai basket dan ingin berpartisipasi dalam kegiatan komunitas. Pengalaman bermain bukan merupakan persyaratan. Apabila berminat, Anda dapat mengisi form pendaftaran komunitas.'
 ] }
 ],
 eligibilityEN: [
 'TOBA welcomes people who enjoy basketball and want to be part of the community. You don\'t have to be an experienced player. You can get to know the community, join activities, and play with other members. If you\'re interested, you can fill out the registration form.',
 'Of course! Anyone interested in basketball can join TOBA - no experience required. Many members also started from zero. If you\'d like to register, use the TOBA Join Form button below my message.'
 ],
 /* PROMPT 17: MERCHANDISE - dari data katalog aktual (script.js products),
 tanpa mengarang stok/harga di luar data. */
 merch: [
 'Ada merchandise TOBA yang bisa kamu lihat di halaman Merchandise - koleksinya mencakup jersey Tobaladies & Tobadeli, kaos komunitas, tote bag, topi, hoodie, gantungan kunci, sampai water bottle. Cek koleksinya di sini!',
 'Punya! Kamu bisa lihat koleksi merchandise TOBA - dari jersey Tobaladies dan Tobadeli sampai aksesoris seperti tote bag, cap, dan Croc Keychain. Detail produk dan info pemesanannya ada di halaman Merchandise.',
 { _formal: [
 'TOBA memiliki koleksi merchandise yang dapat dilihat di halaman Merchandise, meliputi jersey Tobaladies dan Tobadeli, kaos komunitas, tote bag, topi, hingga aksesoris. Informasi produk dan pemesanan tersedia pada halaman tersebut.'
 ] }
 ],
 merchEN: [
 'Yes! TOBA has merchandise you can explore on the Merchandise page - the collection includes Tobaladies & Tobadeli jerseys, community tees, tote bags, caps, a hoodie, keychain, and water bottle. Check out the collection here!',
 'We do! You can explore the TOBA merchandise collection - from Tobaladies and Tobadeli jerseys to accessories like tote bags, caps, and the Croc Keychain. Product details and ordering info are on the Merchandise page.'
 ],
 /* PROMPT 18: GALLERY informatif + CTA */
 gallery: [
 'Bisa! Foto-foto kegiatan TOBA - latihan, Fun Game, sampai pertandingan - terkumpul di halaman Gallery. Di situ kamu bisa lihat momen dan suasana komunitas kami.',
 'Ada dokumentasinya! Galeri foto kegiatan Tobaladies dan Tobadeli ada di halaman Gallery. Mampir ke sana buat lihat keseruannya.',
 { _formal: [
 'Dokumentasi foto kegiatan TOBA tersedia pada halaman Gallery, mencakup sesi latihan maupun pertandingan komunitas.'
 ] }
 ],
 galleryEN: [
 'Sure! Photos of TOBA activities - training, Fun Games, and matches - are collected on the Gallery page. You can see our community moments there.',
 'We have them! Photo galleries of Tobaladies and Tobadeli activities are on the Gallery page. Take a look to see how fun it is.'
 ],
 /* PROMPT 16: EVENT REGISTRATION - info dari data events aktual, bukan nav buta.
 PIVOT (16 Jan 2027, Tobaladies tournament, detail tbc). */
 eventReg: [
 'Seru! Kamu bisa mendaftar melalui form event ini - klik tombol Daftar Event di bawah pesanku, form pendaftarannya langsung terbuka.',
 'Gas! Pendaftarannya lewat form event ya - tombolnya ada di bawah pesanku.',
 { _formal: [
 'Pendaftaran event dapat dilakukan melalui form pendaftaran event. Silakan klik tombol Daftar Event di bawah pesan ini untuk membuka formulirnya.'
 ] }
 ],
 eventRegEN: [
 'Sounds good! You can register through this event\'s registration form - click the Register for Event button below my message.',
 'Let\'s go! Registration is through the event form - the button is right below my message.'
 ],
 eventInfo: [
 /* PROMPT 18: agenda aktual dari data events - Fun Game Tobadeli Kamis,
 Fun Game Tobaladies Sabtu, tournament PIVOT 16 Jan 2027, Workshop coming soon. */
 'Agenda rutin TOBA:\n\n**Fun Game Tobadeli**\nTiap ' + HARI_DELI + '\n' + JAM_DELI + '\n\n**Fun Game Tobaladies**\nTiap ' + HARI_LADIES + '\n' + JAM_LADIES + '\n\nLokasi keduanya:\nBrickhouse The East, Duren Sawit.\n\n**Upcoming Event**\n\n' + LADIES + ' Tournament\n16 Januari 2027\n\nDetail dan pendaftaran tersedia di halaman Events.',
 'Agenda rutin kami:\n\n**Fun Game Tobadeli**\nTiap ' + HARI_DELI + ' malam\n\n**Fun Game Tobaladies**\nTiap ' + HARI_LADIES + ' sore\n\nLokasi keduanya:\nBrickhouse The East, Duren Sawit.\n\n**Upcoming Event**\n\n' + LADIES + ' Tournament\n16 Januari 2027\n\nDetail lengkapnya di halaman Events ya.'
 ],
 eventInfoEN: [
 'TOBA\'s regular agenda:\n\n**Fun Game Tobadeli**\nEvery ' + HARI_DELI + '\n' + JAM_DELI + '\n\n**Fun Game Tobaladies**\nEvery ' + HARI_LADIES + '\n' + JAM_LADIES + '\n\nBoth at:\nBrickhouse The East, Duren Sawit.\n\n**Upcoming Event**\n\n' + LADIES + ' Tournament\nJanuary 16, 2027\n\nDetails and registration are on the Events page.',
 'Our regular agenda:\n\n**Fun Game Tobadeli**\nEvery ' + HARI_DELI + ' night\n\n**Fun Game Tobaladies**\nEvery ' + HARI_LADIES + ' evening\n\nBoth at:\nBrickhouse The East, Duren Sawit.\n\n**Upcoming Event**\n\n' + LADIES + ' Tournament\nJanuary 16, 2027\n\nFull details on the Events page.'
 ],
 /* PROMPT 16: PARTNERSHIP informatif - jelaskan dulu, baru CTA */
 partnershipInfo: [
 'Terima kasih sudah tertarik berkolaborasi dengan TOBA! TOBA terbuka untuk peluang kerja sama dan kolaborasi yang relevan dengan kegiatan komunitas - seperti sponsorship, event, dan media partner. Kamu bisa melihat informasi dan menghubungi tim kami melalui halaman Partnership.',
 'Wah, menarik! Bentuk kerja samanya sponsorship, event, media, atau kolaborasi lainnya? Kalau kamu mewakili brand atau organisasi, kamu bisa lihat informasi dan hubungi tim kami lewat halaman Partnership ya.',
 { _formal: [
 'Terima kasih atas ketertarikan Anda berkolaborasi dengan TOBA. TOBA terbuka untuk peluang kerja sama dan kolaborasi yang relevan dengan kegiatan komunitas. Informasi lebih lanjut dan kontak tim kami tersedia pada halaman Partnership.'
 ] }
 ],
 partnershipInfoEN: [
 'Thanks for your interest in collaborating with TOBA! We\'re open to collaboration and partnership opportunities relevant to community activities - sponsorships, events, and media partnerships. You can find more information and contact our team through the Partnership page.',
 'Interesting! Is it sponsorship, an event, media, or another kind of collaboration? If you represent a brand or organization, you can find more information and contact our team through the Partnership page.'
 ],
 outOfTopic: [
 'Hmm, itu di luar wilayah basket ya Tapi kalau soal TOBA, aku siap banget jawab!',
 'Wah, itu bukan wilayah aku nih. Kalau soal komunitas basket TOBA, gas - tanya apa aja!',
 'Aku nggak mau ngarang jawaban buat yang itu Tapi soal TOBA aku bisa bantu!'
 ],
 fallback: [
 /* E: variasi klarifikasi natural, bukan fallback kaku yang sama terus */
 'Hmm, kayaknya aku belum menangkap maksudmu. Bisa ceritain sedikit lagi?',
 'Bentar, aku mau memastikan supaya nggak salah kasih informasi. Maksudmu yang bagian mana, ya?',
 'Wah, aku belum terlalu paham pertanyaanmu. Coba jelasin dengan cara lain, yuk.',
 'Boleh kasih sedikit konteks? Biar aku bisa bantu lebih tepat.',
 'Menarik juga pertanyaannya! Tapi aku belum nangkep sepenuhnya - ceritain dikit lagi ya?'
 ],
 sad: [
 'Aduh, semoga harimu segera membaik yaa. Istirahat dulu, jangan dipaksain.',
 'Eh, jangan langsung mikir begitu dong. Kenalan dulu aja pelan-pelan, nggak perlu jadi orang lain buat bisa berteman.',
 'Ngerti banget maksudmu. Kadang emang ada hari yang berat ya. Aku di sini kalau mau cerita.',
 'Relate banget! Nggak apa-apa kok ngerasa gitu. Pelan-pelan aja ya '
 ],
 greetProactive: [
 /* Task 7A: perkenalan singkat + tanya nama natural, bukan daftar FAQ panjang */
 'Halo! Aku TOBI, asisten TOBA Community. Boleh tahu nama kamu siapa?',
 'Heyy! Aku TOBI dari TOBA Community. Panggilan kamu apa nih biar nggak kaku?',
 'Hai! Aku TOBI, teman ngobrol TOBA. Siapa nama kamu? Biar aku bisa menyapamu lebih akrab.',
 { _formal: [
 'Selamat datang! Saya TOBI, asisten TOBA Community. Boleh tahu nama Anda?'
 ] }
 ],
 makan: {
 ask: [
 'Udah makan belum hari ini?',
 'Hari ini udah isi tenaga belum?',
 'Jangan-jangan lagi lapar sambil scroll website TOBA nih.'
 ],
 sudah: [
 /* FIX: tanpa asumsi 'calon baller' - netral & sopan */
 'Oke, sip! Perut kenyang memang bikin fokus lebih baik.',
 'Sipp, aman! Siap meneruskan obrolannya ya.',
 'Mantap, makasih sudah dijawab - ada lagi yang mau dibahas?'
 ],
 belum: [
 'Waduhh, basket boleh semangat, tapi makan jangan dilupakan yaa ',
 'Yaelah, isi dulu tenaganya! Setiap baller butuh bahan bakar kok '
 ],
 belumLapar: [
 'Oalahh, berarti masih tahan ya. Kalau nanti udah mulai bunyi, jangan tahan-tahan ',
 'Santuy aja, tapi jangan sampai kebingungan cari tenaga pas butuh '
 ],
 balikTanya: [
 'Aku mah buaya, makan macam apa lagi Kalau kamu gimana, udah makan?',
 'aku sih AI, makan udah lewat nyalain server doang Kamu sendiri udah makan belum?',
 'Aku mah nggak bisa makan, cuma bisa nambah chat Kamu gimana?'
 ]
 },
 gameOffer: [
 'Eh, mau tebak-tebakan nggak? Tapi jangan protes kalau receh ya ',
 'Emm, aku punya tebak-tebakan nih. Siap-siap yaa!',
 'Mau main tebak emoji yuk? Jangan-jangan kamu jago nih.'
 ],
 gameCorrect: [
 'BETULLL! Dapat nilai 100 dari TOBI ',
 'Nahhh, bener banget! Wihh, ternyata nggak gampang dikelabui ya!',
 'YESSS! Akhirnya ketemu juga jawabannya ',
 'Buset, cepet banget nebaknya! ',
 'NAHHH bener! Satu poin buat kamu '
 ],
 gameWrong: [
 'dikit lagi!',
 'HAHAHA kok kepikiran ke situ Coba pikirin lagi deh.',
 'Yahh, belum tepat nih. Mau petunjuk?',
 'jawabanmu ada-ada aja '
 ],
 gameAbsurd: [
 'WADUHHH kok bisa kepikiran ke situ. Tapi bukan itu jawabannya!',
 'HAHAHAHA kok malah ke situ Kreatif juga sih, tapi belum tepat!',
 'jawabanmu ada-ada aja. Gua nggak sanggup '
 ],
 gameGiveUp: [
 'okeee, aku kasih jawabannya yaa. Nggak ada nilai merah di sini ',
 'Yaudah, aku bocorin deh. Yang penting seru!'
 ],
 gameAfterInvite: [
 'daripada cuma tebak-tebakan, kapan-kapan kita main basket beneran yuk! ',
 'Sesen main bareng kan lebih seru dari tebak-tebakan. Mau kenalan sama TOBA?',
 'Oke, ini malah bikin tambah penasaran sama basket nih ',
 'Hehe, seru juga kan? Bayangin kalau yang dimainin bola beneran '
 ],
 /* EN pantun/poetry: pantun struktur asli ditulis natural dalam Inggris,
    struktur tradisional dipertahankan TANPA diterjemahkan mentah. */
 pantunEN: [
 'Bounced on the court from dusk to dawn,\nSweat and shoes and a friendly crew.\nIf you\'re bored and feeling drawn,\nCome play a game with TOBA\'s crew! ',
 'Ran through the park at break of day,\nStopped to grab a coconut drink.\nBasketball keeps boredom away,\nCome join TOBA - quicker than you think! ',
 'Orange ball and a wooden floor,\nSneakers squeak as the scoreboard glows.\nWant to find your basketball crew?\nTOBA\'s got friends you haven\'t met yet! ',
 'A ball, a hoop, a summer sky,\nLaughter echoing after the game.\nWhy play basketball alone? Why,\nTobaladies and Tobadeli know your name! '
 ],
 gameAfterInviteEN: [
 'And hey - real hoops beat riddles any day. Ever thought about playing with us? ',
 'Riddles are fun, but an actual game is even better. Want to know more about TOBA? '
 ],
 riddleGamesEN: [
 { q: 'What gets passed around every game but never complains? Keep guessing!', answers: ['ball','basketball','the ball'], hint: 'Orange and round, always bouncing ' },
 { q: 'Why do basketball players never feel lonely? Take a guess!', answers: ['rebound','because of rebounds'], hint: 'It\'s a term for a missed shot grabbed back ' },
 { q: 'What do you call a basketball that falls in love? Guess!', answers: ['falling in the ring','falls in the ring'], hint: 'Connected to the hoop ' },
 { q: 'The more you chase it, the further it gets. What is it? Guess!', answers: ['the past','past','time'], hint: 'You can never repeat a moment ' },
 { q: 'Why is the calendar always stressed? Take a guess!', answers: ['end of the month','date due','bills'], hint: 'Related to money ' },
 { q: 'Why are fish never late? Guess!', answers: ['they always swim on time','swimming on time','they always swim'], hint: 'They always arrive on time ' }
 ],
 pantun: [
 'Ke lapangan membawa bola,\nPulangnya mampir beli ketan.\nDaripada bengong sendirian,\nGimana kalau cari teman main barengan? ',
 'Jalan-jalan ke Kota Tua,\nJangan lupa beli es kelapa.\nNggak harus jago dari awal juga,\nYang penting berani coba! ',
 'Ke lapangan membawa sepatu,\nMain basket sampai sore hari.\nKalau mau cari teman baru,\nYuk kenalan sama TOBA Community! ',
 'Jalan-jalan membeli ketan,\nPulangnya mampir membeli jamu.\nKalau kamu cari teman,\nTOBA siap kenalan sama kamu! '
 ],
 jokes: [
 'nahh, posisi paling aman itu Yang penting dukungannya full.',
 'Waduhhh, misi utamanya basket apa cari chemistry nih?.',
 'HAHAHA ambisius juga. Yaudah, semoga dapat teman main sekaligus teman cerita.',
 'Akhirnya ada yang mengakui bakat terpendamku.',
 'Santaiii, nggak ada tes masuk jadi Stephen Curry kok.',
 'Buset, ngakak! Kamu ini receh level dewa ya.',
 'HAHAHA feeling-ku kuat ternyata '
 ],
 confirmYes: [
 'Iyaa, betul! ' + HARI_LADIES + ' sore. Bisa jadi kegiatan weekend kamu nih hehe.',
 'Yup, betul banget!',
 'Iya betul Gidap? Eh maksudku, gitu aja hehe.'
 ],
 confirmNo: [
 'Oke, mungkin maksudnya beda ya. Kamu mau tanya apa persisnya?',
 'Hmm, berarti aku salah tangkap. Bisa diulang dikit?'
 ],
 confused2: [
 'Oalahh, jadi maksudnya begitu ya? Ceritain lebih detail dikit ya ',
 'Ehh, aku jelasin ulang deh. Kamu mau tahu soal apa persisnya?',
 'Hehe, biar nggak salah tangkap - kamu lagi nanya soal TOBA atau sekadar respon obrolan tadi?',
 'Nahh, aku jawab sesuai konteks ya. Kalau maksudmu beda, bilang aja '
 ],
 agree2: [
 'Nahh, gitu dong! ',
 'Nahh, ini baru menarik!',
 'Oke, kita coba! ',
 'Wihh, boleh banget!',
 'Gaskeun! '
 ],
 decline2: [
 'Oke, nggak masalah kok Kalau nanti berubah pikiran, aku di sini.',
 'Santuy aja, nggak semua hal harus sekarang ',
 'Aman, nggak dipaksa kok Ada yang lain yang mau dibahas?'
 ],
 /* FUN MODE data: tebak emoji & tebakan */
 emojiGames: [
 { emojis: '', answers: ['buaya main basket','toba','maskot toba','buaya basket'], hint: 'Ini maskot komunitas kita nih ' },
 { emojis: '', answers: ['laper','laper banget','mie','mie ayam','makan','bakso','laper maut'], hint: 'Ini makanan favorit begoro ' },
 { emojis: '', answers: ['ngantuk','mager','tidur','susah bangun','reban'], hint: 'Biasanya bikin kita susah bangun pagi ' },
 { emojis: '', answers: ['galau','sedih','patah hati','mantan','lagu galau'], hint: 'Biasanya muncul pas denger lagu sad ' },
 { emojis: '', answers: ['basket','cinta basket','basket banget','suka basket'], hint: 'Sport favorit kita nih ' },
 { emojis: '', answers: ['sparring','main bareng','basket bareng','sparing'], hint: 'Istilahnya pas dua tim main santai ' },
 { emojis: '', answers: ['scroll hp tiduran','scroll hp sambil tiduran','mager produktif','rebahan sambil scroll'], hint: 'Kegiatan malam paling populer ' },
 { emojis: '', answers: ['pemain basket hebat','jago basket','on fire','steve curry','stephen curry'], hint: 'Saat pemain lagi hoki terus ' }
 ],
 riddleGames: [
 { q: 'Apa yang paling sering dibawa pemain basket tapi nggak pernah diajak ngobrol?', answers: ['bola','bola basket'], hint: 'Bulatan oranye, sering dipantulin ' },
 { q: 'Kenapa pemain basket jarang kesepian?', answers: ['rebound','karena selalu ada yang rebound'], hint: 'Istilahnya pas bola nggak masuk ring ' },
 { q: 'Kalau bola basket jatuh cinta, namanya apa?', answers: ['jatuh ke ring','jatuh ke ring seseorang','falling in the ring'], hint: 'Nyambung ke ring basket ' },
 { q: 'Apa yang makin dikejar malah makin jauh?', answers: ['masa lalu','waktu'], hint: 'Sesuatu yang nggak bisa diulang ' },
 { q: 'Kenapa kalender suka stres?', answers: ['tanggal tua','banyak tanggal tua'], hint: 'Berhubungan sama uang ' },
 { q: 'Kenapa ikan nggak pernah telat?', answers: ['berenang tepat waktu','selalu berenang tepat waktu','karena selalu berenang'], hint: 'Mereka selalu tepat waktu ' }
 ]
 };
 const A_EN = {
 whoami: ['I\'m TOBI! Your TOBA Community chat buddy. Ask me anything about the community!'],
 /* alias: pick(...) varian EN untuk pantun/poem diambil dari A.pantunEN */
 greet: ['Hey! Anything I can help with about TOBA?'],
 /* PROMPT 19/20 FIX: EN banks untuk agenda, kegiatan, perbandingan,
 lokasi kedua komunitas - informasi setara dengan versi ID. */
 schedThisWeek: ['Regular sessions: ' + LADIES + ' on ' + HARI_LADIES + ' evening (' + JAM_LADIES + '), ' + DELI + ' on ' + HARI_DELI + ' night (' + JAM_DELI + '), both at Brickhouse The East, Duren Sawit.'],
 schedFollowUp: [DELI + ' plays ' + HARI_DELI + ' night (' + JAM_DELI + '), ' + LADIES + ' plays ' + HARI_LADIES + ' evening (' + JAM_LADIES + ').'],
 /* PROMPT 20: perbandingan lokasi & jadwal kedua komunitas (EN) */
 venueCompareSame: ['Yes! Tobaladies and Tobadeli share the same venue:\n\n**Brickhouse The East**\nDuren Sawit, East Jakarta.\n\nSchedule:\n\n**TOBALADIES**\nSaturday\n' + JAM_LADIES + '\n\n**TOBADELI**\nThursday\n' + JAM_DELI],
 venueCompareDiff: ['Based on the available data, their venues may differ - the confirmed venue from the schedule is Brickhouse The East, Duren Sawit. Other sessions have not published a venue yet.'],
 venueCompareUnknown: ['I don\'t have complete venue data for both communities yet, so I can\'t confirm whether they train at the same place. The confirmed venue from the schedule: Brickhouse The East, Duren Sawit, East Jakarta.'],
 schedCompare: ['Schedule:\n\n**TOBALADIES**\n' + HARI_LADIES + '\n' + JAM_LADIES + '\n\n**TOBADELI**\n' + HARI_DELI + '\n' + JAM_DELI + '\n\nSame venue, different days.'],
 activitiesCompare: ['Activities from both communities:\n\n' + LADIES + '\nWeekly Fun Game every ' + HARI_LADIES + ' evening, plus community events\n\n' + DELI + '\nWeekly Fun Game every ' + HARI_DELI + ' night, plus community events\n\nDetails and registration are on the Events page.'],
 eventInfoEN3: [
 'TOBA\'s regular agenda:\n\n**Fun Game Tobadeli**\nEvery ' + HARI_DELI + '\n' + JAM_DELI + '\n\n**Fun Game Tobaladies**\nEvery ' + HARI_LADIES + '\n' + JAM_LADIES + '\n\nBoth at:\nBrickhouse The East, Duren Sawit.\n\n**Upcoming Event**\n\n' + LADIES + ' Tournament\nJanuary 16, 2027\n\nDetails and registration are on the Events page.',
 'Our regular agenda:\n\n**Fun Game Tobadeli**\nEvery ' + HARI_DELI + ' night\n\n**Fun Game Tobaladies**\nEvery ' + HARI_LADIES + ' evening\n\nBoth at:\nBrickhouse The East, Duren Sawit.\n\n**Upcoming Event**\n\n' + LADIES + ' Tournament\nJanuary 16, 2027\n\nFull details on the Events page.'
 ],
 schedLadies: [LADIES + ' plays every ' + HARI_LADIES + ', ' + JAM_LADIES + '.'],
 schedDeli: [DELI + ' plays every ' + HARI_DELI + ', ' + JAM_DELI + '.'],
 schedThisWeek: ['Regular sessions: ' + LADIES + ' on ' + HARI_LADIES + ', ' + DELI + ' on ' + HARI_DELI + '. Changes are announced on TOBA\'s official channels.'],
 schedFollowUp: [LADIES + ' plays ' + HARI_LADIES + ' evening, ' + DELI + ' plays ' + HARI_DELI + ' night. Different days, one community!'],
 pricing: ['First-timers Rp50,000 per session, then Rp30,000. Verified by admins.'],
 /* CORRECTION EN: location juga pakai data resmi + Maps link (bukan jadwal) */
 MAPS_URL: 'https://www.google.com/maps/search/?api=1&query=Brickhouse+The+East+Rukan+Mahligai+Jl.+Radin+Inten+II+Duren+Sawit+Jakarta+Timur',
 location: ['Regular training takes place at Brickhouse The East, Duren Sawit, East Jakarta. Maps link below.'],
 locationLadies: [LADIES + ' trains at the same venue: Brickhouse The East, Duren Sawit, East Jakarta. Maps link below.'],
 locationDeli: [DELI + ' trains at the same venue: Brickhouse The East, Duren Sawit, East Jakarta. Maps link below.'],
 locationMapsAgain: ['Here\'s the Maps link:'],
 partnership: ['Boleh! Is the collaboration for sponsorship, events, media, or another form?'],
 funGame: ['The Weekly Fun Game is TOBA\'s core weekly session at Brickhouse The East, Duren Sawit. Lots of members start here. Details are on the Events page.'],
 membership: ['No membership needed upfront - you can start by joining a Fun Game session.'],
 join: ['Let\'s go! Glad you want to join TOBA. Click the "Fill Out the TOBA Join Form" button below my message!'],
 aboutToba: ['TOBA is a basketball community in East Jakarta - a place to find playing partners, train, and join community activities. We have Tobaladies and Tobadeli squads.'],
 alone: ['Totally fine! TOBA folks are friendly '],
 beginner: ['No need to be great first Trying and learning together is what counts!'],
 confidence: ['First-time nerves are normal! What matters is showing up.'],
 difference: [LADIES + ' is the women\'s community (training on ' + HARI_LADIES + ' at ' + JAM_LADIES + '), ' + DELI + ' the men\'s (' + HARI_DELI + ' at ' + JAM_DELI + '). Both are part of TOBA Community - each with its own activities and sessions. You can explore each community page to learn more.'],
 funGame2: ['The Weekly Fun Game is TOBA\'s weekly session - the easiest way to meet the community.'],
 trial: ['You can join once first, no commitment needed.'],
 age: ['I don\'t have confirmed age-limit info. Best to ask the TOBA admins directly.'],
 event: ['Upcoming events are on the Events page - from friendly games to tournaments.'],
 activities: ['TOBA runs Weekly Fun Games, skill training, friendly games, and events like tournaments.'],
 vibe: ['Super fun! Friendly vibe, play while making new friends.'],
 outOfTopic: ['That\'s outside my court But anything about TOBA, ask away!'],
 fallback: ['Not sure I follow - schedule, joining, or collaboration?'],
 pantunEN: [
 'Bounced on the court from dusk to dawn,\nSweat and shoes and a friendly crew.\nIf you\'re bored and feeling drawn,\nCome play a game with TOBA\'s crew! ',
 'Ran through the park at break of day,\nStopped to grab a coconut drink.\nBasketball keeps boredom away,\nCome join TOBA - quicker than you think! '
 ],
 gameAfterInviteEN: [
 'And hey - real hoops beat riddles any day. Ever thought about playing with us? ',
 'Riddles are fun, but an actual game is even better. Want to know more about TOBA? '
 ]
 };

 /* ---------- FAQ resmi dari i18n (biaya/daftar/member tidak diubah) ---------- */
 function faq(idx){
 try { return t('faq.chat.a' + idx); } catch(_) { return null; }
 }
 const FAQ_MAP = { pricing:2, register:7, membership:5 };
 const REGISTER_SHORT = ['Wihh, gaskeun! Isi Form Gabung TOBA lewat tombol di bawah pesanku yaa!'];

 /* ---------- VENUE FACILITY DATA ----------
 Data terverifikasi dari block .loc-facilities di halaman Events:
 Brickhouse The East (venue latihan rutin TOBA):
  - Shower Facility (terkonfirmasi)
  - Canteen (terkonfirmasi)
  - Parking Spot (terkonfirmasi)
  - Musholla (TIDAK ADA data - jawab jujur)
 Fasilitas DARI TOBA ke peserta: air minum + dokumentasi foto/video
 (bukan fasilitas venue). */
 const VENUE_CONFIRMED = {
 shower: true, canteen: true, parking: true, musholla: true,
 toilet: null, changing: null, seating: null, water: true, indoor: null
 };
 function facilityAnswer(qs, qsId){
 const V = 'Brickhouse The East, Duren Sawit';
 const adaList = qsId
 ? 'Fasilitas venue yang terkonfirmasi: Shower Facility, Canteen, Parking Spot, dan Musholla.'
 : 'Confirmed venue facilities: Shower Facility, Canteen, Parking Spot, and Musholla.';
 const belum = qsId
 ? 'Untuk fasilitas ini, aku belum punya informasi yang terkonfirmasi nih. Biar nggak kasih info yang salah, kamu bisa konfirmasi dulu ke admin TOBA lewat WhatsApp ya.'
 : 'I don\'t have confirmed info for that facility yet. To avoid giving wrong info, please double-check with the TOBA admins via WhatsApp first.';
 /* fasilitas TOBA (bukan venue): air minum & dokumentasi */
 if (/(air minum|drinking water|water)/i.test(qs)) return VENUE_CONFIRMED.water
 ? (qsId
 ? 'Fasilitas dari TOBA (bukan dari venue): peserta mendapatkan air minum selama kegiatan, plus dokumentasi foto dan video.'
 : 'Facilities provided BY TOBA (not the venue): drinking water during sessions, plus photo and video documentation.')
 : belum;
 if (/(shower)/i.test(qs)) return qsId
 ? 'Venue-nya punya Shower Facility. Terkonfirmasi ya, bukan asumsi.'
 : 'The venue has a Shower Facility. That\'s confirmed info.';
 if (/(kantin|canteen|makanan venue)/i.test(qs)) return qsId
 ? 'Ada Canteen di venue. Aman ya.'
 : 'There\'s a Canteen at the venue. Confirmed.';
 if (/(parkiran|parkir|parking)/i.test(qs)) return VENUE_CONFIRMED.parking
 ? (qsId
 ? 'Venue ' + V + ' punya Parking Spot. Soal bisa muat mobil, aku belum punya detail kapasitasnya - mending konfirmasi ke admin ya.'
 : 'The ' + V + ' venue has a Parking Spot. I don\'t have details on car capacity though - best to confirm with the admins.')
 : belum;
 if (/(musholla|mushola|mesjid|masjid)/i.test(qs)) return VENUE_CONFIRMED.musholla
 ? (qsId ? 'Ada Musholla di venue.' : 'There\'s a Musholla at the venue.')
 : (qsId
 ? 'Untuk Musholla, aku belum punya info terkonfirmasi di data venue. Biar nggak salah kasih info, konfirmasi dulu ke admin TOBA ya.'
 : 'I don\'t have confirmed info about a Musholla at the venue. To avoid wrong info, please check with the TOBA admins first.');
 if (/(kamar mandi|toilet)/i.test(qs)) return belum;
 if (/(ruang ganti|ganti baju|changing)/i.test(qs)) return belum;
 if (/(tempat duduk|penonton|tribun|seating)/i.test(qs)) return belum;
 if (/(indoor|outdoor|kondisi lapangan|lapangannya)/i.test(qs)) return belum;
 if (/(tempat tunggu|waiting area)/i.test(qs)) return belum;
 /* fasilitas umum venue ("fasilitas apa aja?") */
 return adaList + (qsId
 ? ' Fasilitas yang diberikan TOBA sendiri ke peserta: air minum dan dokumentasi foto/video. Facility lain (kamar mandi, ruang ganti, tempat duduk penonton) aku belum punya datanya - tanya admin TOBA ya biar akurat.'
 : ' Facilities TOBA provides to participants: drinking water and photo/video documentation. Other facilities (toilets, changing rooms, spectator seating) - I don\'t have that data, so best ask the admins.');
 }
 const isVenueFacility = qs => /venueFacility/i.test(qs);

 /* ---------- QUICK REPLY kontekstual (PROMPT 15: dinamis + anti-repeat) ----------
 ROOT CAUSE lama: satu daftar per konteks + chipOffset offset linear ->
 user selalu melihat 4 pertanyaan yang sama. Sekarang: bank pertanyaan
 per kategori (A-H), rotation = kelompok acak anti-repeat per sesi:
 - shuffle tiap render group; kelompok terakhir disimpan, tidak diulang
 persis; kelompok yg sudah dipakai diprioritaskan terakhir.
 - context-aware: topik percakapan tetap memprioritaskan kategori relevan
 namun tetap bervariasi antar interaksi.
 - TIDAK pakai timer: berganti hanya saat chat dibuka / user mengirim pesan
 / memilih chip, jadi tidak berkedip saat user membaca/mengetik. */
 let chipRound = 0;
 let lastChipSetKey = '';
 const usedChipSets = [];
  /* bridge: modul TOBI (tobiAssistant) memicu rotasi via window hook */
  window.__tobiRotateChips = () => { chipRound++; };
 function rotateChips(){ chipRound++; }
 /* shuffle Fisher-Yates pada copy array */
 function shuffleArr(arr){
 const a = arr.slice();
 for (let i = a.length - 1; i > 0; i--){
 const j = Math.floor(Math.random() * (i + 1));
 [a[i], a[j]] = [a[j], a[i]];
 }
 return a;
 }
 /* pick4: ambil 4 pertanyaan unik dari bank. Anti-repeat: kombinasi yang
  sama persis dengan kelompok sebelumnya di-shuffle ulang (maks 4x). */
 function pick4(sets){
 const n = sets.length;
 if (n <= 4) return sets.slice();
 let out = shuffleArr(sets).slice(0, 4);
 const key = out.join('\u0001');
 if (key === lastChipSetKey) {
 for (let t = 0; t < 4 && out.join('\u0001') === lastChipSetKey; t++) {
 out = shuffleArr(sets).slice(0, 4);
 }
 }
 lastChipSetKey = out.join('\u0001');
 usedChipSets.push(lastChipSetKey);
 if (usedChipSets.length > 8) usedChipSets.shift();
 return out;
 }
 function chips(){
 const id = isId();
 const last = ctx.topics[ctx.topics.length - 1] || '';
 let sets;
 if (ctx.topics.length === 0){
 sets = id? [
 'Tentang TOBA Community',
 'Jadwal latihan dan event',
 'Tentang Tobaladies',
 'Tentang Tobadeli',
 'Lokasi latihan',
 'Cara bergabung dengan TOBA'
 ] : [
 'About TOBA Community',
 'Schedule & events',
 'About Tobaladies',
 'About Tobadeli',
 'Practice location',
 'How to join TOBA'
 ];
 } else if (last.startsWith('sched')){
 sets = id? [
 'Cara gabung?',
 'Lokasinya di mana?',
 'Mau tahu kegiatan lainnya!',
 'Kalau masih pemula boleh?'
 ] : ['How to join?', 'Where do you play?', 'More activities!', 'Beginners okay?'];
 } else if (last === 'aboutToba'){
 sets = id? [
 'Kegiatan TOBA apa aja?',
 'Jadwal basket kapan?',
 'Cara gabung TOBA?',
 'Ada kegiatan untuk pemula?'
 ] : ['What activities?', 'When\'s game time?', 'How to join?', 'Beginners okay?'];
 } else if (last === 'partnership' || last === 'joinAsked' || last.startsWith('join')){
 sets = id? [
 'Form Kolaborasi',
 'Partnership',
 'Aku mau gabung komunitas!',
 'Info partnership lebih detail?'
 ] : ['Collaboration Form', 'Partnership', 'I want to join!', 'More on partnership?'];
 } else if (last === 'pricing' || last === 'join' || last === 'membership' || last === 'trial'){
 sets = id? [
 'Aku mau gabung!',
 'Jadwal ' + DELI + ' kapan?',
 'Jadwal ' + LADIES + ' kapan?',
 'Harus jadi member dulu?'
 ] : ['I want to join!', 'When does ' + DELI + ' play?', 'When does ' + LADIES + ' play?', 'Member required?'];
 } else if (last === 'alone' || last === 'beginner' || last === 'confidence' || last === 'notSure'){
 sets = id? [
 'Bisa datang sendiri nggak?',
 'Aku mau gabung!',
 'Jadwal ' + LADIES + ' kapan?',
 'Weekly Fun Game itu apa?'
 ] : ['Can I come alone?', 'I want to join!', 'When does ' + LADIES + ' play?', 'What\'s the Fun Game?'];
 } else if (last === 'gameAsk' || last === 'gameRound'){
 sets = id? [
 'Tebak-tebakan lagi!',
 'Pantun dong!',
 'Udah, ngobrol aja.',
 'Aku nyerah.'
 ] : ['Another one!', 'Give me a pantun!', 'Let\'s just chat.', 'I give up lol.'];
 } else if (last === 'makan'){
 sets = id? [
 'Udah dong, aku kenyang ',
 'Belum, laper nih!',
 'Btw, jadwal basket kapan?',
 'Cara gabung TOBA?'
 ] : ['Already eaten!', 'Not yet!', 'When\'s game time?', 'How to join?'];
 } else if (last === 'sad'){
 sets = id? [
 'Cerita dikit dong',
 'Mau pantun receh buat semangat!',
 'Mau tebak-tebakan garing?',
 'Btw, mau kenalan sama TOBA?'
 ] : ['Let me vent', 'Cheer me up!', 'Tell a joke', 'Tell me about TOBA'];
 } else {
 sets = id? [
 'Aku mau gabung!',
 'Ada kegiatan minggu ini?',
 'Mau ajak TOBA kolaborasi!',
 'Lokasi mainnya di mana?'
 ] : ['I want to join!', 'Any session this week?', 'Let\'s collaborate!', 'Where do you play?'];
 }
 /* PROMPT 15: bank pertanyaan per kategori (A-H) - sumber variasi.
  Semua pertanyaan DIPROSES lewat pipeline normal (send/persona/FAQ),
  tidak ada handler statis terpisah. Bilingual mengikuti bahasa situs. */
 const CHIP_BANK = id? {
  community: ['Apa itu TOBA Community?','Gimana cara gabung TOBA?','Apa bedanya Tobaladies dan Tobadeli?','Siapa saja yang boleh ikut komunitas ini?','Apa saja kegiatan TOBA?'],
  ladies: ['Jadwal main Tobaladies kapan?','Aku mau gabung Tobaladies, gimana caranya?','Tobaladies terbuka untuk pemula?','Kegiatan Tobaladies biasanya apa saja?'],
  deli: ['Tobadeli latihan kapan?','Cara gabung Tobadeli gimana?','Tobadeli terbuka untuk pemain baru?','Kegiatan Tobadeli apa saja?'],
  events: ['Ada event TOBA dalam waktu dekat?','Event berikutnya kapan?','Apa saja kegiatan TOBA minggu ini?','Gimana cara ikut event TOBA?'],
  location: ['Lokasi latihan TOBA di mana?','Bagaimana cara menuju Brickhouse The East?','Ada peta lokasi latihan?','Latihan Tobaladies dan Tobadeli di tempat yang sama?'],
  partnership: ['Bagaimana cara kerja sama dengan TOBA?','Saya ingin mengajak TOBA berkolaborasi.','Apa saja bentuk partnership TOBA?','Bagaimana menghubungi tim TOBA?'],
  gallery: ['Di mana saya bisa melihat foto kegiatan TOBA?','Ada dokumentasi pertandingan terbaru?','Bagaimana melihat foto Tobaladies?','Bagaimana melihat foto Tobadeli?'],
  merch: ['TOBA punya merchandise?','Bagaimana cara memesan merchandise?','Ada jersey TOBA?'],
  /* PROMPT 33: chip permainan - masuk pipeline pesan normal (intent
     gameAsk menangkap 'pantun'/'teka-teki'), bukan handler statis. */
  games: ['Pantun yuk!','Main teka-teki!']
 } : {
  community: ['What is TOBA Community?','How can I join TOBA?','What\'s the difference between Tobaladies and Tobadeli?','Who can join this community?','What activities does TOBA have?'],
  ladies: ['When does Tobaladies play?','How can I join Tobaladies?','Is Tobaladies open for beginners?','What does Tobaladies usually do?'],
  deli: ['When does Tobadeli train?','How do I join Tobadeli?','Is Tobadeli open for new players?','What does Tobadeli do?'],
  events: ['Any upcoming TOBA events?','When is the next event?','What\'s on this week?','How do I join a TOBA event?'],
  location: ['Where does TOBA practice?','How do I get to Brickhouse The East?','Is there a location map?','Do Tobaladies and Tobadeli train at the same place?'],
  partnership: ['How can I partner with TOBA?','I\'d like to collaborate with TOBA.','What kinds of partnership does TOBA offer?','How do I contact the TOBA team?'],
  gallery: ['Where can I see TOBA activity photos?','Any recent match photos?','How can I see Tobaladies photos?','How can I see Tobadeli photos?'],
  merch: ['Does TOBA have merchandise?','How do I order merchandise?','Is there a TOBA jersey?'],
  games: ['Give me a pantun!','Let\'s play a riddle!']
 };
 /* context-aware: kategori prioritas dari topik percakapan + rotasi.
  Prioritas = kategori relevan (1-2 kategori) + sampel acak lain agar
  tetap bervariasi tapi tetap nyambung dengan konteks. */
 const CONTEXT_OF = {
  sched: ['events','ladies','deli'],
  aboutToba: ['community','events','gallery'],
  partnership: ['partnership'],
  joinAsked: ['community','ladies','deli'],
  join: ['community','ladies','deli'],
  pricing: ['community','events'],
  membership: ['community'],
  trial: ['community'],
  alone: ['community'],
  beginner: ['ladies','deli'],
  confidence: ['community'],
  notSure: ['community'],
  gallery: ['gallery'],
  galleryAsk: ['gallery'],
  merch: ['merch'],
  merchAsk: ['merch'],
  event: ['events'],
  eventInfo: ['events'],
  eventTobaladies: ['ladies','events'],
  eventTobadeli: ['deli','events'],
  schedTobaladies: ['ladies','events'],
  schedTobadeli: ['deli','events'],
  locationTobaladies: ['ladies','location'],
  locationTobadeli: ['deli','location'],
  location: ['location','events'],
  activities: ['events','community'],
  funGame: ['events','community'],
  gameRound: ['community','games'],
  gameAsk: ['community','games']
 };
 const ctxKey = Object.keys(CONTEXT_OF).find(k => last.startsWith(k) || last === k);
 /* PROMPT 4 FIX: konteks KOMUNITAS AKTIF menentukan chips. Setelah
     pertanyaan Tobadeli, chips wajib Tobadeli (bukan Tobaladies acak).
     Komunitas dilacak lewat pesan terakhir, jadi konteks tidak tertukar. */
 const activeCommu = (function(){
 const recent = (ctx.topics.slice(-4).join(' ') + ' + ' + String(ctx.lastBotAnswer || '').toLowerCase());
 const inMsg = /tobadeli\b|deli(?!cious)/i.test(ctx.lastUserMsg || '') ? 'deli'
 : /tobaladies\b|ladies/i.test(ctx.lastUserMsg || '') ? 'ladies' : null;
 if (inMsg) return inMsg;
 if (/joinDeli|schedDeli|locationTobadeli|aboutTobadeli/.test(recent)) return 'deli';
 if (/joinLadies|schedLadies|locationTobaladies|aboutTobaladies/.test(recent)) return 'ladies';
 return null;
 })();
 let prio = ctxKey? CONTEXT_OF[ctxKey] : [];
 if (activeCommu === 'deli') prio = ['deli'].concat(prio.filter(k => k!== 'ladies' && k!== 'deli'));
 else if (activeCommu === 'ladies') prio = ['ladies'].concat(prio.filter(k => k!== 'ladies' && k!== 'deli'));
 /* gabungkan: kategori prioritas (di-shuffle) + sampel kategori lain
  (di-shuffle), jadi setiap interaksi menghasilkan kombinasi berbeda
  tapi tetap menyertakan pertanyaan yang relevan dgn konteks. */
 const prioPool = shuffleArr(prio.flatMap(k => CHIP_BANK[k] || []));
 const otherKeys = Object.keys(CHIP_BANK).filter(k =>!prio.includes(k));
 const otherPool = shuffleArr(otherKeys.flatMap(k => CHIP_BANK[k] || []));
 const bank = shuffleArr(prioPool.concat(otherPool));
 /* Task 8 + D + PROMPT 15: hanya 4 chip yang tampil, rotasi anti-repeat */
 const shown = pick4(bank);
 /* PROMPT 16 FIX: chip partnership TIDAK lagi memaksa navigasi halaman -
 semua chip lewat pipeline pesan normal, sehingga jawaban partnership
 informatif + CTA LIHAT PARTNERSHIP muncul konsisten. */
 return shown.map(q => ({
 q,
 act: /Tebak emoji/i.test(q)? 'emoji' : null,
 link: null
 }));
 }

 /* ---------- greeting interaktif + chips greeting ---------- */
 function welcome(addMsg){
 /* MASTER PROMPT: tanpa sapaan otomatis / tanya nama.
 Chat kosong -> langsung rekomendasi (chips), bukan pesan AI. */
 ctx.askedName = false;
 return;
 /* Aksi pending dari greeting peek-a-boo (misal "Tebak emoji yuk!")
 diproses setelah welcome, supaya game langsung mulai. */
 try {
 const act = sessionStorage.getItem('tobi.greetAction');
 if (act){
 sessionStorage.removeItem('tobi.greetAction');
 if (/emoji/i.test(act)){
 setTimeout(() => addMsg(startGame('emoji'), 'bot'), 400);
 ctx.askedName = false;
 }
 }
 } catch(_){}
 }

 /* ---------- FUN MODE state ----------
 game = null | { type:'emoji'|'riddle', item, tries, revealed, id }
 lastGame: ronde terakhir yang sudah selesai (dijawab benar/nyerah) -
 dipakai agar "lagi/lagi dong/lagiiii" SETELAH ronde selesai tetap
 diterjemahkan sebagai RONDE BARU, bukan obrolan santai (root cause
 CASE A: game di-null-kan setelah jawaban benar sehingga "lagiii"
 hilang konteksnya dan jatuh ke fallback santai). */
 let game = null;
 let lastGame = null; /* {type,id} ronde terakhir - aktivitas belum ditutup */
 function startGame(kind, inId){
 const gid = (inId === undefined)? isId() : !!inId;
 const bank = kind === 'emoji'? A.emojiGames : (gid? A.riddleGames : A.riddleGamesEN);
 let s;
 const lastItem = game? game.item : null;
 do { s = Math.floor(Math.random() * bank.length); } while (bank.length > 1 && lastItem && bank[s] === lastItem);
 game = { type: kind, item: bank[s], tries: 0, revealed: false, id: gid };
 lastGame = { type: kind, id: gid }; /* aktivitas berjalan */
 ctx.topics.push('gameRound');
 if (ctx.topics.length > 8) ctx.topics.shift();
 ctx.lastGameItem = game.item;
 return kind === 'emoji'
? 'Okeee! Coba tebak ini dong \n' + game.item.emojis
 : game.item.q + ' ';
 }
 /* FIX CASE A: "lagi/lagi dong/lagiiii/hahaha lagi" SETELAH ronde selesai
   (game sudah null) tetap berarti RONDE BARU dari permainan yang sama -
   bukan obrolan santai. Diproses lebih dulu di tobiPersonaHandle via
   wantsGameContinue(). Juga dipakai saat ronde masih aktif (di bawah). */
 function wantsGameContinue(raw){
   /* FIX: normalize() membungkus dengan spasi - anchor ^...$ harus
      toleran spasi, kalau tidak "Lagi dong"/"Another one?" tidak
      pernah cocok dan follow-up game jatuh ke fallback. */
   return /^(ulang|lagi+|lagi dong|lagiii+|lagii|hahahah? lagi|haha lagi|wkwk lagi|tebak lagi|main lagi|ronde lagi|one more|again|another one|next one|one more please|lanjut|satu lagi|ada lagi|boleh lagi|gas lagi|sekali lagi|ayo lagi)[\s!.?]*$/i.test(normalize(raw).trim());
 }
 function handleGameAnswer(raw){
 if (!game) return null;
 const gid = game.id;
 const q = normalize(raw).toLowerCase();
 /* variasi cara membuka jawaban - tidak selalu "Jawabannya:..." */
 const reveal = a => pick('rv', [
 'Ternyata jawabannya ' + a + '.',
 'Okeee, aku spill jawabannya yaa: ' + a + '!',
 'Jadiii, jawabannya adalah ' + a + ' ',
 'Plot twist! Ternyata ' + a + ' ',
 'Yahh, jawabannya ' + a + ' ',
 'Nah, akhirnya misterinya terbongkar juga: ' + a + ' '
 ]);
 /* variasi penutup game - CTA TOBA hanya 1 dari 5 pilihan */
 const ending = () => pick('end', [
 'HAHAHA, tepat sasaran! Ini baru pemanasan seru ',
 'Baiklah, sesi tebak-tebakan hari ini resmi ditutup.',
 'Masih berani ambil satu ronde lagi atau cukup sampai di sini? ',
 'Ngomong-ngomong, kamu memang suka tebak-tebakan begini atau lagi gabut aja? ',
 'Kalau tebak-tebakan aja sudah seru, kebayang nggak kalau main basket bareng? '
 ]);
 /* PROMPT: akhir game TIDAK menutup aktivitas - tawarkan ronde lagi. */
 const endOpen = () => pick('end2', gid? [
 'Mau lanjut ke teka-teki berikutnya? ',
 'Mau satu ronde lagi? ',
 'Seri nih, lanjut ronde berikutnya yuk? '
 ] : [
 'Want to go for another round? ',
 'One more riddle? ',
 'Should we do the next one? '
 ]);
 /* PROMPT 1: ekspresi NYERAH yang lebih lengkap - harus membuka jawaban
    riddle AKTIF, bukan fallback tidak nyambung. Ditambah variasi slang
    "ga tau/gatau/nggak tau/nyerah/aku menyerah/dunno/give up". */
  if (/^(nyerah|nyerah deh|aku nyerah|aku menyerah|menyerah|menyerah deh|susah deh|ga tau|ga tau ah|gatau|nggak tahu|nggak tau|gak tahu|gak tau|tidak tahu|tidak tau|tidak tahu ah|no idea|dunno|skip|aku menyerah|i don'?t know|i give up|give up|idk|menyerah ahh|ga tau dong|tidak tau dong)[\s!.]*/i.test(q)){
 const a = game.item.answers[0];
 game = null;
 return (gid? pick('giveup', A.gameGiveUp) : pick('giveupe', ['Okay, here you go - no red marks! ', 'Fine, I\'ll spill it. What matters is the fun! '])) + '\n' + (gid? reveal(a) : 'The answer is ' + a + '.') + '\n' + endOpen();
 }
 if (/^(hint|petunjuk|kasih petunjuk|beri petunjuk|bocorin|clue dong|kasih clue|give me a hint|what's the clue|whats the clue|clue)/i.test(q)){
 return gid? ('Petunjuknya: ' + game.item.hint) : ('Hint: ' + game.item.hint);
 }
 if (/^(jawaban|apa jawabannya|jawabannya apa|apa jawaban|what's the answer|whats the answer|the answer|reveal|reveal the answer)/i.test(q)){
 const a0 = game.item.answers[0];
 game = null;
 return (gid? reveal(a0) : 'The answer is ' + a0 + '.') + '\n' + endOpen();
 }
 if (/^(udah ah|capek mikir|stop|udahan|cukup|stop dulu|udah dulu|nggak jadi|ga jadi|enggak dulu|udahan dulu|nanti lagi|sudah ya)/i.test(q)){
 const a = game.item.answers[0];
 game = null;
 lastGame = null; /* user eksplisit menutup aktivitas */
 return pick('stop', [
 ', kita ambil istirahat sebentar yaa. Boleh, kita ngobrol biasa aja.',
 'Okeee, kita pensiun dulu dari dunia tebak-tebakan.',
 'Baiklah, kita rehat dulu Jawabannya ' + a + ' ternyata.',
 'Siapp, sekarang bebas mau ngobrolin apa '
 ]);
 }
 /* FIX "hahaha lagi"/"lagiii" saat ronde game: = minta ronde berikutnya,
    bukan obrolan santai. Ditangkap SEBELUM blok reaksi tawa. */
 /* BUG FIX "hahahah lagi" saat ronde AKTIF: variabel bank tidak ada di
     blok ini (referensi lama melempar ReferenceError yang mematikan engine
     dan jawaban berubah jadi hiccup/fallback). Gunakan gbank yang benar. */
 if (/^(ulang|lagi|lagi dong|lagiii+|hahahah? lagi|haha lagi|tebak lagi|main lagi|one more|again|another one|next one|lanjut|satu lagi|ada lagi|boleh lagi|gas lagi|sekali lagi)/i.test(q)){
 const kind = game.type;
 const gbank = kind === 'emoji'? A.emojiGames : (gid? A.riddleGames : A.riddleGamesEN);
 let s;
 do { s = Math.floor(Math.random() * gbank.length); } while (gbank.length > 1 && gbank[s] === game.item);
 game = { type: kind, item: gbank[s], tries: 0, revealed: false, id: gid };
 lastGame = { type: kind, id: gid };
 ctx.topics.push('gameRound');
 if (ctx.topics.length > 8) ctx.topics.shift();
 return (gid
 ? (kind === 'emoji'? 'SIAP! Kali ini aku kasih yang sedikit menjebak \n' + game.item.emojis : 'Wkwk, masih semangat! Oke, kita lanjut ronde berikutnya. ' + game.item.q + ' ')
 : (kind === 'emoji'? 'Alright! A trickier one this time \n' + game.item.emojis : 'Haha, still going! Next round: ' + game.item.q + ' '));
 }
 game.tries++;
 const item = game.item;
 const correct = item.answers.some(a => q.includes(a));
 const near = game.type === 'emoji'
? /ngantuk|laper|mager|galau|basket|buaya|tidur|makan|scroll/.test(q)
 : /bola|ring|rebound|masa lalu|tanggal tua|ikan/.test(q);
 if (correct){
 lastGame = { type: game.type, id: gid }; /* aktivitas TETAP terbuka */
 game = null;
 return (gid? pick('gc', A.gameCorrect) : pick('gce', ['BETULLL! 100 points from TOBI. ', 'Nailed it! ', 'Yes, that\'s the one! '])) + '\n' + endOpen();
 }
 if (near){
 if (game.tries >= 2){
 const a = item.answers[0];
 game = null;
 return (gid? 'Deket banget! ' : 'So close! ') + (gid? reveal(a) : 'The answer is ' + a + '.') + '\n' + endOpen();
 }
 return pick('nr', [
 'Hampirrr! Dikit lagi koneksinya nyambung ' + item.hint,
 'Waduhh, tinggal satu langkah lagi! ' + item.hint,
 'Dikit lagi ketemu jawabannya! ' + item.hint,
 ', clue-nya hampir berhasil kamu pecahkan. ' + item.hint,
 'Yahh, belum berjodoh sama jawabannya kali ini. ' + item.hint
 ]);
 }
 if (game.tries >= 2){
 const a = item.answers[0];
 game = null;
 return (gid? pick('gl', [
 'Oke, kesempatan terakhir udah habis. ' + reveal(a),
 'ternyata jebakannya berhasil. ' + reveal(a),
 'HAHAHA, kali ini aku menang satu poin! ' + reveal(a)
 ]) : pick('gle', [
 'Last chance used up. The answer is ' + a + '.',
 'HAHAHA, that one goes to me! The answer is ' + a + '.'
 ])) + '\n' + endOpen();
 }
 if (/mantan|gebetan|dosen|gaji|politik|pacar/i.test(q)) return pick('ga', A.gameAbsurd);
 return gid? pick('gw', [
 'Waduhh, tinggal satu langkah lagi! Coba sekali lagi.',
 'HAHAHA, jawabannya masih muter sedikit. Gas lagi!',
 'dikit lagi! Mau petunjuk?',
 'Yahh, belum tepat nih. Mau petunjuk?',
 'Hampir tepat! Coba sekali lagi '
 ]) : pick('gwe', [
 'Not quite - one more try!',
 'Haha, you\'re circling it. Go again!',
 'Close-ish! Want a hint?',
 'Not it yet. Want a hint?',
 'Almost! Try once more '
 ]);
 }
 /* perintah game yang jatuh ke persona meski ronde belum aktif */
 function wantsGame(raw){
 /* BREAKING berpasangan: "pantun ada?" - kata kreatif menang atas
    pertanyaan "ada", "teka-teki" menang atas "ada", begitu pula
    "riddle"/"poem". Dicek SEBELUM blok generic lain di pipeline.
    FIX CASE B: "ada pantun" / "mau pantun ada?" / typo "pntun" /
    "teka teki" / "tebak tebakan" -> kata kreatif dikenali walau
    dibalik urutannya atau tanpa tanda baca. */
 const CREATIVE_TEST = /(pantun|pntun|poem|puisi|rhyme|teka[- ]?teki|teka teki|tebak[- ]?tebakan|tebak tebakan|riddle|guessing game|quiz)/i;
 const nq = normalize(raw);
 /* PROMPT 33: kata "pantun"/"teka-teki"/"riddle" HARUS dikenali apa pun
    struktur kalimatnya ("Pantun yuk!", "Main teka-teki!", "Give me a
    pantun!") - tanpa ini chip permainan jatuh ke fallback. */
 return CREATIVE_TEST.test(nq) || CREATIVE_TEST.test(raw);
 }

 /* ---------- deteksi nama ---------- */
 const extractName = (function(){
 const BANNED_MSG = /(\?|\b(kapan|dimana|di mana|berapa|gimana|apa|yang mana|mau gabung|mau daftar|mau ikut|cara gabung|cara daftar|info fun|info partnership|info game|jadwal|lokasi|biaya|tebak|pantun|quiz|kenalan|when|where|how|what|tell me|let's play|emoji guessing|i want to|get to know|fun game info|partnership info)\b)/i;
 return function extractName(msg){
 const q = normalize(msg);
 /* jangan ekstrak nama dari pesan formal/slang yang jelas bukan perkenalan
 FIX: regex lama punya alternasi kosong "||" (mengenai kegiatan||haha)
 yang match SEMUA string, jadi extractName selalu null & jawaban nama
 tidak pernah terkenali. Alternasi kosong dihapus. */
 if (/informasi mengenai|bertanya mengenai|mengenai kegiatan|haha|lucu|parah/i.test(q)) return null;
 if (BANNED_MSG.test(q) &&!/(namaku|nama saya|panggil aku|panggil saya|call me)/i.test(q)) return null;
 let m = q.match(/(?:namaku|nama saya|nama aku|saya dipanggil|aku dipanggil|panggil aku|panggil saya|call me|\baku\s+|\bsaya\s+)([a-z\u00C0-\u024F][\w\u00C0-\u024F'-]{1,20})/i);
 if (!m){
 /* pesan pendek saat menunggu nama ? kata terakhir dianggap nama.
 FIX: minimal 2 huruf supaya "em" tetap terkenali tapi bukan satu huruf acak. */
 if (ctx.askedName && msg.split(/\s+/).length <= 2 &&!/^(kapan|dimana|di mana|berapa|gimana|apa|yang mana|when|where|how|what)$/i.test(msg.trim())){
 const w = msg.replace(/[^\w\u00C0-\u024F'-]/g, ' ').trim().split(/\s+/).filter(Boolean);
 if (w.length &&!/^(tidak|nggak|enggak|gak|gapapa|gpp|skip|rahasia|nanti|males|ga\s?mau|nggak usah|ahh?|ah|deh|dong|kok|aja|banget|dulu|yaudah|okee?|sip|wkwk+|haha+|gas|kuy|sabi|iseng|laper|mager|gabut|capek|sedih|galau|udah|belum|sudah|kenyang|lapar|anjir|buset|gokil|kocak|ngakak|yaelah|tv|nonton|ohh?|oh|oalah|ooo|paham|ngerti|serius|masa|bener|betul|keren|wow|wah|asik|asyik|seru|mantap|siap|oke|ok|yes|no|nice|lol|info|infoh|boleh|gaskeun|(partnership|fun|game|member|toba|tobaladies|tobadeli|basket|petunjuk|jawaban|nyerah|hint|clue|answer))$/i.test(w[w.length-1])){
 const last = w[w.length - 1];
 return last.charAt(0).toUpperCase() + last.slice(1);
 }
 }
 return null;
 }
 const bad = ['belum','mau','cari','pengen','ingin','pernah','tidak','juga','baru','lagi','suka','bisa','males','butuh','gabut','capek','nggak','gak','tidak','skip','gpp','gapapa','petunjuk','jawaban','nyerah','hint','clue','answer'];
 if (bad.includes(m[1].toLowerCase())) return null;
 return m[1].charAt(0).toUpperCase() + m[1].slice(1);
 };
 })();
 function isNameDecline(msg){
 const q = normalize(msg);
 if (q.split(/\s+/).length > 4) return false;
 return /^(tidak|nggak|gapapa|gpp|nggak usah|skip|rahasia|nanti deh|nggak mau|lanjut aja|gapapa kok)/i.test(q);
 }
 function isConfirmShort(q){
 return /^(iya|iyah|yeah|yes|yoi|betul|bener|benar|ohh|ohh?|oh ya|ohh ya|oalah|gitu ya|oke deh|sip)[\s!.?]*$/.test(q)
 || /^(ohh [a-z]+|oh [a-z]+)[\s!.?]*$/i.test(q) /* "ohh sabtu ya", "oh minggu" */
 || /^(iyaa|ohh iya|oh iya|ya betul|betul banget)[\s!.?]*$/.test(q);
 }

 /* ADAPTIVE PERSONA helper: unwrap varian formal jika tone formal */
 function pickF(cat, arr){
 const out = pick(cat, arr);
 if (out && typeof out === 'object' && out._formal) return pick(cat + 'F', out._formal);
 return out;
 }

 /* ---------- quick topic answer: dipakai saat game dijeda - jawab
 langsung topik jadwal/lokasi/biaya/join dari keyword pesan ---------- */
 function quickTopicAnswer(raw0){
 const q = normalize(raw0);
 /* PROMPT 5: pertanyaan FOTO/DOKUMENTASI dijawab Gallery dulu, bukan lokasi venue.
    Pengecekan foto/galeri harus SEBELUM 'di mana/where' generic di bawah. */
 if (/foto|dokumentasi|galeri|gallery|photos?/i.test(q)){
 ctx.topics.push('galleryAsk');
 window.tobiPersona.lastIntent = 'galleryAsk';
 return id0()? pickF('gal2', A.gallery) : pick('gal2e', A.galleryEN);
 }
 if (/jadwal|kapan|when/i.test(q)){
 if (/tobaladies|cewek|ladies/i.test(q)){ ctx.lastSchedule = 'ladies'; return id0()? pickF('sL', A.schedLadies) : pick('sLe', A_EN.schedLadies); }
 if (/tobadeli|cowok|deli/i.test(q)){ ctx.lastSchedule = 'deli'; return id0()? pickF('sD', A.schedDeli) : pick('sDe', A_EN.schedDeli); }
 return pickF('sW', id0()? A.schedThisWeek : [A_EN.schedDeli[0] + ' ' + A_EN.schedLadies[0]]);
 }
 if (/dimana|di ?mana|lokasi|where|maps|menuju|arah|petunjuk|get to|directions|brickhouse|venue|alamat/i.test(q)){
 /* FIX: jawab dengan venue + link Maps - bukan hanya template location */
 return (id0()? pickF('loc', A.location) : pick('locE', A_EN.location)) + '\n' + (id0()? A.MAPS_URL : A_EN.MAPS_URL);
 }
 if (/biaya|berapa|how much/i.test(q)){ const fa = faq(FAQ_MAP.pricing); return fa? faqPrefix(id0()) + fa : (id0()? pickF('prc', A.pricing) : pick('prce', A_EN.pricing)); }
 if (/gabung|daftar|join|member/i.test(q)){ window.tobiPersona.lastIntent = 'join'; return id0()? pickF('jn', A.join) : pick('jnE', A_EN.join); }
 if (/partnership|kolaborasi/i.test(q)) return id0()? pickF('pt', A.partnershipInfo) : pick('pte', A.partnershipInfoEN);
 /* FALLTHROUGH FIX: merchandise / gallery / event-agenda harus terjawab
    juga lewat jalur ini (persona switch tidak selalu tercapai bila intent
    lain menang lebih dulu). Bank jawaban yang sama dipakai - tidak ada
    duplikasi konten. */
 if (/merch|jersey|kaos|tote|hoodie|produk/i.test(q)) return id0()? pick('mch2', A.merch) : pick('mch2e', A.merchEN);
 if (/foto|dokumentasi|galeri|gallery|photos?/i.test(q)){
  ctx.topics.push('galleryAsk');
  window.tobiPersona.lastIntent = 'galleryAsk';
  return id0()? pick('gal2', A.gallery) : pick('gal2e', A.galleryEN);
 }
 if (/event|kegiatan|agenda|turnamen|tournament|main kapan|jadwal main/i.test(q)){
  ctx.topics.push('eventInfo');
  window.tobiPersona.lastIntent = null;
  return id0()? pick('evi2', A.eventInfo) : pick('evi2e', A_EN.eventInfoEN3);
 }
 return null;
 }
 /* faqPrefix dideklarasikan di akhir IIFE dengan `function` - hoisted,
 jadi seluruh kode di atasnya sudah bisa memanggilnya. */
 const id0 = () => document.documentElement.lang!== 'en';

 /* ---------- handler utama ---------- */
 /* ---------- API publik persona ----------
 startGame(kind): dipakai chip "Tebak emoji yuk!" supaya game langsung
 dimulai (bukan sekadar mengirim teks biasa). */
 /* CORRECTION: wrapper handle - simpan jawaban terakhir di ctx.lastBotAnswer
 supaya pertanyaan "maksudnya?" bisa merujuk jawaban TOBI sebelumnya. */
 window.tobiPersona = {
 startGame(kind){ return startGame(kind === 'emoji'? 'emoji' : 'riddle'); },
 handle(msg){
 const raw0 = (msg || '').trim();
 if (!raw0) return null;
 let handled = (() => { try { const r = tobiPersonaHandle(raw0); if (r && r.slice) { try { window.__handledLog = (window.__handledLog||[]).concat([String(r).slice(0,40)]); } catch(_){} } return r; } catch (e) { try { window.__tobiErr = 'L' + e.lineNumber + ': ' + e.message; } catch(_){} console.error('[TOBI persona]', e); return null; } })();
 if (handled === undefined){ console.error('[TOBI] persona handle returned undefined for:', raw0); return null; }
 /* simpan jawaban bermakna saja - acknowledgements/filler tidak dihitung,
 supaya "maksudnya?" selalu merujuk jawaban informasi terakhir. */
 const ACK_TEXT = /^(siap!|oke, sip!|got it|alright|sama-sama|anytime|wihh|haha|hehe|you're welcome|you\'re welcome|sam a)/i;
 if (handled && !ACK_TEXT.test(handled.trim()) && handled.trim().split(/\s+/).length > 4){
 ctx.lastBotAnswer = String(handled);
 try { window.__tobiPersonaCtx = window.__tobiPersonaCtx || {}; window.__tobiPersonaCtx.lastBotAnswer = handled; } catch(_){}
 }
 return handled;
 },
 chips,
 welcome
 };
 /* tobiPersonaHandle: badan asli handle() dipindah ke fungsi ini, supaya
 bisa dibungkus wrapper yang menyimpan ctx.lastBotAnswer. */
 function tobiPersonaHandle(raw0){
 try { window.__personaHandleLog = window.__personaHandleLog || []; window.__personaHandleLog.push(String(raw0).slice(0, 50)); } catch(_){}
 /* PROMPT 4: simpan pesan user terakhir utk konteks komunitas aktif chips */
 ctx.lastUserMsg = String(raw0);
 /* PROMPT 21: LANGUAGE SWITCH - permintaan eksplisit ganti bahasa percakapan.
 Diproses PALING AWAL, sebelum intent apa pun. */
 const langSwitchEN = /(can you (do|speak|use|talk|switch to)( english)?|please use english|switch to english|let'?s (speak|talk|chat) in english|in english( please)?|speak english)/i;
 const langSwitchID = /(pakai bahasa indonesia|bahasa indonesia( dong| ya| saja)?|ganti ke (bahasa )?indonesia|gunakan bahasa indonesia|pake bahasa indonesia)/i;
 if (langSwitchEN.test(raw0)){
 ctx.convLang = 'en';
 return 'Of course! I can speak English. Feel free to ask me anything about TOBA Community.';
 }
 if (langSwitchID.test(raw0)){
 ctx.convLang = 'id';
 return 'Bisa dong! Kita lanjut pakai Bahasa Indonesia, ya. Mau tahu apa tentang TOBA?';
 }
 /* PROMPT 19: deteksi COMPARISON + multi-community + venue-question -
   diproses SEBELUM intent matcher biasa supaya pertanyaan yang menyebut
   KEDUA komunitas dijawab dengan perbandingan, bukan nav satu halaman. */
 /* RECOVERY TOBI FIX: outer scope punya variabel cmp (let) yang perlu
 di-reassign untuk pertanyaan PERTANYAAN UTAMA (ABOUT/SCHEDULE/etc).
 Restrukturisasi: gunakan variabel outer cmp yang sama, hanya
 di-initialize sekali di sini (let), bukan const duplikat. */
 let cmp = normalize(raw0);
 const hasLadies = /tobaladies|ladies|cewek|perempuan|women/i.test(cmp);
 const hasDeli = /tobadeli|deli(?!li)|cowok|laki|pria|men(?!u)/i.test(cmp);
 const bothMentioned = hasLadies && hasDeli;
 const bothRef = /(kedua( komunitas|nya| tim)?|dua-duanya|duadua|both( communities| teams| of them)?|keduanya)/i.test(cmp);
 const isCompareAsk = /(bedanya|beda apa|perbedaan|difference between|what('s| is) the difference)/i.test(cmp);
 const isVenueAsk = /(tempat yang sama|venue yang sama|di tempat yang sama|lokasi.*sama|same (place|location|venue)|practice at the same)/i.test(cmp);
 const isSchedCompare = /(jadwal.*(sama|beda)|schedule.*(same|different)|jadwal latihan kedua)/i.test(cmp);
 const isActivityCompare = /(kegiatan.*(kedua|dua-duanya|tobaladies.*tobadeli)|kedua komunitas.*kegiatan)/i.test(cmp);
 /* venue-compare: pertanyaan venue/lokasi yang menyebut keduanya */
 const cmpLangId = langId(raw0);
 if ((bothMentioned || bothRef) && (isVenueAsk || /(latihan|main|practice|play)/i.test(cmp)) && isVenueAsk){
 ctx.topics.push('venueCompare');
 const venueDataOk = true; /* venue rutin terkonfirmasi: Brickhouse The East */
 return cmpLangId? pickF('vcs', A.venueCompareSame) : pick('vcsE', A_EN.venueCompareSame);
 }
 /* perbandingan jadwal kedua komunitas */
 if ((bothMentioned || bothRef) && isSchedCompare){
 ctx.topics.push('schedCompare');
 ctx.lastSchedule = null;
 return cmpLangId? pickF('scm', A.schedCompare) : pick('scmE', A_EN.schedCompare);
 }
 /* perbandingan kegiatan kedua komunitas */
 if ((bothMentioned || bothRef) && (isActivityCompare || /(kegiatan)/i.test(cmp) && /(apa saja|apa aja|what)/i.test(cmp))){
 ctx.topics.push('activitiesCompare');
 return cmpLangId? pickF('acm', A.activitiesCompare) : pick('acmE', A_EN.activitiesCompare);
 }
 /* perbedaan komunitas (bedanya apa) - informatif, bukan nav satu halaman */
 /* PROMPT 5: 'Apa itu Tobadeli?' (satu komunitas, bukan perbandingan) -
     tentang komunitas itu, prompt 'terbuka untuk/pemula' sudah ditangani eligibility di bawah. */
 const isOneCommunity = hasDeli !== hasLadies;
 if (hasLadies !== hasDeli && /^(apa (itu|sih)|tentang|ceritain|ceritakan|what('s| is)|tell me about)\b/i.test(cmp) && /(toba ?lad|ladi|toba ?del|deli)/i.test(cmp)){
 ctx.topics.push(isOneCommunity && hasDeli? 'aboutTobadeli' : 'aboutTobaladies');
 return cmpLangId
 ? (hasDeli? DELI + ' itu tim basket laki-laki di TOBA Community. Latihan rutin tiap ' + HARI_DELI + ' malam (' + JAM_DELI + ') di Brickhouse The East, Duren Sawit, plus Weekly Fun Game bareng dan event komunitas. Mau tau jadwal atau cara gabungnya?'
 : LADIES + ' itu tim basket perempuan di TOBA Community. Latihan rutin tiap ' + HARI_LADIES + ' sore (' + JAM_LADIES + ') di Brickhouse The East, Duren Sawit, plus Weekly Fun Game bareng dan event komunitas. Mau tau jadwal atau cara gabungnya?')
 : (hasDeli? DELI + ' is the men\'s team at TOBA Community. Regular training every ' + HARI_DELI + ' night (' + JAM_DELI + ') at Brickhouse The East, Duren Sawit, plus Weekly Fun Game and community events. Want the schedule or how to join?'
 : LADIES + ' is the women\'s team at TOBA Community. Regular training every ' + HARI_LADIES + ' evening (' + JAM_LADIES + ') at Brickhouse The East, Duren Sawit, plus Weekly Fun Game and community events. Want the schedule or how to join?');
 }
 if (bothMentioned && (isCompareAsk || /(apa (itu|sih) (tobaladies|tobadeli))/i.test(cmp))){
 ctx.topics.push('difference');
 window.tobiPersona.lastIntent = 'difference';
 return cmpLangId? pickF('dff', A.difference) : pick('dffE', A_EN.difference || [LADIES + ' is the women\'s community (training on ' + HARI_LADIES + ' at ' + JAM_LADIES + '), ' + DELI + ' the men\'s (' + HARI_DELI + ' at ' + JAM_DELI + '). Both part of TOBA Community, each with its own activities.']);
 }
 /* PROMPT 19: EVENT SCHEDULE - "event berikutnya kapan?" WAJIB dijawab
 dengan agenda aktual, BUKAN diarahkan ke respons membership/obrolan. */
 /* PROMPT 4: pertanyaan ELIGIBILITY (terbuka untuk/pemain baru/pemula boleh) tidak boleh ditelan blok jadwal. */
 const isEligAsk = /(terbuka (untuk|buat|to)|open (to|for)|pemain baru|pemula boleh|boleh (gabung|ikut|masuk)|belum jago|boleh ikut|who can join|siapa saja yang boleh|can (beginners|new players)|harus (punya )?pengalaman)/i.test(cmp);
 const isEventScheduleAsk = !isEligAsk && /(event|kegiatan|agenda|\bmain\b|pertandingan|game|sesi|session)/i.test(cmp)
 && /(berikutnya|next|selanjutnya|minggu ini|this week|week ini|weekend|waktu dekat|dekat|upcoming|kapan|when|jadwal|schedule|apa saja|what)/i.test(cmp)
 && !/(daftar|register|gabung|join|ikut|mendaftar)/i.test(cmp)
 /* FIX: "Apa saja kegiatan TOBA?" / "Kegiatan Tobaladies biasanya apa saja?"
    adalah pertanyaan KEGIATAN (activities), bukan event-agenda/jadwal.
    Tanpa guard ini ia ditelan blok ini dan dijawab jadwal/agenda. */
 && !(/kegiatan|aktivitas|activities/i.test(cmp) && !/(kapan|jadwal|schedule|berikutnya|next|upcoming|minggu ini|this week|weekend)/i.test(cmp));
 if (isEventScheduleAsk){
 ctx.topics.push('eventInfo');
 if (/tobaladies|ladies|cewek|perempuan/i.test(cmp) && !/tobadeli|deli|cowok|laki/i.test(cmp)){
 ctx.lastSchedule = 'ladies'; ctx.topics.push('schedLadies');
 return cmpLangId? pickF('sL', A.schedLadies) : pick('sLe', A_EN.schedLadies);
 }
 if (/tobadeli|deli|cowok|laki/i.test(cmp) && !/tobaladies|ladies|cewek|perempuan/i.test(cmp)){
 ctx.lastSchedule = 'deli'; ctx.topics.push('schedDeli');
 return cmpLangId? pickF('sD', A.schedDeli) : pick('sDe', A_EN.schedDeli);
 }
 ctx.lastSchedule = null;
 return cmpLangId? pick('evi', A.eventInfo) : pick('eviE', A_EN.eventInfoEN3);
 }
 /* PROMPT 21: LOCATION dengan nama venue eksplisit (Brickhouse The East)
 - jawab venue + alamat + Maps, bukan nav halaman Events. */
 if (/brickhouse/i.test(cmp)){
 ctx.topics.push('location');
 ctx.locationAsked = true;
 const addr = 'Alamat lengkap: Jl. Radin Inten II, Duren Sawit, Kota Jakarta Timur 13440.';
 return (cmpLangId? ('Venue kegiatan TOBA:\n\n**Brickhouse The East**\nDuren Sawit, Jakarta Timur.\n\n' + addr + '\nBisa dibuka lewat Google Maps di bawah ya.')
 : ('TOBA venue:\n\n**Brickhouse The East**\nDuren Sawit, East Jakarta.\n\n' + addr.replace('Alamat: ','Full address: ') + '\nYou can open it via Google Maps below.')) + '\n' + (cmpLangId? A.MAPS_URL : A_EN.MAPS_URL);
 }
 /* FIX CASE C: PAGE NAVIGATION - "halaman tobadeli" / "buka halaman
 tobaladies" / "show me the merch page" = permintaan navigasi halaman,
 BUKAN pertanyaan jadwal dan BUKAN obrolan santai. Link asli website
 (tobadeli.html dll) dipakai, tidak ada URL dikarang. */
 const navQ = normalize(raw0);
 const navMatch = navQ.match(/\b(tobaladies|tobadeli|events|event|merch|merchandise|gallery|galeri|partnership|home|game)\b/);
 const navAsk = /(halaman|page|\bbuka\b|\bopen\b|\blink\b|\bvisit\b)/i.test(navQ)
 /* FIX premature navigation: "Mau lihat merchandise?" / "mau lihat foto?" ->
    lihat/show saja BUKAN perintah navigasi. Redirect hanya untuk permintaan
    eksplisit halaman/page/buka/open/link/visit (atau "show me the X page"). */
 /* PROMPT 4: pertanyaan INFORMASI (terbuka/pemula/pemain baru/boleh ikut/
     kegiatan/jadwal/siapa) BUKAN permintaan navigasi - jangan redirect
     hanya karena nama komunitas muncul. */
 const infoAsk = /(terbuka|pemula|pemain baru|boleh (gabung|ikut|masuk)|kegiatan|jadwal|kapan|dimana|di mana|siapa|who can|open to|beginners?|new players?|experience|what|when|where)/i.test(navQ);
 if (navAsk && navMatch &&!infoAsk && navQ.split(/\s+/).length <= 5){
 const PAGE_OF = { tobaladies:'tobaladies.html', tobadeli:'tobadeli.html', events:'events.html', event:'events.html', merch:'merchandise.html', merchandise:'merchandise.html', gallery:'gallery.html', galeri:'gallery.html', partnership:'partnership.html', home:'index.html', game:'game.html' };
 const target = PAGE_OF[navMatch[1]] || null;
 if (target){
 ctx.topics.push('nav:' + target);
 setTimeout(() => { try { location.href = target; } catch(_){} }, 1400);
 return (langId(raw0)? 'Oke, aku antar kamu ke halaman ' : 'Okay, taking you to the ') + target.replace('.html','').toUpperCase() + (langId(raw0)? ' ya!' : ' page!');
 }
 }
 /* FIX: pengunjung menjawab PERTANYAAN nama TOBI ("Boleh tahu nama
 kamu?" -> "Emmy" / "Aku Emmy" / "Panggil aku Em") HARUS dikenali
 SEBELUM intent apa pun, termasuk sebelum FUN MODE gate. Kegagalan lama:
 pesan nama diproses sebagai jawaban tebakan / acknowledgement. */
 if (ctx.askedName &&!ctx.name){
 /* FIX: petunjuk/nyerah/jawaban & pertanyaan informasi bukan nama.
    Tanpa guard ini "Kasih petunjuk." saat TOBI menunggu nama diekstrak
    sebagai nama ("Hai Petunjuk!"). */
 const isGameCmd2 = /(petunjuk|nyerah|menyerah|jawaban(nya)?|hint|give up|clue)\b/i.test(raw0);
 const nameFirst = (!isGameCmd2)? extractName(raw0) : null;
 if (nameFirst &&!/^(kasih|thanks|thank you|thx|udah|sudah|belum)$/i.test(nameFirst) &&!isNameDecline(raw0)){
 ctx.name = nameFirst; ctx.askedName = false;
 try { sessionStorage.setItem(NAME_KEY, nameFirst); } catch(_){}
 return pick('nameGot', A.nameIntroGot).replace('{name}', nameFirst);
 }
 }
 /* FUN MODE gate untuk ronde AKTIF - JANGAN menelan jawaban nama di atas */
 if (game &&!/namaku|nama saya|panggil/i.test(raw0)){
 /* PROMPT 8 (topik switch): selama ronde game, pertanyaan TOBA yang jelas
 (jadwal/lokasi/biaya/join/partnership) tetap DIJAWAB - game dijeda,
 bukan dianggap jawaban tebakan. */
 if (game && /\b(jadwal|kapan|dimana|di mana|lokasi|biaya|berapa|gabung|daftar|join|partnership|kolaborasi|membership|member)\b/i.test(raw0)){
 game = null;
 /* jawaban topik langsung mengikuti pause - lewat resume-tag lalu
 diproses ulang di pipeline intent di bawah (fallback game off). */
 const pauseTag = pick('pause', id0()? [
 'Oke, jeda tebak-tebakan dulu ',
 'Sipp, tebak-tebakannya kita pause yaa '
 ] : ['Okay, pausing the game ', 'Sure, let\'s pause the game ']);
 const pivot = quickTopicAnswer(raw0);
 if (pivot) return pauseTag + '\n' + pivot;
 ctx.topics.push('gamePaused');
 return pauseTag + '\n' + (id0()? 'Silakan, tanya apa yang mau kamu tanyain ' : 'Go ahead, ask me anything ');
 }
 if (game &&!/namaku|nama saya|panggil/i.test(raw0)){
 /* ekspresi tawa/apresiasi/persetujuan saat ronde game = reaksi, bukan jawaban */
 if (/^(wkw*k+|wk(wk)+k*|ha*ha+|he+he+|lol+|lmao+|ngakak)[\s!.]*$/i.test(raw0)
 || /(anjir|bisa aja|buset|gokil|kocak|ngakak|yaelah|lucu banget)/i.test(raw0)
 || /^(gas|gaskeun|gasskeun|sabi|kuy|hayuk|males ah|males|ogah|mikir dulu|lihat nanti)[\s!.]*$/i.test(raw0)){
 return pick('wk', [
 'kok malah kita yang jadi hiburan di sini ',
 'HAHAHA, ternyata tebak-tebakan receh punya penggemar juga.',
 'HAHAHA, yang penting berhasil bikin kamu ketawa ',
 ', sesekali harus mengeluarkan jokes berkualitas '
 ]);
 }
 return handleGameAnswer(raw0);
 }
 } // tutup FUN MODE gate luar
 if (!game &&!ctx.askedName && wantsGame(raw0)){
 const qw = normalize(raw0);
 const mid = langId(raw0);
 if (/pantun/i.test(qw)) return mid? (pick('pn', A.pantun) + '\n' + pick('inv', A.gameAfterInvite)) : (pick('pne2', A.pantunEN) + '\n' + pick('inve2', A.gameAfterInviteEN));
 if (/poem|rhyme/i.test(qw)) return mid? (pick('pn', A.pantun) + '\n' + pick('inv', A.gameAfterInvite)) : (pick('pne2', A.pantunEN) + '\n' + pick('inve2', A.gameAfterInviteEN));
 if (/joke/i.test(qw)) return pick('jk', A.jokes);
 return startGame(/emoji/i.test(qw)? 'emoji' : 'riddle', mid);
 }
 /* FIX CASE A: "lagiii"/"hahahah lagi"/"satu lagi" SETELAH ronde selesai
    (game sudah null, lastGame masih terbuka) = RONDE BARU, bukan fallback
    santai. Diproses SEBELUM blok persona lain supaya konteks tidak hilang. */
 if (!game && lastGame && wantsGameContinue(raw0)){
 return startGame(lastGame.type === 'emoji'? 'emoji' : 'riddle', langId(raw0));
 }
 const raw = raw0;
 const q = normalize(raw);
 /* PROMPT 6: FOLLOW-UP PILIHAN KOMUNITAS setelah TOBI bertanya "Tobaladies atau Tobadeli?" -
    ditangani SEBELUM intent apa pun supaya pesan seperti "tobaladeis"/"toba ladies"/"tobadeli"
    masuk ke konteks membership komunitas yang benar, bukan kembali ke About TOBA. */
 {
  const lastA = (ctx.lastBotAnswer || '').toLowerCase();
  const selAsk = /(tobaladies|ladies|perempuan)/i.test(lastA) && /(tobadeli|deli|laki)/i.test(lastA) && /(atau|or|grup|group|which|pilih)/i.test(lastA);
  /* nama komunitas itu sendiri (bisa salah ketik; sudah dinormalkan TEAM_FIX) dianggap pilihan
     yang sah saat TOBI sedang bertanya mau gabung tim yang mana. */
  const selWantsTeam = /(mau gabung|gabung|join|daftar|tim|grup|group|pilih|pengen ikut|mau ikut|mau masuk|bergabung|perempuan|cewek|laki|cowok|pria|tobaladies|tobadeli|ladies|deli)/i.test(q);
  const pickLadies = /(tobaladies|ladies|cewek|perempuan|women|female)/i.test(q);
  const pickDeli = /(tobadeli|cowok|laki|pria|male)/i.test(q);
  /* pesan pilihan singkat ("tobaladeis") tidak punya kata bahasa - pakai bahasa situs */
  /* pesan pilihan singkat - ikuti bahasa PERTANYAAN TOBI sebelumnya (lastA) */
  const selId = (raw.split(/\s+/).length <= 2 && !/\b(the|join|i|want|to|please|can)\b/i.test(q))
   ? /(atau|perempuan|laki|tim|gabung|mau|kamu)/i.test(lastA) || isId() : langId(raw);
  if (selAsk && selWantsTeam && (pickLadies !== pickDeli) && raw.split(/\s+/).length <= 6){
   if (pickLadies){ ctx.topics.push('joinLadies'); return selId? pickF('jn', A.join) : pick('jnE', A_EN.join); }
   ctx.topics.push('joinDeli'); return selId? pickF('jn', A.join) : pick('jnE', A_EN.join);
  }
 }
 /* FIX BILINGUAL: `id` dihitung dari bahasa PESAN (per-message), bukan
    hanya bahasa situs. Ini akar masalah jawaban berbahasa campur. */
 const id = langId(raw);
 /* ADAPTIVE PERSONA: formal jika pesan ini formal; playful hanya jika 2 streak; selain itu santai */
 const newTone = detectTone(q, raw);
 ctx.toneHistory = ctx.toneHistory || [];
 ctx.toneHistory.push(newTone);
 if (ctx.toneHistory.length > 3) ctx.toneHistory.shift();
 const playStreak = ctx.toneHistory.slice(-2).filter(x => x === 'playful').length;
 tone = (newTone === 'formal')? 'formal' : (playStreak >= 2? 'playful' : 'casual');
 /* formal juga harus jalan saat sedang playful: cek explicit */
 if (newTone === 'formal') tone = 'formal';

 /* 1) ACKNOWLEDGEMENTS - "Oke" / "Oh, begitu" / "Makasih" dijawab natural
 SEBELUM intent apa pun, tanpa database retrieval. */
 /* FIX PENDING NAME: pesan singkat pengguna saat TOBI menunggu nama
 ("emmy", "aku emmy", "em") dianggap jawaban nama, BUKAN fallback. */
 if (ctx.askedName &&!ctx.name){
 /* FIX: petunjuk/nyerah/jawaban = perintah permainan, bukan nama.
    Tanpa guard ini "Kasih petunjuk." saat TOBI menunggu nama diekstrak
    sebagai nama ("Hai Petunjuk!"). */
 const isGameCmd = /(petunjuk|nyerah|menyerah|jawaban|hint|give up|clue|bukan nama)/i.test(raw0);
 const cand = (!isGameCmd)? extractName(raw0) : null;
 /* FIX "Thank you" = nama: ucapan terima kasih diproses dulu, ekstraksi
    nama tidak boleh menelan "Kasih" dari "Terima kasih". */
 if (cand &&!/^(kasih|thanks|thank you|thx)$/i.test(cand) &&!isNameDecline(raw0)){
 ctx.name = cand; ctx.askedName = false;
 try { sessionStorage.setItem(NAME_KEY, cand); } catch(_){}
 return pick('nameGot', A.nameIntroGot).replace('{name}', cand);
 }
 }
 if (/^(oke|ok|okay|sip|siyap|siap|siappp+|sippp+|gas|gaskeun|gasskeun|aman|sabi)[\s,.!]*$/i.test(q)){
 /* FIX NAME STATE: acknowledgement jangan membatalkan pertanyaan nama. */
 return pick('ack2', id? [
 'Siap! Semoga informasinya membantu, ya.',
 'Oke, sip! Kalau ada lagi yang mau ditanya, gas aja.'
 ] : [
 'Got it! Hope that helps.',
 'Alright! Just ask if anything else comes up.'
 ]);
 }
 if (/^(ohh?|oalah+|ooo|gitu ya|gitu yaa|paham|ngerti|ohh gitu|ohh? gitu|oh begitu|ohh? begitu|oh i see|ok deh)[\s,.!]*$/i.test(q)){
 return pick('ohh2', id? [
 'Siap! Semoga informasinya membantu, ya.',
 'Oke, sip! Kalau ada lagi yang mau ditanya, gas aja.'
 ] : [
 'Got it! Hope that helps.',
 'Alright! Just ask if anything else comes up.'
 ]);
 }
 if (/(makasih|makasi|terima kasih|thanks|thank you|thx)/i.test(q) && q.split(/\s+/).length <= 3){
 /* FIX NAME STATE: jangan ubah status menunggu-nama saat user bilang makasih. */
 return id? pick('mk2', ['Sama-sama! Senang bisa bantu.', 'Sama-sama! Kalau ada lagi, tanya aja ya.']) : pick('mk2e', ['You\'re welcome! Happy to help.', 'Anytime! Ping me again.']);
 }
 /* "maksudnya?" - minta penjelasan ulang jawaban terakhir, bukan FAQ baru */
 if (/^(maksudnya|maksudnya apa|maksudnya gimana|bisa jelaskan lagi|jelaskan lagi|explain again|what do you mean)[\s?.!]*$/i.test(q)){
 if (ctx.lastBotAnswer){
 return (id? 'Maksudku, ' : 'I mean, ') + ctx.lastBotAnswer.replace(/^(nahh,|ohh,|okee?,|sipp,|siap,|i mean,)\s*/i, '');
 }
 return id? 'Maksudku bagian yang mana ya? Coba tanya lebih spesifik, aku bantu jelaskan.' : 'Which part do you mean? Ask me specifically and I\'ll explain.';
 }

 /* 1) NAMA - tangani paling awal, TAPI jangan halangi intent JOIN:
 kalau pengunjung jelas-jelas mau gabung, langsung kasih Form Gabung.
 FIX "Who are you?" crash: bukan perkenalan nama, dan pesan bertanya
 (ada tanda tanya) tidak diekstrak jadi nama. */
 const isJoinMsg = /(mau gabung|mau daftar|cara gabung|cara daftar|mau ikut|ikut dong|mau bergabung|bergabung|mau jadi member|cara ikut)/i.test(q);
 const isQuestionMsg = /\?/.test(raw0) || /^(who|what|where|when|why|how|siapa|apa|dimana|kapan|kenapa|gimana)\b/i.test(q.trim());
 const name = (!isQuestionMsg)? extractName(raw) : null;
 if (ctx.askedName &&!ctx.name && name &&!isNameDecline(raw) &&!isJoinMsg){
 ctx.name = name; ctx.askedName = false;
 try { sessionStorage.setItem(NAME_KEY, name); } catch(_){}
 return pick('nameGot', A.nameIntroGot).replace('{name}', name);
 }
 if (ctx.askedName && isNameDecline(raw) &&!ctx.name){
 ctx.askedName = false;
 return pick('skip', A.nameSkip);
 }
 /* FIX: terima juga "aku Emmy" / "saya Emmy" (2 kata, tanpa prefix)
 sebagai perkenalan/perubahan nama - asal bukan pertanyaan atau intent lain.
 PROMPT 1.1: "Terima kasih" / "Thanks!" BUKAN nama. Blok thanks sudah
 dijalankan SEBELUM blok ini, tapi "Hai Kasih!" masih bocor karena kata
 sapaan (hai) dianggap awal perkenalan. Fix: hentikan ekstraksi nama
 jika pesan mengandung sapaan/ucapan terima kasih. */
 if (/(terima kasih|makasih|thanks|thank you|\bhai\b|\bhalo\b|\bhallo\b|\bhello\b|\bhey\b)/i.test(q)) {
   /* fall through: bukan perkenalan nama */
 } else if (ctx.name && raw.split(/\s+/).length <= 2 &&!/\?|\b(kapan|dimana|gimana|apa|mau|ikut|daftar|gabung|jadwal|lokasi|biaya|when|where|how|what)\b/i.test(q)){
 const n2 = extractName(raw);
 if (n2){
 if (n2.toLowerCase()!== ctx.name.toLowerCase()){
 ctx.name = n2;
 try { sessionStorage.setItem(NAME_KEY, n2); } catch(_){}
 return pick('chg', A.nameChange).replace('{name}', n2);
 }
 /* nama sama dikonfirmasi ulang: balasan singkat, bukan null */
 return id? ('Iyaa, ' + ctx.name + '! Ada yang bisa dibantu?') : ('Yep, ' + ctx.name + '! What can I do for you?');
 }
 }
 /* bare name repeat ("Emmy") saat nama sudah tersimpan: balasan singkat.
 FIX: cek nama langsung - extractName butuh askedName utk pesan 1 kata. */
 if (ctx.name && raw.split(/\s+/).length === 1 && /^[a-z\u00C0-\u024F][\w\u00C0-\u024F'-]{1,19}$/i.test(raw.trim())
 && raw.trim().toLowerCase() === ctx.name.toLowerCase()){
 return isId()? ('Iyaa, ' + ctx.name + '! Ada yang bisa dibantu?') : ('Yep, ' + ctx.name + '! What can I do for you?');
 }
 if (ctx.name && /(?:panggil aku|panggil saya|namaku|nama saya|call me)/i.test(q)){
 const n2 = extractName(raw);
 if (n2 && n2.toLowerCase()!== ctx.name.toLowerCase()){
 ctx.name = n2;
 try { sessionStorage.setItem(NAME_KEY, n2); } catch(_){}
 return pick('chg', A.nameChange).replace('{name}', n2);
 }
 }

 /* 0.5) CONTEXT-AWARE SHORT RESPONSES (Prompt 7 fix)
 Respons pendek/slang dijawab sesuai konteks pesan sebelumnya,
 bukan dianggap pertanyaan baru atau fallback. */
 /* CRITICAL FIX (recovery TOBI): blocker QA \"konstanta ganda\" - blok
 makan (makan/makanBalik) memakai identifier terpisah, TIDAK konflik
 dengan blok ini. Sisipan RETRY-ROUTE di bawah hanya di dalam scope
 shortMsg, bukan variabel baru pada level fungsi. */
 const lastTopic = ctx.topics[ctx.topics.length - 1] || '';
 const shortMsg = raw.split(/\s+/).length <= 3;
 /* PROMPT 8: pesan pendek implisit - kapan/dimana/berapa merujuk topik
 yang sedang dibahas; berapa/how much juga valid sebagai pertanyaan
 pertama (default ke FAQ biaya). Diproses SEBELUM intent matcher. */
 if (shortMsg){
 /* berapa ? biaya (selalu dijawab, walau belum ada topik) */
 if (/^(berapa|berapa sih|how much|brp)[\s?.!]*$/i.test(q)){
 window.tobiPersona.lastIntent = null;
 ctx.topics.push('pricing');
 const fa = faq(FAQ_MAP.pricing);
 if (fa) return faqPrefix(id) + fa;
 return pick('prc', id? A.pricing : A_EN.pricing);
 }
 }
 /* RETRY-ROUTE: pertanyaan GAME/PANTUN harus dijawab APA PUN panjang pesan
 - TIDAK terkungkung di blok shortMsg; ditempatkan di level fungsi. */
 if (/^(pantun yuk|main teka-teki|tebak-tebakan dong|give me a pantun|let's play a riddle)[\s!.?]*$/i.test(q)){
 if (/pantun/i.test(q)) return id? (pick('pn', A.pantun) + '\n' + pick('inv', A.gameAfterInvite)) : (pick('pne2', A.pantunEN) + '\n' + pick('inve2', A.gameAfterInviteEN));
 return startGame('riddle', id);
 }
 /* FIX FOLLOW-UP: "Kalau Tobadeli?" / "Kalau Tobaladies?" setelah jadwal
 tim lain - rujuk konteks jadwal, JANGAN diarahkan ke link halaman. */
 if (shortMsg && (/^(kalau )?(tobaladies|tobadeli)(nya)?[\s?.!]*$/i.test(q) || /^(kalau (yang )?(deli|ladies|cowok|cewek|laki|perempuan))[\s?.!]*$/i.test(q))){
 if (/tobadeli|deli|cowok|laki/i.test(q)){
 ctx.lastSchedule = 'deli'; ctx.topics.push('schedDeli');
 return id? pickF('sD', A.schedDeli) : pick('sDe', A_EN.schedDeli);
 }
 ctx.lastSchedule = 'ladies'; ctx.topics.push('schedLadies');
 return id? pickF('sL', A.schedLadies) : pick('sLe', A_EN.schedLadies);
 }
 /* FIX FOLLOW-UP: "Yang Tobaladies?" setelah jawaban Instagram -
 kasih link IG tim yang diminta. Jalan apa pun panjang pesan. */
 if (/^yang (tobaladies|tobadeli)[\s?.!]*$/i.test(q)){
 const isDeli = /tobadeli/i.test(q);
 const label = isDeli? 'Instagram Tobadeli' : 'Instagram Tobaladies';
 const c = (typeof CONTACTS !== 'undefined') ? CONTACTS.find(x => x.label === label) : null;
 const url = c? c.url : (isDeli? 'https://www.instagram.com/tobadeli.basketball/' : 'https://www.instagram.com/tobaladies.basketball/');
 return (id? ('Ini akun Instagram-nya ya: ' + label + ' ' + url) : ('Here\'s the Instagram account: ' + label + ' ' + url));
 }
 if (shortMsg){
 /* CORRECTION: tanya lokasi yang implisit dari konteks jadwal.
 "Kalau lokasinya?" / "Lokasi latihan?" / "Tempatnya?" -> jawab lokasi
 (bukan jadwal lagi). Berlaku meski belum ada topik sebelumnya. */
 if (/^(kalau )?(lokasi(nya)?|tempat(nya)?|alamat(nya)?|dimana sih tempat(nya)?|di ?mana (lokasi|tempat|alamat))\??[\s!.]*$/i.test(q)
 || /^(lokasi latihan|tempat latihan|latihan di ?mana)[\s!.?]*$/i.test(q)){
 window.tobiPersona.lastIntent = null;
 ctx.topics.push('location');
 ctx.locationAsked = true;
 const team = ctx.lastSchedule === 'ladies' ? A.locationLadies
 : ctx.lastSchedule === 'deli' ? A.locationDeli : A.location;
 return (id? pickF('locC', team) : pick('locCe', A_EN.location)) + '\n' + (id? A.MAPS_URL : A_EN.MAPS_URL);
 }
 /* Maps-only follow-up: "maps-nya?" / "bisa kirim maps?" / "link-nya?"
 (paling relevan kalau topik sebelumnya location, tapi tetap valid umum) */
 if (/(maps|map-nya|link(\s*maps)?|kirim maps|google maps)[\s?.!]*$/i.test(q)
 &&!/jadwal|biaya|harga|daftar|gabung|event|schedule|price/i.test(q)){
 ctx.topics.push('location');
 return (id? pickF('locM2', A.locationMapsAgain) : pick('locM2e', A_EN.locationMapsAgain))
 + '\n' + (id? A.MAPS_URL : A_EN.MAPS_URL);
 }
 }
 if (shortMsg && ctx.topics.length){
 if (/^(siap|siyap|siyapp+|siappp+|okee+|ok(ee)+|sip|sip2|ok deh|woke+|wokes)[\s!.]*$/i.test(q)){
 return pick('ack', id? [
 'Wokee, ditunggu pertanyaannya! ',
 'Okeee, gas! ',
 'Siap! Aku standby di sini '
 ] : ['Got it, ready for your question! ', 'Okay, let\'s go! ', 'Right here, standing by ']);
 }
 if (/^(siyapp+|siappp+)\s+maksud(nya|ku)?[\s!.]*$/i.test(q)){
 return pick('ack2', id? [
 'maksudku kamu bebas tanya apa aja soal TOBA! Misalnya jadwal main, cara gabung, atau kegiatan kita. Mau bahas yang mana nih? ',
 'Hehe iya, bebas kok. Jadwal, biaya, cara gabung, sampai kolaborasi, pilih aja! '
 ] : [
 'Haha I meant you can ask anything about TOBA! Schedule, joining, activities - what would you like to know?',
 'Yep, totally open! Schedule, fees, joining, even collaborations - pick one!'
 ]);
 }
 if (/^(ohh?|oalah+|ooo|gitu ya|gitu yaa|paham|ngerti|ohh gitu|ohh? gitu|oh begitu|ohh? begitu|oh i see|ok deh)[\s,.!]*$/i.test(q)){
 return pick('ohh', id? [
 'Siap! Semoga informasinya membantu, ya.',
 'Oke, sip! Kalau ada lagi yang mau ditanya, gas aja '
 ] : [
 'Got it! Hope that helps.',
 'Alright! If anything else comes up, just ask '
 ]);
 }
 /* "Oh, begitu." - acknowledgement; kalau TOBI baru saja memberi info,
 jawab natural. Tanpa konteks: tetap sopan, tanpa fallback FAQ. */
 if (/^(ohh?|oalah+|ooo|gitu ya|gitu yaa|paham|ngerti|ohh gitu|ohh? gitu|oh begitu|ohh? begitu|oh i see|ok deh)[\s,.!]*$/i.test(q)){
 if (ctx.lastBotAnswer){
 return pick('ohh', id? [
 'Nahh, gitu! Semoga membantu ya.',
 'Oke, sip! Kalau ada yang mau ditanya lagi, gas aja.'
 ] : [
 'Right! Hope that helped.',
 'Got it! Just ask if anything else comes up.'
 ]);
 }
 return pick('ohhPlain', id? [
 'Hehe, iya. Ada yang mau ditanya? '
 ] : [
 'Hehe, right. Anything you want to ask? '
 ]);
 }
 /* "maksudnya?" setelah jawaban TOBI = minta penjelasan ulang jawaban
 terakhir, BUKAN fallback generik. Simpan jawaban bot terakhir di ctx. */
 if (/^(maksudnya|maksudnya apa|maksudnya gimana|maksudnya?|what do you mean|explain again|bisa jelaskan lagi)[\s?.!]*$/i.test(q)){
 if (ctx.lastBotAnswer){
 return (id? 'Maksudku, ' : 'I mean, ') + ctx.lastBotAnswer.replace(/^(nahh,|ohh,|okee?,|sipp,)\s*/i, '');
 }
 return id? 'Maksudku bagian yang mana ya? Coba tanya lebih spesifik, aku bantu jelaskan.' : 'Which part do you mean? Ask me specifically and I\'ll explain.';
 }
 /* pengakuan salah paham: "bukan itu maksudku" */
 if (/^(bukan itu maksudku|bukan maksudku|salah maksud|bukan itu)/i.test(q)){
 return id? 'Oke, maaf salah tangkap. Maksudmu yang mana nih? Ceritain dikit lagi ya.' : 'Sorry, I misread that. What did you mean? Tell me a bit more.';
 }
 if (/^(terus|terus gimana\??|gimana\??|terusnya|abis itu|lalu)[\s!.?]*$/i.test(q)){
 const cont = id? {
 join: 'Terus tinggal isi Form Gabung TOBA - klik tombol Isi Form Gabung TOBA di bawah pesanku yaa, nanti pengurus follow up ',
 pricing: 'Terus kalau udah ikut sekali, sesi berikutnya jadi Rp30.000 per sesi ',
 schedLadies: 'Terus kalau mau ikut, tinggal isi Form Gabung TOBA ya. Sabtu sore kita main bareng ',
 schedDeli: 'Terus kalau mau ikut, tinggal isi Form Gabung TOBA ya. Kamis malam kita main bareng '
 }[lastTopic] : {
 join: 'Then just fill out the TOBA Join Form - click the "Fill Out the TOBA Join Form" button below my message and the admins will follow up ',
 pricing: 'After your first session, it\'s Rp30,000 per session after that ',
 schedLadies: 'Want to join? Just fill out the TOBA Join Form - we play Saturday evening ',
 schedDeli: 'Want to join? Just fill out the TOBA Join Form - we play Thursday night '
 }[lastTopic] || (id? 'Hmm, terusnya gimana ya... ceritain dulu mau lanjut bahas apa? ' : 'Hmm, what\'s next... tell me what you\'d like to talk about? ');
 return cont;
 }
 if (/^(boleh( banget)?|gas|kuy|sabi|aman|okee?|yaudah|oke deh|boleh dong)[\s!.]*$/i.test(q)){
 if (lastTopic === 'join'){ window.tobiPersona.lastIntent = 'join'; return id? 'Gaskeun! Klik tombol Isi Form Gabung TOBA di bawah pesanku yaa, langsung buka formulirnya kok ' : 'Let\'s go! Click the "Fill Out the TOBA Join Form" button below my message - it opens the form directly '; }
 return pick('yes2', id? [
 'Nahh, gitu! ',
 'Fix seru nih! '
 ] : ['Nice! ', 'That\'s exciting! ']);
 }
 if (/^(mau ikut|ikut dong|mau gabung|mau daftar|ikut)[\s!.]*$/i.test(q)){
 window.tobiPersona.lastIntent = 'join';
 return id? 'Wihh, gaskeun! Kamu bisa langsung isi Form Gabung TOBA lewat tombol di bawah pesanku yaa!'
 : 'Let\'s go! You can fill out the TOBA Join Form using the button below my message!';
 }
 }
 /* PROMPT 3 (CONTEXT AWARENESS): jawaban AFFIRMATIF singkat ("mauu",
 "iya dong", "boleh", "yuk", "sure", "absolutely"...) mengikuti makna
 PESAN/PERTANYAAN SEBELUMNYA dari TOBI. Diproses sebelum intent matcher,
 jadi "mauu" setelah "Mau kenalan sama TOBA?" tidak lagi jatuh ke
 fallback klarifikasi generik. */
 if (/^(mauu?u*|iyah?|iya dong|iyaa+|boleh( banget| dong)?|tentu( saja)?|yuk( banget)?|ayo+|gas|gaskeun|pengen|tertarik|mau tahu|oke( deh)?|okay|yes|yeah|sure|absolutely|of course|i'?d love to|let'?s do it|sounds good|tell me more|i'?m interested|yess+)[\s!.?]*$/i.test(q)
 && !/(jadwal|biaya|gabung|daftar|lokasi|event|merch|foto|kerja sama|schedule|price|join|where|when)/i.test(q)){
 const lastA = (ctx.lastBotAnswer || '').toLowerCase();
 const follow = (idBase, enBase) => id? idBase : enBase;
 /* E. Game: "Mau satu ronde lagi?" -> ronde baru dari permainan terakhir */
 if (lastGame && /(ronde lagi|another round|one more|mau (lanjut|satu ronde|teka-teki berikutnya))/i.test(lastA)){
 return startGame(lastGame.type === 'emoji'? 'emoji' : 'riddle', id);
 }
 /* C. Lokasi: "Mau aku tunjukkan lokasi latihan?" */
 if (/(lokasi|location|maps|tunjukkan|show you|where)/i.test(lastA)){
 ctx.topics.push('location'); ctx.locationAsked = true;
 return (id? pickF('locC2', A.location) : pick('locC2e', A_EN.location)) + '\n' + (id? A.MAPS_URL : A_EN.MAPS_URL);
 }
 /* B. Membership: "Mau aku jelaskan cara bergabung?" */
 if (/(gabung|bergabung|join|cara daftar|register|member)/i.test(lastA)){
 ctx.topics.push('joinAsked'); window.tobiPersona.lastIntent = 'join';
 return id? pickF('jn2b', A.join) : pick('jn2be', A_EN.join);
 }
 /* A. Merchandise: "Mau lihat koleksi merchandise TOBA?" */
 if (/(merch|beli|koleksi|jersey|shop)/i.test(lastA)){
 ctx.topics.push('merchAsk'); window.tobiPersona.lastIntent = 'merchAsk';
 return id? pick('mch3', A.merch) : pick('mch3e', A.merchEN);
 }
 /* Contoh dari bug terkonfirmasi: "Sesi main bareng kan lebih seru...Mau
     kenalan sama TOBA?" + "mauu" -> pengenalan TOBA (bukan klarifikasi). */
 if (/(kenalan sama toba|kenal toba|know more about toba|about toba|tentang toba|main bareng|play with us)/i.test(lastA)){
 ctx.topics.push('aboutToba'); window.tobiPersona.lastIntent = null;
 return id? pickF('abt3', A.aboutToba) : pick('abt3e', A_EN.aboutToba);
 }
 /* Kegiatan umum diikuti tawaran -> jawab kegiatan */
 if (/(kegiatan|aktivitas|activities|fun game|event)/i.test(lastA)){
 ctx.topics.push('activities');
 return id? pick('act2', A.activities) : pick('act2e', A_EN.activities);
 }
 /* Konteks topik terakhir yang jelas */
 if (lastTopic === 'schedLadies' || ctx.lastSchedule === 'ladies'){ return id? pickF('sL2', A.schedLadies) : pick('sL2e', A_EN.schedLadies); }
 if (lastTopic === 'schedDeli' || ctx.lastSchedule === 'deli'){ return id? pickF('sD2', A.schedDeli) : pick('sD2e', A_EN.schedDeli); }
 /* Konteks tidak jelas: satu klarifikasi singkat, bukan daftar generik */
 return follow(
 'Wah, boleh banget! Maksudnya soal apa nih - kegiatan TOBA, jadwal, atau cara gabung? ',
 'Great! What would you like to know - activities, schedule, or how to join? '
 );
 }
 /* PROMPT 5.1: "Do you have a map?" / "Ada maps-nya?" = minta link Maps
    venue ( Maps-only follow-up shortMsg hanya jalan untuk pesan <=3 kata,
    jadi bentuk lengkap ini butuh penangkap sendiri). */
 if (/^(do you have a map|got a map|got maps|ada map|ada maps|ada maps-nya|punya maps|show me the map|send me the map|maps-nya ada)[\s?.!]*$/i.test(q)){
 ctx.topics.push('location');
 return (id? pickF('locM2b', A.locationMapsAgain) : pick('locM2be', A_EN.locationMapsAgain)) + '\n' + (id? A.MAPS_URL : A_EN.MAPS_URL);
 }
 /* PROMPT 8: pesan pendek implisit - kapan/dimana/berapa merujuk topik
 yang sedang dibahas, bukan fallback generik. Diproses SEBELUM intent
 matcher supaya tidak tersandera keyword panjang. */
 if (shortMsg){
 /* PROMPT 5.1: map-after-location - "maps-nya?" / "Ada maps?" di bawah
    pesan lokasi - link Maps venue yang sama. */
 if (/^(maps|map|maps-nya|map-nya|ada maps|ada maps\?|have a map|do you have a map|got a map)[\s?.!]*$/i.test(q)
 &&!/jadwal|biaya|harga|daftar|gabung|event|schedule|price/i.test(q)){
 ctx.topics.push('location');
 return (id? pickF('locM2', A.locationMapsAgain) : pick('locM2e', A_EN.locationMapsAgain)) + '\n' + (id? A.MAPS_URL : A_EN.MAPS_URL);
 }
 /* PROMPT 8 skenario C: kembali ke topik lama - "yang Sabtu itu Tobaladies kan?" */
 if (/^(tadi|yang)\b.*\b(sabtu|kamis|tobaladies|tobadeli)\b.*\b(kan|ya|bener|benar|betul)\??$/i.test(q)){
 if (/sabtu|tobaladies/i.test(q)){
 ctx.lastSchedule = 'ladies'; ctx.topics.push('schedLadies');
 return (id? 'Iyaa betul! ' : 'Yes, that\'s right! ') + (id? pickF('sL', A.schedLadies) : pick('sLe', A_EN.schedLadies));
 }
 if (/kamis|tobadeli/i.test(q)){
 ctx.lastSchedule = 'deli'; ctx.topics.push('schedDeli');
 return (id? 'Iyaa betul! ' : 'Yes, that\'s right! ') + (id? pickF('sD', A.schedDeli) : pick('sDe', A_EN.schedDeli));
 }
 }
 /* kapan mulai / kapan main ? jadwal dari topik terakhir */
 if (/^(kapan|kapan mulai|kapan main|kapan latihan|kapan kegiatannya|when)[\s?.!]*$/i.test(q)){
 if (lastTopic === 'schedLadies' || ctx.lastSchedule === 'ladies'){
 ctx.lastSchedule = 'ladies'; ctx.topics.push('schedLadies');
 return id? pickF('sL', A.schedLadies) : pick('sLe', A_EN.schedLadies);
 }
 if (lastTopic === 'schedDeli' || ctx.lastSchedule === 'deli'){
 ctx.lastSchedule = 'deli'; ctx.topics.push('schedDeli');
 return id? pickF('sD', A.schedDeli) : pick('sDe', A_EN.schedDeli);
 }
 /* default: jadwal rutin keduanya */
 ctx.topics.push('schedBoth');
 return pickF('sW', id? A.schedThisWeek : [A_EN.schedDeli[0] + ' ' + A_EN.schedLadies[0]]);
 }
 /* dimana ? lokasi */
 /* dimana ? lokasi (rujuk topik: masih konteks sama) + EN "Where do you
    play?" / "Where is the practice?" = lokasi, bukan chat santai. */
 if (/^(di mana|dimana|di mana sih|where|mainnya di mana|main di mana|latihan di mana|latihannya di mana|lokasinya di mana|where do you play|where is the practice|where's the practice)[\s?.!]*$/i.test(q)
 || /^(dimana sih|dimana nih|where is it|where at)[\s?.!]*$/i.test(q)){
 window.tobiPersona.lastIntent = null;
 ctx.topics.push('location');
 return (id? pick('loc', A.location) : pick('locE', A_EN.location)) + '\n' + (id? A.MAPS_URL : A_EN.MAPS_URL);
 }
 /* PROMPT 5.1: "Do you have a map?" = minta link Maps venue, bukan chat santai */
 if (/^(do you have a map|got a map|ada map|ada maps|punya maps|show me the map|send me the map)[\s?.!]*$/i.test(q)){
 ctx.topics.push('location');
 return (id? pickF('locM2', A.locationMapsAgain) : pick('locM2e', A_EN.locationMapsAgain)) + '\n' + (id? A.MAPS_URL : A_EN.MAPS_URL);
 }
 /* berapa ? biaya (diproses di blok shortMsg atas, jadi duplikat dihapus) */
 if (/^(berapa dong|kapan\?|brp dong)$/i.test(q)){
 if (lastTopic === 'pricing'){
 window.tobiPersona.lastIntent = null;
 ctx.topics.push('pricing');
 const fa = faq(FAQ_MAP.pricing);
 return fa? faPrefix(id) + fa : (id? pickF('prc', A.pricing) : pick('prce', A_EN.pricing));
 }
 }
 /* bisa ikut ? join */
 if (/^(bisa ikut|bisa gabung|bisa daftar|can i join)[\s?.!]*$/i.test(q)){
 ctx.topics.push('join'); window.tobiPersona.lastIntent = 'join';
 return id? pickF('jn', A.join) : 'Absolutely! Click the "Fill Out the TOBA Join Form" button below and you\'re set. ';
 }
 /* yang mana ? rujuk konteks: kalau jadwal, kebalikan hari terakhir */
 if (/^(yang mana|which one|which)[\s?.!]*$/i.test(q)){
 if (ctx.lastSchedule){
 ctx.topics.push('schedFollowUp');
 return id? pickF('sF', A.schedFollowUp) : [A_EN.schedDeli[0] + ' ' + A_EN.schedLadies[0]][0];
 }
 if (ctx.topics.includes('join') || window.tobiPersona.lastIntent === 'join'){
 window.tobiPersona.lastIntent = 'join';
 return id? 'Nihh, klik tombol Isi Form Gabung TOBA di bawah pesanku yaa. Langsung menuju formulir pendaftaran kok '
 : 'Right here - click the "Fill Out the TOBA Join Form" button below my message. It opens the signup form directly ';
 }
 }
 } /* FIX ROOT CAUSE: tutup blok if (shortMsg) di sini - sebelumnya penutupnya
    ada di bawah switch(hitId), sehingga INTENT SCAN + switch ikut terkunci
    di dalam if (shortMsg): semua pesan >3 kata tidak pernah di-intent-match
    dan jatuh ke fallback generik (partnership/gallery/eligibility/activities). */
 /* 2) MATCH INTENT - identity punya prioritas tertinggi karena urutan array */
 /* FIX ROOT CAUSE: hitId & qs dideklarasikan dengan var (function-scoped).
    Sebelumnya `let` di dalam blok if (shortMsg), sehingga setiap pesan
    LEBIH DARI 3 KATA melempar "ReferenceError: hitId is not defined"
    di ctx.topics.push(hitId) - persona engine mati total dan semua
    pertanyaan panjang (cara gabung, biaya, event, jadwal...) jatuh ke
    fallback generik. var = hoisted ke level fungsi, blok tidak penting. */
 var hitId = null;
 var qs = q.replace(/\s+/g,' ').trim(); /* trim utk regex ^...$ */
 try { window.__intentLog = window.__intentLog || []; window.__intentLog.push('qs=' + qs.slice(0, 60) + ' rawLen=' + raw.length); } catch(_){}
 for (const it of INTENTS){
 /* CORRECTION: unless sekarang benar-benar dipatuhi - intent dengan
 keyword cocok tapi mengandung kata pengecualian (mis. lokasi) dilewati. */
 const matched = it.need? (it.re.test(qs) && it.need.test(qs)) : it.re.test(qs);
 if (matched && it.unless && it.unless.test(qs)) continue;
 if (matched){ hitId = it.id; break; }
 }
 if (!hitId) hitId = fuzzyIntent(q);

 /* FIX INTENT ROUTING - explicit LOCATION overrides:
 Setiap pesan BARU wajib dievaluasi ulang dari nol (tidak memakai intent
 percakapan sebelumnya). Kalau pesannya tanya lokasi/arah/petunjuk/Maps
 (contoh: "Bagaimana cara menuju Brickhouse The East?"), intent LOCATION
 wajib menang bahkan jika kata umum seperti 'cara/gimana/help' ikut muncul
 atau intent lain (join/event/partnership) juga match sebagian.
 Tanpa override ini pertanyaan lokasi bisa ditelan intent JOIN yang
 me-match 'cara ke/ikut' secara tak sengaja. */
 /* PROMPT 1 FIX ROOT CAUSE: 'di mana/lokasi/dimana' hanya jadi LOCATION saat
    pesan memang tanya TEMPAT. Pertanyaan gallery (foto) & merchandise
    (jersey/merch) memakai kata 'di mana' bukan berarti tanya lokasi -
    override ini TIDAK BOLEH menimpa galleryAsk/merchAsk. */
 if (/(lokasi|dimana|di ?mana|alamat|venue|brickhouse|duren sawit|maps|menuju|arah|petunjuk|directions?|get to|getting to|how (do|can) i get|where is|where's|tempat (main|latihan|itu)|lokasi yang tadi)/i.test(qs)
  &&!/(kontak|hubungi|contact|reach|nomor|email|instagram|\big\b|whatsapp|\bwa\b)/i.test(qs)
  &&!/(foto|galeri|gallery|photos?|dokumentasi)/i.test(qs)
  &&!/(merch|jersey|kaos|tote|hoodie)/i.test(qs)){
 hitId = 'location';
 }

 if (hitId === 'confirmOhh'){
 /* "sama ya / sama?" setelah jadwal ? jawab beda hari, bukan "betul" */
 if (/sama|mirip/i.test(q)){
 hitId = 'schedFollowUp';
 } else if (ctx.lastSchedule){
 return pick('conf', A.confirmYes);
 } else {
 hitId = 'schedFollowUp';
 }
 }

 /* 3.5) jawaban tanya makan ? respons makan (SEBELUM deteksi nama,
 supaya "Udah"/"Belum" tidak tersimpan sebagai nama) */
 /* FIX "Sudah": hanya dijawab sebagai respons makan kalau TOBI memang
 baru saja menanyakan makan - kalau tidak, perlakukan sebagai
 acknowledgement netral (tidak mengarang konteks basket). */
 const justAskedFood = A.makan && A.makan.ask && A.makan.ask.some(s => ctx.lastBotAnswer && ctx.lastBotAnswer.includes(s))
 || /(udah makan belum|makan belum|udah isi tenaga)/i.test(ctx.lastBotAnswer || '');
 if (/^(udah|sudah|udah dong|sudah dong|udah makan|sudah makan|udah kok|sudah kok)[\s!.]*$/i.test(qs)){
 ctx.askedName = false;
 if (justAskedFood) return pick('ms', A.makan.sudah);
 return pick('done2', id? [
 'Baik, kalau begitu. Ada yang bisa aku bantu lagi?',
 'Oke, sip! Tinggal bilang aja kalau mau lanjut ngobrol.'
 ] : [
 'Alright then. Anything else I can help with?',
 'Okay, sure! Just let me know when you want to continue.'
 ]);
 }
 if (/^(belum|belum lapar|belum makan|masih kenyang|belum dong|nggak lapar)[\s!.]*$/i.test(qs)){
 ctx.askedName = false;
 if (!justAskedFood && !/(lapar|makan|kenyang)/i.test(qs)){
 return pick('done2', id? [
 'Baik, kalau begitu. Ada yang bisa aku bantu lagi?',
 'Oke, sip! Tinggal bilang aja kalau mau lanjut ngobrol.'
 ] : [
 'Alright then. Anything else I can help with?',
 'Okay, sure! Just let me know when you want to continue.'
 ]);
 }
 return /belum lapar|nggak lapar|masih kenyang/.test(qs)? pick('mb', A.makan.belumLapar) : pick('mn', A.makan.belum);
 }

 /* 4) pesan sangat pendek & tidak dikenal saat menunggu nama ? skip halus.
 KECUALI pesan JOIN - pengunjung yang menunggu nama tapi bilang
 "mau gabung" tetap harus langsung dapat Form Gabung. */
 if (ctx.askedName &&!ctx.name &&!hitId && raw.split(/\s+/).length <= 2 &&!isJoinMsg){
 ctx.askedName = false;
 return pick('skip', A.nameSkip);
 }

 /* 4.5) CONVERSATIONAL RESPONSES (Critical Persona Fix):
 penolakan, respons pendek, candaan & keputusan pengunjung dijawab
 sesuai konteks - JANGAN jatuh ke fallback/FAQ. */
 if (!hitId){
 const decline = /^(enggak ahh|enggak ah|gak ahh|nggak ahh|nggak ah|enggak dulu|nggak dulu|gak dulu|nanti aja deh|nanti deh|nanti dulu|nanti aja|cuma iseng kok|iseng aja kok|cuma iseng|males dulu|belum dulu|skip dulu|gpp dulu|ga dulu|tidak dulu)[\s!.]*$/i;
 if (decline.test(qs) || (/^(enggak|nggak|gak|ga|males|belum|nanti|skip)\b/i.test(qs) && raw.split(/\s+/).length <= 4)){
 ctx.topics.push('declined');
 window.tobiPersona.lastIntent = null;
 if (ctx.topics.length > 8) ctx.topics.shift();
 return pick('dc', id? [
 'gapapaa Belum kepancing basketnya yaa. Santuy, kita ngobrol aja dulu.',
 'HAHAHA okeee, nggak maksa kok Btw, kamu emang suka basket atau cuma mampir buat ngobrol sama aku nih?',
 'Yahh, belum waktunya jadi anak basket nih kayaknya. Nggak apa-apa, santuy aja ',
 'Okeee, santuy. Aku nggak bakal maksa kok Kalau nanti berubah pikiran, aku di sini!',
 'HAHAHA baiklah, kita ngobrol aja dulu. Lagi ngapain hari ini?',
 'Santuy aja Nggak semua orang harus langsung gas. Kita ngobrol aja dulu yaa'
 ] : [
 'No worries. No rush - we can just chat.',
 'Haha okay, no pressure. Do you actually like basketball, or just passing by?',
 'No problem at all - I\'m here whenever you change your mind!',
 'Sure, take it easy What\'s up today?'
 ]);
 }
 /* pengunjung ingin ngobrol aja ? hormati, tanpa CTA */
 const talkOnly = /(cuma mau ngobrol|pengen ngobrol aja|mau ngobrol aja|cuma mau cerita|ngobrol aja deh|sekadar ngobrol|sekedar ngobrol)/i.test(qs);
 if (talkOnly){
 ctx.topics.push('talkOnly');
 return pick('to', id? [
 'Asik, gas ngobrol aja Ada cerita apa hari ini?',
 'Boleh banget! Ngobrol santai aja, nggak harus soal TOBA terus ',
 'Sipp, aku dengerin. Spill dong, lagi ada apa? '
 ] : [
 'Sure, let\'s just chat What\'s on your mind today?',
 'Of course! Casual talk is fine, it doesn\'t always have to be about TOBA ',
 'I\'m listening - what\'s up? '
 ]);
 }
 /* candaan/sarkasme ringan saat tidak ada intent */
 if (/^(lucu|lucu banget|kamu lucu|tobi lucu|garing|receh banget|jelek|aneh)[\s!.]*$/i.test(qs)){
 return pick('funny', id? [
 'Akhirnya ada yang mengakui bakat terpendamku.',
 'HAHAHA iya nih, humor garing spesialisasi TOBI ',
 'maklum, maskot emang garing itu brand identity ku '
 ] : [
 'Finally, someone recognizes my hidden talent!',
 'Haha yep, dry humor is TOBI\'s specialty.',
 'Well, being a mascot means dad jokes are my brand.'
 ]);
 }
 /* "aku malu" / emosi ringan tanpa intent lain */
 if (/(aku malu|malu banget|salting|gugup)/i.test(qs) && raw.split(/\s+/).length <= 4){
 return pick('shy', id? [
 'Ehh, santai dong Nggak ada yang ngejudge di sini. Pelan-pelan aja ya.',
 'Gapapaa banget! Semua juga pernah gitu. Santuy '
 ] : [
 'Relax No judgment here. Take it slow.',
 'Totally fine! Everyone\'s been there '
 ]);
 }
 }
  /* (penutup blok shortMsg sudah dipindah ke atas intent scan - lihat FIX ROOT CAUSE) */
  /* PROMPT 6: pertanyaan ELIGIBILITY / pilihan komunitas - simpan konteks komunitas
     supaya chips rekomendasi mengikuti Tobaladies/Tobadeli yang ditanya. */
  if (hitId === 'eligibility'){
   if (/tobadeli|cowok|laki|deli/i.test(q)) ctx.topics.push('joinDeli');
   else if (/tobaladies|ladies|cewek|perempuan/i.test(q)) ctx.topics.push('joinLadies');
  }
  ctx.topics.push(hitId);
 if (ctx.topics.length > 8) ctx.topics.shift();
 /* reset intent CTA: hanya pesan JOIN/eventReg/partnership yang menyertakan tombol */
 window.tobiPersona.lastIntent = (hitId === 'join' || hitId === 'joinAsk')? 'join'
 : (hitId === 'eventReg')? 'eventReg'
 : (hitId === 'partnership')? 'partnershipInfo'
 : null; /* Prompt 7 + Prompt 16: join tetap menyertakan link Form Gabung */

 /* nama disisipkan natural, tidak setiap kali */
 const useName = ctx.name && Math.random() < 0.3;
 const nm = useName? ', ' + ctx.name : '';

 switch (hitId){
 case 'whoami': {
 if (!ctx.name &&!ctx.askedName && ctx.topics.filter(x => x === 'whoami').length === 1){
 /* FIX: tandai bahwa TOBI menunggu jawaban nama. pickF agar varian
 formal ter-unwrap (bukan [object Object]). */
 ctx.askedName = true;
 return pickF('who', A.whoami) + ' ' + pick('ask', A.nameIntroAsk);
 }
 return pick('who', A.whoami);
 }
 case 'aboutAdmin': return pick('adm', A.aboutAdmin);
 case 'aboutToba': {
 /* CRITICAL: kenalan TOBA = berikan pengenalan komunitas dulu,
 jangan tanya nama dulu (pengunjung butuh informasi nyata). */
 return id? pickF('abt', A.aboutToba) : pick('abtE', A_EN.aboutToba);
 }
 case 'greet': {
 /* greet juga boleh minta nama sekali per sesi (bukan FAQ tanya berulang) */
 if (!ctx.name &&!ctx.askedName && ctx.topics.filter(x => x === 'greet').length === 1){
 ctx.askedName = true;
 return id? pickF('gr', A.greet) + ' ' + pick('ask', A.nameIntroAsk)
 : pick('grE', A_EN.greet) + ' ' + pick('aske', A.nameIntroAskEN);
 }
 if (ctx.name) return id? pick('grN', [
 'Hai ' + ctx.name + '! Ada yang bisa dibantu hari ini?',
 'Halo ' + ctx.name + '! Mau cari info TOBA atau sekadar ngobrol?'
 ]) : pick('grNe', ['Hi ' + ctx.name + '! What can I help with today?', 'Hello ' + ctx.name + '! TOBA info or just chatting?']);
 return id? pickF('gr', A.greet) : pick('grE', A_EN.greet);
 }
 case 'makan': {
 const s = qs;
 if (/^belum lapar|masih kenyang|baru makan|udah makan|sudah makan/i.test(s))
 return /belum lapar|masih kenyang/.test(s)? pick('mb', A.makan.belumLapar) : pick('ms', A.makan.sudah);
 return pick('mn', A.makan.belum);
 }
 case 'makanBalik':
 return pick('mbk', A.makan.balikTanya);
 case 'schedLadies':
 ctx.lastSchedule = 'ladies';
 return id? pickF('sL', A.schedLadies) : pick('sLe', A_EN.schedLadies);
 case 'schedDeli':
 ctx.lastSchedule = 'deli';
 return id? pickF('sD', A.schedDeli) : pick('sDe', A_EN.schedDeli);
 case 'schedBoth':
 case 'schedThisWeek':
 return pickF('sW', id? A.schedThisWeek : [A_EN.schedDeli[0] + ' ' + A_EN.schedLadies[0]]);
 case 'schedFollowUp': {
 /* balas kebalikan dari jadwal terakhir yang dibahas */
 if (ctx.lastSchedule === 'ladies'){
 ctx.lastSchedule = 'deli';
 return id? pickF('sD', A.schedDeli) : pick('sDe', A_EN.schedDeli);
 }
 if (ctx.lastSchedule === 'deli'){
 ctx.lastSchedule = 'ladies';
 return id? pickF('sL', A.schedLadies) : pick('sLe', A_EN.schedLadies);
 }
 return pick('sF', id? A.schedFollowUp : [A_EN.schedDeli[0] + ' ' + A_EN.schedLadies[0]]);
 }
 case 'register': {
 const ans = faq(FAQ_MAP.register);
 if (ctx.topics.length > 1 && ans &&!ctx.lastAnswers.includes(ans)){
 /* cukup jawab dari FAQ resmi kalau baru pertama kali */
 }
 return faqPrefix(id) + (id? pick('reg', REGISTER_SHORT) : 'Easy! Click the "Fill Out the TOBA Join Form" button below to open the form. ');
 }
 case 'pricing': {
 const ans = faq(FAQ_MAP.pricing);
 if (ans) return faqPrefix(id) + ans;
 return id? pickF('prc', A.pricing) : pick('prce', A_EN.pricing);
 }
 case 'membership': {
 const ans = faq(FAQ_MAP.membership);
 if (ans) return faqPrefix(id) + ans;
 return pick('mem', id? A.membership : ['No membership needed upfront.']);
 }
 /* CORRECTION: LOCATION harus jawab LOKASI (venue + link Maps), bukan jadwal.
 Kalau user menyebut tim tertentu, kasih lokasi tim itu (masih venue sama).
 Kalau baru Maps-nya, jangan diulang venue panjang - cukup link. */
 case 'location': {
 ctx.locationAsked = true;
 const wantLadies = /tobaladies|ladies|cewek|perempuan/i.test(q);
 const wantDeli = /tobadeli|deli(?!cious)|cowok|laki/i.test(q);
 const mapsOnly = /maps|link|kirim/i.test(q) &&!/lokasi|alamat|venue|tempat|menuju|arah|petunjuk|direction|get to/i.test(q);
 if (wantLadies) return (id? pickF('locL', A.locationLadies) : pick('locLe', A_EN.location)) + '\n' + (id? A.MAPS_URL : A_EN.MAPS_URL);
 if (wantDeli) return (id? pickF('locD', A.locationDeli) : pick('locDe', A_EN.location)) + '\n' + (id? A.MAPS_URL : A_EN.MAPS_URL);
 if (mapsOnly) {
 ctx.mapsSent = true;
 return id? pickF('locM', A.locationMapsAgain) : 'Here\'s the Maps link:';
 }
 const base = id? pickF('loc', A.location) : pick('locE', A_EN.location);
 /* FIX LOCATION ANSWER: selalu sertakan alamat venue + link Maps yang benar,
 bukan hanya template. Contoh pertanyaan: "Bagaimana cara menuju Brickhouse
 The East?" - user butuh alamat + petunjuk, bukan daftar kontak IG. */
 return base + '\nAlamat lengkap: Jl. Radin Inten II, Duren Sawit, Jakarta Timur\n' + A.MAPS_URL;
 }
 case 'locationAmbiguous': {
 /* "jadwalnya di mana?" - jawab dua-duanya + tanya mau yang mana */
 const ans = id? pick('amb', A.locationAskScheduleAmbiguous) : (A_EN.schedThisWeek[0] + ' Venue: Brickhouse The East, Duren Sawit, East Jakarta.');
 return ans;
 }
 case 'alone':
 ctx.newbie = true;
 return pick('aln', id? A.alone : ['Totally fine! TOBA folks are friendly.']);
 case 'beginner':
 ctx.newbie = true;
 return pick('beg', id? A.beginner : ['No need to be great first.']);
 case 'confidence':
 return pick('cnf', id? A.confidence : ['First-time nerves are normal!']);
 case 'notSure':
 /* E: empati - ragu dijawab humanize, bukan FAQ mentah */
 return pick('nsr', id? A.notSure : ['Take your time - no rush!']);
 case 'partnership': {
 /* PROMPT 16 FIX: partnership TIDAK lagi redirect otomatis ke halaman.
 Jawab dulu dengan informasi, lalu beri CTA "Lihat Partnership" yang
 diklik pengguna sendiri (dirender di bawah pesan oleh modul TOBI). */
 ctx.topics.push('partnershipInfo');
 window.tobiPersona.lastIntent = 'partnershipInfo';
 if (/crew|table official|wasit|butuh bantuan event/i.test(q))
 return pick('pev', id? A.partnershipEvent : ['We can discuss it - share the details via the Partnership page!']);
 return id? pickF('pt', A.partnershipInfo) : pick('pte', A.partnershipInfoEN);
 }

 case 'eventReg':
 ctx.topics.push('eventReg');
 /* PROMPT 16 TEST C: daftar event tertentu -> form event (BUKAN membership,
 BUKAN partnership). Form #joinModal dipakai mode event via __tobaEventContext,
 jadi CTA ini membuka form pendaftaran event yang benar-benar berfungsi. */
 window.tobiPersona.lastIntent = 'eventReg';
 /* detail event yang dibahas: kalau konteks menyebut PIVOT/tournament, info dari data events */
 if (/pivot|tournament|turnamen/i.test(q)) {
 const evInfo = id
 ? 'Tournament ' + LADIES + ' terjadwal 16 Januari 2027 (tempat & waktu menyusul). Detail dan pendaftarannya ada di halaman Events ya.'
 : 'The ' + LADIES + ' tournament is scheduled for January 16, 2027 (venue & time TBC). Details and registration are on the Events page.';
 return evInfo;
 }
 return pick('evr', id? A.eventReg : A_EN.eventReg);
 case 'join': {
 /* Task 7D: "Aku mau ikut basket" ? klarifikasi dulu: Tobaladies / Tobadeli.
 Kalau pengunjung sudah menyebut salah satu tim, langsung ke Form Gabung. */
 if (/tobaladies|cewek|perempuan|ladies/i.test(q)) {
 ctx.topics.push('joinLadies');
 return id? pickF('jn', A.join) : pick('jnE', A_EN.join);
 }
 if (/tobadeli|cowok|laki|deli/i.test(q)) {
 ctx.topics.push('joinDeli');
 return id? pickF('jn', A.join) : pick('jnE', A_EN.join);
 }
 if (!ctx.topics.includes('joinAsked')) {
 ctx.topics.push('joinAsked');
 window.tobiPersona.lastIntent = 'joinAsk';
 return id? pick('jA', [
 'Wah, seru! Kamu tertarik bergabung dengan tim perempuan ' + LADIES + ' atau tim laki-laki ' + DELI + '?',
 'Mantap! Mau gabung di grup ' + LADIES + ' (perempuan) atau ' + DELI + ' (laki-laki)?'
 ]) : pick('jAe', [
 'Fun! Are you interested in joining the women\'s squad ' + LADIES + ' or the men\'s ' + DELI + '?',
 'Awesome! Which group - ' + LADIES + ' (women) or ' + DELI + ' (men)?'
 ]);
 }
 return id? pickF('jn', A.join) : pick('jnE', A_EN.join);
 }
 case 'funGame':
 ctx.topics.push('funGame');
 /* PROMPT 16 TEST B: "ikut Fun Game" = kegiatan komunitas rutin memberOnly
 (lihat data events). Arahkan ke form gabung komunitas, BUKAN Partnership. */
 if (/(mau ikut|ikut dong|bisa ikut|cara (daftar|ikut)|want to join|how (do|can) i (join|register))/i.test(q)) {
 window.tobiPersona.lastIntent = 'join';
 return (id? pick('fg', A.funGame) + '\n' + pick('jn', A.join) : A_EN.funGame[0] + ' ' + A_EN.join[0]);
 }
 return pick('fg', id? A.funGame : A_EN.funGame);
 case 'event':
 /* PROMPT 18: agenda aktual dari data events, bukan sekadar arahan halaman */
 return pick('ev', id? A.eventInfo : A_EN.eventInfoEN3);
 case 'activities': {
 /* PROMPT 1: kegiatan berbeda per komunitas, semua dari info terverifikasi */
 if (/tobaladies|ladies/i.test(q)) return id
 ? ('Kegiatan ' + LADIES + ' biasanya:\n\n**Weekly Fun Game**\nTiap ' + HARI_LADIES + ' sore di Brickhouse The East, Duren Sawit.\n\n**Latihan basket rutin**\n\n**Friendly game & event komunitas**\n\nMau aku ceritain jadwal atau cara gabung? ')
 : (LADIES + ' activities usually:\n\n**Weekly Fun Game**\nEvery ' + HARI_LADIES + ' evening at Brickhouse The East, Duren Sawit.\n\n**Regular basketball training**\n\n**Friendly games & community events**\n\nWant the schedule or how to join? ');
 if (/tobadeli|deli(?!cious)/i.test(q)) return id
 ? ('Kegiatan ' + DELI + ' biasanya:\n\n**Weekly Fun Game**\nTiap ' + HARI_DELI + ' malam di Brickhouse The East, Duren Sawit.\n\n**Latihan basket rutin**\n\n**Friendly game & event komunitas**\n\nMau aku ceritain jadwal atau cara gabung? ')
 : (DELI + ' activities usually:\n\n**Weekly Fun Game**\nEvery ' + HARI_DELI + ' night at Brickhouse The East, Duren Sawit.\n\n**Regular basketball training**\n\n**Friendly games & community events**\n\nWant the schedule or how to join? ');
 return id? pick('act', A.activities) : pick('actE', A_EN.activities);
 }
 case 'eligibility': {
 ctx.topics.push('eligibility');
 window.tobiPersona.lastIntent = 'eligibility';
 /* PROMPT 4: jawab sesuai KOMUNITAS yang ditanya - Tobadeli, Tobaladies,
     atau TOBA umum. Tidak ada nav otomatis; CTA relevan menyusul di bawah
     (join -> Form Gabung). Tidak mengarang syarat usia/pengalaman/gender. */
 const isDeliQ = /tobadeli\b|deli(?!cious)/i.test(q);
 const isLadiesQ = /tobaladies\b|ladies/i.test(q);
 if (id){
 if (isDeliQ) return 'Bisa banget! ' + DELI + ' terbuka untuk pemain baru - nggak harus jago atau punya pengalaman basket. Kamu bisa mulai dari Weekly Fun Game buat kenalan sama komunitasnya. Kalau mau langsung daftar, ada Form Gabung TOBA di bawah pesanku ya.';
 if (isLadiesQ) return 'Bisa! ' + LADIES + ' terbuka untuk pemula juga - komunitas basket perempuan yang ramah buat semua level. Pengalaman bukan syarat. Form Gabung TOBA ada di bawah pesanku kalau mau ikut ya.';
 }
 if (!id){
 if (isDeliQ) return 'Absolutely! ' + DELI + ' is open to new players - no experience required. Most people start with the Weekly Fun Game to get to know the community. Use the TOBA Join Form button below my message if you want to register.';
 if (isLadiesQ) return 'Yes! ' + LADIES + ' welcomes beginners too - a friendly women\'s basketball community for all levels. Experience is not a requirement. Use the TOBA Join Form button below if you\'d like to join.';
 }
 return id? pick('elg', A.eligibility) : pick('elgE', A.eligibilityEN);
 }
 case 'merchAsk':
 ctx.topics.push('merchAsk');
 /* PROMPT 17 TEST 7: jawab berdasarkan katalog aktual + CTA Merchandise */
 return id? pick('mch', A.merch) : pick('mchE', A.merchEN);
 case 'galleryAsk':
 ctx.topics.push('galleryAsk');
 /* PROMPT 18 TEST 7: jawab dulu, CTA Gallery sebagai langkah lanjutan */
 return id? pick('gal', A.gallery) : pick('galE', A.galleryEN);
 case 'vibe':
 return pick('vib', id? A.vibe : ['Friendly and welcoming!']);
 case 'trial':
 return pick('trl', id? A.trial : ['You can join once first.']);
 case 'age':
 return pick('age', id? A.age : ['Best to ask the TOBA admins directly.']);
 case 'difference':
 /* PROMPT 18 TEST 1: jawab perbedaan KEDUA komunitas informatif,
 bukan nav satu halaman. CTA kedua komunitas dirender oleh modul TOBI. */
 ctx.topics.push('difference');
 return pick('dff', id? A.difference : [LADIES + ' is the women\'s community (training on ' + HARI_LADIES + ' at ' + JAM_LADIES + '), ' + DELI + ' the men\'s (' + HARI_DELI + ' at ' + JAM_DELI + '). Both are part of TOBA Community, each with its own activities.']);
 case 'laugh':
 case '': {
 /* apresiasi candaan vs tawa murni - respons mengikuti konteks */
 if (/(anjir|bisa aja|buset|gokil|kocak|ngakak|receh|ada-ada aja|lucu|apresiasi|bakat|pelawak|penghibur|bikin kamu ketawa|menghibur)/i.test(q)){
 return pick('ap', [
 ', sesekali harus mengeluarkan jokes berkualitas ',
 'HAHAHA, kepikiran aja kan ',
 'Lahh, baru tahu aku punya bakat tersembunyi jadi pelawak ',
 'HAHAHA, yang penting berhasil bikin kamu ketawa ',
 'HAHAHA, berarti misi menghibur berhasil hari ini!',
 'NAHH, akhirnya ada yang mengapresiasi buaya satu ini ',
 'Buset, kamu bisa aja '
 ]);
 }
 /* humor: candaan diikuti, bukan fallback info */
 if (ctx.name && Math.random() < 0.5) return pick('wkN', [
 'Hahaha, ada-ada aja kamu ' + ctx.name + ' ',
 'Haha, santai banget nih ' + ctx.name + ' ',
 'kamu ini ya ',
 'HAHAHA iya nih, santuy kan obrolannya '
 ]);
 return pick('wk', id? A.laugh : ['Haha, got me there!', 'Looks like we became the entertainment here!', 'Mission to make you laugh: accomplished!']);
 }
 case 'venueFacility':
 ctx.topics.push('venueFacility');
 return facilityAnswer(qs, id);
 case 'confused2':
 return pick('c2', id? A.confused2 : ['Let me explain again!']);
 case 'agree2':
 return pick('a2', id? A.agree2 : ['Nice, let\'s go!']);
 case 'decline2':
 return pick('d2', id? A.decline2 : ['No problem! I\'m here anytime.']);
 case 'gabut':
 return pick('gb', id? A.gabut : ['Bored? Same.']);
 case 'capek':
 return pick('cp', id? A.capek : ['Hang in there!']);
 case 'lagiApa':
 return pick('la', id? A.lagiApa : ['Just waiting for the next game.']);
 case 'pindah':
 return pick('pd', id? A.pindah : ['Welcome to Jakarta!']);
 case 'sukaBasket':
 return pick('sb', id? A.sukaBasket : ['Long-time hooper!']);
 case 'outOfTopic':
 return pick('oot', id? A.outOfTopic : A_EN.outOfTopic);
 case 'jagoNonton':
 return pick('jn2', id? [
 'nahh, posisi paling aman itu Yang penting dukungannya full.',
 'HAHAHA jago nonton itu skill juga kok Mungkin level MVP penonton.',
 'auto jadi analis basket nih '
 ] : [
 'Haha, the safest position Full support counts!'
 ]);
 case 'cariGebetan':
 return pick('cg', id? [
 'Waduhhh, misi utamanya basket apa cari chemistry nih?.',
 'HAHAHA duo misi nih. Semoga dapat teman main sekaligus teman cerita '
 ] : [
 'Whoa, is the mission basketball or finding chemistry?',
 'Haha double mission. Hope you find a playing partner and a friend.'
 ]);
 case 'sad':
 return pick('sd', id? A.sad : ['Take care of yourself first.']);
 case 'gameAsk': {
 /* mood gate: jangan ajak main kalau sedang serius/sedih */
 if (ctx.topics.includes('sad')) return pick('sd', id? A.sad : ['Take care first.']);
 if (/pantun|poem|rhyme/i.test(q)) return id? (pick('pn', A.pantun) + '\n' + pick('inv', A.gameAfterInvite)) : (pick('pne2', A.pantunEN) + '\n' + pick('inve2', A.gameAfterInviteEN));
 if (/joke/i.test(q)) return pick('jk', id? A.jokes : ['Haha, got one for you!']);
 return startGame(/emoji/i.test(q)? 'emoji' : 'riddle', id);
 }
 }

 /* 6) TIDAK ADA intent ? bukan otomatis FAQ!
 Kalau baru selesai permainan / pengunjung baru saja menolak ajakan,
 pertahankan suasana santai - jangan jatuh ke fallback FAQ. */
 if (!hitId){
 const recentInvite = ctx.topics.some(x => x === 'gameRound' || x === 'declined' || x === 'talkOnly');
 /* PROMPT: pertanyaan LOKASI/BIAYA/JOIN tertangkap intent di atas - blok
    santai ini tidak boleh menelan "Mainnya di mana?", "Where do you
    play?", "Do you have a map?" saat baru selesai game. */
 /* RECOVERY FIX 2: tambah kata komunitas/toba/bedanya/kerjasama -
    pertanyaan dasar seperti "Apa itu TOBA Community?" / "How can I
    collaborate?" tidak boleh ditelan blok santai game. */
 const hasRealAsk = /(dimana|di ?mana|lokasi|maps?|alamat|jadwal|kapan|biaya|berapa|gabung|daftar|join|membership|where|how much|when|schedule|price|cost|jersey|merch|gallery|foto|galeri|event|community|komunitas|toba|bedanya|beda apa|difference|collaborate|kerja sama|kolaborasi|participate|siapa|who)/i.test(q);
 if (recentInvite && !hasRealAsk && raw.split(/\s+/).length <= 6){
 return pick('keep', id? [
 'Hehe, santai aja Ngobrol aja yuk, nggak harus soal TOBA terus.',
 'oke, kita santuy aja Ada lagi yang mau diomongin?',
 'Boleh banget ngobrol santai Cerita aja, aku dengerin.'
 ] : [
 'Sure, let\'s keep it casual. Chat about anything - not just TOBA.',
 'Haha okay, chilling. Anything else you want to talk about?',
 'Casual chat works for me. Go ahead, I\'m listening.'
 ]);
 }
 /* Prompt 20 FIX: fallback TOBI.engine lama menjawab "outside my court"
    untuk pertanyaan TOBA yang jelas (pricing/location/eligibility).
    Jawab pakai quickTopicAnswer DULU sebelum menyerah ke engine lama. */
 if (hasRealAsk){
 const pivot = quickTopicAnswer(raw);
 if (pivot) return pivot;
 /* FINAL SAFETY NET: quickTopicAnswer belum mencakup aboutToba /
    partnership-detail - jawab dari bank resmi, JANGAN jatuh ke
    fallback generik (root cause "Apa itu TOBA Community?" &
    "Bagaimana cara kerja sama?" dijawab santai). */
 if (/toba|komunitas|community/i.test(q)){
  ctx.topics.push('aboutToba');
  return id? pickF('abt2', A.aboutToba) : pick('abt2e', A_EN.aboutToba);
 }
 if (/kerja sama|kolaborasi|collaborat|partnership|sponsor/i.test(q)){
  ctx.topics.push('partnershipInfo');
  window.tobiPersona.lastIntent = 'partnershipInfo';
  return id? pickF('pt3', A.partnershipInfo) : pick('pt3e', A.partnershipInfoEN);
 }
 }
 return null; /* benar-benar tidak jelas ? engine lama */
 }
 /* FIX EXTRA BRACE: kurung tutup berlebih dihapus (error SyntaxError) */
 return null; /* Prompt 20 FIX: switch tanpa case cocok TIDAK BOLEH
    return undefined - engine lama mengartikannya gagal dan menjawab
    "outside my court". Null = serahkan ke engine lama dengan benar. */
 } /* akhir tobiPersonaHandle */

 /* ekspor API publik (chips & welcome) - wrapper handle sudah didefinisikan di atas */
 window.tobiPersona.chips = chips;
 window.tobiPersona.welcome = welcome;

 /* faqPrefix: dideklarasikan sebelum dipakai (sebelumnya di akhir IIFE,
 tidak terjangkau oleh blok shortMsg yang memanggilnya lebih awal). */
 function faqPrefix(id){
 return pick('pre', id
? ['', 'Oke! ', 'Nahh, ini yang kamu cari: ', 'Ohh, paham. Begini: ']
 : ['', 'Sure. ', 'Good question. ']);
 }
})();
/* =====================================================================
   TOBI CORRECTION - launcher dihapus, chat dibuka dari link HELP
   (drawer navbar & footer). Launcher floating bola basket hilang total;
   panel chat & seluruh engine TOBI tetap dipakai (satu instance global).
   ===================================================================== */
(function tobiHelpBridge(){
  if (window.__tobiHelpBridge) return;
  window.__tobiHelpBridge = true;

  /* wrapper open/close yang jujur: hanya true saat panel benar-benar terlihat */
  function tobiOpen(){
    try {
      const panel = document.getElementById('tobiPanel');
      if (!panel) return false;
      if (typeof window.toggleChat === 'function') window.toggleChat(true);
      if (typeof window.tobiAssistantToggle === 'function') window.tobiAssistantToggle(true);
      if (panel.hidden) panel.hidden = false;
      panel.style.removeProperty('display');
      return !panel.hidden;
    } catch(_) { return false; }
  }
  function tobiClose(){
    try {
      if (typeof window.toggleChat === 'function') window.toggleChat(false);
      if (typeof window.tobiAssistantToggle === 'function') window.tobiAssistantToggle(false);
      const panel = document.getElementById('tobiPanel');
      if (panel && !panel.hidden) panel.hidden = true;
    } catch(_){}
  }
  window.openTobiChat = tobiOpen;
  window.closeTobiChat = tobiClose;

  function wire(){
    /* hapus launcher (kalau masih ada di HTML) */
    const l = document.getElementById('tobiLauncher');
    if (l) { l.remove(); }
    document.querySelectorAll('.tobi-launcher').forEach(el => el.remove());

    const onHelp = (ev) => {
      ev.preventDefault();
      const nav = document.getElementById('mainNav');
      if (window.closeNav && nav && nav.classList.contains('open')) window.closeNav();
      document.body.style.removeProperty('overflow');
      document.documentElement.style.removeProperty('overflow');
      if (!tobiOpen()) {
        /* panel belum ada (masih menunggu intro) -> tunggu lalu buka */
        let tries = 0;
        const t = setInterval(() => {
          if (tobiOpen() || ++tries > 80) clearInterval(t);
        }, 125);
      }
      const input = document.getElementById('tobiInput');
      if (input) setTimeout(() => input.focus(), 220);
      /* NAVIGATE TO PAGE WITH NO OTHER PATH: bila panel belum terpasang
         (intro belum selesai), coba lagi berkala sampai panel merespons. */
      if (!document.getElementById('tobiPanel')) {
        let tries2 = 0;
        const t2 = setInterval(() => {
          if (document.getElementById('tobiPanel') || ++tries2 > 80) {
            clearInterval(t2);
            if (document.getElementById('tobiPanel')) tobiOpen();
          }
        }, 125);
      }
    };
    const bind = () => {
      const navHelp = document.getElementById('navHelpLink');
      const footHelp = document.getElementById('footerHelpLink');
      if (navHelp) { navHelp.style.display = ''; navHelp.addEventListener('click', onHelp); }
      if (footHelp) { footHelp.style.display = ''; footHelp.addEventListener('click', onHelp); }
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind, { once: true });
    else bind();
  }

  /* jalan setelah DOM siap; juga dipasang ulang saat bahasa berubah */
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire, { once: true });
  else wire();
  document.addEventListener('toba:langchange', () => {
    const navHelp = document.getElementById('navHelpLink');
    const footHelp = document.getElementById('footerHelpLink');
    if (navHelp) { navHelp.style.display = ''; }
    if (footHelp) { footHelp.style.display = ''; }
  });
})();

