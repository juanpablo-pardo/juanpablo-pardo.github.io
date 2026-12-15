(() => {
  'use strict';

  /* ========================================================================
     1. Translations (strictly synchronized with both Spanish & English CVs)
     ======================================================================== */
  const translations = {
    es: {
      'page.title': 'Juan Pablo Pardo Pérez — Inteligencia Artificial',
      'nav.education': 'Educación',
      'nav.experience': 'Experiencia',
      'nav.skills': 'Hard Skills',
      'nav.additional': 'Trayectoria',
      'nav.contact': 'Contacto',
      'contact.email': 'Correo',
      'contact.phone': 'Teléfono',
      'hero.badgeRing': 'INTELIGENCIA ARTIFICIAL · USC · 2024 · ',
      'education.item1.type': 'Grado',
      'education.item2.type': 'Máster',
      'experience.teachingTag': 'Docencia',
      'footer.kicker': 'Contacto',
      'footer.cta': '¿Hablamos?',
      'footer.ctaSub': 'Abierto a proyectos, colaboraciones e investigación en Inteligencia Artificial.',

      'hero.eyebrow': 'Grado en Inteligencia Artificial · USC',
      'hero.subtitle':
        'Grado en Inteligencia Artificial (Universidad de Santiago de Compostela) y Máster de Inteligencia Artificial en Investigación Clínica (Tech Global University).',
      'hero.cvEs': 'Currículum (Español)',
      'hero.cvEn': 'Resume (English)',
      'hero.badgeScore': '9,94/10',
      'hero.badgeHonors': 'Matrícula de Honor',
      'hero.badgeLangs': 'Inglés · 6 idiomas',

      'metrics.degree': 'Grado en Inteligencia Artificial',
      'metrics.master': 'Máster IA en Investigación Clínica',
      'metrics.olympiad': 'Olimpiada Informática Gallega',
      'metrics.languages': 'Idiomas (ES, GL, EN, DE, FR, IT)',

      'education.title': 'Educación',
      'education.subtitle': 'Formación universitaria y especialización en Inteligencia Artificial.',
      'education.item1.date': '2024 – Presente',
      'education.item1.title': 'Grado en Inteligencia Artificial',
      'education.item1.org': 'Universidad de Santiago de Compostela',
      'education.item2.date': '2025',
      'education.item2.title': 'Máster de Inteligencia Artificial en Investigación Clínica',
      'education.item2.org': 'Tech Global University',

      'experience.title': 'Experiencia Laboral y Proyectos Profesionales',
      'experience.subtitle': 'Desarrollo técnico en navegación autónoma y labor docente en matemáticas y tecnología.',
      'experience.featured.badge': 'Proyecto Profesional',
      'experience.featured.date': '2025 – Presente',
      'experience.featured.desc':
        'Motor de guiado autónomo y navegación 3D para UAVs que optimiza trayectorias multi-altura en entornos urbanos, integrando dinámica de fluidos (CFD), indexación espacial y planificación sobre grafos multicapa.',
      'experience.featured.tag1': 'Navegación 3D UAV',
      'experience.featured.tag2': 'Trayectorias multi-altura',
      'experience.featured.tag4': 'Indexación espacial',
      'experience.featured.tag5': 'Grafos multicapa',
      'experience.teaching1.date': '2025 – Presente',
      'experience.teaching1.title': 'Profesor de tecnología',
      'experience.teaching1.org': 'Play Code Academy',
      'experience.teaching2.date': '2024 – Presente',
      'experience.teaching2.title': 'Profesor particular',
      'experience.teaching2.org': 'Matemáticas y tecnología',

      'skills.title': 'Hard Skills',
      'skills.subtitle': 'Competencias técnicas en Inteligencia Artificial e idiomas.',
      'skills.aiTitle': 'Inteligencia Artificial',
      'skills.ai1': 'Python',
      'skills.ai2': 'Matemáticas Avanzadas',
      'skills.ai3': 'Algoritmos de Machine Learning',
      'skills.ai4': 'Redes Neuronales',
      'skills.ai5': 'Frameworks de IA (TensorFlow, PyTorch)',
      'skills.ai6': 'Agentes Autónomos',
      'skills.langTitle': 'Idiomas',
      'skills.lang1': 'Castellano',
      'skills.lang2': 'Gallego',
      'skills.lang3': 'Inglés',
      'skills.lang4': 'Alemán',
      'skills.lang5': 'Francés',
      'skills.lang6': 'Italiano',
      'skills.native': 'Nativo',
      'skills.basic': 'Básico',

      'additional.title': 'Experiencia Secundaria y Soft Skills',
      'additional.subtitle': 'Reconocimientos académicos, debate y liderazgo, formación musical y voluntariado.',
      'additional.filterAll': 'Todo',
      'additional.filterAcademic': 'Académica',
      'additional.filterLeadership': 'Liderazgo y Debate',
      'additional.filterMusic': 'Musical',
      'additional.filterVolunteer': 'Voluntariado',

      'additional.academic.title': 'Académica',
      'additional.academic.item1.stat': '9,94',
      'additional.academic.item1.title': 'Matrícula de Honor',
      'additional.academic.item1.desc': 'Bachillerato Científico-Tecnológico Manuel Peleteiro (9,94 de media).',
      'additional.academic.item2.stat': '3ª',
      'additional.academic.item2.title': 'Olimpiada Informática Gallega',
      'additional.academic.item2.desc': '3ª Posición.',

      'additional.leadership.title':
        'Liderazgo, Debate, Oratoria, Comunicación, Pensamiento Crítico y Capacidad Didáctica',
      'additional.soft.s1': 'Liderazgo',
      'additional.soft.s2': 'Debate',
      'additional.soft.s3': 'Oratoria',
      'additional.soft.s4': 'Comunicación',
      'additional.soft.s5': 'Pensamiento Crítico',
      'additional.soft.s6': 'Capacidad Didáctica',
      'additional.leadership.item1.title': 'Modelo de Parlamento Europeo',
      'additional.leadership.item1.desc':
        'Presidente de las sesiones escolar, autonómica y nacional en el Congreso de los Diputados.',
      'additional.leadership.item2.title': 'Modelo gallego de Naciones Unidas',
      'additional.leadership.item2.desc': 'Delegado en la Asamblea General.',
      'additional.leadership.item3.title': 'Liga de Debate CICAE',
      'additional.leadership.item3.desc': 'Orador y juez en la fase nacional de debate en inglés.',
      'additional.leadership.item4.title': 'Modelo de Parlamento Europeo',
      'additional.leadership.item4.desc':
        'Delegado en las sesiones escolar, autonómica y nacional en el Congreso de los Diputados.',
      'additional.leadership.item5.date': 'Programa Escolar',
      'additional.leadership.item5.title': 'Programa de debate escolar Manuel Peleteiro',
      'additional.leadership.item5.desc': 'Juez de mesa e instructor.',

      'additional.music.title': 'Musical',
      'additional.music.item1.title': 'Grado Profesional — Viola',
      'additional.music.item1.desc': 'Grado Profesional en la especialidad de Viola.',
      'additional.music.item2.title': 'Grado Profesional — Percusión',
      'additional.music.item2.desc': 'Grado Profesional en la especialidad de Percusión.',
      'additional.music.item3.title': 'Curso de Especialización Instrumental',
      'additional.music.item3.desc': 'Escuela de Altos Estudios Musicales en la especialidad de Viola.',

      'additional.volunteer.title': 'Programas de Voluntariado',
      'additional.volunteer.date': '2024 – Presente',
      'additional.volunteer.desc':
        'Voluntario en programa de apoyo socioeducativo a niños y adolescentes en riesgo de exclusión social.',

      'footer.top': 'Volver arriba ↑',
      'toast.copied': 'Copiado al portapapeles'
    },
    en: {
      'page.title': 'Juan Pablo Pardo Pérez — Artificial Intelligence',
      'nav.education': 'Education',
      'nav.experience': 'Experience',
      'nav.skills': 'Hard Skills',
      'nav.additional': 'Background',
      'nav.contact': 'Contact',
      'contact.email': 'Email',
      'contact.phone': 'Phone',
      'hero.badgeRing': 'ARTIFICIAL INTELLIGENCE · USC · 2024 · ',
      'education.item1.type': "Bachelor's",
      'education.item2.type': "Master's",
      'experience.teachingTag': 'Teaching',
      'footer.kicker': 'Contact',
      'footer.cta': "Let's talk.",
      'footer.ctaSub': 'Open to projects, collaborations and research in Artificial Intelligence.',

      'hero.eyebrow': "Bachelor's in Artificial Intelligence · USC",
      'hero.subtitle':
        "Bachelor's Degree in Artificial Intelligence (University of Santiago de Compostela) and Master's Degree in Artificial Intelligence in Clinical Research (Tech Global University).",
      'hero.cvEs': 'Curriculum (Spanish)',
      'hero.cvEn': 'Resume (English)',
      'hero.badgeScore': '9.94/10',
      'hero.badgeHonors': 'Honors with Distinction',
      'hero.badgeLangs': 'English · 6 languages',

      'metrics.degree': "Bachelor's in Artificial Intelligence",
      'metrics.master': "Master's in AI in Clinical Research",
      'metrics.olympiad': 'Galician Informatics Olympiad',
      'metrics.languages': 'Languages (ES, GL, EN, DE, FR, IT)',

      'education.title': 'Education',
      'education.subtitle': 'University studies and specialization in Artificial Intelligence.',
      'education.item1.date': '2024 – Present',
      'education.item1.title': "Bachelor's Degree in Artificial Intelligence",
      'education.item1.org': 'University of Santiago de Compostela',
      'education.item2.date': '2025',
      'education.item2.title': "Master's Degree in Artificial Intelligence in Clinical Research",
      'education.item2.org': 'Tech Global University',

      'experience.title': 'Work Experience and Professional Projects',
      'experience.subtitle': 'Autonomous 3D navigation engineering and mathematics & technology teaching.',
      'experience.featured.badge': 'Professional Project',
      'experience.featured.date': '2025 – Present',
      'experience.featured.desc':
        'Autonomous guidance and 3D navigation engine for UAVs that optimizes multi-altitude trajectories in urban environments, integrating computational fluid dynamics (CFD), spatial indexing, and planning on multilayer graphs.',
      'experience.featured.tag1': '3D UAV Navigation',
      'experience.featured.tag2': 'Multi-altitude trajectories',
      'experience.featured.tag4': 'Spatial indexing',
      'experience.featured.tag5': 'Multilayer graphs',
      'experience.teaching1.date': '2025 – Present',
      'experience.teaching1.title': 'Technology Teacher',
      'experience.teaching1.org': 'Play Code Academy',
      'experience.teaching2.date': '2024 – Present',
      'experience.teaching2.title': 'Private Tutor',
      'experience.teaching2.org': 'Mathematics and technology',

      'skills.title': 'Hard Skills',
      'skills.subtitle': 'Technical competencies in Artificial Intelligence and languages.',
      'skills.aiTitle': 'Artificial Intelligence',
      'skills.ai1': 'Python',
      'skills.ai2': 'Advanced Mathematics',
      'skills.ai3': 'Machine Learning Algorithms',
      'skills.ai4': 'Neural Networks',
      'skills.ai5': 'AI Frameworks (TensorFlow, PyTorch)',
      'skills.ai6': 'Autonomous Agents',
      'skills.langTitle': 'Languages',
      'skills.lang1': 'Spanish',
      'skills.lang2': 'Galician',
      'skills.lang3': 'English',
      'skills.lang4': 'German',
      'skills.lang5': 'French',
      'skills.lang6': 'Italian',
      'skills.native': 'Native',
      'skills.basic': 'Basic',

      'additional.title': 'Additional Experience and Soft Skills',
      'additional.subtitle': 'Academic distinctions, debate and leadership, musical training, and volunteering.',
      'additional.filterAll': 'All',
      'additional.filterAcademic': 'Academic',
      'additional.filterLeadership': 'Leadership & Debate',
      'additional.filterMusic': 'Music',
      'additional.filterVolunteer': 'Volunteering',

      'additional.academic.title': 'Academic',
      'additional.academic.item1.stat': '9.94',
      'additional.academic.item1.title': 'Honors with Distinction',
      'additional.academic.item1.desc': 'Manuel Peleteiro Scientific-Technological Baccalaureate (9.94/10 average).',
      'additional.academic.item2.stat': '3rd',
      'additional.academic.item2.title': 'Galician Informatics Olympiad',
      'additional.academic.item2.desc': '3rd Place.',

      'additional.leadership.title':
        'Leadership, Debating, Public Speaking, Communication, Critical Thinking, and Teaching Skills',
      'additional.soft.s1': 'Leadership',
      'additional.soft.s2': 'Debating',
      'additional.soft.s3': 'Public Speaking',
      'additional.soft.s4': 'Communication',
      'additional.soft.s5': 'Critical Thinking',
      'additional.soft.s6': 'Teaching Skills',
      'additional.leadership.item1.title': 'Model European Parliament',
      'additional.leadership.item1.desc':
        'President of the school, regional, and national sessions at the Congress of Deputies.',
      'additional.leadership.item2.title': 'Galician Model United Nations',
      'additional.leadership.item2.desc': 'Delegate in the General Assembly.',
      'additional.leadership.item3.title': 'CICAE Debate League',
      'additional.leadership.item3.desc': 'Speaker and judge in the national English debating phase.',
      'additional.leadership.item4.title': 'Model European Parliament',
      'additional.leadership.item4.desc':
        'Delegate in the school, regional, and national sessions at the Congress of Deputies.',
      'additional.leadership.item5.date': 'School Program',
      'additional.leadership.item5.title': 'Manuel Peleteiro School Debate Program',
      'additional.leadership.item5.desc': 'Chairperson and instructor.',

      'additional.music.title': 'Music',
      'additional.music.item1.title': 'Professional Degree — Viola',
      'additional.music.item1.desc': 'Professional Degree in Viola.',
      'additional.music.item2.title': 'Professional Degree — Percussion',
      'additional.music.item2.desc': 'Professional Degree in Percussion.',
      'additional.music.item3.title': 'Instrumental Specialization Course',
      'additional.music.item3.desc': 'School of Higher Musical Studies, specializing in Viola.',

      'additional.volunteer.title': 'Volunteer Programs',
      'additional.volunteer.date': '2024 – Present',
      'additional.volunteer.desc':
        'Volunteer in a socio-educational support program for children and adolescents at risk of social exclusion.',

      'footer.top': 'Back to top ↑',
      'toast.copied': 'Copied to clipboard'
    }
  };

  let currentLang = 'es';

  function applyLanguage(lang) {
    if (!translations[lang]) return;
    currentLang = lang;
    const dict = translations[lang];

    document.documentElement.lang = lang;
    document.title = dict['page.title'];

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    try {
      localStorage.setItem('lang', lang);
    } catch (e) {}
  }

  /* ========================================================================
     2. Theme Toggle
     ======================================================================== */
  function initTheme() {
    const toggle = document.getElementById('theme-toggle');
    if (!toggle) return;

    toggle.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const next = isDark ? 'light' : 'dark';
      if (next === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
      try {
        localStorage.setItem('theme', next);
      } catch (e) {}
    });
  }

  /* ========================================================================
     3. Mobile Menu & Active Section Scroll-Spy
     ======================================================================== */
  function initNavigation() {
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');

    if (menuToggle && navLinks) {
      const closeMenu = () => {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      };

      menuToggle.addEventListener('click', () => {
        const open = navLinks.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', String(open));
      });

      navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeMenu);
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMenu();
      });
    }

    // Scroll spy
    const sections = Array.from(document.querySelectorAll('main section[id]'));
    const links = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
    if (!sections.length || !links.length) return;

    const updateActiveLink = () => {
      const scrollY = window.scrollY + 140;
      let currentId = '';

      for (const sec of sections) {
        if (sec.offsetTop <= scrollY) {
          currentId = sec.id;
        }
      }

      links.forEach((link) => {
        const active = link.getAttribute('href') === `#${currentId}`;
        link.classList.toggle('active', active);
      });
    };

    window.addEventListener('scroll', updateActiveLink, { passive: true });
    updateActiveLink();
  }

  /* ========================================================================
     4. Scroll Reveal, Header State & Scroll Progress
     ======================================================================== */
  function initScrollEffects() {
    const header = document.querySelector('.site-header');
    const bar = document.getElementById('scroll-progress-bar');
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (header) header.classList.toggle('is-scrolled', y > 8);
      if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
      ticking = false;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
    window.addEventListener('resize', update);
    update();
  }

  function initReveal() {
    const revealEls = document.querySelectorAll('.reveal');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  /* ========================================================================
     6. Copy-to-Clipboard & Toast Notification
     ======================================================================== */
  let toastTimer = null;

  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2200);
  }

  function initCopyButtons() {
    document.querySelectorAll('[data-copy]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const value = btn.getAttribute('data-copy');
        if (!value) return;

        try {
          await navigator.clipboard.writeText(value);
          showToast(`${translations[currentLang]['toast.copied']}: ${value}`);
        } catch (e) {
          const input = document.createElement('input');
          input.value = value;
          document.body.appendChild(input);
          input.select();
          document.execCommand('copy');
          document.body.removeChild(input);
          showToast(`${translations[currentLang]['toast.copied']}: ${value}`);
        }
      });
    });
  }

  /* ========================================================================
     7. Ventilaito Lab — 3D Multilayer Graph & CFD Trajectory Visualization
     ======================================================================== */
  function initUavCanvas() {
    const canvas = document.getElementById('uav-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let rafId = null;
    let visible = true;

    // 3D isometric projection helper
    function project(x, y, z, rot) {
      const cos = Math.cos(rot);
      const sin = Math.sin(rot);
      const rx = x * cos - z * sin;
      const rz = x * sin + z * cos;
      const scale = Math.min(width, height) * 0.34;
      return {
        x: width * 0.5 + rx * scale,
        y: height * 0.53 + rz * scale * 0.44 - y * scale * 0.65
      };
    }

    // Multi-altitude waypoint trajectory (UAV climbing & weaving across 3 altitude layers)
    const waypoints = [
      { x: -0.95, y: -0.55, z: 0.72 },
      { x: -0.52, y: -0.55, z: 0.25 },
      { x: -0.25, y: 0.0, z: 0.38 },
      { x: 0.12, y: 0.0, z: -0.18 },
      { x: 0.36, y: 0.55, z: -0.05 },
      { x: 0.74, y: 0.55, z: -0.52 },
      { x: 0.96, y: 0.55, z: -0.78 }
    ];

    function samplePath(t) {
      const total = waypoints.length - 1;
      const scaled = t * total;
      const idx = Math.min(Math.floor(scaled), total - 1);
      const localT = scaled - idx;
      const a = waypoints[idx];
      const b = waypoints[idx + 1];
      const smooth = localT * localT * (3 - 2 * localT);
      return {
        x: a.x + (b.x - a.x) * smooth,
        y: a.y + (b.y - a.y) * smooth,
        z: a.z + (b.z - a.z) * smooth
      };
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw(timeMs) {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);

      const t = timeMs * 0.00045;
      const rot = 0.55 + Math.sin(t * 0.7) * 0.16;
      const layers = [-0.55, 0.0, 0.55];

      // 1. Draw 3 stacked spatial-index grid layers
      layers.forEach((ly, layerIdx) => {
        ctx.strokeStyle =
          layerIdx === 1 ? 'rgba(241, 238, 231, 0.2)' : 'rgba(241, 238, 231, 0.11)';
        ctx.lineWidth = 1;

        for (let g = -1; g <= 1; g += 0.5) {
          const p1 = project(g, ly, -1, rot);
          const p2 = project(g, ly, 1, rot);
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();

          const q1 = project(-1, ly, g, rot);
          const q2 = project(1, ly, g, rot);
          ctx.beginPath();
          ctx.moveTo(q1.x, q1.y);
          ctx.lineTo(q2.x, q2.y);
          ctx.stroke();
        }

        // Spatial nodes on each layer
        ctx.fillStyle = 'rgba(241, 238, 231, 0.38)';
        for (let gx = -1; gx <= 1; gx += 1) {
          for (let gz = -1; gz <= 1; gz += 1) {
            const np = project(gx, ly, gz, rot);
            ctx.beginPath();
            ctx.arc(np.x, np.y, 1.8, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      });

      // 2. Subtle CFD airflow streamlines curving around urban obstacle column
      ctx.lineWidth = 1.1;
      for (let s = 0; s < 5; s++) {
        const yOff = -0.35 + s * 0.2;
        const zOff = -0.65 + s * 0.32;
        ctx.strokeStyle = 'rgba(255, 128, 96, 0.2)';
        ctx.beginPath();
        for (let i = 0; i <= 24; i++) {
          const u = i / 24;
          const x = -1.15 + u * 2.3;
          const wave = Math.sin(u * Math.PI * 2 + t * 3 + s) * 0.14;
          const pt = project(x, yOff + wave * 0.4, zOff + wave, rot);
          if (i === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
      }

      // 3. Vertical inter-layer graph edges at transition waypoints
      ctx.setLineDash([3, 4]);
      ctx.strokeStyle = 'rgba(241, 238, 231, 0.26)';
      ctx.lineWidth = 1;
      waypoints.forEach((wp) => {
        const top = project(wp.x, wp.y, wp.z, rot);
        const base = project(wp.x, -0.55, wp.z, rot);
        ctx.beginPath();
        ctx.moveTo(top.x, top.y);
        ctx.lineTo(base.x, base.y);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // 4. Planned 3D trajectory path
      const projectedWaypoints = waypoints.map((wp) => project(wp.x, wp.y, wp.z, rot));
      const grad = ctx.createLinearGradient(
        projectedWaypoints[0].x,
        projectedWaypoints[0].y,
        projectedWaypoints[projectedWaypoints.length - 1].x,
        projectedWaypoints[projectedWaypoints.length - 1].y
      );
      grad.addColorStop(0, '#f1eee7');
      grad.addColorStop(0.5, '#ffa58c');
      grad.addColorStop(1, '#ff5a36');

      ctx.strokeStyle = grad;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      projectedWaypoints.forEach((pt, idx) => {
        if (idx === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      });
      ctx.stroke();

      // Waypoint markers
      projectedWaypoints.forEach((pt) => {
        ctx.fillStyle = '#161614';
        ctx.strokeStyle = '#ffb39f';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 3.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });

      // 5. Moving UAV beacon along the optimal path
      const progress = (t * 0.55) % 1;
      const uav3d = samplePath(progress);
      const uav = project(uav3d.x, uav3d.y, uav3d.z, rot);

      const halo = ctx.createRadialGradient(uav.x, uav.y, 1, uav.x, uav.y, 18);
      halo.addColorStop(0, 'rgba(255, 106, 71, 0.95)');
      halo.addColorStop(0.45, 'rgba(255, 106, 71, 0.3)');
      halo.addColorStop(1, 'rgba(255, 106, 71, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(uav.x, uav.y, 18, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#fff6f2';
      ctx.beginPath();
      ctx.arc(uav.x, uav.y, 4.2, 0, Math.PI * 2);
      ctx.fill();
    }

    function loop(now) {
      if (visible) {
        draw(now);
      }
      rafId = requestAnimationFrame(loop);
    }

    resize();
    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver(() => {
        resize();
        if (reduceMotion) draw(1200);
      });
      ro.observe(canvas);
    } else {
      window.addEventListener('resize', resize);
    }

    if (reduceMotion) {
      draw(1200);
      return;
    }

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          visible = entries[0].isIntersecting;
        },
        { threshold: 0.05 }
      );
      io.observe(canvas);
    }

    rafId = requestAnimationFrame(loop);
    window.addEventListener('beforeunload', () => {
      if (rafId) cancelAnimationFrame(rafId);
    });
  }

  /* ========================================================================
     Init
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initNavigation();
    initScrollEffects();
    initReveal();
    initCopyButtons();

    const year = document.getElementById('year');
    if (year) year.textContent = String(new Date().getFullYear());
    initUavCanvas();

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyLanguage(btn.getAttribute('data-lang'));
      });
    });

    let savedLang = 'es';
    try {
      const stored = localStorage.getItem('lang');
      if (stored && translations[stored]) savedLang = stored;
    } catch (e) {}
    applyLanguage(savedLang);
  });
})();
