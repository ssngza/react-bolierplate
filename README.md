# React Version Boilerplate

**React 16, 17, 18, 19를 각각 바로 시작할 수 있는 Webpack 기반 개발 환경입니다.**

[![license](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![webpack](https://img.shields.io/badge/webpack-5-8DD6F9.svg)](https://webpack.js.org/)
[![babel](https://img.shields.io/badge/Babel-7-F9DC3E.svg)](https://babeljs.io/)

## 개요

이 저장소는 React 주요 버전별 호환성 검증, 마이그레이션 준비, 또는 특정 버전 기반의 새 프로젝트 시작에 사용할 수 있는 보일러플레이트입니다. 각 버전은 독립 브랜치로 제공되며, 모든 브랜치에 **Webpack 5, Babel 7, ESLint, Prettier, Jest, React Testing Library** 설정과 실행 가능한 예제 화면이 포함됩니다.

## 브랜치 가이드

| 브랜치 | React 버전 | 렌더링 방식 | 예제에서 확인할 수 있는 특징 |
| --- | --- | --- | --- |
| `react/16` | 16.14.0 | `ReactDOM.render` | 클래스 컴포넌트와 Legacy Context API |
| `react/17` | 17.0.2 | `ReactDOM.render` | 새 JSX Transform과 함수형 컴포넌트 |
| `react/18` | 18.3.1 | `createRoot` | 새 Root API, 자동 배치, `useId` |
| `react/19` | 19.x | `createRoot` | Actions와 `useActionState` |

> 각 브랜치는 해당 React 버전에 맞는 의존성 및 Babel JSX 런타임을 고정하여, 서로 다른 버전의 설정이 섞이지 않도록 구성했습니다.

## 빠른 시작

원하는 버전 브랜치만 복제합니다.

```bash
git clone --branch react/18 --single-branch https://github.com/ssngza/react-bolierplate.git my-react-app
cd my-react-app
npm install
npm start
```

개발 서버는 기본적으로 `http://localhost:3000`에서 실행됩니다. Node.js 18.18 이상을 권장합니다.

## 사용 가능한 명령어

| 명령어 | 설명 |
| --- | --- |
| `npm start` | Webpack 개발 서버를 3000번 포트에서 실행합니다. |
| `npm run build` | `dist/`에 최적화된 프로덕션 번들을 생성합니다. |
| `npm test` | Jest 테스트를 한 번 실행합니다. |
| `npm run test:watch` | Jest를 감시 모드로 실행합니다. |
| `npm run lint` | `src/` 내 JavaScript와 JSX를 ESLint로 검사합니다. |
| `npm run format` | Prettier로 소스와 설정 파일을 정리합니다. |

## 공통 구조

```text
.
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   └── VersionFeature.js
│   ├── App.js
│   ├── App.test.js
│   ├── index.js
│   ├── setupTests.js
│   └── styles.css
├── .eslintrc.cjs
├── .prettierrc.json
├── babel.config.js
├── jest.config.js
├── package.json
└── webpack.config.js
```

## 버전 선택 기준

새 서비스라면 `react/19` 또는 조직의 운영 환경과 동일한 버전을 선택하는 것이 좋습니다. 기존 애플리케이션 유지보수나 단계적 마이그레이션을 위해서는 현재 사용 중인 React 버전에 해당하는 브랜치에서 시작한 뒤, 테스트를 유지한 채 다음 버전 브랜치의 설정 차이를 비교하세요.

## 기여 및 라이선스

오류 수정과 버전별 설정 개선을 환영합니다. 이 프로젝트는 [MIT License](LICENSE)를 따릅니다.
