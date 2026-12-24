'use client';

import Link from 'next/link';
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
        <span aria-hidden="true" className="clay-hand" />
        <h3>When does the cursor move?</h3>
        <p>I used recorded EEG to predict whether someone imagined moving their left or right hand. The cursor would move in that direction only if the model’s confidence reached the cutoff below.</p>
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
        <p>Each column shows 45 trials from one person left out of training. The slider changes which predictions count as commands.</p>
        <div className="trial-columns" aria-hidden="true">
          {counts.map(([hit,miss],i) => (
            <svg key={i} viewBox="0 0 1 45" preserveAspectRatio="none">
              <rect width="1" y={45-hit} height={hit} fill="var(--accent)" />
              <rect width="1" y={45-hit-miss} height={miss} fill="var(--red)" />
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
    <div className="study-links">
      <Link className="button button-green" href="/projects/intentlab">More on IntentLab <span aria-hidden="true">→</span></Link>
    </div>
  </>;
}
