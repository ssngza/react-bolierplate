import React from 'react';

const FEATURES = {
  '16': ['클래스 컴포넌트', 'Legacy Context API', 'ReactDOM.render'],
  '17': ['새 JSX Transform', '이벤트 위임 변경', 'ReactDOM.render'],
  '18': ['createRoot', '자동 배치', 'useId'],
  '19': ['Actions', 'useActionState', '개선된 폼 처리'],
};

export default function VersionFeature() {
  const features = FEATURES['16'];

  return (
    <section className="feature-panel" aria-labelledby="feature-title">
      <div>
        <p className="eyebrow">VERSION CAPABILITIES</p>
        <h2 id="feature-title">React 16.14.0 핵심 기능</h2>
      </div>
      <ul className="feature-list">
        {features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
    </section>
  );
}
