
/* ==================================================
   엘리의 교실
   한국어 / 영어 전환 기능 (i18n)
================================================== */

(() => {

    "use strict";

    const KEY = "ellie-language";


    /* 01. 한국어 / 영어 번역 사전 */

    const pairs = [

        ["엘리의 교실", "Ellie's Classroom"],

        ["홈", "Home"],
        ["소개", "About"],
        ["교육 분야", "Education"],
        ["교육 활동", "Gallery"],
        ["디지털 역량", "Skills"],
        ["프로젝트", "Projects"],
        ["문의", "Contact"],

        ["배움의 속도를 존중하며",
         "Respecting every learner's pace,"],

        ["느린학습자 교육과 전인적 성장을 연구합니다.",
         "we study education for learners who need more time and holistic development."],

        ["엘리의 교실 알아보기",
         "Discover Ellie's Classroom"],

        ["엘리의 교실을 소개합니다",
         "About Ellie's Classroom"],

        ["배움의 가능성을 넓히는 교육자",
         "An Educator Expanding Learning Opportunities"],

        ["느린학습자 교육자 · 평생교육 연구",
         "Educator for Slow Learners · Lifelong Learning Research"],

        ["엘리의 교실은 느린학습자의 인지적 특성과 개인의 학습 속도를 존중하는 교육을 연구합니다.",
         "Ellie's Classroom explores education that respects learners’ cognitive characteristics and individual learning pace."],

        ["인지교육과 직업·진로교육, 전인적 성장교육 및 평생교육 연구를 통해 배움과 삶을 연결하고자 합니다.",
         "I aim to connect learning and life through cognitive education, career education, holistic development and lifelong learning research."],

        ["교육과 디지털 기술을 연결하여 새로운 배움의 가능성을 만들어갑니다.",
         "I connect education and digital technology to create new learning opportunities."],

        ["교육 전문 분야",
         "Education Specialties"],

        ["학습자의 특성과 가능성을 이해하고 배움에서 삶으로 이어지는 교육을 연구합니다.",
         "I explore education that recognizes individual strengths and connects learning to everyday life."],

        ["느린학습자 인지교육",
         "Cognitive Education for Slow Learners"],

        ["학습자의 인지적 특성을 고려하여 주의집중, 기억력, 사고력 및 학습 역량 개발을 지원합니다.",
         "Supporting attention, memory, thinking and learning skills based on individual cognitive characteristics."],

        ["직업·진로교육",
         "Career and Vocational Education"],

        ["개인의 강점과 흥미를 발견하고 진로 탐색과 사회참여, 자립 역량 개발을 지원합니다.",
         "Helping learners discover strengths and interests, explore careers, participate in society and develop independence."],

        ["전인적 성장교육",
         "Holistic Development"],

        ["인지, 정서, 사회성, 신체의 균형 있는 발달과 자기주도적 성장을 지원합니다.",
         "Supporting balanced cognitive, emotional, social and physical development and self-directed growth."],

        ["평생교육 연구",
         "Lifelong Learning Research"],

        ["생애주기별 학습 요구를 이해하고 지속 가능한 배움을 위한 교육 프로그램을 연구합니다.",
         "Studying learning needs across the lifespan and educational programs for lifelong learning."],


        /* 교육 활동 갤러리 */

        ["배움과 성장의 순간",
         "Moments of Learning and Growth"],

        ["각자의 속도로 배우고 성장하는 엘리의 교실 교육 활동을 담습니다.",
         "A collection of learning activities at Ellie's Classroom, where everyone grows at their own pace."],

        ["사진 추가 예정",
         "Photo coming soon"],

        ["인지학습 활동",
         "Cognitive Learning Activities"],

        ["주의집중 · 기억력 · 사고력",
         "Attention · Memory · Thinking"],

        ["직업·진로 탐색",
         "Career Exploration"],

        ["강점 발견과 진로 체험",
         "Discovering strengths and exploring careers"],

        ["창의·체험 활동",
         "Creative and Experiential Learning"],

        ["창의적 사고와 자기표현",
         "Creative thinking and self-expression"],

        ["사회성·협동 활동",
         "Social and Collaborative Learning"],

        ["소통과 긍정적인 관계 형성",
         "Communication and positive relationships"],

        ["디지털 학습 활동",
         "Digital Learning Activities"],

        ["교육과 디지털 기술의 만남",
         "Connecting education and technology"],

        ["교육 연구 및 프로그램",
         "Education Research and Programs"],

        ["함께 연구하고 성장하는 교육",
         "Learning and growing together through research"],

        ["작은 배움이 모여 더 큰 성장으로 이어집니다.",
         "Small steps in learning lead to greater growth."],


        /* 디지털 기술 역량 */

        ["디지털 기술 역량",
         "Digital Skills"],

        ["교육과 기술을 연결하여 새로운 학습 환경의 가능성을 탐구합니다.",
         "Exploring new learning environments through education and technology."],

        ["웹페이지 구조 설계",
         "Web page structure"],

        ["웹 디자인 및 반응형 화면",
         "Web design and responsive layouts"],

        ["웹페이지 인터랙션 및 기능 구현",
         "Web interactions and functionality"],

        ["프로그래밍 및 데이터 처리 기초",
         "Programming and data processing fundamentals"],

        ["코드 버전 및 프로젝트 관리",
         "Version control and project management"],

        ["AI 활용",
         "AI Applications"],

        ["AI 기반 맞춤형 교육 콘텐츠 탐구",
         "Exploring AI-powered personalized learning content"],

        ["학습 및 실습",
         "Learning and practice"],


        /* GitHub 프로젝트 */

        ["나의 프로젝트",
         "My Projects"],

        ["교육과 기술을 연결하는 배움의 기록과 새로운 도전",
         "Learning journeys and new challenges connecting education and technology."],

        ["프로젝트를 불러오는 중입니다...",
         "Loading projects..."],

        ["전체", "All"],

        ["미지정", "Unspecified"],

        ["이름 없는 프로젝트",
         "Untitled project"],

        ["배움과 실습을 기록한 프로젝트입니다.",
         "A project documenting learning and practice."],

        ["파이썬으로 만드는 역사 탐험 퀴즈",
         "A history exploration quiz built with Python"],

        ["GitHub에서 보기",
         "View on GitHub"],

        ["GitHub 전체 프로젝트 보기",
         "View All GitHub Projects"],

        ["다시 시도", "Retry"],

        ["표시할 프로젝트가 없습니다.",
         "No projects to display."],

        ["GitHub API 요청 제한 또는 접근 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.",
         "GitHub API rate limit or access error. Please try again later."],

        ["프로젝트 데이터 형식이 올바르지 않습니다.",
         "Invalid project data format."],

        ["요청 시간이 초과되었습니다. 다시 시도해 주세요.",
         "The request timed out. Please try again."],

        ["프로젝트를 불러오지 못했습니다.",
         "Unable to load projects."],

        ["네트워크 연결에 실패했습니다.",
         "Failed to fetch"],


        /* 문의하기 */

        ["함께 이야기해요",
         "Let's Connect"],

        ["교육, 강의, 연구 및 협업에 관한 문의를 남겨주세요.",
         "Get in touch about education, lectures, research or collaboration."],

        ["이름 (필수)",
         "Name (required)"],

        ["이름을 입력해 주세요.",
         "Please enter your name."],

        ["이메일 (필수)",
         "Email (required)"],

        ["이메일을 입력해 주세요.",
         "Please enter your email."],

        ["올바른 이메일 형식을 입력해 주세요.",
         "Please enter a valid email address."],

        ["문의 내용 (필수)",
         "Message (required)"],

        ["문의 내용을 작성해 주세요.",
         "Please write your message."],

        ["문의 내용을 입력해 주세요.",
         "Please enter your message."],

        ["문의하기",
         "Submit Inquiry"],

        ["문의 기능을 준비 중입니다.",
         "Preparing the contact form."],

        ["입력 내용을 다시 확인해 주세요.",
         "Please check your entries."],

        ["입력 내용이 정상적으로 확인되었습니다. 현재는 실습용 문의 폼으로 실제 이메일은 전송되지 않습니다.",
         "Your entries are valid. This is a demo form; no email has been sent."],

        ["현재 문의 폼은 입력값 검증용이며, 실제 이메일은 전송되지 않습니다.",
         "This form is for validation practice only. No email will be sent."],


        /* 홈페이지 하단 */

        ["모든 배움에는 각자의 속도가 있습니다.",
         "Everyone learns at their own pace."],

        ["인지적 성장에서 전인적 발달로,",
         "From cognitive growth to holistic development,"],

        ["자립에서 평생의 배움으로.",
         "from independence to lifelong learning."],

        ["© 2026 엘리의 교실. All rights reserved.",
         "© 2026 Ellie's Classroom. All rights reserved."],


        /* 접근성 및 버튼 안내 */

        ["교육 활동 사진",
         "Education Activity Photo"],

        ["확대된 교육 활동 사진",
         "Enlarged education activity photo"],

        ["주 메뉴",
         "Main navigation"],

        ["다크 모드 전환",
         "Toggle dark mode"],

        ["다크 모드로 전환",
         "Switch to dark mode"],

        ["라이트 모드로 전환",
         "Switch to light mode"],

        ["메뉴 열기", "Open menu"],

        ["메뉴 닫기", "Close menu"],

        ["자기소개 영역으로 이동",
         "Go to the About section"],

        ["엘리의 교실 교육자 프로필",
         "Educator profile at Ellie's Classroom"],

        ["프로그래밍 언어별 프로젝트 필터",
         "Filter projects by programming language"],

        ["사진 확대 화면 닫기",
         "Close enlarged photo"],

        ["페이지 맨 위로 이동",
         "Go to the top of the page"],

        ["맨 위로 이동",
         "Back to top"]

    ];


    /* 02. 번역 사전 생성 */

    const normalize = text =>
        text.replace(/\s+/g, " ").trim();

    const koToEn = new Map(

        pairs.map(([ko, en]) => [
            normalize(ko), en
        ])

    );

    const enToKo = new Map(

        pairs.map(([ko, en]) => [
            normalize(en), ko
        ])

    );


    /* 03. 저장된 언어 불러오기 */

    let language = "ko";

    try {

        if (localStorage.getItem(KEY) === "en") {

            language = "en";

        }

    } catch (_) {}


    let timer;

    let buttons = [];

    const attributes = [
        "aria-label",
        "title",
        "placeholder",
        "alt"
    ];


    /* 04. 번역 함수 */

    function translate(text) {

        const key = normalize(text);

        const map = language === "en"
            ? koToEn
            : enToKo;

        if (map.has(key)) {

            return map.get(key);

        }

        let match;

        if (language === "en") {

            match = key.match(
                /^프로젝트 요청 오류 \((\d+)\)$/
            );

            if (match) {

                return `Project request error (${match[1]})`;

            }

            match = key.match(
                /^(.+) 사진 확대하기$/
            );

            if (match) {

                return `Enlarge photo: ${translate(match[1])}`;

            }

        } else {

            match = key.match(
                /^Project request error \((\d+)\)$/
            );

            if (match) {

                return `프로젝트 요청 오류 (${match[1]})`;

            }

            match = key.match(
                /^Enlarge photo: (.+)$/
            );

            if (match) {

                return `${translate(match[1])} 사진 확대하기`;

            }

        }

        return text;

    }


    /* 05. 번역 대상 확인 */

    function excluded(el) {

        return !el || !!el.closest(

            "script, style, #hero-title, .language-switch, textarea"

        );

    }


    /* 06. HTML 속성 번역 */

    function translateAttributes(el) {

        attributes.forEach(attr => {

            if (!el.hasAttribute(attr)) return;

            const old = el.getAttribute(attr);

            const value = translate(old);

            if (old !== value) {

                el.setAttribute(attr, value);

            }

        });

    }


    /* 07. 홈페이지 텍스트 번역 */

    function translateNode(node) {

        if (node.nodeType === Node.TEXT_NODE) {

            if (excluded(node.parentElement)) return;

            const value = translate(node.nodeValue);

            if (value !== node.nodeValue) {

                node.nodeValue = value;

            }

            return;

        }

        if (node.nodeType !== Node.ELEMENT_NODE) {

            return;

        }

        if (!excluded(node)) {

            translateAttributes(node);

        }

        if (node.matches("textarea")) {

            translateAttributes(node);

        }

        const walker = document.createTreeWalker(

            node,

            NodeFilter.SHOW_TEXT

        );

        let child;

        while ((child = walker.nextNode())) {

            translateNode(child);

        }

        node.querySelectorAll(

            "[aria-label], [title], [placeholder], [alt]"

        ).forEach(el => {

            if (!excluded(el) || el.matches("textarea")) {

                translateAttributes(el);

            }

        });

    }


    /* 08. 한국어 / 영어 타이핑 효과 */

    function typeHero(animate) {

        const title = document.getElementById(

            "hero-title"

        );

        if (!title) return;

        clearTimeout(timer);

        const lines = language === "en"

            ? [
                "Everyone learns",
                "at their own pace."
              ]

            : [
                "모든 배움에는",
                "각자의 속도가 있습니다."
              ];

        title.setAttribute(

            "aria-label",

            lines.join(" ")

        );

        const spans = [];

        const shouldAnimate =

            animate &&

            !matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;

        title.replaceChildren();

        lines.forEach((line, index) => {

            if (index) {

                title.append(
                    document.createElement("br")
                );

            }

            const row = document.createElement("span");

            row.setAttribute("aria-hidden", "true");

            Array.from(line).forEach(char => {

                const span = document.createElement("span");

                span.textContent = char;

                if (shouldAnimate) {

                    span.style.visibility = "hidden";

                }

                row.append(span);

                spans.push(span);

            });

            title.append(row);

        });

        if (!shouldAnimate) return;

        let i = 0;

        function next() {

            if (
                matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches
            ) {

                spans.forEach(span => {

                    span.style.visibility = "visible";

                });

                return;

            }

            if (i >= spans.length) return;

            spans[i++].style.visibility = "visible";

            timer = setTimeout(next, 70);

        }

        timer = setTimeout(next, 150);

    }


    /* 09. 상단 메뉴 실제 높이 측정 */

    function measureHeader() {

        const header = document.getElementById("header");

        if (header) {

            document.documentElement.style.setProperty(

                "--actual-header-height",

                `${header.getBoundingClientRect().height}px`

            );

        }

    }


    /* 10. 언어 변경 적용 */

    function applyLanguage(next, save = true) {

        language = next === "en"
            ? "en"
            : "ko";

        document.documentElement.lang = language;

        document.title = language === "en"

            ? "Ellie's Classroom | Education Portfolio"

            : "엘리의 교실 | ELLIE'S CLASSROOM";


        const meta = document.querySelector(

            'meta[name="description"]'

        );

        if (meta) {

            meta.content = language === "en"

                ? "Education portfolio exploring cognitive education, career education, holistic development and lifelong learning."

                : "느린학습자 인지교육, 직업진로교육, 전인적 성장교육 및 평생교육을 연구하는 엘리의 교실입니다.";

        }


        translateNode(document.body);


        buttons.forEach(button => {

            const active =

                button.dataset.language === language;

            button.classList.toggle(

                "active",

                active

            );

            button.setAttribute(

                "aria-pressed",

                String(active)

            );

        });


        typeHero(true);

        measureHeader();


        if (save) {

            try {

                localStorage.setItem(KEY, language);

            } catch (_) {}

        }

    }


    /* 11. 한국어 / 영어 버튼 생성 */

    function initLanguage() {

        const themeButton =

            document.getElementById("theme-toggle");

        if (

            !themeButton ||

            document.querySelector(".language-switch")

        ) {

            return;

        }


        const group = document.createElement("div");

        group.className = "language-switch";

        group.setAttribute("role", "group");

        group.setAttribute(

            "aria-label",

            "Language / 언어 선택"

        );


        buttons = ["ko", "en"].map(code => {

            const button = document.createElement("button");

            button.type = "button";

            button.className = "language-btn";

            button.dataset.language = code;

            button.textContent = code.toUpperCase();

            button.setAttribute(

                "aria-label",

                code === "ko"
                    ? "한국어"
                    : "English"

            );


            button.addEventListener("click", () => {

                if (language !== code) {

                    applyLanguage(code);

                }

            });


            group.append(button);

            return button;

        });


        themeButton.before(group);


        applyLanguage(language, false);


        /* 12. 동적으로 생성되는 콘텐츠 자동 번역 */

        const observer = new MutationObserver(records => {

            for (const record of records) {

                if (record.type === "childList") {

                    record.addedNodes.forEach(translateNode);

                } else if (record.type === "characterData") {

                    translateNode(record.target);

                } else if (

                    !excluded(record.target) ||

                    record.target.matches("textarea")

                ) {

                    translateAttributes(record.target);

                }

            }

        });


        observer.observe(document.body, {

            subtree: true,

            childList: true,

            characterData: true,

            attributes: true,

            attributeFilter: attributes

        });


        /* 13. 화면 크기 변경 감지 */

        const header = document.getElementById("header");

        if (header && "ResizeObserver" in window) {

            new ResizeObserver(measureHeader).observe(header);

        }

        window.addEventListener(

            "resize",

            measureHeader,

            { passive: true }

        );

    }


    /* 14. 홈페이지 시작 */

    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            initLanguage,

            { once: true }

        );

    } else {

        initLanguage();

    }

})();

/* ==================================================
   i18n.js END
================================================== */
