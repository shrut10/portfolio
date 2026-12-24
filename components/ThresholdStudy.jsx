'use client';

import { useState } from 'react';
import results from '@/content/thresholds.json';

export default function ThresholdStudy({ lab }) {
  const [threshold, setThreshold] = useState(60);
  const counts = results[threshold];
  const correct = counts.reduce((total, [n]) => total + n, 0);
  const wrong = counts.reduce((total, [,n]) => total + n, 0);
  const silent = counts.filter(([a,b]) => !a && !b).length;
  return <>
    <div className="panel-head">
      <h2 id="experiment-title">IntentLab</h2>
      <a className="text-link" href={lab + '/?trialThreshold=' + threshold + '#trial-explorer'}>
        Explore trials <span aria-hidden="true">↗</span>
      </a>
    </div>
    <div className="experiment">
      <div className="settings">
        <h3>When does the cursor move?</h3>
        <p>The decoder guesses which hand someone imagined moving. A higher confidence threshold filters out some mistakes, but it also blocks correct guesses.</p>
        <label htmlFor="minimum">Minimum confidence <strong>{threshold}%</strong></label>
        <input id="minimum" type="range" min="50" max="95" step="2.5" value={threshold}
          onChange={e => setThreshold(e.target.valueAsNumber)}
          aria-valuetext={threshold+'%'} aria-describedby="impact" />
        <p className="impact" id="impact" aria-live="polite" aria-atomic="true">
          <span className="sr-only">{correct} correct, {wrong} wrong, {945-correct-wrong} withheld. </span>
          {silent === 21
            ? 'The cursor would have stayed still for all 21 people.'
            : 'The cursor would have moved for ' + (21 - silent) + ' of 21 people across 945 trials.'}
        </p>
      </div>
      <div className="outcomes">
        <p>Each column shows 45 recorded trials for one person.</p>
        <div className="trial-columns" aria-hidden="true">
          {counts.map(([hit,miss],i) => (
            <svg key={i} viewBox="0 0 1 45" preserveAspectRatio="none">
              <rect width="1" y={45-hit} height={hit} fill="var(--mint)" />
              <rect width="1" y={45-hit-miss} height={miss} fill="var(--coral)" />
            </svg>
          ))}
        </div>
        <div className="trial-key">
          <span>{correct} correct</span>
          <span>{wrong} wrong</span>
          <span>{945-correct-wrong} withheld</span>
        </div>
      </div>
    </div>
  </>;
}
