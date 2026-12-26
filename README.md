
# 엘리의 교실 | Ellie's Classroom

> 모든 배움에는 각자의 속도가 있습니다.
>
> Everyone learns at their own pace.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?logo=githubpages)

## 1. 프로젝트 소개

엘리의 교실은 느린학습자 교육, 인지교육,
직업·진로교육, 전인적 성장교육 및 평생교육 연구를
소개하는 개인 교육자 포트폴리오입니다.

코디세이 웹 개발 학습 과정에서 HTML, CSS,
JavaScript를 활용하여 제작하였습니다.

외부 프레임워크 없이 Vanilla JavaScript를 사용하여
웹의 기본 구조, 이벤트, 상태 관리 및 API 연동을 학습하였습니다.

- 홈페이지: https://moon7-joon.github.io/myportpolio/
- 저장소: https://github.com/moon7-joon/myportpolio

## 2. 사용 기술

| 기술 | 활용 목적 |
|---|---|
| HTML5 | 시맨틱 문서 구조 |
| CSS3 | 반응형 디자인 및 테마 |
| JavaScript ES6+ | 이벤트 및 상태 관리 |
| Fetch API | 비동기 데이터 요청 |
| GitHub REST API | 프로젝트 정보 조회 |
| LocalStorage | 테마 및 언어 설정 유지 |
| Intersection Observer | 스크롤 등장 효과 |
| Mutation Observer | 동적 콘텐츠 번역 |
| Resize Observer | 메뉴 높이 감지 |
| Git / GitHub | 버전 관리 |
| GitHub Pages | 정적 웹사이트 배포 |
| VS Code / WSL | 개발 환경 |

## 3. 프로젝트 구조

```text
myportpolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   └── i18n.js
├── images/
│   └── profile.png
├── screenshots/
│   ├── desktop.png
│   ├── mobile.png
│   ├── dark-mode.png
│   └── english.png
└── README.md
```

### 파일 및 폴더별 책임

| 파일 | 역할 |
|---|---|
| index.html | 문서 구조와 콘텐츠 |
| css/style.css | 디자인, 테마, 반응형 레이아웃 |
| js/main.js | 이벤트, 상태, API, 폼 검증 및 렌더링 |
| js/i18n.js | 한국어·영어 번역 및 설정 유지 |
| images/ | 홈페이지 콘텐츠 이미지 |
| screenshots/ | 실행 결과 기록 |
| README.md | 프로젝트 설명 및 기술 선택 근거 |

관심사의 분리(Separation of Concerns)를 적용하여
HTML은 구조, CSS는 표현, JavaScript는 동작을 담당한다.
이를 통해 유지보수성과 확장성을 높인다.

## 4. 홈페이지 구성

| 메뉴 | 내용 |
|---|---|
| Home | 교육 철학 및 타이핑 효과 |
| About | 교육자 소개 |
| Education | 교육 전문 분야 |
| Gallery | 교육 활동 사진 공간 |
| Skills | 디지털 기술 역량 |
| Projects | GitHub 프로젝트 |
| Contact | 문의 폼 |

## 5. 주요 기능 및 기술 선택 근거

### 5.1. 반응형 웹 디자인

CSS Media Query를 사용하여 화면 크기에 따라
레이아웃과 메뉴의 형태를 변경한다.

| 브레이크포인트 | 적용 목적 |
|---|---|
| 400px 이하 | 작은 휴대폰의 버튼 및 글자 조정 |
| 767px 이하 | 모바일 콘텐츠 배치 |
| 768px 이상 | 태블릿 화면 대응 |
| 900px 미만 | 모바일 햄버거 메뉴 |
| 900px 이상 | 데스크톱 네비게이션 |
| 1024px 이상 | 넓은 화면 최적화 |
| 높이 850px 이하 | 세로 여백 최적화 |

브레이크포인트는 특정 기기의 모델명보다
콘텐츠가 자연스럽게 배치되는 공간을 기준으로 선택하였다.

### 5.2. 다크 모드 및 설정 유지

js/main.js의 initTheme(), toggleTheme(),
applyTheme(), getSavedTheme(), saveTheme()를
통해 라이트 모드와 다크 모드를 관리한다.

테마 적용 우선순위:

1. LocalStorage에 저장된 사용자 설정
2. 운영체제의 prefers-color-scheme 설정

```javascript
function toggleTheme() {
    const nextTheme = state.theme === "dark"
        ? "light"
        : "dark";
    applyTheme(nextTheme, true);
}
```

applyTheme()은 data-theme 속성을 변경하고,
saveTheme()은 선택한 테마를 LocalStorage에 저장한다.

저장 키는 ellie-theme이며 새로고침 시 복원한다.

사용자 설정을 우선하는 이유는
반복 방문 시 동일한 사용자 경험을 제공하기 위해서이다.

### 5.3. 사용자 인터랙션

| 기능 | 실행 조건 | 함수 |
|---|---|---|
| 햄버거 메뉴 | 모바일 메뉴 클릭 | initMobileMenu(), setMenu() |
| 메뉴 닫기 | 메뉴 선택, 외부 클릭, ESC | setMenu(false) |
| 상단 메뉴 변경 | 스크롤 60px 초과 | handleScroll() |
| 맨 위로 버튼 | 스크롤 300px 초과 | handleScroll() |
| 맨 위로 이동 | 버튼 클릭 | initScrollTop() |
| 현재 메뉴 표시 | 스크롤 위치 변경 | updateActiveMenu() |
| 콘텐츠 등장 | 화면 교차 비율 0.2 기준 | initReveal() |

requestAnimationFrame을 활용하여 스크롤 이벤트의
화면 갱신을 조절한다.

Intersection Observer를 사용하여 화면에 들어온
콘텐츠에 등장 효과를 적용한다.

### 5.4. GitHub API 및 상태별 렌더링

API 주소:

https://api.github.com/users/moon7-joon/repos

fetchProjects()에서 데이터를 요청하고
renderProjects()에서 상태에 따라 화면을 갱신한다.

| 상태 | 판단 조건 | 화면 처리 |
|---|---|---|
| Loading | state.loading | 로딩 메시지 |
| Error | state.error | 오류 안내 및 재시도 버튼 |
| Empty | filteredProjects.length === 0 | 빈 데이터 안내 |
| Success | 표시할 데이터 존재 | 프로젝트 카드 |
| Timeout | 12초 이내 응답 실패 | 시간 초과 안내 |

Success와 Empty는 API 응답 성공 여부와
표시할 데이터의 존재 여부를 구분하기 위해 분리하였다.

최대 100개 저장소를 조회하며 Fork 및 비공개
저장소는 표시 대상에서 제외한다.

### 5.5. 문의 폼 유효성 검사

validateField()와 initContactForm()에서
사용자 입력 및 제출 이벤트를 처리한다.

| 입력 항목 | 검증 규칙 |
|---|---|
| 이름 | 필수 입력, 공백 제외 |
| 이메일 | 필수 입력, 이메일 기본 형식 검사 |
| 문의 내용 | 필수 입력, 공백 제외 |

trim()을 이용하여 입력값의 앞뒤 공백을 제거한다.

- input: 입력값 변경 및 기존 오류 재검증
- blur: 포커스가 벗어날 때 검증
- submit: 전체 필드 검증

오류 발생 시 오류 메시지와 aria-invalid 속성을
갱신하고 첫 번째 오류 입력 요소로 포커스를 이동한다.

현재 폼은 프론트엔드 검증용이며
실제 이메일 전송은 수행하지 않는다.

### 5.6. 파일 분리 및 유지보수

HTML, CSS, JavaScript의 역할을 분리하였다.

main.js는 핵심 기능을 담당하고,
i18n.js는 다국어 번역을 독립적으로 담당한다.

기능별 초기화 함수와 렌더링 함수를 분리하여
변경 범위와 코드의 책임을 명확하게 유지한다.

### 5.7. 시맨틱 HTML 선택 이유

Semantic HTML은 콘텐츠의 의미와 역할을
문서 구조에 표현하는 방식이다.

| 태그 | 적용 위치 | 선택 이유 |
|---|---|---|
| header | 페이지 상단 | 브랜드 및 공통 헤더 영역 |
| nav | 주요 메뉴 | 탐색 링크의 의미 전달 |
| main | 핵심 콘텐츠 | 문서의 주요 내용 구분 |
| section | 7개 주제별 영역 | 콘텐츠의 논리적 분리 |
| article | 프로젝트 카드 | 독립적인 콘텐츠 단위 |
| footer | 페이지 하단 | 저작권 및 보조 정보 |

div는 별도의 의미가 없는 일반적인 배치용
컨테이너가 필요한 경우 사용한다.

시맨틱 태그를 선택한 이유는 문서 구조 이해,
스크린 리더의 탐색 지원, 유지보수성과
검색 엔진의 콘텐츠 이해를 돕기 위해서이다.

### 5.8. CSS 변수 사용 이유

:root에 CSS Custom Properties를 정의하여
반복되는 스타일 값을 중앙에서 관리한다.

| 분류 | 관리 목적 |
|---|---|
| 색상 | 배경, 글자, 강조 색상의 일관성 |
| 타이포그래피 | 글꼴과 가독성 관리 |
| 간격 및 크기 | 메뉴 높이와 레이아웃 관리 |
| 테마 | 라이트·다크 모드 색상 변경 |

data-theme 속성을 기준으로 테마 관련 값을
변경하여 개별 요소의 색상 수정 부담을 줄인다.

### 5.9. addEventListener와 이벤트 위임

HTML의 onclick 같은 인라인 이벤트 대신
addEventListener()를 사용하였다.

```javascript
elements.themeToggle.addEventListener(
    "click",
    toggleTheme
);
```

선택 이유:

- HTML 구조와 JavaScript 동작 분리
- 여러 이벤트 리스너 등록 가능
- 이벤트 객체 및 실행 옵션 활용
- 이벤트 등록과 제거 관리
- 유지보수성과 재사용성 향상

이벤트 위임(Event Delegation)은 공통 부모 요소에
리스너를 등록하고 이벤트 버블링을 활용하는 방식이다.

동적으로 생성되는 여러 요소를 처리할 때
리스너 수를 줄이고 이벤트 관리를 단순화할 수 있다.

현재 프로젝트는 테마, 메뉴, 문의 폼,
프로젝트 필터에 개별 리스너를 사용한다.

필터 버튼은 생성 시점에 이벤트를 등록한다.

document의 클릭 이벤트에서는 클릭 대상이
헤더 외부인지 확인하여 모바일 메뉴를 닫는다.

모든 이벤트에 위임을 적용한 것은 아니며,
동적 요소가 증가할 경우 위임 방식으로 확장할 수 있다.

### 5.10. 이벤트·상태·화면 갱신 흐름

```text
사용자 이벤트
    ↓
상태 변경
    ↓
조건 및 데이터 확인
    ↓
DOM 업데이트
    ↓
화면 렌더링
```

테마 전환 예시:

```text
click
 → toggleTheme()
 → applyTheme()
 → state.theme 변경
 → data-theme 변경
 → LocalStorage 저장
```

프로젝트 필터링 예시:

```text
필터 버튼 클릭
 → state.filter 변경
 → renderProjects()
 → Array.filter()
 → createProjectCard()
 → DOM 업데이트
```

### 5.11. Fetch API와 비동기 처리

async/await를 사용하여 외부 API를 요청한다.

비동기 처리의 목적은 네트워크 응답을 기다리는 동안
다른 사용자 인터랙션을 수행할 수 있도록 하는 것이다.

| 단계 | 처리 방식 |
|---|---|
| 요청 시작 | fetchProjects() |
| 로딩 표시 | state.loading = true |
| 응답 대기 | await fetch() |
| HTTP 상태 확인 | response.ok |
| JSON 변환 | await response.json() |
| 데이터 검증 | Array.isArray() |
| 오류 처리 | catch |
| 시간 제한 | AbortController |
| 종료 처리 | finally |
| 화면 갱신 | renderFilters(), renderProjects() |

fetch는 HTTP 오류를 항상 예외로 처리하지 않으므로
response.ok를 별도로 검사한다.

finally에서는 타이머와 로딩 상태를 정리한다.

### 5.12. 배열 메서드와 동적 렌더링

Array.filter()는 조건을 만족하는 데이터만 추출한다.

Array.map()은 API 응답을 화면에 적합한
프로젝트 객체 형태로 변환한다.

Set은 프로그래밍 언어의 중복을 제거한다.

| 함수 | 책임 |
|---|---|
| fetchProjects() | 데이터 요청 및 가공 |
| renderFilters() | 언어별 필터 버튼 생성 |
| renderProjects() | 표시할 프로젝트 선택 |
| createProjectCard() | 개별 카드 DOM 생성 |

프로그래밍 언어별 필터는 실제 API 데이터에 따라
동적으로 생성한다.

### 5.13. Flexbox와 Grid 선택 이유

Flexbox는 주로 한 축을 중심으로 정렬하는
1차원 레이아웃에 적합하다.

CSS Grid는 행과 열을 함께 관리하는
2차원 레이아웃에 적합하다.

| 영역 | 선택 기술 | 이유 |
|---|---|---|
| 네비게이션 | Flexbox | 메뉴와 버튼의 가로 정렬 |
| 언어 전환 | Flexbox | 버튼 정렬 및 간격 관리 |
| 첫 화면 | Flexbox | 콘텐츠 중앙 배치 |
| 교육 분야 | Grid | 반복 카드 배치 |
| 교육 활동 | Grid | 사진 영역 균형 유지 |
| 디지털 역량 | Grid | 행과 열 단위 배치 |
| 프로젝트 | Grid | 동적 프로젝트 카드 배치 |

### 5.14. 상태 관리 및 재렌더링

main.js의 state 객체에서 주요 상태를 관리한다.

| 상태 | 역할 |
|---|---|
| theme | 현재 테마 |
| menuOpen | 모바일 메뉴 상태 |
| projects | GitHub 프로젝트 데이터 |
| filter | 선택된 프로그래밍 언어 |
| loading | API 요청 진행 여부 |
| error | API 오류 |
| form | 문의 입력값 |

상태를 중앙에서 관리하면 사용자 이벤트에 따른
결과를 예측하고 오류의 원인을 추적하기 쉽다.

상태 변경에 따라 관련 영역만 갱신한다.

- theme 변경 → 테마 속성 갱신
- menuOpen 변경 → 메뉴 표시 갱신
- filter 변경 → 프로젝트 목록 재렌더링
- loading/error 변경 → API 상태 UI 갱신
- form 변경 → 입력값 및 오류 갱신

언어 상태는 i18n.js에서 별도로 관리한다.


### 5.15. 모바일 퍼스트(Mobile First) 설계

본 프로젝트는 모바일 기본 CSS를 먼저 정의하고,
min-width 미디어 쿼리를 통해 태블릿과 데스크톱으로
점진적으로 확장하는 모바일 퍼스트 방식을 적용하였다.

#### 모바일 퍼스트 선택 이유

- 제한된 화면에서 핵심 콘텐츠 우선 배치
- 작은 화면에서의 가독성 확보
- 터치 기반 인터페이스 고려
- 화면 크기에 따른 점진적 레이아웃 확장
- CSS 유지보수성과 확장성 향상

#### 실제 CSS 작성 순서

| 적용 기준 | 레이아웃 및 적용 목적 |
|---|---|
| 기본 CSS | 모바일 기본 스타일, 교육·갤러리·프로젝트 1열 |
| min-width: 401px | 갤러리 2열 및 여백 확장 |
| min-width: 768px | 자기소개 가로 배치, 교육 카드 2열 |
| min-width: 900px | 데스크톱 메뉴, 갤러리 및 디지털 역량 3열 |
| min-width: 1024px | 넓은 화면의 콘텐츠 최대 폭과 여백 최적화 |

#### 실제 구현 코드

css/style.css의 갤러리 레이아웃은
모바일 기본 1열에서 화면 크기에 따라 확장한다.

```css
/* 모바일 기본 레이아웃 */
.gallery-grid {
    display: grid;
    grid-template-columns: 1fr;
}

/* 401px 이상: 갤러리 2열 */
@media (min-width: 401px) {
    .gallery-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

/* 900px 이상: 갤러리 3열 */
@media (min-width: 900px) {
    .gallery-grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }
}
```

위 코드는 실제 style.css에서 갤러리 열 배치와
관련된 핵심 규칙을 발췌한 것이다.

max-width: 899px 조건은 모바일 햄버거 메뉴의
오버레이 동작을 제한하기 위해 사용한다.

max-height: 850px 조건은 세로 공간이 부족한
노트북 화면의 여백과 카드 크기를 조정한다.

따라서 기본 레이아웃은 모바일 퍼스트로 구성하고,
특수한 화면 조건에는 추가 미디어 쿼리를 사용한다.

#### 개선 결과

기존 데스크톱 중심 반응형 CSS를
모바일 기본 스타일 중심으로 재구성하였다.

개선 이후 PC, 모바일, 다크 모드,
한국어·영어 전환 및 프로젝트 화면의
정상 작동을 로컬 환경에서 확인하였다.
#
### 5.15. 모바일 퍼스트(Mobile First) 설계

본 프로젝트는 모바일 기본 CSS를 먼저 정의하고,
min-width 미디어 쿼리를 통해 태블릿과 데스크톱으로
점진적으로 확장하는 모바일 퍼스트 방식을 적용하였다.

#### 모바일 퍼스트 선택 이유

- 제한된 화면에서 핵심 콘텐츠 우선 배치
- 작은 화면에서의 가독성 확보
- 터치 기반 인터페이스 고려
- 화면 크기에 따른 점진적 레이아웃 확장
- CSS 유지보수성과 확장성 향상

#### 실제 CSS 작성 순서

| 적용 기준 | 레이아웃 및 적용 목적 |
|---|---|
| 기본 CSS | 모바일 기본 스타일, 교육·갤러리·프로젝트 1열 |
| min-width: 401px | 갤러리 2열 및 여백 확장 |
| min-width: 768px | 자기소개 가로 배치, 교육 카드 2열 |
| min-width: 900px | 데스크톱 메뉴, 갤러리 및 디지털 역량 3열 |
| min-width: 1024px | 넓은 화면의 콘텐츠 최대 폭과 여백 최적화 |

#### 실제 구현 코드

css/style.css의 갤러리 레이아웃은
모바일 기본 1열에서 화면 크기에 따라 확장한다.

```css
/* 모바일 기본 레이아웃 */
.gallery-grid {
    display: grid;
    grid-template-columns: 1fr;
}

/* 401px 이상: 갤러리 2열 */
@media (min-width: 401px) {
    .gallery-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

/* 900px 이상: 갤러리 3열 */
@media (min-width: 900px) {
    .gallery-grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }
}
```

위 코드는 실제 style.css에서 갤러리 열 배치와
관련된 핵심 규칙을 발췌한 것이다.

max-width: 899px 조건은 모바일 햄버거 메뉴의
오버레이 동작을 제한하기 위해 사용한다.

max-height: 850px 조건은 세로 공간이 부족한
노트북 화면의 여백과 카드 크기를 조정한다.

따라서 기본 레이아웃은 모바일 퍼스트로 구성하고,
특수한 화면 조건에는 추가 미디어 쿼리를 사용한다.

#### 개선 결과

기존 데스크톱 중심 반응형 CSS를
모바일 기본 스타일 중심으로 재구성하였다.

개선 이후 PC, 모바일, 다크 모드,
한국어·영어 전환 및 프로젝트 화면의
정상 작동을 로컬 환경에서 확인하였다.


## 6. 추가 기능

### 프로그래밍 언어별 필터링

GitHub 프로젝트를 대표 프로그래밍 언어에 따라
동적으로 필터링한다.

### 한국어·영어 전환

i18n.js의 자체 번역 사전을 활용한다.

- KO / EN 선택 버튼
- 주요 콘텐츠 및 메뉴 번역
- 동적 메시지 번역
- HTML lang 속성 변경
- LocalStorage 언어 설정 저장

언어 저장 키는 ellie-language이다.

GitHub 프로젝트 설명 등 추가 콘텐츠는
필요에 따라 번역 사전을 확장한다.

### 첫 화면 타이핑 효과

한국어 및 영어 제목이 한 글자씩 나타나도록 구현하였다.
i18n.js 연결 시 main.js의 중복 타이핑 실행을 방지한다.

### 교육 활동 갤러리

인지학습, 직업·진로, 창의·체험, 사회성·협동,
디지털 학습, 교육 연구의 6개 영역을 구성하였다.

사진이 존재하면 자동으로 불러오고 클릭 시
확대 모달을 표시하는 코드를 구현하였다.

현재 실제 수업 사진은 등록하지 않았다.

## 7. 접근성 및 사용자 편의성

- 시맨틱 HTML
- 이미지 대체 텍스트
- label 및 입력 요소 연결
- aria-label
- aria-expanded
- aria-pressed
- aria-current
- aria-invalid
- 키보드 및 ESC 지원
- prefers-reduced-motion 지원

공식 웹 접근성 적합성 인증은 수행하지 않았다.

## 8. 주요 설정값

| 항목 | 값 |
|---|---|
| 모바일 메뉴 전환 | 900px 미만 |
| 헤더 스타일 변경 | 스크롤 60px 초과 |
| 맨 위로 버튼 | 스크롤 300px 초과 |
| Intersection Observer | threshold 0.2 |
| API 제한 시간 | 12초 |
| 최대 API 조회 | 100개 |
| 기본 타이핑 속도 | 90ms |
| 다국어 타이핑 속도 | 70ms |
| 테마 저장 키 | ellie-theme |
| 언어 저장 키 | ellie-language |

## 9. 실행 화면

### 데스크톱

![Desktop](screenshots/desktop.png)

### 모바일

<img src="screenshots/mobile.png" width="320" alt="모바일 화면">

### 다크 모드

![Dark Mode](screenshots/dark-mode.png)

### 영어 전환

![English](screenshots/english.png)

## 10. 기능 테스트

| 기능 | 확인 상태 |
|---|---|
| PC 화면 | 확인 |
| 모바일 화면 | 확인 |
| 다크 모드 전환 | 확인 |
| 한국어·영어 전환 | 확인 |
| GitHub 프로젝트 표시 | 확인 |
| 문의 폼 | 로컬 확인 |
| API 오류 및 타임아웃 | 코드 구현 |
| 실제 사진 확대 | 사진 등록 후 검증 예정 |
| 실제 이메일 전송 | 미구현 |

스크린샷은 실행 화면 기록이며,
세부 기능 구현 근거는 HTML, CSS, JavaScript에서 확인할 수 있다.

## 11. 실행 방법

```bash
git clone https://github.com/moon7-joon/myportpolio.git
cd myportpolio
code .
```

1. VS Code에서 index.html을 연다.
2. Open with Live Server를 선택한다.
3. 브라우저에서 홈페이지를 확인한다.

GitHub API 연동에는 인터넷 연결이 필요하다.

## 12. 향후 발전 방향

- 실제 교육 활동 사진 등록
- 교육 프로그램 및 연구 자료 추가
- 실제 이메일 전송 기능 연동
- 웹 접근성 및 성능 개선
- AI 기반 맞춤형 교육 콘텐츠 탐구

학생 사진 공개 시 개인정보 보호와
사진 공개 동의를 확인한다.

## 13. 참고 기술 문서

- MDN: https://developer.mozilla.org/ko/
- GitHub REST API: https://docs.github.com/en/rest/repos/repos
- GitHub Pages: https://docs.github.com/en/pages

---

**ELLIE'S CLASSROOM**

인지적 성장에서 전인적 발달로,
자립에서 평생의 배움으로.

© 2026 엘리의 교실. All rights reserved.
