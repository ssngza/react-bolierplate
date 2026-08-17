import React, { Component } from 'react';
import VersionFeature from './components/VersionFeature';
import './styles.css';

class App extends Component {
  state = {
    count: 0,
  };

  increment = () => {
    this.setState((currentState) => ({ count: currentState.count + 1 }));
  };

  reset = () => {
    this.setState({ count: 0 });
  };

  render() {
    const { count } = this.state;

    return (
      <main className="app-shell">
        <section className="hero-card" aria-labelledby="page-title">
          <p className="eyebrow">REACT VERSION BOILERPLATE</p>
          <span className="version-badge">React 16.14.0</span>
          <h1 id="page-title">React 16 Boilerplate</h1>
          <p className="lede">
            클래스 컴포넌트와 ReactDOM.render를 기반으로 한 안정적인 레거시 환경입니다.
          </p>
        </section>
        <div className="dashboard">
          <VersionFeature />
          <section className="demo-card" aria-labelledby="demo-title">
            <p className="eyebrow">STATE DEMO</p>
            <h2 id="demo-title">클래스 상태 업데이트</h2>
            <p className="counter-value" aria-live="polite">{count}</p>
            <div className="button-row">
              <button className="primary-button" type="button" onClick={this.increment}>
                1 증가
              </button>
              <button className="secondary-button" type="button" onClick={this.reset}>
                초기화
              </button>
            </div>
          </section>
        </div>
      </main>
    );
  }
}

export default App;
