// =========================
// 01. GitHub 계정 설정
// =========================

const GITHUB_USER = "moon7-joon";

const API_URL =
    `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=100`;


// =========================
// 02. 프로젝트 상태 관리
// =========================

const state = {
    status: "loading",
    projects: [],
    error: ""
};


// =========================
// 03. 안전하게 글자 표시하기
// =========================

const escapeHTML = (value) => {

    const element = document.createElement("span");

    element.textContent = String(value ?? "");

    return element.innerHTML;
};


// =========================
// 04. 프로젝트 화면 그리기
// =========================

const renderProjects = () => {

    const container =
        document.querySelector("#project-list");

    if (!container) return;

    // 로딩 상태
    if (state.status === "loading") {

        container.innerHTML = `
            <p>프로젝트를 불러오는 중입니다...</p>
        `;

        return;
    }

    // 오류 상태
    if (state.status === "error") {

        container.innerHTML = `
            <div class="project-message">

                <p>프로젝트를 불러올 수 없습니다.</p>

                <p>${escapeHTML(state.error)}</p>

                <button id="retry-btn" class="btn">
                    다시 시도
                </button>

            </div>
        `;

        document.querySelector("#retry-btn")
            .addEventListener("click", loadProjects);

        return;
    }

    // 빈 데이터 상태
    if (state.projects.length === 0) {

        container.innerHTML = `
            <p>표시할 프로젝트가 없습니다.</p>
        `;

        return;
    }

    // 성공 상태
    container.innerHTML = state.projects.map((repo) => {

        const {
            name,
            description,
            language,
            stargazers_count,
            forks_count
        } = repo;

        const safeUrl =
            `https://github.com/${encodeURIComponent(GITHUB_USER)}/${encodeURIComponent(name)}`;

        return `
            <article class="project-card reveal">

                <h3>${escapeHTML(name)}</h3>

                <p>
                    ${escapeHTML(description || "프로젝트 설명이 없습니다.")}
                </p>

                <div class="project-info">

                    <span>
                        언어: ${escapeHTML(language || "미지정")}
                    </span>

                    <span>
                        Stars: ${escapeHTML(stargazers_count)}
                    </span>

                    <span>
                        Forks: ${escapeHTML(forks_count)}
                    </span>

                </div>

                <a href="${safeUrl}"
                   target="_blank"
                   rel="noopener noreferrer"
                   class="btn">

                    GitHub에서 보기

                </a>

            </article>
        `;

    }).join("");

    observeRevealElements();
};


// =========================
// 05. GitHub API 연결
// =========================

const loadProjects = async () => {

    state.status = "loading";
    state.error = "";

    renderProjects();

    try {

        const response = await fetch(API_URL);

        if (response.status === 403 ||
            response.status === 429) {

            throw new Error(
                "GitHub API 요청이 제한되었습니다. 잠시 후 다시 시도해 주세요."
            );
        }

        if (!response.ok) {

            throw new Error(
                "GitHub API 연결에 실패했습니다."
            );
        }

        const repositories = await response.json();

        if (!Array.isArray(repositories)) {

            throw new Error(
                "프로젝트 데이터 형식이 올바르지 않습니다."
            );
        }

        state.projects = repositories;
        state.status = "success";

    } catch (error) {

        state.status = "error";
        state.error = error.message;

        console.error(error);
    }

    renderProjects();
};


// =========================
// 06. 문의 폼 상태 관리
// =========================

const formState = {
    errors: {},
    submitted: false
};


// =========================
// 07. 입력값 검사하기
// =========================

const validateField = (field) => {

    const value = field.value.trim();

    let errorMessage = "";

    // 이름 검사
    if (field.id === "name") {

        if (value === "") {

            errorMessage = "이름을 입력해 주세요.";
        }
    }

    // 이메일 검사
    if (field.id === "email") {

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (value === "") {

            errorMessage = "이메일을 입력해 주세요.";

        } else if (!emailPattern.test(value) ||
                   field.validity.typeMismatch) {

            errorMessage =
                "올바른 이메일 주소를 입력해 주세요.";
        }
    }

    // 문의 내용 검사
    if (field.id === "message") {

        if (value === "") {

            errorMessage = "문의 내용을 입력해 주세요.";
        }
    }

    formState.errors[field.id] = errorMessage;

    renderFieldError(field);

    return errorMessage === "";
};


// =========================
// 08. 오류 메시지 보여주기
// =========================

const renderFieldError = (field) => {

    const errorElement =
        document.querySelector(`#${field.id}-error`);

    const errorMessage =
        formState.errors[field.id] || "";

    if (!errorElement) return;

    errorElement.textContent = errorMessage;

    if (errorMessage) {

        field.classList.add("invalid");

        field.setAttribute("aria-invalid", "true");

    } else {

        field.classList.remove("invalid");

        field.setAttribute("aria-invalid", "false");
    }
};


// =========================
// 09. 문의 폼 기능 설정
// =========================

const setupContactForm = () => {

    const form =
        document.querySelector("#contact-form");

    const submitButton =
        document.querySelector("#submit-btn");

    const formStatus =
        document.querySelector("#form-status");

    if (!form || !submitButton || !formStatus) return;

    const fields =
        form.querySelectorAll("input, textarea");

    submitButton.disabled = false;

    formStatus.textContent =
        "현재는 입력값 검사 실습 단계입니다.";

    // 입력할 때 검사하기
    fields.forEach((field) => {

        field.addEventListener("input", () => {

            validateField(field);

            formStatus.textContent = "";

            formStatus.classList.remove(
                "success",
                "error"
            );
        });
    });

    // 문의 버튼 클릭
    form.addEventListener("submit", (event) => {

        event.preventDefault();

        formState.submitted = true;

        let isValid = true;

        fields.forEach((field) => {

            if (!validateField(field)) {

                isValid = false;
            }
        });

        formStatus.classList.remove(
            "success",
            "error"
        );

        // 오류 상태
        if (!isValid) {

            formStatus.textContent =
                "입력 내용을 다시 확인해 주세요.";

            formStatus.classList.add("error");

            const firstInvalid =
                form.querySelector(".invalid");

            if (firstInvalid) {

                firstInvalid.focus();
            }

            return;
        }

        // 성공 상태
        formStatus.textContent =
            "입력값 검사가 완료되었습니다. 현재는 실습 단계이며 실제 이메일은 전송되지 않습니다.";

        formStatus.classList.add("success");

        form.reset();

        formState.errors = {};
        formState.submitted = false;

        fields.forEach((field) => {

            renderFieldError(field);
        });
    });
};


// =========================
// 10. 스크롤 상태 관리
// =========================

const scrollState = {
    position: 0,
    headerScrolled: false,
    showTopButton: false
};


// =========================
// 11. 스크롤 화면 업데이트
// =========================

const renderScrollState = () => {

    const header =
        document.querySelector("#header");

    const scrollTopButton =
        document.querySelector("#scroll-top");

    if (header) {

        header.classList.toggle(
            "scrolled",
            scrollState.headerScrolled
        );
    }

    if (scrollTopButton) {

        scrollTopButton.hidden =
            !scrollState.showTopButton;
    }
};


// =========================
// 12. 스크롤 이벤트 처리
// =========================

const handleScroll = () => {

    scrollState.position = window.scrollY;

    scrollState.headerScrolled =
        scrollState.position >= 60;

    scrollState.showTopButton =
        scrollState.position >= 300;

    renderScrollState();
};


// =========================
// 13. 맨 위로 이동하는 기능
// =========================

const setupScrollFeatures = () => {

    const scrollTopButton =
        document.querySelector("#scroll-top");

    window.addEventListener(
        "scroll",
        handleScroll,
        { passive: true }
    );

    if (scrollTopButton) {

        scrollTopButton.addEventListener("click", () => {

            const reduceMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;

            window.scrollTo({
                top: 0,
                behavior: reduceMotion ? "instant" : "smooth"
            });

        });
    }

    handleScroll();
};


// =========================
// 14. 스크롤 애니메이션
// =========================

let revealObserver = null;

const observeRevealElements = () => {

    const elements = document.querySelectorAll(
        ".reveal:not(.visible)"
    );

    if (!revealObserver) {

        elements.forEach((element) => {

            element.classList.add("visible");
        });

        return;
    }

    elements.forEach((element) => {

        revealObserver.observe(element);
    });
};


// =========================
// 15. Intersection Observer
// =========================

const setupScrollAnimation = () => {

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion ||
        !("IntersectionObserver" in window)) {

        observeRevealElements();

        return;
    }

    revealObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting &&
                    entry.intersectionRatio >= 0.2) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);
                }
            });

        },

        {
            threshold: 0.2
        }

    );

    document.body.classList.add("reveal-ready");

    observeRevealElements();
};


// =========================
// 16. 다크 모드 상태 관리
// =========================

const THEME_STORAGE_KEY = "ellie-theme";

const themeState = {
    current: "light"
};


// =========================
// 17. 저장된 테마 불러오기
// =========================

const getSavedTheme = () => {

    try {

        const savedTheme =
            localStorage.getItem(THEME_STORAGE_KEY);

        if (savedTheme === "dark" ||
            savedTheme === "light") {

            return savedTheme;
        }

    } catch (error) {

        console.warn(
            "저장된 테마를 불러올 수 없습니다.",
            error
        );
    }

    return "light";
};


// =========================
// 18. 테마 설정 저장하기
// =========================

const saveTheme = () => {

    try {

        localStorage.setItem(
            THEME_STORAGE_KEY,
            themeState.current
        );

    } catch (error) {

        console.warn(
            "테마 설정을 저장할 수 없습니다.",
            error
        );
    }
};


// =========================
// 19. 다크 모드 화면 변경
// =========================

const renderTheme = () => {

    const themeButton =
        document.querySelector("#theme-toggle");

    const isDark =
        themeState.current === "dark";

    document.documentElement.dataset.theme =
        themeState.current;

    if (!themeButton) return;

    themeButton.textContent =
        isDark ? "☀" : "☾";

    themeButton.setAttribute(
        "aria-pressed",
        String(isDark)
    );

    themeButton.setAttribute(
        "aria-label",
        "다크 모드"
    );

    themeButton.title =
        isDark ? "라이트 모드 전환" : "다크 모드 전환";
};


// =========================
// 20. 다크 모드 버튼 작동
// =========================

const setupTheme = () => {

    const themeButton =
        document.querySelector("#theme-toggle");

    themeState.current = getSavedTheme();

    renderTheme();

    if (!themeButton) return;

    themeButton.disabled = false;

    themeButton.addEventListener("click", () => {

        themeState.current =
            themeState.current === "dark"
                ? "light"
                : "dark";

        renderTheme();

        saveTheme();

    });
};


// =========================
// 21. 모바일 메뉴 상태 관리
// =========================

const menuState = {
    isOpen: false
};


// =========================
// 22. 모바일 메뉴 화면 변경
// =========================

const renderMenu = () => {

    const hamburger =
        document.querySelector("#hamburger");

    const navMenu =
        document.querySelector("#nav-menu");

    if (!hamburger || !navMenu) return;

    // 메뉴 열기 또는 닫기
    navMenu.classList.toggle(
        "active",
        menuState.isOpen
    );

    // 세 줄 모양과 X 모양 전환
    hamburger.classList.toggle(
        "active",
        menuState.isOpen
    );

    // 접근성 설정
    hamburger.setAttribute(
        "aria-expanded",
        String(menuState.isOpen)
    );

    hamburger.setAttribute(
        "aria-label",
        menuState.isOpen
            ? "메뉴 닫기"
            : "메뉴 열기"
    );
};


// =========================
// 23. 모바일 메뉴 닫기
// =========================

const closeMenu = () => {

    menuState.isOpen = false;

    renderMenu();
};


// =========================
// 24. 모바일 메뉴 기능 설정
// =========================

const setupMobileMenu = () => {

    const hamburger =
        document.querySelector("#hamburger");

    const navMenu =
        document.querySelector("#nav-menu");

    const navbar =
        document.querySelector(".navbar");

    if (!hamburger || !navMenu || !navbar) return;

    // 모바일 메뉴 기능 활성화
    document.body.classList.add("menu-ready");

    hamburger.hidden = false;

    // 햄버거 버튼 클릭
    hamburger.addEventListener("click", () => {

        menuState.isOpen = !menuState.isOpen;

        renderMenu();
    });

    // 메뉴 항목을 선택하면 자동 닫기
    const navLinks =
        navMenu.querySelectorAll("a");

    navLinks.forEach((link) => {

        link.addEventListener("click", () => {

            closeMenu();
        });
    });

    // 메뉴 바깥을 누르면 닫기
    document.addEventListener("click", (event) => {

        if (menuState.isOpen &&
            !navbar.contains(event.target)) {

            closeMenu();
        }
    });

    // ESC 키를 누르면 닫기
    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape" &&
            menuState.isOpen) {

            closeMenu();

            hamburger.focus();
        }
    });

    // 태블릿 또는 컴퓨터 화면으로 변경 시 닫기
    const desktopQuery =
        window.matchMedia("(min-width: 768px)");

    desktopQuery.addEventListener("change", (event) => {

        if (event.matches) {

            closeMenu();
        }
    });

    renderMenu();
};


// =========================
// 25. 홈페이지 실행
// =========================

document.addEventListener("DOMContentLoaded", () => {

    // 다크 모드
    setupTheme();

    // 모바일 햄버거 메뉴
    setupMobileMenu();

    // 스크롤 기능
    setupScrollFeatures();

    // 스크롤 애니메이션
    setupScrollAnimation();

    // GitHub 프로젝트
    loadProjects();

    // 문의하기 기능
    setupContactForm();

});