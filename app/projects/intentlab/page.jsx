import Link from 'next/link';
import { intentlab, ui } from '@/content/site';
import StructuredData from '@/components/StructuredData';
import { pageMetadata, pageData } from '@/lib/seo';

export const metadata = pageMetadata('intentlab');

function Resource({ href, children, className }) {
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children} <span aria-hidden="true">↗</span>
    </a>
  );
}

export default function IntentLab() {
  return (
    <>
      <StructuredData data={pageData('intentlab')} />
      <Link href="/projects" className="text-link breadcrumb">{ui.backProjects}</Link>
      <header className="project-heading">
        <p className="eyebrow">{intentlab.kind}</p>
        <h1>{intentlab.title}</h1>
        <p className="project-subtitle">{intentlab.subtitle}</p>
        <p className="project-summary">{intentlab.description}</p>
        <div className="button-row">
          <Resource className="button button-green" href={`${intentlab.live}/#studio`}>EEG replay</Resource>
          <Resource className="button" href={intentlab.github}>Source code</Resource>
        </div>
      </header>
      <aside className="project-note" aria-label="Recordings and limitations">
        <div>
          <p>
            <strong>Note</strong> · {intentlab.datasetNote}{' '}
            <a href={intentlab.datasetUrl} target="_blank" rel="noopener noreferrer">
              {intentlab.datasetName}
            </a>.
          </p>
          <p><strong>Mandatory discretion</strong> · {intentlab.limitation}</p>
        </div>
      </aside>
      <section className="detail-section">
        <div>
          <p className="eyebrow">{intentlab.detailHeadings.question}</p>
          <h2>{intentlab.question}</h2>
        </div>
        <div className="prose">
          <p>{intentlab.motivation}</p>
          <p>{intentlab.evaluation}</p>
        </div>
      </section>
      <section className="detail-section">
        <h2>{intentlab.detailHeadings.demo}</h2>
        <ol className="steps">
          {intentlab.steps.map((step, i) => (
            <li key={step.title}>
              <span className="step-number">{i + 1}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section className="results-board" aria-labelledby="results-title">
        <div className="result-number">
          <p className="eyebrow">Across 21 participants</p>
          <strong>{intentlab.result}</strong>
          <p>{intentlab.resultLabel}</p>
          <small>{intentlab.resultNote}</small>
        </div>
        <div className="prose">
          <h2 id="results-title">{intentlab.detailHeadings.result}</h2>
          <p>{intentlab.uncertainty}</p>
          <table className="thresholds">
            <caption>Same 945 trials at two confidence thresholds</caption>
            <thead>
              <tr>
                <th scope="col">Minimum confidence</th>
                <th scope="col">75%</th>
                <th scope="col">60%</th>
              </tr>
            </thead>
            <tbody>
              {intentlab.outcomes.map(([label, fallback, lower]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  <td>{fallback}</td>
                  <td>{lower}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>{intentlab.reliability}</p>
          <p>{intentlab.validation}</p>
          <div className="resource-links">
            <Resource href={`${intentlab.live}/#trial-explorer`}>Results for each participant</Resource>
            <Resource href={`${intentlab.live}/research`}>Research report</Resource>
          </div>
        </div>
      </section>
      <section className="detail-section" id="pretraining">
        <h2>{intentlab.researchUpdate.heading}</h2>
        <div className="prose">
          <p>{intentlab.researchUpdate.description}</p>
          <p>{intentlab.researchUpdate.detail}</p>
          <Resource className="text-link" href={intentlab.researchUpdate.link}>
            Pretraining methods and results
          </Resource>
        </div>
      </section>
      <section className="detail-section">
        <h2>{intentlab.detailHeadings.implementation}</h2>
        <div className="prose">
          {intentlab.implementation.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          <div className="resource-links">
            <Resource href={`${intentlab.live}/research/adaptation`}>Calibration and alignment</Resource>
            <Resource href={`${intentlab.live}/research/reliability`}>Reliability audit</Resource>
          </div>
          <ul className="tags" aria-label="Technology stack">
            {intentlab.stack.map(tag => <li key={tag}>{tag}</li>)}
          </ul>
          <div className="resource-links">
            <Resource href={`${intentlab.github}/blob/main/docs/WALKTHROUGH.md`}>Project walkthrough</Resource>
            <Resource href={`${intentlab.live}/docs`}>API reference</Resource>
          </div>
          <p className="small-copy">
            Schalk, G. (2009) · EEG Motor Movement/Imagery Dataset v1.0.0 · PhysioNet ·{' '}
            <a href="https://doi.org/10.13026/C28G6P">DOI 10.13026/C28G6P</a> · Open Data Commons Attribution
            licence
          </p>
        </div>
      </section>
      <section className="detail-section">
        <h2>{intentlab.detailHeadings.community}</h2>
        <div className="prose">
          <p>{intentlab.recognitionDetail}</p>
          <div className="resource-links">
            <Resource href={intentlab.teachingUrl}>Teaching exercise</Resource>
            <Resource href={intentlab.recognitionUrl}>NeuroTechX’s Awesome BCI</Resource>
            <Resource href={intentlab.recognitionContribution}>Contribution history</Resource>
            <Resource href={`${intentlab.live}/#reflections`}>Research notes</Resource>
          </div>
        </div>
      </section>
    </>
  );
}
