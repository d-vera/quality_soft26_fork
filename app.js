// Software Quality Platform - Main JavaScript Application

// --- ISO/IEC 25010 Product Quality Model Data ---
const isoCharacteristics = [
  {
    id: "functional",
    category: "functional",
    name: "Functional Suitability",
    icon: "fa-sliders",
    tag: "Product Functionality",
    description: "Degree to which a product provides functions that meet stated and implied needs when used under specified conditions.",
    subCharacteristics: ["Functional Completeness", "Functional Correctness", "Functional Appropriateness"],
    metrics: "Defect rates in functional tests, feature implementation ratio, requirement coverage."
  },
  {
    id: "performance",
    category: "technical",
    name: "Performance Efficiency",
    icon: "fa-gauge-high",
    tag: "Speed & Resources",
    description: "Performance relative to the amount of resources used under stated conditions.",
    subCharacteristics: ["Time Behaviour (Latency/Response)", "Resource Utilization (CPU/RAM)", "Capacity (Throughput)"],
    metrics: "Response time (p95/p99), memory leak rate, requests per second (RPS), CPU saturation."
  },
  {
    id: "compatibility",
    category: "technical",
    name: "Compatibility",
    icon: "fa-object-group",
    tag: "Interoperability",
    description: "Degree to which a product, system or component can exchange information with other products/systems, and/or perform its required functions while sharing environment.",
    subCharacteristics: ["Co-existence", "Interoperability"],
    metrics: "API compatibility score, multi-browser test passing rate, cross-platform UI integrity."
  },
  {
    id: "usability",
    category: "functional",
    name: "Usability",
    icon: "fa-user-check",
    tag: "User Experience",
    description: "Degree to which a product can be used by specified users to achieve specified goals with effectiveness, efficiency and satisfaction.",
    subCharacteristics: ["Appropriateness Recognizability", "Learnability", "Operability", "User Error Protection", "Accessibility (WCAG)"],
    metrics: "Task completion rate, System Usability Scale (SUS) score, WCAG 2.1 compliance."
  },
  {
    id: "reliability",
    category: "security",
    name: "Reliability",
    icon: "fa-shield-heart",
    tag: "Dependability",
    description: "Degree to which a system performs specified functions under specified conditions for a specified period of time.",
    subCharacteristics: ["Maturity", "Availability (SLA)", "Fault Tolerance", "Recoverability (MTTR/MTBF)"],
    metrics: "Mean Time Between Failures (MTBF), Mean Time to Recover (MTTR), Uptime percentage (99.99%)."
  },
  {
    id: "security",
    category: "security",
    name: "Security",
    icon: "fa-lock",
    tag: "Protection & Trust",
    description: "Degree to which a product protects information and data so that persons/other systems have the degree of data access appropriate to their types and levels of authorization.",
    subCharacteristics: ["Confidentiality", "Integrity", "Non-repudiation", "Accountability", "Authenticity"],
    metrics: "Vulnerability count (CVEs), penetration test findings, encryption strength (TLS 1.3)."
  },
  {
    id: "maintainability",
    category: "technical",
    name: "Maintainability",
    icon: "fa-wrench",
    tag: "Code Quality",
    description: "Degree of effectiveness and efficiency with which a product can be modified by intended maintainers.",
    subCharacteristics: ["Modularity", "Reusability", "Analysability", "Modifiability", "Testability"],
    metrics: "Cyclomatic complexity, Code duplication %, Technical Debt ratio, Unit Test Coverage %."
  },
  {
    id: "portability",
    category: "technical",
    name: "Portability",
    icon: "fa-arrows-rotate",
    tag: "Adaptability",
    description: "Degree of effectiveness and efficiency with which a system, product or component can be transferred from one hardware, software or operational environment to another.",
    subCharacteristics: ["Adaptability", "Installability", "Replaceability"],
    metrics: "Containerization support (Docker), environment deployment time, dependency OS independence."
  }
];

// --- Quiz Questions ---
const quizQuestions = [
  {
    question: "Which discipline in Software Quality is process-oriented and focuses on defect prevention?",
    options: ["Quality Control (QC)", "Quality Assurance (QA)", "User Acceptance Testing (UAT)", "Software Refactoring"],
    answerIndex: 1,
    explanation: "Quality Assurance (QA) is proactive and process-oriented, focusing on establishing practices to prevent defects before code is written."
  },
  {
    question: "In the ISO/IEC 25010 standard, which characteristic evaluates CPU, RAM usage, and response latency?",
    options: ["Usability", "Maintainability", "Performance Efficiency", "Portability"],
    answerIndex: 2,
    explanation: "Performance Efficiency evaluates time behaviour (latency), resource utilization (CPU/RAM), and capacity."
  },
  {
    question: "What does Cyclomatic Complexity measure in software engineering?",
    options: ["The total lines of code in a file", "The number of linearly independent paths through a code module", "The percentage of memory consumed by execution", "The cost of cloud infrastructure"],
    answerIndex: 1,
    explanation: "Cyclomatic Complexity measures the number of decision branches (paths) through code, indicating maintainability and risk."
  },
  {
    question: "What is the key difference between Verification and Validation?",
    options: [
      "Verification asks 'Are we building the product right?'; Validation asks 'Are we building the right product?'",
      "Verification is done by end users; Validation is done by developers",
      "Verification requires test automation; Validation is always manual",
      "There is no difference between the two terms"
    ],
    answerIndex: 0,
    explanation: "Verification ensures adherence to specifications and design docs, while Validation ensures the product satisfies real user requirements."
  },
  {
    question: "Which level of testing resides at the base of the Software Testing Pyramid due to speed and low cost?",
    options: ["End-to-End (E2E) Testing", "System Integration Testing", "Unit Testing", "Performance Load Testing"],
    answerIndex: 2,
    explanation: "Unit Testing resides at the base of the testing pyramid because unit tests run in milliseconds, are cheap to maintain, and isolate small functions."
  }
];

// --- Application Logic Initialization ---
document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initMobileMenu();
  renderIsoCards("all");
  initIsoFilters();
  initModalHandlers();
  initQualityCalculator();
  initCodeSandbox();
  initQuiz();
});

// --- Theme Toggle ---
function initThemeToggle() {
  const themeBtn = document.getElementById("themeToggleBtn");
  const themeIcon = document.getElementById("themeIcon");
  
  const savedTheme = localStorage.getItem("qs_theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);
  updateThemeIcon(savedTheme);

  themeBtn.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("qs_theme", newTheme);
    updateThemeIcon(newTheme);
  });

  function updateThemeIcon(theme) {
    if (theme === "light") {
      themeIcon.className = "fa-solid fa-sun";
      themeIcon.style.color = "#f59e0b";
    } else {
      themeIcon.className = "fa-solid fa-moon";
      themeIcon.style.color = "#38bdf8";
    }
  }
}

// --- Mobile Navigation ---
function initMobileMenu() {
  const menuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");

  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  document.querySelectorAll("#navLinks a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
    });
  });
}

// --- Render ISO 25010 Cards ---
function renderIsoCards(filter) {
  const container = document.getElementById("isoGrid");
  container.innerHTML = "";

  const filtered = filter === "all" 
    ? isoCharacteristics 
    : isoCharacteristics.filter(item => item.category === filter);

  filtered.forEach(item => {
    const card = document.createElement("div");
    card.className = "glass-card iso-card";
    card.setAttribute("data-id", item.id);

    const subPills = item.subCharacteristics
      .slice(0, 3)
      .map(sub => `<span class="sub-pill">${sub}</span>`)
      .join("");

    card.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: flex-start;">
        <span class="card-tag">${item.tag}</span>
        <i class="fa-solid ${item.icon}" style="font-size: 1.4rem; color: var(--accent-blue);"></i>
      </div>
      <h3>${item.name}</h3>
      <p style="font-size: 0.88rem; color: var(--text-secondary); margin-bottom: 0.75rem;">${item.description}</p>
      <div class="iso-sub-list">
        ${subPills}
        ${item.subCharacteristics.length > 3 ? `<span class="sub-pill">+${item.subCharacteristics.length - 3} more</span>` : ''}
      </div>
    `;

    card.addEventListener("click", () => openIsoModal(item));
    container.appendChild(card);
  });
}

// --- ISO Filters ---
function initIsoFilters() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const category = btn.getAttribute("data-filter");
      renderIsoCards(category);
    });
  });
}

// --- Modal Popup Logic ---
function openIsoModal(item) {
  const modal = document.getElementById("isoModal");
  const content = document.getElementById("modalContent");

  const subItemsHTML = item.subCharacteristics
    .map(sub => `<li style="margin-bottom: 0.3rem;"><i class="fa-solid fa-check" style="color: var(--accent-emerald); margin-right: 0.5rem;"></i>${sub}</li>`)
    .join("");

  content.innerHTML = `
    <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem;">
      <i class="fa-solid ${item.icon}" style="font-size: 2rem; color: var(--accent-blue);"></i>
      <div>
        <span style="font-size: 0.8rem; color: var(--accent-purple); font-weight: 700; text-transform: uppercase;">${item.tag}</span>
        <h2 style="font-size: 1.6rem;">${item.name}</h2>
      </div>
    </div>
    <p style="color: var(--text-secondary); margin-bottom: 1.5rem; line-height: 1.5;">${item.description}</p>
    
    <h4 style="margin-bottom: 0.5rem; color: var(--text-primary);">Sub-characteristics:</h4>
    <ul style="list-style: none; padding: 0; margin-bottom: 1.5rem; font-size: 0.95rem;">
      ${subItemsHTML}
    </ul>

    <h4 style="margin-bottom: 0.5rem; color: var(--text-primary);">Key Metrics & Measurement:</h4>
    <div style="background: rgba(255,255,255,0.05); padding: 0.8rem 1rem; border-radius: var(--radius-md); font-size: 0.9rem; color: var(--accent-blue); border: 1px solid var(--border-color);">
      <i class="fa-solid fa-chart-simple" style="margin-right: 0.4rem;"></i> ${item.metrics}
    </div>
  `;

  modal.classList.add("active");
}

function initModalHandlers() {
  const modal = document.getElementById("isoModal");
  const closeBtn = document.getElementById("modalCloseBtn");

  closeBtn.addEventListener("click", () => modal.classList.remove("active"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("active");
  });
}

// --- Interactive Quality Calculator ---
function initQualityCalculator() {
  const inputCoverage = document.getElementById("inputCoverage");
  const inputComplexity = document.getElementById("inputComplexity");
  const inputDoc = document.getElementById("inputDoc");
  const inputCi = document.getElementById("inputCi");
  const inputDefects = document.getElementById("inputDefects");

  const valCoverage = document.getElementById("valCoverage");
  const valComplexity = document.getElementById("valComplexity");
  const valDoc = document.getElementById("valDoc");
  const valCi = document.getElementById("valCi");
  const valDefects = document.getElementById("valDefects");

  const gaugeScore = document.getElementById("gaugeScore");
  const gaugeCircle = document.getElementById("gaugeCircle");
  const calcStatus = document.getElementById("calcStatus");
  const recommendationsList = document.getElementById("recommendationsList");

  function calculateScore() {
    const cov = parseFloat(inputCoverage.value);
    const comp = parseFloat(inputComplexity.value);
    const doc = parseFloat(inputDoc.value);
    const ci = parseFloat(inputCi.value);
    const def = parseFloat(inputDefects.value);

    // Display values
    valCoverage.textContent = `${cov}%`;
    valComplexity.textContent = comp;
    valDoc.textContent = `${doc}%`;
    valCi.textContent = `${ci}%`;
    valDefects.textContent = def;

    // Weighted Formula:
    // Coverage: 25%, Complexity penalty: 20%, Doc: 15%, CI/CD: 20%, Defect penalty: 20%
    const covScore = cov * 0.25;
    
    // Complexity score: 1-5 is 100%, 6-10 is 80%, 11-15 is 50%, >15 is 20%
    let compScore = 100;
    if (comp > 5 && comp <= 10) compScore = 80;
    else if (comp > 10 && comp <= 15) compScore = 55;
    else if (comp > 15) compScore = Math.max(10, 100 - (comp * 4));
    const compWeighted = compScore * 0.20;

    const docScore = doc * 0.15;
    const ciScore = ci * 0.20;

    // Defects penalty: 0 defects = 100 score, >5 defects = 0 score
    const defScore = Math.max(0, 100 - (def * 18));
    const defWeighted = defScore * 0.20;

    const totalScore = Math.round(covScore + compWeighted + docScore + ciScore + defWeighted);

    // Update UI Gauge (dasharray 565 max)
    gaugeScore.textContent = totalScore;
    const maxOffset = 565;
    const newOffset = maxOffset - (maxOffset * (totalScore / 100));
    gaugeCircle.style.strokeDashoffset = newOffset;

    // Update Status Badge & Recommendations
    let statusText = "EXCELLENT";
    let statusBg = "rgba(16, 185, 129, 0.15)";
    let statusColor = "var(--accent-emerald)";
    let recs = [];

    if (totalScore >= 85) {
      statusText = "PRODUCTION READY";
      statusBg = "rgba(16, 185, 129, 0.15)";
      statusColor = "var(--accent-emerald)";
    } else if (totalScore >= 70) {
      statusText = "ACCEPTABLE WITH RISKS";
      statusBg = "rgba(245, 158, 11, 0.15)";
      statusColor = "var(--accent-amber)";
    } else {
      statusText = "HIGH TECHNICAL DEBT";
      statusBg = "rgba(244, 63, 94, 0.15)";
      statusColor = "var(--accent-rose)";
    }

    calcStatus.textContent = statusText;
    calcStatus.style.background = statusBg;
    calcStatus.style.color = statusColor;

    // Build dynamic recommendations
    if (cov < 75) recs.push(`<li><i class="fa-solid fa-circle-exclamation" style="color: var(--accent-amber);"></i> Test coverage is ${cov}%. Aim for at least 80% on critical business logic.</li>`);
    else recs.push(`<li><i class="fa-solid fa-circle-check" style="color: var(--accent-emerald);"></i> Great test coverage (${cov}%).</li>`);

    if (comp > 10) recs.push(`<li><i class="fa-solid fa-triangle-exclamation" style="color: var(--accent-rose);"></i> High cyclomatic complexity (${comp}). Refactor deeply nested code into smaller functions.</li>`);

    if (def > 1.5) recs.push(`<li><i class="fa-solid fa-bug" style="color: var(--accent-rose);"></i> Unresolved defect density is high (${def}/KLOC). Prioritize bug triage.</li>`);

    if (ci < 70) recs.push(`<li><i class="fa-solid fa-gears" style="color: var(--accent-amber);"></i> Enhance CI/CD automation to run unit, lint, and security checks on pull requests.</li>`);

    recommendationsList.innerHTML = recs.join("");
  }

  [inputCoverage, inputComplexity, inputDoc, inputCi, inputDefects].forEach(slider => {
    slider.addEventListener("input", calculateScore);
  });

  calculateScore();
}

// --- Code Complexity Sandbox Analyzer ---
function initCodeSandbox() {
  const codeInput = document.getElementById("codeInput");
  const metricComplexity = document.getElementById("metricComplexity");
  const metricMaintainability = document.getElementById("metricMaintainability");
  const metricTechDebt = document.getElementById("metricTechDebt");
  const metricDecisionPoints = document.getElementById("metricDecisionPoints");

  function analyzeCode() {
    const code = codeInput.value;
    if (!code.trim()) {
      metricComplexity.textContent = "1";
      metricMaintainability.textContent = "100";
      metricTechDebt.textContent = "0 hrs";
      metricDecisionPoints.textContent = "0";
      return;
    }

    // Count decision points regex: if, else if, for, while, catch, &&, ||, case, ternary ?
    const keywords = code.match(/\b(if|else\s+if|for|while|catch|case)\b/g) || [];
    const operators = code.match(/(&&|\|\||\?)/g) || [];
    
    const decisionCount = keywords.length + operators.length;
    const cyclomaticComplexity = 1 + decisionCount;

    // Lines of code
    const lines = code.split("\n").filter(line => line.trim().length > 0).length;

    // Maintainability Index (simplified Halstead/Cyclomatic metric estimate)
    // MI = 171 - 5.2 * ln(Halstead Volume) - 0.23 * (Cyclomatic) - 16.2 * ln(LOC)
    let rawMI = 171 - (0.23 * cyclomaticComplexity) - (16.2 * Math.log(lines || 1));
    let maintainabilityIndex = Math.max(10, Math.min(100, Math.round(rawMI)));

    // Technical debt calculation: ~0.2 hours per decision point above threshold 5 + LOC factor
    let debtHours = 0;
    if (cyclomaticComplexity > 4) {
      debtHours += (cyclomaticComplexity - 4) * 0.25;
    }
    if (lines > 30) {
      debtHours += (lines - 30) * 0.02;
    }

    metricComplexity.textContent = cyclomaticComplexity;
    metricDecisionPoints.textContent = decisionCount;
    metricMaintainability.textContent = maintainabilityIndex;
    metricTechDebt.textContent = `${debtHours.toFixed(1)} hrs`;
  }

  codeInput.addEventListener("input", analyzeCode);
  analyzeCode();
}

// --- Interactive Knowledge Quiz ---
let currentQuizIndex = 0;
let quizScore = 0;
let optionSelected = false;

function initQuiz() {
  renderQuestion();
}

function renderQuestion() {
  optionSelected = false;
  const qData = quizQuestions[currentQuizIndex];
  
  document.getElementById("quizProgress").textContent = `Question ${currentQuizIndex + 1} of ${quizQuestions.length}`;
  document.getElementById("quizScoreText").textContent = `Score: ${quizScore}`;
  document.getElementById("quizQuestion").textContent = qData.question;
  
  const optionsContainer = document.getElementById("quizOptions");
  const explanationBox = document.getElementById("quizExplanation");
  const nextBtn = document.getElementById("quizNextBtn");

  explanationBox.style.display = "none";
  nextBtn.style.display = "none";
  optionsContainer.innerHTML = "";

  const letters = ["A", "B", "C", "D"];

  qData.options.forEach((optText, idx) => {
    const optDiv = document.createElement("div");
    optDiv.className = "quiz-option";
    optDiv.innerHTML = `
      <span class="option-letter">${letters[idx]}</span>
      <span>${optText}</span>
    `;

    optDiv.addEventListener("click", () => handleAnswerSelect(idx, optDiv));
    optionsContainer.appendChild(optDiv);
  });
}

function handleAnswerSelect(selectedIndex, element) {
  if (optionSelected) return;
  optionSelected = true;

  const qData = quizQuestions[currentQuizIndex];
  const allOptions = document.querySelectorAll(".quiz-option");
  const explanationBox = document.getElementById("quizExplanation");
  const nextBtn = document.getElementById("quizNextBtn");

  if (selectedIndex === qData.answerIndex) {
    element.classList.add("correct");
    quizScore += 20;
    explanationBox.innerHTML = `<strong><i class="fa-solid fa-circle-check" style="color: var(--accent-emerald);"></i> Correct!</strong> ${qData.explanation}`;
  } else {
    element.classList.add("wrong");
    allOptions[qData.answerIndex].classList.add("correct");
    explanationBox.innerHTML = `<strong><i class="fa-solid fa-circle-xmark" style="color: var(--accent-rose);"></i> Incorrect.</strong> ${qData.explanation}`;
  }

  document.getElementById("quizScoreText").textContent = `Score: ${quizScore}`;
  explanationBox.style.display = "block";

  if (currentQuizIndex < quizQuestions.length - 1) {
    nextBtn.innerHTML = `Next Question <i class="fa-solid fa-arrow-right"></i>`;
    nextBtn.onclick = () => {
      currentQuizIndex++;
      renderQuestion();
    };
  } else {
    nextBtn.innerHTML = `Restart Quiz <i class="fa-solid fa-rotate-right"></i>`;
    nextBtn.onclick = () => {
      currentQuizIndex = 0;
      quizScore = 0;
      renderQuestion();
    };
  }
  nextBtn.style.display = "inline-flex";
}
