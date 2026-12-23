/**
 * Portfolio Landing Page Logic
 * Vanilla JS — renders content from PORTFOLIO_DATA, handles category filtering,
 * accessible case study drawer, theme switching, scroll reveals, and contact form.
 */
(function () {
  'use strict';

  const data = window.PORTFOLIO_DATA;
  if (!data) {
    console.error('PORTFOLIO_DATA is missing. Ensure js/portfolio-data.js loads before js/app.js.');
    return;
  }

  const state = {
    activeCategory: 'All',
    activeProjectId: null,
    lastFocusedTrigger: null,
  };

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = message;
    toast.setAttribute('aria-hidden', 'false');
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
      toast.setAttribute('aria-hidden', 'true');
    }, 2600);
  }

  /* ------------------------------------------------------------------------
     Render Static Profile & Sections from Config
     ------------------------------------------------------------------------ */
  function renderProfile() {
    const p = data.profile;

    document.title = `${p.name} — ${p.role}`;
    $('#brand-monogram').textContent = p.monogram;
    $('#brand-name').textContent = p.name;
    $('#brand-link').setAttribute('aria-label', `${p.name} home`);

    $('#hero-role').textContent = p.role;
    $('#hero-headline').innerHTML = p.headlineHTML;
    $('#hero-summary').textContent = p.summary;
    $('#hero-availability').textContent = p.availability;
    $('#hero-caption-note').textContent = p.captionNote;

    const heroImg = $('#hero-image');
    heroImg.src = p.heroImage;
    heroImg.alt = p.heroImageAlt;

    $('#mobile-location').textContent = p.location;
    $('#mobile-email').textContent = p.email;

    const emailLink = $('#contact-email-link');
    emailLink.textContent = p.email;
    emailLink.href = `mailto:${p.email}`;

    $('#footer-copy').textContent = p.footerNote;

    // Hero facts
    const factsEl = $('#hero-facts');
    factsEl.replaceChildren(
      ...p.facts.map((fact) => {
        const wrapper = createEl('div', 'hero-fact');
        const dt = createEl('dt', 'hero-fact-label', fact.label);
        const dd = createEl('dd', 'hero-fact-value', fact.value);
        // Display value visually above label using CSS order or DOM sequence
        wrapper.append(dd, dt);
        return wrapper;
      })
    );

    // About narrative
    const aboutBody = $('#about-body');
    aboutBody.replaceChildren(...p.aboutParagraphs.map((para) => createEl('p', '', para)));

    // Capabilities
    const capList = $('#capabilities-list');
    capList.replaceChildren(...p.capabilities.map((cap) => createEl('li', 'capability-tag', cap)));

    // Social links
    const socials = $('#social-links');
    socials.replaceChildren(
      ...p.socials.map((item) => {
        const li = document.createElement('li');
        const a = createEl('a', 'social-link', `${item.label} ↗`);
        a.href = item.href;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        li.appendChild(a);
        return li;
      })
    );
  }

  function renderPrinciples() {
    const grid = $('#principles-grid');
    grid.replaceChildren(
      ...data.principles.map((item, idx) => {
        const card = createEl('article', 'principle-item reveal');
        if (idx > 0) card.style.transitionDelay = `${idx * 80}ms`;
        card.append(
          createEl('p', 'mono-label principle-num', item.number),
          createEl('h3', 'principle-title', item.title),
          createEl('p', 'principle-desc', item.description)
        );
        return card;
      })
    );
  }

  function renderExperience() {
    const list = $('#experience-timeline');
    list.replaceChildren(
      ...data.experience.map((item) => {
        const li = createEl('li', 'timeline-item');
        const period = createEl('span', 'mono-label timeline-period', item.period);
        const content = createEl('div', 'timeline-content');
        content.append(
          createEl('h3', 'timeline-role', item.role),
          createEl('p', 'timeline-company', item.company),
          createEl('p', 'timeline-summary', item.summary)
        );
        li.append(period, content);
        return li;
      })
    );
  }

  /* ------------------------------------------------------------------------
     Filter Bar & Projects Grid
     ------------------------------------------------------------------------ */
  function renderFilters() {
    const bar = $('#filter-bar');
    bar.replaceChildren(
      ...data.categories.map((cat) => {
        const btn = createEl('button', 'filter-btn', cat);
        btn.type = 'button';
        btn.id = `filter-${cat.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
        btn.setAttribute('role', 'tab');
        const active = cat === state.activeCategory;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
        btn.addEventListener('click', () => {
          if (state.activeCategory === cat) return;
          state.activeCategory = cat;
          updateFilterUI();
          renderProjects(true);
        });
        return btn;
      })
    );
  }

  function updateFilterUI() {
    $$('.filter-btn').forEach((btn) => {
      const isActive = btn.textContent === state.activeCategory;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });
  }

  function getFilteredProjects() {
    if (state.activeCategory === 'All') return data.projects;
    return data.projects.filter((project) => project.category === state.activeCategory);
  }

  function createProjectCard(project, index, animate) {
    const card = createEl('button', animate ? 'project-card is-entering' : 'project-card');
    card.type = 'button';
    card.id = `project-card-${project.id}`;
    card.setAttribute('aria-label', `Open case study for ${project.title}`);
    if (animate) {
      card.style.animationDelay = `${index * 60}ms`;
    }

    const media = createEl('div', 'project-media');
    const img = document.createElement('img');
    img.src = project.image;
    img.alt = project.imageAlt;
    img.loading = 'eager';
    img.decoding = 'async';
    media.appendChild(img);

    const info = createEl('div', 'project-info');
    const meta = createEl('div', 'project-meta');
    meta.append(
      createEl('span', 'mono-label project-category', project.category),
      createEl('span', 'mono-label', project.year)
    );

    const titleRow = createEl('div', 'project-title-row');
    titleRow.append(createEl('h3', 'project-title', project.title));

    const arrow = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    arrow.setAttribute('class', 'project-arrow');
    arrow.setAttribute('width', '20');
    arrow.setAttribute('height', '20');
    arrow.setAttribute('viewBox', '0 0 24 24');
    arrow.setAttribute('fill', 'none');
    arrow.setAttribute('stroke', 'currentColor');
    arrow.setAttribute('stroke-width', '1.6');
    arrow.setAttribute('stroke-linecap', 'round');
    arrow.setAttribute('stroke-linejoin', 'round');
    arrow.setAttribute('aria-hidden', 'true');
    const p1 = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p1.setAttribute('d', 'M7 17 17 7');
    const p2 = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p2.setAttribute('d', 'M7 7h10v10');
    arrow.append(p1, p2);
    titleRow.appendChild(arrow);

    const summary = createEl('p', 'project-summary', project.summary);

    const footer = createEl('div', 'project-footer');
    footer.append(
      createEl('span', 'project-impact', project.impact),
      createEl('span', 'project-cta-hint', 'Case study →')
    );

    info.append(meta, titleRow, summary, footer);
    card.append(media, info);

    card.addEventListener('click', () => openModal(project.id, card));
    return card;
  }

  function renderProjects(animate = false) {
    const grid = $('#projects-grid');
    const list = getFilteredProjects();
    grid.replaceChildren(...list.map((project, idx) => createProjectCard(project, idx, animate)));
  }

  /* ------------------------------------------------------------------------
     Accessible Case Study Modal / Drawer
     ------------------------------------------------------------------------ */
  const modal = $('#case-modal');
  const modalPanel = $('#modal-panel');
  const modalBody = $('#modal-body');

  function populateModal(project) {
    $('#modal-category').textContent = project.category;
    $('#modal-year').textContent = project.year;
    $('#modal-title').textContent = project.title;
    $('#modal-subtitle').textContent = project.summary;

    const img = $('#modal-image');
    img.src = project.image;
    img.alt = project.imageAlt;

    const facts = $('#modal-facts');
    facts.replaceChildren(
      ...[
        { label: 'Role', value: project.role },
        { label: 'Timeline', value: project.timeline },
        { label: 'Context', value: project.client },
      ].map((f) => {
        const div = createEl('div', '');
        div.append(createEl('dt', 'modal-fact-label', f.label), createEl('dd', 'modal-fact-value', f.value));
        return div;
      })
    );

    $('#modal-challenge').textContent = project.challenge;

    const decisionsEl = $('#modal-decisions');
    decisionsEl.replaceChildren(...project.decisions.map((d) => createEl('li', '', d)));

    const outcomesEl = $('#modal-outcomes');
    outcomesEl.replaceChildren(
      ...project.outcomes.map((o) => {
        const li = createEl('li', 'outcome-card');
        li.append(createEl('p', 'outcome-metric', o.metric), createEl('p', 'outcome-label', o.label));
        return li;
      })
    );

    const tagsEl = $('#modal-tags');
    tagsEl.replaceChildren(...project.tags.map((t) => createEl('span', 'modal-tag', t)));

    // Previous / Next navigation among all projects
    const idx = data.projects.findIndex((p) => p.id === project.id);
    const prev = data.projects[(idx - 1 + data.projects.length) % data.projects.length];
    const next = data.projects[(idx + 1) % data.projects.length];

    $('#modal-prev-title').textContent = prev.title;
    $('#modal-prev').onclick = () => switchModalProject(prev.id);
    $('#modal-next-title').textContent = next.title;
    $('#modal-next').onclick = () => switchModalProject(next.id);

    modalBody.scrollTop = 0;
  }

  function switchModalProject(projectId) {
    const project = data.projects.find((p) => p.id === projectId);
    if (!project) return;
    state.activeProjectId = projectId;
    populateModal(project);
  }

  function openModal(projectId, triggerEl) {
    const project = data.projects.find((p) => p.id === projectId);
    if (!project) return;

    state.activeProjectId = projectId;
    state.lastFocusedTrigger = triggerEl || document.activeElement;
    populateModal(project);

    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');

    requestAnimationFrame(() => {
      modal.classList.add('is-open');
      modalPanel.focus({ preventScroll: true });
    });
  }

  function closeModal() {
    if (modal.hidden) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    state.activeProjectId = null;

    setTimeout(() => {
      if (!state.activeProjectId) {
        modal.hidden = true;
        if (state.lastFocusedTrigger && typeof state.lastFocusedTrigger.focus === 'function') {
          state.lastFocusedTrigger.focus({ preventScroll: true });
        }
      }
    }, 320);
  }

  function initModalEvents() {
    $('#modal-close').addEventListener('click', closeModal);
    $('#modal-backdrop').addEventListener('click', closeModal);

    document.addEventListener('keydown', (e) => {
      if (!state.activeProjectId) return;
      if (e.key === 'Escape') {
        closeModal();
      } else if (e.key === 'ArrowRight') {
        const idx = data.projects.findIndex((p) => p.id === state.activeProjectId);
        const next = data.projects[(idx + 1) % data.projects.length];
        switchModalProject(next.id);
      } else if (e.key === 'ArrowLeft') {
        const idx = data.projects.findIndex((p) => p.id === state.activeProjectId);
        const prev = data.projects[(idx - 1 + data.projects.length) % data.projects.length];
        switchModalProject(prev.id);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Theme Toggle
     ------------------------------------------------------------------------ */
  function initThemeToggle() {
    const btn = $('#theme-toggle');
    const metaTheme = $('meta[name="theme-color"]');

    function applyThemeColor(theme) {
      if (metaTheme) {
        metaTheme.setAttribute('content', theme === 'dark' ? '#141311' : '#F7F4EE');
      }
      btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    }

    applyThemeColor(document.documentElement.getAttribute('data-theme') || 'light');

    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      applyThemeColor(next);
      try {
        localStorage.setItem('portfolio-theme', next);
      } catch (e) {}
    });
  }

  /* ------------------------------------------------------------------------
     Header Scroll State, Active Nav Highlighting & Mobile Drawer
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const header = $('#site-header');
    const menuToggle = $('#menu-toggle');
    const drawer = $('#mobile-drawer');

    const updateHeaderScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    updateHeaderScroll();
    window.addEventListener('scroll', updateHeaderScroll, { passive: true });

    function setDrawer(open) {
      menuToggle.setAttribute('aria-expanded', String(open));
      drawer.setAttribute('aria-hidden', String(!open));
      drawer.classList.toggle('is-open', open);
      document.body.classList.toggle('drawer-open', open);
    }

    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setDrawer(!isOpen);
    });

    $$('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => setDrawer(false));
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 780) setDrawer(false);
    });

    // Active section indicator in desktop nav
    const sections = ['work', 'approach', 'about', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const navLinks = $$('.nav-link');

    if ('IntersectionObserver' in window && sections.length) {
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
            });
          });
        },
        { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
      );
      sections.forEach((section) => navObserver.observe(section));
    }
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  function initScrollReveals() {
    const items = $$('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     Copy Email & Contact Form Validation
     ------------------------------------------------------------------------ */
  function initCopyEmail() {
    const btn = $('#copy-email-btn');
    const label = $('#copy-email-label');
    const email = data.profile.email;

    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(email);
      } catch (e) {
        const temp = document.createElement('textarea');
        temp.value = email;
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        temp.remove();
      }
      btn.classList.add('is-copied');
      label.textContent = 'Copied';
      showToast(`Copied ${email}`);
      setTimeout(() => {
        btn.classList.remove('is-copied');
        label.textContent = 'Copy';
      }, 2200);
    });
  }

  function initContactForm() {
    const form = $('#contact-form');
    const nameInput = $('#contact-name');
    const emailInput = $('#contact-email');
    const messageInput = $('#contact-message');
    const submitBtn = $('#contact-submit');
    const formFooter = $('.form-footer', form);
    const successBox = $('#form-success');
    const successText = $('#form-success-text');
    const resetBtn = $('#form-reset-btn');

    function setError(input, errorId, message) {
      const err = $(`#${errorId}`);
      if (message) {
        input.setAttribute('aria-invalid', 'true');
        err.textContent = message;
      } else {
        input.removeAttribute('aria-invalid');
        err.textContent = '';
      }
    }

    function validate() {
      let valid = true;
      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const messageVal = messageInput.value.trim();

      if (nameVal.length < 2) {
        setError(nameInput, 'error-name', 'Please enter your name.');
        valid = false;
      } else {
        setError(nameInput, 'error-name', '');
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        setError(emailInput, 'error-email', 'Please enter a valid email address.');
        valid = false;
      } else {
        setError(emailInput, 'error-email', '');
      }

      if (messageVal.length < 10) {
        setError(messageInput, 'error-message', 'Share at least a short sentence about your project.');
        valid = false;
      } else {
        setError(messageInput, 'error-message', '');
      }

      return valid;
    }

    [nameInput, emailInput, messageInput].forEach((input) => {
      input.addEventListener('input', () => {
        if (input.hasAttribute('aria-invalid')) validate();
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validate()) return;

      const senderName = nameInput.value.trim();
      submitBtn.disabled = true;

      // Replace this demo handler with your form endpoint (Formspree, Resend, API route, etc.)
      setTimeout(() => {
        successText.textContent = `Thanks, ${senderName}. In production, this form routes directly to ${data.profile.email}.`;
        $$('.form-row, .field', form).forEach((el) => {
          el.hidden = true;
        });
        formFooter.hidden = true;
        successBox.hidden = false;
        submitBtn.disabled = false;
        showToast('Message drafted (demo mode)');
      }, 240);
    });

    resetBtn.addEventListener('click', () => {
      form.reset();
      $$('.form-row, .field', form).forEach((el) => {
        el.hidden = false;
      });
      formFooter.hidden = false;
      successBox.hidden = true;
      nameInput.focus();
    });
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    renderProfile();
    renderPrinciples();
    renderExperience();
    renderFilters();
    renderProjects(false);
    initThemeToggle();
    initNavigation();
    initModalEvents();
    initCopyEmail();
    initContactForm();
    initScrollReveals();
  });
})();
