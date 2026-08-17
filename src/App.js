import { useActionState } from 'react';
import VersionFeature from './components/VersionFeature';
import './styles.css';

async function updateCount(previousState, formData) {
  const amount = Number(formData.get('amount'));
  const safeAmount = Number.isFinite(amount) && amount > 0 ? amount : 1;

  return {
    count: previousState.count + safeAmount,
    message: `${safeAmount}만큼 증가했습니다.`,
  };
}

function App() {
  const [state, formAction, isPending] = useActionState(updateCount, {
    count: 0,
    message: '증가할 값을 입력하고 Action을 실행해 보세요.',
  });

  return (
    <main className="app-shell">
      <section className="hero-card" aria-labelledby="page-title">
        <p className="eyebrow">REACT VERSION BOILERPLATE</p>
        <span className="version-badge">React 19</span>
        <h1 id="page-title">React 19 Boilerplate</h1>
        <p className="lede">
          Actions와 useActionState로 폼 상태를 선언적으로 다루는 최신 React 환경입니다.
        </p>
      </section>
      <div className="dashboard">
        <VersionFeature />
        <section className="demo-card" aria-labelledby="demo-title">
          <p className="eyebrow">ACTIONS DEMO</p>
          <h2 id="demo-title">폼 Action으로 상태 갱신</h2>
          <p className="counter-value" aria-live="polite">{state.count}</p>
          <form action={formAction} className="form-row">
            <label className="status-text" htmlFor="amount">
              증가값
            </label>
            <input className="number-input" id="amount" name="amount" type="number" min="1" defaultValue="1" />
            <button className="primary-button" type="submit" disabled={isPending}>
              {isPending ? '처리 중...' : 'Action 실행'}
            </button>
          </form>
          <p className="status-text" aria-live="polite">{state.message}</p>
        </section>
      </div>
    </main>
  );
}

export default App;
