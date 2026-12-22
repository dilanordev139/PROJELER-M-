// Lenis Smooth Scroll + GSAP ScrollTrigger Integration
let lenis = null;
if (typeof Lenis !== "undefined" && typeof gsap !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);

  lenis = new Lenis({
    duration: 1.1,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true
  });

  lenis.on("scroll", ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);
}

// Smooth Anchor Navigation via Lenis
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    const targetId = anchor.getAttribute("href");
    if (!targetId || targetId === "#") return;
    const targetEl = document.querySelector(targetId);
    if (!targetEl) return;
    e.preventDefault();
    if (lenis) {
      lenis.scrollTo(targetEl, { offset: -72 });
    } else {
      targetEl.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// Navbar Shadow
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (navbar) {
    navbar.classList.toggle("scrolled", window.scrollY > 12);
  }
});

// Mobile Menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// GSAP Animations, SplitText, ScrollTrigger Scrub & CountUp
if (typeof gsap !== "undefined") {
  // 1. GSAP ScrollTrigger Scrub Progress Bar
  const progressEl = document.getElementById("scrollProgress");
  if (progressEl) {
    gsap.to(progressEl, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.25
      }
    });
  }

  // 2. GSAP Hero Photo Parallax
  if (document.querySelector(".hero-photo")) {
    gsap.to(".hero-photo", {
      yPercent: 10,
      scale: 1.06,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });
  }

  // 3. ReactBits-style SplitText Hero Headline Reveal
  const splitHeading = document.querySelector(".split-text");
  if (splitHeading) {
    const walkNodes = (node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const text = node.textContent;
        if (!text.trim()) return;
        const frag = document.createDocumentFragment();
        text.split(/(\s+)/).forEach((part) => {
          if (part.trim()) {
            const span = document.createElement("span");
            span.className = "split-word";
            span.textContent = part;
            frag.appendChild(span);
          } else {
            frag.appendChild(document.createTextNode(part));
          }
        });
        node.replaceWith(frag);
      } else if (node.nodeType === Node.ELEMENT_NODE && node.tagName !== "BR") {
        Array.from(node.childNodes).forEach(walkNodes);
      }
    };
    Array.from(splitHeading.childNodes).forEach(walkNodes);

    gsap.from(".split-word", {
      y: 28,
      opacity: 0,
      duration: 0.7,
      stagger: 0.06,
      ease: "power3.out",
      clearProps: "transform"
    });
  }

  if (document.querySelector(".gsap-hero")) {
    gsap.from(".gsap-hero", {
      y: 20,
      opacity: 0,
      duration: 0.7,
      stagger: 0.08,
      delay: 0.15,
      ease: "power3.out",
      clearProps: "transform"
    });
  }

  if (document.querySelector(".gsap-hero-card")) {
    gsap.from(".gsap-hero-card", {
      y: 24,
      opacity: 0,
      duration: 0.75,
      delay: 0.2,
      ease: "power3.out",
      clearProps: "transform"
    });
  }

  // 4. Staggered Class Cards on Scroll
  if (document.querySelector(".classes-grid")) {
    gsap.from(".class-card", {
      y: 24,
      opacity: 0,
      duration: 0.6,
      stagger: 0.08,
      ease: "power2.out",
      clearProps: "transform",
      scrollTrigger: {
        trigger: ".classes-grid",
        start: "top 85%",
        once: true
      }
    });
  }

  document.querySelectorAll(".gsap-reveal").forEach((el) => {
    gsap.from(el, {
      y: 20,
      opacity: 0,
      duration: 0.65,
      ease: "power2.out",
      clearProps: "transform",
      scrollTrigger: {
        trigger: el,
        start: "top 86%",
        once: true
      }
    });
  });

  document.querySelectorAll(".countup").forEach((el) => {
    const target = Number(el.dataset.target || 0);
    const suffix = el.dataset.suffix || "";
    const obj = { val: 0 };

    gsap.to(obj, {
      val: target,
      duration: 1.4,
      ease: "power2.out",
      scrollTrigger: {
        trigger: el,
        start: "top 90%",
        once: true
      },
      onUpdate: () => {
        const formatted = Math.round(obj.val).toLocaleString("tr-TR");
        el.textContent = `${formatted}${suffix}`;
      }
    });
  });
}

// ReactBits-style Spotlight Card Tracking
document.querySelectorAll(".spotlight-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  });
});

// ReactBits-style Magnet Button Effect
document.querySelectorAll(".magnet").forEach((btn) => {
  btn.addEventListener("mousemove", (e) => {
    const rect = btn.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
    if (typeof gsap !== "undefined") {
      gsap.to(btn, { x, y, duration: 0.25, ease: "power2.out" });
    }
  });
  btn.addEventListener("mouseleave", () => {
    if (typeof gsap !== "undefined") {
      gsap.to(btn, { x: 0, y: 0, duration: 0.35, ease: "elastic.out(1, 0.4)" });
    }
  });
});

// Interactive Animated MEB Driving Exam Track (Parkur)
const parkurDiagram = document.getElementById("parkurDiagram");
if (parkurDiagram) {
  const parkurData = {
    paralel: {
      title: "4 Duba Arası Paralel Park",
      desc: "Adayın iki araç (4 duba) arasındaki boşluğa tek hamlede, dubalara veya kaldırıma çarpmadan aracı paralel şekilde yerleştirmesi beklenir.",
      tips: [
        "Sağ sinyali vererek öndeki dubanın hizasına kadar yanaşın.",
        "Kelebek camdan dubayı görünce direksiyonu tam sağa kırıp geri gelin.",
        "İki tekerleğin de sarı çizginin içinde kalması zorunludur."
      ],
      svg: `
        <svg viewBox="0 0 360 190" width="100%" height="185">
          <rect x="0" y="0" width="360" height="190" rx="8" fill="#0f172a"/>
          <rect x="16" y="135" width="328" height="36" fill="#334155"/>
          <line x1="16" y1="135" x2="344" y2="135" stroke="#f59e0b" stroke-width="3"/>
          <line x1="16" y1="75" x2="344" y2="75" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="10 8" opacity="0.4"/>
          <rect x="115" y="88" width="110" height="44" rx="4" fill="none" stroke="#f59e0b" stroke-width="2" stroke-dasharray="6 4"/>
          <circle cx="115" cy="88" r="5" fill="#ea580c" stroke="#fff" stroke-width="1.5"/>
          <circle cx="225" cy="88" r="5" fill="#ea580c" stroke="#fff" stroke-width="1.5"/>
          <circle cx="115" cy="132" r="5" fill="#ea580c" stroke="#fff" stroke-width="1.5"/>
          <circle cx="225" cy="132" r="5" fill="#ea580c" stroke="#fff" stroke-width="1.5"/>
          <path d="M 275 48 C 245 48, 225 108, 170 110" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="5 4"/>
          <g id="animCar">
            <rect x="-32" y="-16" width="64" height="32" rx="8" fill="#ffffff"/>
            <text x="0" y="4" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">ADAY</text>
          </g>
          <text x="170" y="158" text-anchor="middle" font-size="10" font-weight="700" fill="#cbd5e1">KALDIRIM / SARI ÇİZGİ</text>
        </svg>
      `,
      animate: () => {
        if (typeof gsap === "undefined") return;
        gsap.fromTo("#animCar", { x: 277, y: 46, rotation: 0 }, { x: 170, y: 110, rotation: -12, duration: 1.6, ease: "power2.inOut" });
      }
    },
    lpark: {
      title: "L Park (90° Geri Manevra)",
      desc: "Dar bir koridordan geri vitesle 90 derece dönüş yaparak dubalar arasına aracı ortalayarak sokma ve tekrar öne çıkma aşamasıdır.",
      tips: [
        "Girişte sağ sinyali unutmayın ve aracı koridorun ortasında tutun.",
        "Köşe dubası omuz hizanıza geldiğinde direksiyonu tam sağa çevirin.",
        "Çıkışta istediğiniz kadar ileri-geri hamle hakkınız vardır."
      ],
      svg: `
        <svg viewBox="0 0 360 190" width="100%" height="185">
          <rect x="0" y="0" width="360" height="190" rx="8" fill="#0f172a"/>
          <path d="M 40 30 L 320 30 M 40 85 L 195 85 L 195 170 M 265 85 L 320 85 M 265 85 L 265 170" fill="none" stroke="#f59e0b" stroke-width="2.5"/>
          <circle cx="195" cy="85" r="5" fill="#ea580c" stroke="#fff" stroke-width="1.5"/>
          <circle cx="265" cy="85" r="5" fill="#ea580c" stroke="#fff" stroke-width="1.5"/>
          <circle cx="195" cy="165" r="5" fill="#ea580c" stroke="#fff" stroke-width="1.5"/>
          <circle cx="265" cy="165" r="5" fill="#ea580c" stroke="#fff" stroke-width="1.5"/>
          <path d="M 95 56 C 210 56, 230 85, 230 140" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="5 4"/>
          <g id="animCar">
            <rect x="-30" y="-14" width="60" height="28" rx="7" fill="#ffffff"/>
            <text x="0" y="4" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">ADAY</text>
          </g>
        </svg>
      `,
      animate: () => {
        if (typeof gsap === "undefined") return;
        const tl = gsap.timeline();
        tl.fromTo("#animCar", { x: 95, y: 56, rotation: 0 }, { x: 225, y: 62, rotation: 0, duration: 0.8, ease: "power1.inOut" })
          .to("#animCar", { x: 230, y: 132, rotation: 90, duration: 1.1, ease: "power2.inOut" });
      }
    },
    geri25: {
      title: "25 Metre Düz Geri Sürüş",
      desc: "Belirlenen şerit çizgilerine basmadan ve aracı sağa-sola taşırmadan 25 metre boyunca düz bir hat üzerinde geri gitme manevrasıdır.",
      tips: [
        "Aracı durdurduğunuzda direksiyonun tam düz olduğundan emin olun.",
        "Sadece aynalara veya sadece arkaya bakmak yerine ikisini dengeli kullanın.",
        "Çok küçük direksiyon düzeltmeleriyle şerit içinde kalın."
      ],
      svg: `
        <svg viewBox="0 0 360 190" width="100%" height="185">
          <rect x="0" y="0" width="360" height="190" rx="8" fill="#0f172a"/>
          <line x1="30" y1="60" x2="330" y2="60" stroke="#f59e0b" stroke-width="3"/>
          <line x1="30" y1="130" x2="330" y2="130" stroke="#f59e0b" stroke-width="3"/>
          <line x1="290" y1="95" x2="75" y2="95" stroke="#38bdf8" stroke-width="3" stroke-dasharray="6 4"/>
          <polygon points="75,95 88,88 88,102" fill="#38bdf8"/>
          <g id="animCar">
            <rect x="-34" y="-18" width="68" height="36" rx="8" fill="#ffffff"/>
            <text x="0" y="4" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">25m GERİ</text>
          </g>
        </svg>
      `,
      animate: () => {
        if (typeof gsap === "undefined") return;
        gsap.fromTo("#animCar", { x: 274, y: 95 }, { x: 95, y: 95, duration: 1.6, ease: "power1.inOut" });
      }
    },
    yokus: {
      title: "Eğimli Yolda Kalkış (Yokuş Kalkış)",
      desc: "Adayın yokuş yukarı durduktan sonra aracı 50 cm'den fazla geri kaçırmadan ve motoru stop ettirmeden yeniden hareket ettirmesi gerekir.",
      tips: [
        "Sağ sinyalle durun, kalkışta mutlaka sol sinyal verin.",
        "Manuel araçlarda debriyaj kavrama noktasını (titreme) hissedip freni bırakın.",
        "Aracı 50 cm'den fazla geri kaçırmamak kritik kuraldır."
      ],
      svg: `
        <svg viewBox="0 0 360 190" width="100%" height="185">
          <rect x="0" y="0" width="360" height="190" rx="8" fill="#0f172a"/>
          <polygon points="20,160 340,60 340,160" fill="#1e293b"/>
          <line x1="20" y1="160" x2="340" y2="60" stroke="#f59e0b" stroke-width="3"/>
          <g id="animCar">
            <rect x="-33" y="-15" width="66" height="30" rx="7" fill="#ffffff"/>
            <text x="0" y="4" text-anchor="middle" font-size="9" font-weight="800" fill="#0f172a">KALKIŞ</text>
          </g>
          <text x="265" y="142" font-size="11" font-weight="700" fill="#cbd5e1">%7 EĞİM</text>
        </svg>
      `,
      animate: () => {
        if (typeof gsap === "undefined") return;
        gsap.fromTo("#animCar", { x: 110, y: 118, rotation: -17 }, { x: 255, y: 72, rotation: -17, duration: 1.5, ease: "power2.out" });
      }
    },
    anifren: {
      title: "30 km/s Hızla Ani Fren",
      desc: "Adayın aracı 30 km/s hıza çıkardıktan sonra eğitmenin veya komisyonun komutuyla aracı savurmadan hızlı ve güvenli şekilde durdurmasıdır.",
      tips: [
        "Manuel araçlarda ani frende debriyaj ve frene birlikte basın.",
        "Durduktan sonra aracı 1. vitese alıp sol sinyalle yola devam edin.",
        "Dörtlü ikaz ışıklarını yakmayı unutmayın (komisyon talebine göre)."
      ],
      svg: `
        <svg viewBox="0 0 360 190" width="100%" height="185">
          <rect x="0" y="0" width="360" height="190" rx="8" fill="#0f172a"/>
          <line x1="25" y1="60" x2="335" y2="60" stroke="#ffffff" stroke-width="2" opacity="0.35"/>
          <line x1="25" y1="130" x2="335" y2="130" stroke="#ffffff" stroke-width="2" opacity="0.35"/>
          <rect x="220" y="65" width="85" height="60" fill="rgba(220,38,38,0.22)" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 4"/>
          <text x="262" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="#fca5a5">DURMA ALANI</text>
          <g id="animCar">
            <rect x="-33" y="-16" width="66" height="32" rx="7" fill="#ffffff"/>
            <text x="0" y="4" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">30 km/s</text>
          </g>
        </svg>
      `,
      animate: () => {
        if (typeof gsap === "undefined") return;
        gsap.fromTo("#animCar", { x: 75, y: 95 }, { x: 262, y: 95, duration: 1.1, ease: "power4.out" });
      }
    }
  };

  let currentStage = "paralel";
  const parkurTabs = document.querySelectorAll(".parkur-tab");
  const parkurTitle = document.getElementById("parkurTitle");
  const parkurDesc = document.getElementById("parkurDesc");
  const parkurTips = document.getElementById("parkurTips");
  const replayParkurBtn = document.getElementById("replayParkurBtn");

  function renderParkur(stageKey) {
    const data = parkurData[stageKey];
    if (!data) return;
    currentStage = stageKey;
    parkurTitle.textContent = data.title;
    parkurDesc.textContent = data.desc;
    parkurDiagram.innerHTML = data.svg;
    parkurTips.innerHTML = data.tips.map((t) => `<li>${t}</li>`).join("");
    data.animate();
  }

  parkurTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      parkurTabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      renderParkur(tab.dataset.stage);
    });
  });

  if (replayParkurBtn) {
    replayParkurBtn.addEventListener("click", () => {
      parkurData[currentStage]?.animate();
    });
  }

  renderParkur("paralel");
}

// Interactive License & Timeline Planner (#hesaplayici)
const calcAge = document.getElementById("calcAge");
const calcGoal = document.getElementById("calcGoal");
const calcSchedule = document.getElementById("calcSchedule");

if (calcAge && calcGoal && calcSchedule) {
  const planClassTitle = document.getElementById("planClassTitle");
  const planTheory = document.getElementById("planTheory");
  const planPractice = document.getElementById("planPractice");
  const planDuration = document.getElementById("planDuration");
  const planScheduleText = document.getElementById("planScheduleText");
  const planNote = document.getElementById("planNote");
  const planApplyBtn = document.getElementById("planApplyBtn");

  function updatePlanner() {
    const age = Number(calcAge.value);
    const goal = calcGoal.value;
    const schedule = calcSchedule.value;
    planScheduleText.textContent = schedule;

    let title = "B Sınıfı (Otomatik Vites)";
    let sinifParam = "B (Otomobil - Otomatik)";
    let theory = "34 Saat (E-Sınav Dahil)";
    let practice = "14 Saat Araç + 2 Saat Simülatör";
    let duration = "6 – 8 Hafta";
    let note = "18 yaşını dolduran tüm adaylar B sınıfı otomobil ehliyetine başvurabilir.";

    if (goal === "moto") {
      if (age < 18) {
        title = "A1 Sınıfı (125cc Motosiklet)";
        sinifParam = "A1 (Motosiklet 125cc)";
        practice = "12 Saat (Kapalı Pist + Trafik)";
        note = "16–17 yaş aralığındaki adaylar A1 sınıfı motosiklet ehliyeti alabilir.";
      } else {
        title = "A2 Sınıfı (35 kW Motosiklet)";
        sinifParam = "A2 (Motosiklet)";
        practice = "12 Saat (Kapalı Pist + Trafik)";
        note = "18 yaş ve üzeri adaylar doğrudan A2 sınıfı motosiklet ehliyetine başvurabilir.";
      }
    } else if (goal === "ticari") {
      if (age < 21) {
        title = "B Sınıfı (Ön Koşul Ehliyet)";
        sinifParam = "B (Otomobil - Manuel)";
        note = "C/CE ve D sınıfları için önce B sınıfı ehliyet ve minimum 21/24 yaş şartı aranır.";
      } else if (age < 24) {
        title = "C / CE Sınıfı (Kamyon & Tır)";
        sinifParam = "C / CE (Kamyon / Tır)";
        theory = "Muaf (B Ehliyeti Varsa)";
        practice = "20 Saat (C) / 10 Saat (CE)";
        duration = "4 – 5 Hafta";
        note = "21 yaş ve üzeri B sınıfı sahipleri yazılı sınava girmeden C/CE alabilir.";
      } else {
        title = "D Sınıfı (Otobüs) veya C / CE";
        sinifParam = "D (Otobüs)";
        theory = "Muaf (B Ehliyeti Varsa)";
        practice = "14 Saat Özel Parkur";
        duration = "4 – 5 Hafta";
        note = "24 yaşını dolduran B sınıfı sahipleri D sınıfı otobüs ehliyetine başvurabilir.";
      }
    } else if (age < 18) {
      title = "A1 Sınıfı (16 Yaş İçin Uygun)";
      sinifParam = "A1 (Motosiklet 125cc)";
      practice = "12 Saat (Kapalı Pist + Trafik)";
      note = "Otomobil ehliyeti için 18 yaş şartı vardır. 16–17 yaş için A1 sınıfı uygundur.";
    } else if (goal === "oto_manuel") {
      title = "B Sınıfı (Manuel Vites)";
      sinifParam = "B (Otomobil - Manuel)";
      note = "Manuel ehliyet ile hem manuel hem otomatik vitesli otomobilleri kullanabilirsiniz.";
    }

    planClassTitle.textContent = title;
    planTheory.textContent = theory;
    planPractice.textContent = practice;
    planDuration.textContent = duration;
    planNote.textContent = note;
    planApplyBtn.href = `iletisim.html?sinif=${encodeURIComponent(sinifParam)}`;
  }

  [calcAge, calcGoal, calcSchedule].forEach((el) => el.addEventListener("change", updatePlanner));
  updatePlanner();
}

// License Class Filter (index.html)
const filterBtns = document.querySelectorAll(".filter-btn");
const classCards = document.querySelectorAll(".class-card");

if (filterBtns.length > 0) {
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      classCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.style.display = match ? "flex" : "none";
      });

      if (typeof ScrollTrigger !== "undefined") {
        ScrollTrigger.refresh();
      }
    });
  });
}

// FAQ Accordion (index.html)
document.querySelectorAll(".faq-question").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.closest(".faq-item");
    const answer = item.querySelector(".faq-answer");
    const isOpen = item.classList.contains("open");

    document.querySelectorAll(".faq-item").forEach((other) => {
      other.classList.remove("open");
      other.querySelector(".faq-answer").style.maxHeight = null;
      other.querySelector(".faq-question").setAttribute("aria-expanded", "false");
    });

    if (!isOpen) {
      item.classList.add("open");
      answer.style.maxHeight = answer.scrollHeight + "px";
      btn.setAttribute("aria-expanded", "true");
    }
  });
});

// Interactive E-Sınav Mini Demo (index.html)
const quizCard = document.getElementById("quizCard");
if (quizCard) {
  const quizData = [
    {
      category: "Trafik ve Çevre Bilgisi",
      question: "Aksine bir işaret bulunmadıkça yerleşim yeri içindeki yollarda otomobiller için azami hız sınırı kaç km/saattir?",
      options: ["50 km/s", "70 km/s", "80 km/s", "90 km/s"],
      correct: 0,
      explanation: "Yerleşim yeri içindeki yollarda otomobiller için genel hız sınırı aksi belirtilmedikçe 50 km/saattir."
    },
    {
      category: "İlk Yardım Bilgisi",
      question: "Yetişkin bir kazazedeye uygulanan temel yaşam desteğinde kalp masajı / suni solunum oranı nedir?",
      options: ["15 kalp masajı / 2 suni solunum", "30 kalp masajı / 2 suni solunum", "10 kalp masajı / 1 suni solunum", "20 kalp masajı / 2 suni solunum"],
      correct: 1,
      explanation: "Temel yaşam desteğinde yetişkinler için standart oran 30 kalp masajı ve 2 suni solunumdur (30:2)."
    },
    {
      category: "Araç Tekniği (Motor)",
      question: "Araç gösterge panelinde akü (şarj) ikaz ışığının seyir halindeyken yanması ne anlama gelir?",
      options: [
        "Fren hidroliği azalmıştır",
        "Motor hararet yapmıştır",
        "Şarj sisteminde arıza vardır (Alternatör aküyü şarj etmiyordur)",
        "Yakıt filtresi tıkanmıştır"
      ],
      correct: 2,
      explanation: "Seyir halindeyken akü ışığının yanması alternatör veya V kayışı kaynaklı şarj arızasına işaret eder; araç güvenli şekilde durdurulmalıdır."
    }
  ];

  let currentQ = 0;
  let score = 0;

  const quizCounterEl = document.getElementById("quizCounter");
  const quizCategoryEl = document.getElementById("quizCategory");
  const quizQuestionEl = document.getElementById("quizQuestion");
  const quizOptionsEl = document.getElementById("quizOptions");
  const quizFeedbackEl = document.getElementById("quizFeedback");
  const nextQuestionBtn = document.getElementById("nextQuestionBtn");
  const quizBodyEl = document.getElementById("quizBody");
  const quizResultEl = document.getElementById("quizResult");
  const resultTitleEl = document.getElementById("resultTitle");
  const resultSummaryEl = document.getElementById("resultSummary");
  const restartQuizBtn = document.getElementById("restartQuizBtn");

  function renderQuestion() {
    const item = quizData[currentQ];
    if (quizCounterEl) {
      quizCounterEl.textContent = `${currentQ + 1} / ${quizData.length}`;
    }
    quizCategoryEl.textContent = item.category;
    quizQuestionEl.textContent = item.question;
    quizFeedbackEl.classList.add("hidden");
    nextQuestionBtn.classList.add("hidden");
    quizOptionsEl.innerHTML = "";

    item.options.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.className = "quiz-option";
      btn.textContent = `${String.fromCharCode(65 + idx)}) ${opt}`;
      btn.addEventListener("click", () => handleAnswer(idx, btn));
      quizOptionsEl.appendChild(btn);
    });
  }

  function handleAnswer(selectedIdx, selectedBtn) {
    const item = quizData[currentQ];
    const allBtns = quizOptionsEl.querySelectorAll(".quiz-option");
    allBtns.forEach((b) => (b.disabled = true));

    if (selectedIdx === item.correct) {
      selectedBtn.classList.add("correct");
      score++;
      quizFeedbackEl.textContent = `Doğru yanıt. ${item.explanation}`;
    } else {
      selectedBtn.classList.add("wrong");
      allBtns[item.correct].classList.add("correct");
      quizFeedbackEl.textContent = `Yanlış yanıt. ${item.explanation}`;
    }

    quizFeedbackEl.classList.remove("hidden");
    nextQuestionBtn.textContent = currentQ === quizData.length - 1 ? "Sonucu Görüntüle" : "Sonraki Soru";
    nextQuestionBtn.classList.remove("hidden");
  }

  nextQuestionBtn.addEventListener("click", () => {
    currentQ++;
    if (currentQ < quizData.length) {
      renderQuestion();
    } else {
      showQuizResult();
    }
  });

  function showQuizResult() {
    quizBodyEl.classList.add("hidden");
    quizResultEl.classList.remove("hidden");

    if (score === quizData.length) {
      resultTitleEl.textContent = "Tebrikler, Tam Puan Aldınız";
    } else if (score >= 2) {
      resultTitleEl.textContent = "Başarılı Sonuç";
    } else {
      resultTitleEl.textContent = "Konu Tekrarı Önerilir";
    }
    resultSummaryEl.textContent = `${quizData.length} sorudan ${score} tanesini doğru yanıtladınız. Kayıt sonrası 1.500'den fazla güncel soruya erişebilirsiniz.`;
  }

  restartQuizBtn.addEventListener("click", () => {
    currentQ = 0;
    score = 0;
    quizResultEl.classList.add("hidden");
    quizBodyEl.classList.remove("hidden");
    renderQuestion();
  });

  renderQuestion();
}

// Contact Page: Document Checklist + Form Confirmation (iletisim.html)
const docChecks = document.querySelectorAll(".doc-check");
const docProgressText = document.getElementById("docProgressText");

if (docChecks.length > 0 && docProgressText) {
  docChecks.forEach((chk) => {
    chk.addEventListener("change", () => {
      const checkedCount = Array.from(docChecks).filter((c) => c.checked).length;
      docProgressText.textContent = `${checkedCount} / ${docChecks.length} Hazır`;
    });
  });
}

const contactForm = document.getElementById("contactForm");
const cClassSelect = document.getElementById("cClass");
const formWrapper = document.getElementById("formWrapper");
const formSuccess = document.getElementById("formSuccess");
const successSummary = document.getElementById("successSummary");
const newApplicationBtn = document.getElementById("newApplicationBtn");

if (cClassSelect) {
  const params = new URLSearchParams(window.location.search);
  const sinifParam = params.get("sinif");
  if (sinifParam) {
    const matchOption = Array.from(cClassSelect.options).find((opt) => opt.value === sinifParam);
    if (matchOption) {
      cClassSelect.value = sinifParam;
    }
  }
}

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("cName").value.trim();
    const phone = document.getElementById("cPhone").value.trim();
    const selectedClass = document.getElementById("cClass").value;
    const callTime = document.getElementById("cTime").value;

    if (formWrapper && formSuccess && successSummary) {
      successSummary.textContent = `Sayın ${name}, ${selectedClass} programı için ön kaydınız oluşturuldu. Danışmanımız ${callTime.toLowerCase()} ${phone} numarasından sizinle iletişime geçecektir.`;
      formWrapper.classList.add("hidden");
      formSuccess.classList.remove("hidden");
    } else {
      showToast(`Teşekkürler ${name}. ${selectedClass} ön kaydınız alındı.`);
    }
    contactForm.reset();
  });
}

if (newApplicationBtn && formWrapper && formSuccess) {
  newApplicationBtn.addEventListener("click", () => {
    formSuccess.classList.add("hidden");
    formWrapper.classList.remove("hidden");
  });
}

// Toast helper
let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 4200);
}
