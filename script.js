(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ========================================================================
     1. Project Case Study Data (카테고리별 프로젝트 상세 정보)
        - 각 프로젝트의 제목, 설명, 이미지, 기간, 성과를 본인 작업에 맞게 수정하세요.
     ======================================================================== */
  const PROJECTS = {
    /* ---------- 01. 바이브코딩 (vibe-coding.html) ---------- */
    'vibe-ux-analyzer': {
      meta: 'VIBE CODING · 01 · 2026',
      title: 'UX Motion Analyzer',
      summary:
        '웹사이트의 컬러 팔레트, 타이포그래피 스케일, 스크롤 리빌, CSS 키프레임 및 접근성 항목을 자동 분석해 마크다운 리포트로 출력하는 웹 도구입니다.',
      image: 'assets/work-4.jpg',
      imageAlt: 'UX Motion Analyzer 프로젝트 미리보기',
      role: 'Vibe Coding · JS / DOM API',
      timeline: '2 Weeks (2026)',
      impact: '분석 리포트 자동 생성 · 디자인 토큰 추출',
      approach:
        '반복적인 레퍼런스 사이트 분석 시간을 줄이기 위해 AI 코딩 워크플로우로 빠르게 프로토타이핑했습니다. 뷰포트 자동 스크롤을 통해 동적으로 변하는 opacity/transform 요소를 감지하고, 바로 개발에 활용할 수 있는 CSS 변수 초안까지 출력하도록 구현했습니다.'
    },
    'vibe-prompt-studio': {
      meta: 'VIBE CODING · 02 · 2026',
      title: 'Prompt Canvas Studio',
      summary:
        '콘텐츠 제작과 디자인 리서치에 반복 사용하는 프롬프트를 템플릿으로 관리하고, 변수만 바꿔 즉시 결과를 비교할 수 있는 경량 AI 워크스페이스입니다.',
      image: 'assets/work-2.jpg',
      imageAlt: 'Prompt Canvas Studio 인터페이스 목업',
      role: 'Next.js · Gemini API · UI',
      timeline: '3 Weeks (2026)',
      impact: '프롬프트 재사용성 향상 · 반복 작업 시간 60% 단축',
      approach:
        '단순 채팅창 대신 변수 입력 폼과 결과 비교 패널을 분리한 2단 레이아웃으로 설계했습니다. 자주 쓰는 템플릿을 로컬 저장소와 동기화해 별도 로그인 없이도 빠르게 업무에 투입할 수 있도록 만들었습니다.'
    },
    'vibe-content-pipeline': {
      meta: 'VIBE CODING · 03 · 2025',
      title: 'Auto Content Pipeline',
      summary:
        '블로그 및 SNS 발행 전 필요한 이미지 리사이징, 워터마크/여백 정리, SEO 메타태그 초안 작성을 한 번에 처리하는 자동화 유틸리티입니다.',
      image: 'assets/hero.jpg',
      imageAlt: 'Auto Content Pipeline 자동화 워크플로우',
      role: 'Python · Automation · Web UI',
      timeline: '10 Days (2025)',
      impact: '콘텐츠 발행 준비 시간 40분 → 5분 단축',
      approach:
        '매번 수작업으로 이미지를 자르고 본문 서식을 정리하던 병목을 해결하기 위해 Python 스크립트와 간단한 로컬 웹 UI를 결합했습니다. 폴더에 원본 이미지만 넣으면 비율별 크롭과 마크다운 초안이 자동 생성됩니다.'
    },

    /* ---------- 02. 홈페이지·블로그 (web-blog.html) ---------- */
    'web-atelier-v': {
      meta: 'WEBSITE & BLOG · 01 · 2026',
      title: 'ATELIER V Flagship',
      summary:
        '건축·공간 스튜디오의 브랜드 아이덴티티를 담은 반응형 공식 홈페이지. 절제된 모노톤 레이아웃과 시네마틱 스크롤 리빌로 프로젝트 사진의 몰입감을 높였습니다.',
      image: 'assets/work-1.jpg',
      imageAlt: 'ATELIER V 공식 홈페이지 목업',
      role: '기획 · 반응형 퍼블리싱 · SEO',
      timeline: '4 Weeks (2026)',
      impact: '모바일 최적화 · 문의 전환율 +38%',
      approach:
        '포트폴리오 사진 비율(3:2, 3:4, 4:3)이 깨지지 않도록 반응형 그리드를 설계하고, 시맨틱 마크업과 오픈그래프·사이트맵 세팅을 통해 검색 노출 기반을 함께 구축했습니다.'
    },
    'web-editorial-blog': {
      meta: 'WEBSITE & BLOG · 02 · 2025',
      title: 'Archive Editorial Blog',
      summary:
        '긴 글도 편안하게 읽히는 720px 에디토리얼 컬럼 기반 커스텀 블로그 스킨. 카테고리 정리, 자동 목차(TOC), 검색엔진 최적화까지 일괄 세팅했습니다.',
      image: 'assets/work-3.jpg',
      imageAlt: 'Archive Editorial Blog 스킨 미리보기',
      role: 'Tistory / WordPress 커스텀 스킨 · SEO',
      timeline: '2 Weeks (2025)',
      impact: '평균 체류 시간 +52% · 검색 유입 확대',
      approach:
        '기본 스킨의 불필요한 사이드바와 시각적 노이즈를 제거하고, Pretendard 본문 타이포그래피와 명확한 헤딩 위계로 매거진처럼 읽히는 블로그 경험을 완성했습니다.'
    },
    'web-launch-landing': {
      meta: 'WEBSITE & BLOG · 03 · 2025',
      title: 'Campaign Launch Page',
      summary:
        '신규 프로젝트·전시 런칭을 위한 전환 중심 원페이지 랜딩페이지. 핵심 메시지 전달부터 사전 신청 폼 접수까지 매끄러운 흐름으로 구성했습니다.',
      image: 'assets/work-4.jpg',
      imageAlt: 'Campaign Launch Page 미리보기',
      role: 'Landing Page · Framer / Web · Lead Form',
      timeline: '10 Days (2025)',
      impact: '사전 신청 목표 140% 달성 · 빠른 로딩 속도',
      approach:
        '첫 화면(Above the Fold)에서 핵심 가치와 CTA가 즉시 보이도록 설계하고, 이미지 용량 최적화와 간결한 입력 폼으로 모바일 이탈률을 최소화했습니다.'
    },

    /* ---------- 03. 디자인 (design.html) ---------- */
    'design-nocturne-ui': {
      meta: 'DESIGN · 01 · 2026',
      title: 'NOCTURNE App UI',
      summary:
        '전시·사운드 큐레이션 모바일 앱의 UI/UX 및 디자인 시스템. 모노톤 고대비 계층과 글래스모피즘 컨트롤로 어두운 공간에서도 쾌적한 사용성을 구현했습니다.',
      image: 'assets/work-2.jpg',
      imageAlt: 'NOCTURNE 모바일 앱 UI 디자인',
      role: 'Figma · Mobile UI/UX · Design System',
      timeline: '6 Weeks (2026)',
      impact: '컴포넌트 라이브러리 60+ · 프로토타입 완성',
      approach:
        '컬러·타이포그래피·스페이싱을 토큰으로 체계화하여 일관된 화면 밀도를 유지하고, 핵심 감상 플로우의 탭 단계를 최소화해 직관적인 인터페이스를 완성했습니다.'
    },
    'design-monograph-bx': {
      meta: 'DESIGN · 02 · 2025',
      title: 'MONOGRAPH 09 BX',
      summary:
        '독립 아카이브 브랜드의 로고, 타이포그래피 시스템, 하드커버 도록 및 패키지 어플리케이션을 아우르는 브랜드 아이덴티티 프로젝트입니다.',
      image: 'assets/work-3.jpg',
      imageAlt: 'MONOGRAPH 09 브랜드 아이덴티티 디자인',
      role: 'Brand Identity · Typography · Print',
      timeline: '5 Weeks (2025)',
      impact: '브랜드 가이드북 · 인쇄물·패키지 일괄 제작',
      approach:
        '장식을 최소화한 스위스 그리드와 웜 오프화이트(#FAFAF8)·블랙(#111111)의 선명한 대비를 중심으로 오프라인 인쇄물과 디지털 채널이 하나의 목소리를 내도록 설계했습니다.'
    },
    'design-editorial-graphics': {
      meta: 'DESIGN · 03 · 2025',
      title: 'Editorial & Detail Kit',
      summary:
        '제품 상세페이지, 프로모션 배너, SNS 카드뉴스를 일관된 브랜드 톤으로 제작하기 위한 에디토리얼 그래픽 및 모듈형 템플릿 키트입니다.',
      image: 'assets/work-1.jpg',
      imageAlt: '상세페이지 및 에디토리얼 그래픽 키트',
      role: '상세페이지 · 그래픽 디자인 · 템플릿',
      timeline: '3 Weeks (2025)',
      impact: '콘텐츠 제작 속도 2배 향상 · 브랜드 톤 통일',
      approach:
        '제품의 강점이 자연스럽게 읽히도록 시각적 리듬과 여백 비율을 표준화하고, 마케터나 운영자도 텍스트와 이미지만 교체해 바로 활용할 수 있는 Figma 템플릿으로 납품했습니다.'
    }
  };

  /* ========================================================================
     2. Hero / Subpage Hero Ready State & Scroll Reveal
     ======================================================================== */
  const heroSection = document.getElementById('hero');
  const subpageHero = document.querySelector('.subpage-hero');

  if (heroSection) {
    requestAnimationFrame(() => {
      heroSection.classList.add('is-ready');
      heroSection.querySelectorAll('.reveal').forEach((el) => {
        el.classList.add('is-visible');
      });
    });
  }

  if (subpageHero) {
    requestAnimationFrame(() => {
      subpageHero.querySelectorAll('.reveal').forEach((el) => {
        el.classList.add('is-visible');
      });
    });
  }

  const revealTargets = document.querySelectorAll('.reveal');
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    revealTargets.forEach((el) => {
      if (!el.classList.contains('is-visible')) {
        revealObserver.observe(el);
      }
    });
  }

  /* ========================================================================
     3. Fixed Header Auto-Hide & Floating Glass Dock
     ======================================================================== */
  const header = document.getElementById('site-header');
  const floatingDock = document.querySelector('.floating-dock');
  const isSubpage = document.body.classList.contains('is-subpage');
  let lastScrollY = window.scrollY;
  let ticking = false;

  const updateScrollUI = () => {
    const currentY = window.scrollY;
    const heroHeight = heroSection ? heroSection.offsetHeight : 360;

    if (header) {
      if (!isSubpage) {
        if (currentY > heroHeight - 90) {
          header.classList.add('is-scrolled');
        } else {
          header.classList.remove('is-scrolled');
        }
      }

      // Hide header on downward scroll past 140px, show on upward scroll
      if (currentY > 140 && currentY > lastScrollY + 6) {
        header.classList.add('is-hidden');
      } else if (currentY < lastScrollY - 4 || currentY <= 140) {
        header.classList.remove('is-hidden');
      }
    }

    if (floatingDock) {
      const threshold = isSubpage ? 240 : heroHeight * 0.65;
      if (currentY > threshold) {
        floatingDock.classList.add('is-visible');
      } else {
        floatingDock.classList.remove('is-visible');
      }
    }

    lastScrollY = currentY;
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollUI);
        ticking = true;
      }
    },
    { passive: true }
  );

  /* ========================================================================
     4. Smooth Scroll for Same-Page Anchor Links & Scroll-to-Top
     ======================================================================== */
  const scrollToTarget = (selector) => {
    const target = document.querySelector(selector);
    if (!target) return;
    target.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start'
    });
  };

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        closeMobileDrawer();
        scrollToTarget(href);
      }
    });
  });

  const scrollTopBtn = document.getElementById('scroll-top-btn');
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });
  }

  /* ========================================================================
     5. Mobile Navigation Drawer
     ======================================================================== */
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');

  const closeMobileDrawer = () => {
    if (!mobileMenuBtn || !mobileDrawer) return;
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
    mobileMenuBtn.setAttribute('aria-label', '메뉴 열기');
    mobileDrawer.classList.remove('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  };

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      if (isOpen) {
        closeMobileDrawer();
      } else {
        mobileMenuBtn.setAttribute('aria-expanded', 'true');
        mobileMenuBtn.setAttribute('aria-label', '메뉴 닫기');
        mobileDrawer.classList.add('is-open');
        mobileDrawer.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');
      }
    });
  }

  /* ========================================================================
     6. Category Filter Pills (Sub-pages)
     ======================================================================== */
  const filterPills = document.querySelectorAll('.filter-pill');
  const workRows = document.querySelectorAll('.work-row');

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const filter = pill.dataset.filter;

      filterPills.forEach((btn) => {
        const active = btn === pill;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      workRows.forEach((row) => {
        const match = filter === 'all' || row.dataset.category === filter;
        row.classList.toggle('is-filtered-out', !match);
        if (match) {
          row.classList.add('is-visible');
        }
      });
    });
  });

  /* ========================================================================
     7. Visual Archive Carousel (Main Hub Page)
     ======================================================================== */
  const carouselTrack = document.getElementById('carousel-track');
  const carouselViewport = document.getElementById('carousel-viewport');
  const carouselPrev = document.getElementById('carousel-prev');
  const carouselNext = document.getElementById('carousel-next');
  const carouselCounter = document.getElementById('carousel-counter');

  if (carouselTrack) {
    const slides = carouselTrack.querySelectorAll('.carousel-slide');
    const totalSlides = slides.length;
    let currentIndex = 0;

    const formatIndex = (num) => String(num + 1).padStart(2, '0');

    const goToSlide = (index) => {
      currentIndex = (index + totalSlides) % totalSlides;
      carouselTrack.style.transform = `translate3d(-${currentIndex * 100}%, 0, 0)`;
      if (carouselCounter) {
        carouselCounter.textContent = `${formatIndex(currentIndex)} / ${String(totalSlides).padStart(2, '0')}`;
      }
    };

    carouselPrev?.addEventListener('click', () => goToSlide(currentIndex - 1));
    carouselNext?.addEventListener('click', () => goToSlide(currentIndex + 1));

    carouselViewport?.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToSlide(currentIndex - 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goToSlide(currentIndex + 1);
      }
    });

    let touchStartX = 0;
    carouselViewport?.addEventListener(
      'touchstart',
      (e) => {
        touchStartX = e.changedTouches[0].clientX;
      },
      { passive: true }
    );

    carouselViewport?.addEventListener(
      'touchend',
      (e) => {
        const delta = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(delta) > 45) {
          goToSlide(delta > 0 ? currentIndex - 1 : currentIndex + 1);
        }
      },
      { passive: true }
    );
  }

  /* ========================================================================
     8. Case Study Detail Modal
     ======================================================================== */
  const modalOverlay = document.getElementById('project-modal');
  const modalMeta = document.getElementById('modal-meta');
  const modalTitle = document.getElementById('modal-title');
  const modalSummary = document.getElementById('modal-summary');
  const modalImage = document.getElementById('modal-image');
  const modalRole = document.getElementById('modal-role');
  const modalTimeline = document.getElementById('modal-timeline');
  const modalImpact = document.getElementById('modal-impact');
  const modalApproach = document.getElementById('modal-approach');
  let lastFocusedTrigger = null;

  const openModal = (projectId, triggerEl) => {
    const data = PROJECTS[projectId];
    if (!data || !modalOverlay) return;

    lastFocusedTrigger = triggerEl || document.activeElement;
    modalMeta.textContent = data.meta;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;
    modalImage.src = data.image;
    modalImage.alt = data.imageAlt;
    modalRole.textContent = data.role;
    modalTimeline.textContent = data.timeline;
    modalImpact.textContent = data.impact;
    modalApproach.textContent = data.approach;

    modalOverlay.classList.add('is-open');
    modalOverlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');

    const closeBtn = modalOverlay.querySelector('.modal-close-btn');
    closeBtn?.focus();
  };

  const closeModal = () => {
    if (!modalOverlay || !modalOverlay.classList.contains('is-open')) return;
    modalOverlay.classList.remove('is-open');
    modalOverlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  };

  document.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openModal(btn.getAttribute('data-open-modal'), btn);
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      closeMobileDrawer();
    }
  });

  /* ========================================================================
     9. Contact Inquiry Form Handler
     ======================================================================== */
  const inquiryForm = document.getElementById('inquiry-form');
  const formFeedback = document.getElementById('form-feedback');

  if (inquiryForm && formFeedback) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = inquiryForm.querySelector('#sender-name').value.trim();
      const email = inquiryForm.querySelector('#sender-email').value.trim();
      const brief = inquiryForm.querySelector('#project-brief').value.trim();

      if (!name || !email || !brief) {
        formFeedback.textContent = '필수 항목(성함, 이메일, 프로젝트 개요)을 모두 입력해 주세요.';
        return;
      }

      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!emailValid) {
        formFeedback.textContent = '올바른 이메일 형식을 입력해 주세요.';
        return;
      }

      formFeedback.textContent = `${name}님, 문의가 정상적으로 접수되었습니다. 확인 후 ${email}로 빠르게 회신드리겠습니다.`;
      inquiryForm.reset();
    });
  }
})();
