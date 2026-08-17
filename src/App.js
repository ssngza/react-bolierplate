import { useId, useState } from 'react';
import VersionFeature from './components/VersionFeature';
import './styles.css';

function App() {
  const [count, setCount] = useState(0);
  const inputId = useId();

  return (
    <main className="app-shell">
      <section className="hero-card" aria-labelledby="page-title">
        <p className="eyebrow">REACT VERSION BOILERPLATE</p>
        <span className="version-badge">React 18.3.1</span>
        <h1 id="page-title">React 18 Boilerplate</h1>
        <p className="lede">
          createRoot와 자동 배치를 적용한 현대적인 클라이언트 렌더링 환경입니다.
        </p>
      </section>
      <div className="dashboard">
        <VersionFeature />
        <section className="demo-card" aria-labelledby="demo-title">
          <p className="eyebrow">ROOT API DEMO</p>
          <h2 id="demo-title">자동 배치 상태 업데이트</h2>
          <label className="status-text" htmlFor={inputId}>
            현재 값은 React 18의 useId로 연결되었습니다.
          </label>
          <input className="number-input" id={inputId} value={count} readOnly aria-label="현재 카운트" />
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
