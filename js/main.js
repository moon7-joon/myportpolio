
"use strict";

/* 엘리의 교실 | ELLIE'S CLASSROOM
   JavaScript 통합 기능 */

/* 01. 기본 설정 */

const CONFIG = {
    githubUser: "moon7-joon",
    githubApi: "https://api.github.com/users/moon7-joon/repos",
    themeKey: "ellie-theme",
    mobileBreakpoint: 900,
    headerScroll: 60,
    scrollTopPosition: 300,
    revealThreshold: 0.2,
    typingSpeed: 90
};

/* 02. 상태 관리 */

const state = {
    theme: "light",
    menuOpen: false,
    projects: [],
    filter: "all",
    loading: false,
    error: null,
    form: {
        name: "",
        email: "",
        message: ""
    }
};

/* 03. HTML 요소 선택 */

const elements = {
    header: document.getElementById("header"),
    themeToggle: document.getElementById("theme-toggle"),
    hamburger: document.getElementById("hamburger"),
    navMenu: document.getElementById("nav-menu"),
    scrollTop: document.getElementById("scroll-top"),
    heroTitle: document.getElementById("hero-title"),
    projectList: document.getElementById("project-list"),
    contactForm: document.getElementById("contact-form"),
    name: document.getElementById("name"),
    email: document.getElementById("email"),
    message: document.getElementById("message"),
    nameError: document.getElementById("name-error"),
    emailError: document.getElementById("email-error"),
    messageError: document.getElementById("message-error"),
    submitBtn: document.getElementById("submit-btn"),
    formStatus: document.getElementById("form-status"),
    galleryModal: document.getElementById("gallery-modal"),
    modalImage: document.getElementById("modal-image"),
    modalTitle: document.getElementById("modal-title"),
    modalDescription: document.getElementById("modal-description"),
    modalClose: document.getElementById("modal-close")
};

/* 04. 시스템 환경 감지 */

const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const mobileScreen = window.matchMedia(
    `(max-width: ${CONFIG.mobileBreakpoint - 1}px)`
);

/* 05. LocalStorage 테마 저장 및 복원 */

function getSavedTheme() {
    try {
        return localStorage.getItem(CONFIG.themeKey);
    } catch (error) {
        return null;
    }
}

function saveTheme(theme) {
    try {
        localStorage.setItem(CONFIG.themeKey, theme);
    } catch (error) {
        console.warn("테마 설정을 저장하지 못했습니다.");
    }
}

/* 06. 다크 모드
   사용자 저장 설정을 시스템 테마보다 우선 적용한다. */

function applyTheme(theme, save = false) {
    state.theme = theme === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = state.theme;

    const isDark = state.theme === "dark";

    if (elements.themeToggle) {
        elements.themeToggle.textContent = isDark ? "☀" : "☾";

        const label = isDark
            ? "라이트 모드로 전환"
            : "다크 모드로 전환";

        elements.themeToggle.setAttribute("aria-label", label);
        elements.themeToggle.setAttribute("aria-pressed", String(isDark));
        elements.themeToggle.title = label;
    }

    if (save) {
        saveTheme(state.theme);
    }
}

function toggleTheme() {
    const nextTheme = state.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme, true);
}

function initTheme() {
    const savedTheme = getSavedTheme();

    if (savedTheme === "light" || savedTheme === "dark") {
        applyTheme(savedTheme);
    } else {
        applyTheme(systemTheme.matches ? "dark" : "light");
    }

    if (elements.themeToggle) {
        elements.themeToggle.disabled = false;

        elements.themeToggle.addEventListener(
            "click",
            toggleTheme
        );
    }

    systemTheme.addEventListener("change", function (event) {
        const saved = getSavedTheme();

        if (saved !== "light" && saved !== "dark") {
            applyTheme(event.matches ? "dark" : "light");
        }
    });
}

/* 07. 모바일 햄버거 메뉴 */

function setMenu(open) {
    if (!elements.hamburger || !elements.navMenu) return;

    state.menuOpen = open && mobileScreen.matches;

    elements.navMenu.classList.toggle("active", state.menuOpen);
    elements.hamburger.classList.toggle("active", state.menuOpen);

    elements.hamburger.setAttribute(
        "aria-expanded",
        String(state.menuOpen)
    );

    elements.hamburger.setAttribute(
        "aria-label",
        state.menuOpen ? "메뉴 닫기" : "메뉴 열기"
    );
}

function updateMobileMenu() {
    if (!elements.hamburger) return;

    elements.hamburger.hidden = !mobileScreen.matches;
    setMenu(false);
}

function initMobileMenu() {
    if (!elements.hamburger || !elements.navMenu) return;

    document.body.classList.add("menu-ready");
    updateMobileMenu();

    elements.hamburger.addEventListener("click", function () {
        setMenu(!state.menuOpen);
    });

    elements.navMenu.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            setMenu(false);
        });
    });

    document.addEventListener("click", function (event) {
        if (
            state.menuOpen &&
            elements.header &&
            !elements.header.contains(event.target)
        ) {
            setMenu(false);
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && state.menuOpen) {
            setMenu(false);
            elements.hamburger.focus();
        }
    });

    mobileScreen.addEventListener("change", updateMobileMenu);
}

/* 08. 스크롤에 따른 헤더 및 버튼 상태 */

function handleScroll() {
    const scrollY = window.scrollY;

    if (elements.header) {
        elements.header.classList.toggle(
            "scrolled",
            scrollY > CONFIG.headerScroll
        );
    }

    if (elements.scrollTop) {
        elements.scrollTop.hidden =
            scrollY <= CONFIG.scrollTopPosition;
    }
}

/* 09. 맨 위로 이동 */

function initScrollTop() {
    if (!elements.scrollTop) return;

    elements.scrollTop.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: reducedMotion.matches ? "instant" : "smooth"
        });
    });
}

/* 10. 현재 위치에 따른 메뉴 활성화 */

function updateActiveMenu() {
    if (!elements.navMenu) return;

    const sections = document.querySelectorAll("main > section[id]");
    const links = elements.navMenu.querySelectorAll("a");
    const headerHeight = elements.header
        ? elements.header.offsetHeight
        : 72;

    const position = window.scrollY + headerHeight + 30;
    let currentSection = "hero";

    sections.forEach(function (section) {
        const sectionTop =
            section.getBoundingClientRect().top + window.scrollY;

        if (position >= sectionTop) {
            currentSection = section.id;
        }
    });

    links.forEach(function (link) {
        const active =
            link.getAttribute("href") === `#${currentSection}`;

        link.classList.toggle("active", active);

        if (active) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

/* 11. 상단 메뉴 실제 높이 측정 */

function measureHeader() {
    if (!elements.header) return;

    const height = elements.header.getBoundingClientRect().height;

    document.documentElement.style.setProperty(
        "--actual-header-height",
        `${height}px`
    );
}

/* 12. 스크롤 이벤트 최적화
   requestAnimationFrame으로 화면 갱신을 조절한다. */

function initScrollEvents() {
    let ticking = false;

    function update() {
        handleScroll();
        updateActiveMenu();
        ticking = false;
    }

    window.addEventListener("scroll", function () {
        if (!ticking) {
            ticking = true;
            window.requestAnimationFrame(update);
        }
    }, { passive: true });

    window.addEventListener("resize", function () {
        measureHeader();
        update();
    });

    if (elements.header && "ResizeObserver" in window) {
        const observer = new ResizeObserver(measureHeader);
        observer.observe(elements.header);
    }

    measureHeader();
    update();
}

/* 13. 스크롤 콘텐츠 등장 효과 */

function initReveal() {
    const revealElements = document.querySelectorAll(".reveal");

    if (
        reducedMotion.matches ||
        !("IntersectionObserver" in window)
    ) {
        revealElements.forEach(function (element) {
            element.classList.add("visible");
        });
        return;
    }

    const observer = new IntersectionObserver(
        function (entries, currentObserver) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    currentObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: CONFIG.revealThreshold }
    );

    document.body.classList.add("reveal-ready");

    revealElements.forEach(function (element) {
        observer.observe(element);
    });
}

/* 14. 첫 화면 타이핑 효과
   i18n.js 연결 시 중복 실행을 방지한다. */

function initTyping() {
    const title = elements.heroTitle;

    if (!title || reducedMotion.matches) return;

    const hasLanguageScript = Array.from(document.scripts).some(
        function (script) {
            return script
                .getAttribute("src")
                ?.split("?")[0]
                .endsWith("js/i18n.js");
        }
    );

    if (hasLanguageScript) return;

    const firstLine = "모든 배움에는";
    const secondLine = "각자의 속도가 있습니다.";

    title.setAttribute(
        "aria-label",
        `${firstLine} ${secondLine}`
    );

    title.replaceChildren();

    const characters = [];

    function createTypingLine(text) {
        const line = document.createElement("span");
        line.setAttribute("aria-hidden", "true");

        Array.from(text).forEach(function (character) {
            const span = document.createElement("span");

            span.textContent = character;
            span.style.visibility = "hidden";

            line.appendChild(span);
            characters.push(span);
        });

        return line;
    }

    title.appendChild(createTypingLine(firstLine));
    title.appendChild(document.createElement("br"));
    title.appendChild(createTypingLine(secondLine));

    let index = 0;

    function typeNext() {
        if (reducedMotion.matches) {
            characters.forEach(function (span) {
                span.style.visibility = "visible";
            });
            return;
        }

        if (index >= characters.length) return;

        characters[index].style.visibility = "visible";
        index += 1;

        window.setTimeout(typeNext, CONFIG.typingSpeed);
    }

    window.setTimeout(typeNext, 250);
}

/* 15. 공통 DOM 요소 생성 */

function createElement(tag, className, text) {
    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }

    if (text !== undefined) {
        element.textContent = text;
    }

    return element;
}

/* 16. 프로젝트 필터 영역 생성 */

function createFilterContainer() {
    if (!elements.projectList) return null;

    let container = document.getElementById("project-filters");

    if (!container) {
        container = createElement("div", "project-filters");
        container.id = "project-filters";
        container.setAttribute("role", "group");

        container.setAttribute(
            "aria-label",
            "프로그래밍 언어별 프로젝트 필터"
        );

        elements.projectList.before(container);
    }

    return container;
}

/* 17. 프로그래밍 언어별 필터링 */

function renderFilters() {
    const container = createFilterContainer();

    if (!container) return;

    container.replaceChildren();

    if (
        state.loading ||
        state.error ||
        state.projects.length === 0
    ) {
        container.hidden = true;
        return;
    }

    container.hidden = false;

    const languages = [
        ...new Set(
            state.projects.map(function (project) {
                return project.language;
            })
        )
    ].sort(function (a, b) {
        return a.localeCompare(b);
    });

    const filters = [
        {
            value: "all",
            label: "전체"
        },
        ...languages.map(function (language) {
            return {
                value: language,
                label: language
            };
        })
    ];

    filters.forEach(function (filter) {
        const button = createElement(
            "button",
            "filter-btn",
            filter.label
        );

        button.type = "button";

        const selected = state.filter === filter.value;

        button.classList.toggle("active", selected);
        button.setAttribute("aria-pressed", String(selected));

        button.addEventListener("click", function () {
            state.filter = filter.value;

            container.querySelectorAll("button").forEach(function (item) {
                const active = item === button;

                item.classList.toggle("active", active);
                item.setAttribute("aria-pressed", String(active));
            });

            renderProjects();
        });

        container.appendChild(button);
    });
}

/* 18. GitHub 프로젝트 카드 생성 */

function createProjectCard(project) {
    const card = createElement("article", "project-card");

    const title = createElement("h3", "", project.name);
    const description = createElement("p", "", project.description);

    const info = createElement("div", "project-info");

    const language = createElement(
        "span",
        "project-language",
        project.language
    );

    const stars = createElement("span", "", `★ ${project.stars}`);

    info.append(language, stars);

    const link = createElement("a", "btn", "GitHub에서 보기");

    link.href = project.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    card.append(title, description, info, link);

    return card;
}

/* 19. API 상태별 프로젝트 렌더링
   Loading / Error / Empty / Success를 구분한다. */

function renderProjects() {
    if (!elements.projectList) return;

    const container = elements.projectList;

    container.replaceChildren();

    // Loading: API 요청 진행 중
    if (state.loading) {
        container.setAttribute("aria-busy", "true");

        container.appendChild(
            createElement(
                "p",
                "project-loading",
                "프로젝트를 불러오는 중입니다..."
            )
        );

        return;
    }

    container.setAttribute("aria-busy", "false");

    // Error: 네트워크 또는 API 오류
    if (state.error) {
        const errorBox = createElement("div", "project-error");

        const message = createElement("p", "", state.error);

        const retryButton = createElement(
            "button",
            "retry-btn",
            "다시 시도"
        );

        retryButton.type = "button";
        retryButton.addEventListener("click", fetchProjects);

        errorBox.append(message, retryButton);
        container.appendChild(errorBox);

        return;
    }

    // 선택한 언어를 기준으로 데이터 필터링
    const filteredProjects = state.filter === "all"
        ? state.projects
        : state.projects.filter(function (project) {
            return project.language === state.filter;
        });

    // Empty: 정상 응답이지만 표시할 데이터가 없음
    if (filteredProjects.length === 0) {
        container.appendChild(
            createElement(
                "p",
                "project-empty",
                "표시할 프로젝트가 없습니다."
            )
        );

        return;
    }

    // Success: 프로젝트 카드 생성
    const fragment = document.createDocumentFragment();

    filteredProjects.forEach(function (project) {
        fragment.appendChild(createProjectCard(project));
    });

    container.appendChild(fragment);
}

/* 20. GitHub REST API 비동기 처리
   fetch, async/await, try/catch/finally 활용 */

async function fetchProjects() {
    if (state.loading || !elements.projectList) return;

    state.loading = true;
    state.error = null;
    state.filter = "all";

    renderFilters();
    renderProjects();

    const controller = new AbortController();

    const timeout = window.setTimeout(function () {
        controller.abort();
    }, 12000);

    try {
        const url = new URL(CONFIG.githubApi);

        url.searchParams.set("sort", "updated");
        url.searchParams.set("direction", "desc");
        url.searchParams.set("per_page", "100");

        const response = await fetch(url.toString(), {
            headers: {
                Accept: "application/vnd.github+json"
            },
            signal: controller.signal
        });

        if (!response.ok) {
            if (response.status === 403 || response.status === 429) {
                throw new Error(
                    "GitHub API 요청 제한 또는 접근 오류가 발생했습니다. 잠시 후 다시 시도해 주세요."
                );
            }

            throw new Error(`프로젝트 요청 오류 (${response.status})`);
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
            throw new Error("프로젝트 데이터 형식이 올바르지 않습니다.");
        }

        // filter: 불필요한 저장소 제외
        // map: 화면 표시용 객체로 변환
        state.projects = data
            .filter(function (repo) {
                return !repo.fork && !repo.private;
            })
            .map(function (repo) {
                return {
                    name: repo.name || "이름 없는 프로젝트",
                    description: repo.description ||
                        "배움과 실습을 기록한 프로젝트입니다.",
                    language: repo.language || "미지정",
                    stars: repo.stargazers_count || 0,
                    url: `https://github.com/${CONFIG.githubUser}/${encodeURIComponent(repo.name)}`
                };
            });

    } catch (error) {
        state.projects = [];

        if (error.name === "AbortError") {
            state.error = "요청 시간이 초과되었습니다. 다시 시도해 주세요.";
        } else if (error instanceof TypeError) {
            state.error = "네트워크 연결에 실패했습니다.";
        } else {
            state.error = error.message ||
                "프로젝트를 불러오지 못했습니다.";
        }

        console.error("GitHub API 오류:", error);

    } finally {
        window.clearTimeout(timeout);
        state.loading = false;

        renderFilters();
        renderProjects();
    }
}

/* 21. 문의 폼 상태 관리 */

function updateFormState() {
    if (!elements.name || !elements.email || !elements.message) return;

    state.form.name = elements.name.value.trim();
    state.form.email = elements.email.value.trim();
    state.form.message = elements.message.value.trim();
}

/* 22. 필수 입력값 및 이메일 형식 검증 */

function validateField(field) {
    updateFormState();

    let error = "";

    switch (field) {
        case "name":
            if (!state.form.name) {
                error = "이름을 입력해 주세요.";
            }
            break;

        case "email":
            if (!state.form.email) {
                error = "이메일을 입력해 주세요.";
            } else if (
                !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.form.email)
            ) {
                error = "올바른 이메일 형식을 입력해 주세요.";
            }
            break;

        case "message":
            if (!state.form.message) {
                error = "문의 내용을 입력해 주세요.";
            }
            break;
    }

    const input = elements[field];
    const errorElement = elements[`${field}Error`];

    if (errorElement) {
        errorElement.textContent = error;
    }

    if (input) {
        input.setAttribute("aria-invalid", String(Boolean(error)));
        input.classList.toggle("invalid", Boolean(error));
    }

    return !error;
}

/* 23. 문의 폼 결과 메시지 */

function setFormStatus(message, type = "") {
    if (!elements.formStatus) return;

    elements.formStatus.textContent = message;

    elements.formStatus.className = type
        ? `form-status ${type}`
        : "form-status";
}

/* 24. 문의 폼 이벤트 등록
   HTML 인라인 이벤트 대신 addEventListener를 사용한다. */

function initContactForm() {
    if (
        !elements.contactForm ||
        !elements.name ||
        !elements.email ||
        !elements.message
    ) {
        return;
    }

    const fields = ["name", "email", "message"];

    setFormStatus("");

    if (elements.submitBtn) {
        elements.submitBtn.disabled = false;
    }

    fields.forEach(function (field) {
        const input = elements[field];

        // 입력값 변경 및 기존 오류 즉시 재검증
        input.addEventListener("input", function () {
            updateFormState();
            setFormStatus("");

            if (input.getAttribute("aria-invalid") === "true") {
                validateField(field);
            }
        });

        // 포커스가 벗어날 때 검증
        input.addEventListener("blur", function () {
            validateField(field);
        });
    });

    // 제출 시 전체 필드 검사
    elements.contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const invalidFields = fields.filter(function (field) {
            return !validateField(field);
        });

        if (invalidFields.length > 0) {
            setFormStatus("입력 내용을 다시 확인해 주세요.", "error");

            elements[invalidFields[0]].focus();
            return;
        }

        // 프론트엔드 검증용 폼이며 실제 이메일은 전송하지 않는다.
        setFormStatus(
            "입력 내용이 정상적으로 확인되었습니다. 현재는 실습용 문의 폼으로 실제 이메일은 전송되지 않습니다.",
            "success"
        );
    });
}

/* 25. 교육 활동 사진 확대 모달 */

function openGalleryModal(imageUrl, title, description) {
    if (!elements.galleryModal || !elements.modalImage) return;

    elements.modalImage.src = imageUrl;
    elements.modalImage.alt = title;

    if (elements.modalTitle) {
        elements.modalTitle.textContent = title;
    }

    if (elements.modalDescription) {
        elements.modalDescription.textContent = description;
    }

    if (
        typeof elements.galleryModal.showModal === "function" &&
        !elements.galleryModal.open
    ) {
        elements.galleryModal.showModal();
    }
}

function closeGalleryModal() {
    if (elements.galleryModal && elements.galleryModal.open) {
        elements.galleryModal.close();
    }
}

function initGalleryModal() {
    if (!elements.galleryModal) return;

    if (elements.modalClose) {
        elements.modalClose.addEventListener(
            "click",
            closeGalleryModal
        );
    }

    elements.galleryModal.addEventListener("click", function (event) {
        if (event.target === elements.galleryModal) {
            closeGalleryModal();
        }
    });

    elements.galleryModal.addEventListener("close", function () {
        if (elements.modalImage) {
            elements.modalImage.removeAttribute("src");
        }
    });
}

/* 26. 수업 사진 자동 불러오기
   등록된 사진이 없으면 기존 대체 화면을 유지한다. */

function initGallery() {
    const galleryPhotos = document.querySelectorAll(
        ".gallery-photo[data-image]"
    );

    galleryPhotos.forEach(function (photo) {
        const imagePath = photo.dataset.image;

        if (!imagePath) return;

        const card = photo.closest(".gallery-card");

        const title = card
            ?.querySelector("h3")
            ?.textContent.trim() || "교육 활동 사진";

        const image = new Image();

        image.alt = title;
        image.decoding = "async";

        image.addEventListener("load", function () {
            const button = createElement("button", "");

            button.type = "button";

            button.setAttribute(
                "aria-label",
                `${title} 사진 확대하기`
            );

            button.appendChild(image);
            photo.replaceChildren(button);
            photo.classList.add("has-image");

            button.addEventListener("click", function () {
                const currentTitle = card
                    ?.querySelector("h3")
                    ?.textContent.trim() || title;

                const currentDescription = card
                    ?.querySelector(".gallery-caption p")
                    ?.textContent.trim() || "";

                openGalleryModal(
                    imagePath,
                    currentTitle,
                    currentDescription
                );
            });

        }, { once: true });

        image.addEventListener("error", function () {
            photo.classList.remove("has-image");
        }, { once: true });

        image.src = imagePath;
    });
}

/* 27. 홈페이지 초기화
   이벤트 등록과 기능 초기화를 한곳에서 관리한다. */

function init() {
    initTheme();
    initMobileMenu();
    initScrollTop();
    initScrollEvents();
    initReveal();
    initTyping();
    initContactForm();
    initGalleryModal();
    initGallery();
    fetchProjects();

    console.log("엘리의 교실 홈페이지 실행 완료");
}

/* HTML 로딩이 완료된 이후 JavaScript 실행 */

if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        init,
        { once: true }
    );
} else {
    init();
}

/* JavaScript END - ELLIE'S CLASSROOM */
