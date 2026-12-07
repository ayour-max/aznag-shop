const DEFAULT_COLORS = ["Noir", "Beige", "Marron", "Bordeaux", "Bleu marine"];
const DEFAULT_SIZES = ["M", "L", "XL", "XXL", "XXXL"];

const AZNAG_PRODUCTS = [
  {
    id: 1,
    name: "JUPE YARA",
    category: "Jupe",
    price: 220,
    image: "EB98DD17-77E3-4509-B69B-3A00C98DC49F.png",
    images: [
      "0B882A45-B5B8-43AF-AC86-1FD4AF94FB65.png",
      "0B882A45-B5B8-43AF-AC86-1FD4AF94FB65.png",
      "A6B72847-559F-423B-A23C-3198E53F38C1.png",
      "A5C63900-F439-4D63-B10B-FCC3DDDAB4F3.png",
      "F724338D-50A8-4A5E-9953-FBDD78F9E7DD.png"
    ],
    colors: DEFAULT_COLORS,
    sizes: DEFAULT_SIZES
  },
  {
    id: 2,
    name: "ENSEMBLE MASILYA",
    category: "Ensemble",
    price: 250,
    image: "AEA118ED-F205-49AA-A050-8343F7330186.png",
    images: ["AEA118ED-F205-49AA-A050-8343F7330186.png"],
    colors: DEFAULT_COLORS,
    sizes: DEFAULT_SIZES
  },
  {
    id: 3,
    name: "ENSEMBLE YARA",
    category: "Ensemble",
    price: 300,
    image: "EFE99354-D6E5-4553-A14A-DA5EA138824C.png",
    images: ["EFE99354-D6E5-4553-A14A-DA5EA138824C.png"],
    colors: DEFAULT_COLORS,
    sizes: DEFAULT_SIZES
  },
  {
    id: 4,
    name: "ENSEMBLE TELLA",
    category: "Ensemble",
    price: 300,
    image: "CB6DE3D6-F1A6-4917-9AD2-5017F93A3EC3.png",
    images: ["CB6DE3D6-F1A6-4917-9AD2-5017F93A3EC3.png"],
    colors: DEFAULT_COLORS,
    sizes: DEFAULT_SIZES
  },
  {
    id: 5,
    name: "ENSEMBLE SAMAR",
    category: "Ensemble",
    price: 300,
    image: "",
    images: [],
    colors: DEFAULT_COLORS,
    sizes: DEFAULT_SIZES
  },
  {
    id: 6,
    name: "ROBE ATENA",
    category: "Robe",
    price: 229,
    image: "1B177F75-2A58-4EDF-AD90-F327C324F5F9.png",
    images: ["1B177F75-2A58-4EDF-AD90-F327C324F5F9.png"],
    colors: DEFAULT_COLORS,
    sizes: DEFAULT_SIZES
  },
  {
    id: 7,
    name: "ROBE SILIN",
    category: "Robe",
    price: 229,
    image: "BFA9E12B-E5BC-4DE1-BC1A-5B51FA070ADC.png",
    images: ["BFA9E12B-E5BC-4DE1-BC1A-5B51FA070ADC.png"],
    colors: DEFAULT_COLORS,
    sizes: DEFAULT_SIZES
  },
  {
    id: 8,
    name: "ROBE SIRIN",
    category: "Robe",
    price: 229,
    image: "F51335A2-4DBD-47F7-9D58-CDE7CEFCFE2B.png",
    images: ["F51335A2-4DBD-47F7-9D58-CDE7CEFCFE2B.png"],
    colors: DEFAULT_COLORS,
    sizes: DEFAULT_SIZES
  },
  {
    id: 9,
    name: "ROBE NATIR",
    category: "Robe",
    price: 229,
    image: "CF2E4DDA-BA03-49D5-BE42-AFFE3BB1CDC1.png",
    images: ["CF2E4DDA-BA03-49D5-BE42-AFFE3BB1CDC1.png"],
    colors: DEFAULT_COLORS,
    sizes: DEFAULT_SIZES
  },
  {
    id: 10,
    name: "ABAYA ASSIL",
    category: "Abaya",
    price: 259,
    image: "34BCB05A-6ABB-406D-9A93-EED87305706F.png",
    images: ["34BCB05A-6ABB-406D-9A93-EED87305706F.png"],
    colors: DEFAULT_COLORS,
    sizes: DEFAULT_SIZES
  },
  {
    id: 11,
    name: "ABAYA TINASS",
    category: "Abaya",
    price: 259,
    image: "",
    images: [],
    colors: DEFAULT_COLORS,
    sizes: DEFAULT_SIZES
  },
  {
    id: 12,
    name: "ABAYA ASILL",
    category: "Abaya",
    price: 259,
    image: "",
    images: [],
    colors: DEFAULT_COLORS,
    sizes: DEFAULT_SIZES
  }
];

window.products = AZNAG_PRODUCTS;
/* AZNAG SHOP — طبقة الأنميشن (لا تعدّل أي دالة أصلية) */
(function () {
  var root = document.documentElement;
  root.classList.add('motion'); // يفعّل إخفاء البطاقات قبل ظهورها

  var T = {
    fr: 'Veuillez remplir tous les champs',
    en: 'Please fill in all fields',
    ar: 'المرجو ملء جميع الحقول'
  };

  /* Toast */
  var toastEl, toastTimer;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'azn-toast';
      toastEl.setAttribute('role', 'status');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2400);
  }
  window.alert = toast; // كل alert() الأصلية تصبح Toast أنيقاً

  document.addEventListener('DOMContentLoaded', function () {
    var body = document.body;

    /* Header عند التمرير */
    var header = document.querySelector('header');
    var onScroll = function () { header.classList.toggle('scrolled', window.scrollY > 24); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ظهور البطاقات عند التمرير */
    var box = document.getElementById('products');
    var loadPhase = true, seen = {};
    window.addEventListener('load', function () { setTimeout(function () { loadPhase = false; }, 400); });

    var io = 'IntersectionObserver' in window
      ? new IntersectionObserver(function (entries, o) {
          entries.forEach(function (e) {
            if (!e.isIntersecting) return;
            e.target.classList.add('in');
            seen[e.target.dataset.name] = 1;
            o.unobserve(e.target);
          });
        }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' })
      : null;

    function scanCards() {
      box.querySelectorAll('.card:not([data-m])').forEach(function (c, i) {
        c.dataset.m = 1;
        c.style.setProperty('--i', i % 4);
        var h = c.querySelector('h3');
        c.dataset.name = h ? h.textContent : '';
        if (!io) { c.classList.add('in'); return; }
        if (loadPhase && seen[c.dataset.name]) { // إعادة رسم أولية: بدون إعادة الأنميشن
          c.classList.add('in', 'instant');
          requestAnimationFrame(function () { requestAnimationFrame(function () { c.classList.remove('instant'); }); });
        } else {
          io.observe(c);
        }
      });
    }
    new MutationObserver(scanCards).observe(box, { childList: true });
    scanCards();

    /* قفل التمرير + Esc */
    var layers = document.querySelectorAll('.overlay, .picker-overlay, .size-overlay, .drawer-backdrop');
    var sync = function () { body.classList.toggle('locked', !!document.querySelector('.overlay.show, .picker-overlay.show, .size-overlay.show, .drawer-backdrop.show')); };
    var mo = new MutationObserver(sync);
    layers.forEach(function (el) { mo.observe(el, { attributes: true, attributeFilter: ['class'] }); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') layers.forEach(function (el) { el.classList.remove('show'); });
    });

    /* نبضة السلة عند زيادة العدد */
    var count = document.getElementById('count'), btn = document.querySelector('.cartbtn'), last = 0;
    new MutationObserver(function () {
      var n = parseInt(count.textContent, 10) || 0;
      if (n > last) { btn.classList.remove('bump'); void btn.offsetWidth; btn.classList.add('bump'); }
      last = n;
    }).observe(count, { childList: true, characterData: true, subtree: true });

    /* اهتزاز الحقول الناقصة (يلفّ الدوال الأصلية دون تغييرها) */
    function wrap(fnName, ids) {
      var orig = window[fnName];
      if (typeof orig !== 'function') return;
      window[fnName] = function () {
        ids.forEach(function (id) {
          var el = document.getElementById(id);
          el.classList.remove('invalid');
          if (!el.value.trim() && (id !== 'complaintName')) { void el.offsetWidth; el.classList.add('invalid'); }
        });
        return orig.apply(this, arguments);
      };
    }
    wrap('sendOrder', ['customer', 'phone', 'city', 'address']);
    wrap('sendComplaint', ['complaintMsg']);
    document.addEventListener('input', function (e) { e.target.classList && e.target.classList.remove('invalid'); });
  });
})();
