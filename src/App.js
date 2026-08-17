import { useState } from 'react';
import VersionFeature from './components/VersionFeature';
import './styles.css';

function App() {
  const [count, setCount] = useState(0);

  return (
    <main className="app-shell">
      <section className="hero-card" aria-labelledby="page-title">
        <p className="eyebrow">REACT VERSION BOILERPLATE</p>
        <span className="version-badge">React 17.0.2</span>
        <h1 id="page-title">React 17 Boilerplate</h1>
        <p className="lede">
          새 JSX Transform을 적용한 함수형 컴포넌트 기반의 호환성 중심 환경입니다.
        </p>
      </section>
      <div className="dashboard">
        <VersionFeature />
        <section className="demo-card" aria-labelledby="demo-title">
          <p className="eyebrow">HOOKS DEMO</p>
          <h2 id="demo-title">함수형 상태 업데이트</h2>
          <p className="counter-value" aria-live="polite">{count}</p>
          <div className="button-row">
            <button className="primary-button" type="button" onClick={() => setCount((value) => value + 1)}>
              1 증가
            </button>
            <button className="secondary-button" type="button" onClick={() => setCount(0)}>
              초기화
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}

export default App;
