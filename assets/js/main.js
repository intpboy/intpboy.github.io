/* ============================================================
   Junpyo Hong — homepage interactions
   - EN/KO i18n (text lives in the I18N dictionary below)
   - language toggle (persisted in localStorage)
   - BibTeX expand + copy-to-clipboard
   - publication filter (International / Domestic / All)
   Values may contain HTML; they are authored here (no user input),
   so innerHTML is safe.
   ============================================================ */

const I18N = {
  "hero.name": { en: "Junpyo Hong", ko: "홍준표" },
  "hero.bio": {
    en: "Hi! I'm Junpyo Hong, an undergraduate researcher at the Vision &amp; Learning Lab (VLLab), " +
        "Kyung Hee University, advised by Prof.&nbsp;Jinwoo&nbsp;Choi. I'm completing a double major in " +
        "Artificial Intelligence (B.S.) and International Trade (B.A.).",
    ko: "안녕하세요! 경희대학교 Vision &amp; Learning Lab (VLLab)에서 최진우 교수님 지도로 연구하는 " +
        "학부연구생 홍준표입니다. 인공지능(B.S.)과 국제통상학(B.A.)을 복수전공하고 있습니다."
  },
  "hero.interests": {
    en: "My research interests span computer vision, eXplainable AI, and Robotics.",
    ko: "컴퓨터 비전, 설명가능 AI(XAI), 로보틱스에 관심이 있습니다."
  },

  "sec.news": { en: "News", ko: "소식" },
  "news.neurips": {
    en: "Our paper <strong>TraCE</strong> is accepted to <strong>NeurIPS 2026</strong>!",
    ko: "논문 <strong>TraCE</strong>가 <strong>NeurIPS 2026</strong>에 게재 승인되었습니다!"
  },
  "news.samsung": {
    en: "With gratitude and fond memories, I left <strong>Samsung Electronics</strong> to begin a new journey in research.",
    ko: "정든 <strong>삼성전자</strong>를 감사한 마음으로 떠나, 연구자로서 새로운 여정을 시작했습니다."
  },

  "sec.pubs": { en: "Publications", ko: "논문" },
  "pubs.note": {
    en: "<sup>†</sup> co-first author · <sup>*</sup> corresponding author.",
    ko: "<sup>†</sup> 공동 제1저자 · <sup>*</sup> 교신저자."
  },
  "pubtab.intl":     { en: "International", ko: "국제" },
  "pubtab.domestic": { en: "Domestic", ko: "국내" },
  "pubtab.all":      { en: "All", ko: "전체" },
  "pub.trace.tldr": {
    en: "Concepts defined over motion trajectories give video-understanding models human-interpretable explanations.",
    ko: "모션 궤적 위에서 정의된 개념으로, 비디오 이해 모델에 사람이 해석 가능한 설명을 제공합니다."
  },
  "pub.ofcbm.award": { en: "Paper Award", ko: "논문상" },
  "pub.ofcbm.tldr": {
    en: "Motion concepts discovered by clustering dense optical flow turn a video action recognizer into an " +
        "interpretable concept-bottleneck model — with no loss in accuracy.",
    ko: "조밀 광학 흐름을 군집화해 발견한 모션 개념으로, 정확도 손실 없이 비디오 행동 인식 모델을 " +
        "해석 가능한 개념 병목 모델로 만듭니다."
  },
  "pub.pilotvla.tldr": {
    en: "A training-free, test-time method that steers a frozen flow-matching VLA policy by optimizing " +
        "only its initial action noise toward the target direction — no weight updates, no demonstrations.",
    ko: "가중치 업데이트나 시연 없이, 초기 행동 노이즈만 목표 방향으로 최적화하여 고정된 flow-matching " +
        "VLA 정책을 테스트 시점에 조향하는 방법입니다."
  },

  "sec.awards":        { en: "Honors &amp; Awards", ko: "수상 이력" },
  "award.kcc": { en: "Paper Award", ko: "논문상" },
  "award.capstone":    { en: "Capstone Design Competition Award", ko: "캡스톤 디자인 경진대회 수상" },
  "award.khuggle":     { en: "4th Place, KHUGGLE 2025 Kaggle Competition", ko: "KHUGGLE 2025 캐글 대회 4위" },
  "award.khuggle.org": {
    en: "Diffusion-model knowledge distillation · Kyung Hee University",
    ko: "확산모델 지식 증류 · 경희대학교"
  },

  "sec.cv":       { en: "Education &amp; Experience", ko: "학력 및 경력" },
  "word.present": { en: "Present", ko: "현재" },
  "cv.research": {
    en: "Undergraduate Research Intern, Vision &amp; Learning Lab (VLLab)",
    ko: "학부연구생, Vision &amp; Learning Lab (VLLab)"
  },
  "cv.research.sub": {
    en: " — Kyung Hee University, advised by Prof. Jinwoo Choi. Computer vision &amp; video understanding.",
    ko: " — 경희대학교, 최진우 교수님 지도. 컴퓨터 비전 및 비디오 이해."
  },
  "cv.bs": {
    en: "B.A. in International Trade &amp; B.S. in Artificial Intelligence (Double Major)",
    ko: "국제통상학 학사 &amp; 인공지능 학사 (복수전공)"
  },
  "cv.bs.sub":      { en: " — Kyung Hee University", ko: " — 경희대학교" },
  "cv.samsung": {
    en: "Samsung Electronics, Global Infrastructure Division",
    ko: "삼성전자 Global Infrastructure Division"
  },
  "cv.samsung.sub": {
    en: " — Infrastructure management for semiconductor manufacturing.",
    ko: " — 반도체 제조 인프라 관리."
  }
};

const LANG_KEY = "jh-lang";

function applyLang(lang) {
  if (lang !== "en" && lang !== "ko") lang = "en";
  const root = document.documentElement;
  root.setAttribute("lang", lang);
  root.setAttribute("data-lang", lang);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const entry = I18N[el.getAttribute("data-i18n")];
    if (entry && entry[lang] != null) el.innerHTML = entry[lang];
  });
  document.querySelectorAll(".lang__opt").forEach((opt) => {
    opt.classList.toggle("is-active", opt.getAttribute("data-lang") === lang);
  });

  try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
}

function initLang() {
  let lang = "en";
  try { lang = localStorage.getItem(LANG_KEY) || "en"; } catch (e) {}
  applyLang(lang);
  const btn = document.getElementById("langToggle");
  if (btn) {
    btn.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-lang") === "en" ? "ko" : "en";
      applyLang(next);
    });
  }
}

function initPubTabs() {
  const tabs = Array.from(document.querySelectorAll(".pubtab"));
  const pubs = Array.from(document.querySelectorAll("#publications .pub"));
  if (!tabs.length || !pubs.length) return;

  function show(cat) {
    pubs.forEach((p) => {
      const pc = p.getAttribute("data-cat");
      p.hidden = !(cat === "all" || pc === cat);
    });
    tabs.forEach((t) => {
      const on = t.getAttribute("data-cat") === cat;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  tabs.forEach((t) => t.addEventListener("click", () => show(t.getAttribute("data-cat"))));
  show("international"); // default: international first
}

document.addEventListener("DOMContentLoaded", () => {
  initLang();
  initPubTabs();
});
