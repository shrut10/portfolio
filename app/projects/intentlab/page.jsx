import Link from 'next/link';
import Image from 'next/image';
import PixelIcon from '@/components/PixelIcon';
import { intentlab, ui } from '@/content/site';
import StructuredData from '@/components/StructuredData';
import { pageMetadata, pageData } from '@/lib/seo';

export const metadata = pageMetadata('intentlab');

export default function IntentLab() {
  return (
    <>
      <StructuredData data={pageData('intentlab')} />
      <Link href="/projects" className="text-link breadcrumb">
        {ui.backProjects}
      </Link>
      <header className="project-heading">
        <p className="eyebrow">Brain computer interfaces</p>
        <h1>
          {intentlab.title}
          <PixelIcon name="brain" />
        </h1>
        <p className="project-subtitle">{intentlab.subtitle}</p>
        <p className="project-summary">{intentlab.description}</p>
        <div className="button-row">
          <a className="button button-green" href={intentlab.live} target="_blank" rel="noopener noreferrer">
            Open the experiment <span aria-hidden="true">↗</span>
          </a>
          <a className="button" href={intentlab.github} target="_blank" rel="noopener noreferrer">
            View on GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>
      <figure className="project-screenshot">
        <Image
          src={intentlab.image}
          alt={intentlab.imageAlt}
          width={1440}
          height={990}
          sizes="(max-width: 1200px) 100vw, 1120px"
        />
      </figure>
      <aside className="project-note" aria-label="Recordings and limitations">
        <PixelIcon name="terminal" />
        <div>
          <p>
            <strong>Note:</strong> {intentlab.datasetNote}{' '}
            <a href={intentlab.datasetUrl} target="_blank" rel="noopener noreferrer">
              {intentlab.datasetName}
            </a>
          </p>
          <p>
            <strong>Mandatory discretion:</strong> {intentlab.limitation}
          </p>
        </div>
      </aside>
      <section className="detail-section">
        <div>
          <p className="eyebrow">{intentlab.detailHeadings.question}</p>
          <h2>{intentlab.question}</h2>
        </div>
        <div className="prose">
          <p>{intentlab.motivation}</p>
        </div>
      </section>
      <section className="detail-section">
        <div>
          <h2>{intentlab.detailHeadings.demo}</h2>
        </div>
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
          <p>{intentlab.evaluation}</p>
          <p>{intentlab.uncertainty}</p>
          <p>{intentlab.reliability}</p>
          <p>{intentlab.validation}</p>
          <div className="resource-links">
            <a href={`${intentlab.live}/#evidence`} target="_blank" rel="noopener noreferrer">
              Try different thresholds on the test set ↗
            </a>
            <a href={`${intentlab.live}/research`} target="_blank" rel="noopener noreferrer">
              Read the research report ↗
            </a>
          </div>
        </div>
      </section>
      <section className="detail-section" id="pretraining">
        <div>
          <p className="eyebrow">October 2026 study</p>
          <h2>{intentlab.researchUpdate.heading}</h2>
        </div>
        <div className="prose">
          <p>{intentlab.researchUpdate.description}</p>
          <p>{intentlab.researchUpdate.detail}</p>
          <a
            className="text-link"
            href={intentlab.researchUpdate.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            Read the methods, results and sources ↗
          </a>
        </div>
      </section>
      <section className="detail-section">
        <div>
          <h2>{intentlab.detailHeadings.implementation}</h2>
        </div>
        <div className="prose">
          {intentlab.implementation.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div className="resource-links">
            <a href={`${intentlab.live}/research/adaptation`} target="_blank" rel="noopener noreferrer">
              Calibration and alignment comparison ↗
            </a>
            <a href={`${intentlab.live}/research/reliability`} target="_blank" rel="noopener noreferrer">
              Participant reliability audit ↗
            </a>
          </div>
          <ul className="tags" aria-label="Technology stack">
            {intentlab.stack.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          <div className="resource-links">
            <a
              href={`${intentlab.github}/blob/main/docs/WALKTHROUGH.md`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Walk through the project ↗
            </a>
            <a href={`${intentlab.live}/docs`} target="_blank" rel="noopener noreferrer">
              Explore the API ↗
            </a>
          </div>
          <p className="small-copy">
            Schalk, G. (2009) · EEG Motor Movement/Imagery Dataset v1.0.0 · PhysioNet ·{' '}
            <a href="https://doi.org/10.13026/C28G6P">DOI 10.13026/C28G6P</a> · Open Data Commons Attribution
            licence
          </p>
        </div>
      </section>
      <section className="detail-section">
        <div>
          <h2>{intentlab.detailHeadings.community}</h2>
        </div>
        <div className="prose">
          <p>
            <a
              className="text-link"
              href={intentlab.recognitionUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {intentlab.recognition} ↗
            </a>
          </p>
          <p>{intentlab.recognitionDetail}</p>
          <div className="resource-links">
            <a href={intentlab.teachingUrl} target="_blank" rel="noopener noreferrer">
              Follow the 20 minute teaching exercise ↗
            </a>
            <a href={intentlab.recognitionContribution} target="_blank" rel="noopener noreferrer">
              View the accepted contribution ↗
            </a>
          </div>
        </div>
      </section>
      <div className="end-note">
        <PixelIcon name="terminal" />
        <p>What could recent BCI research change about this experiment?</p>
        <a
          href={`${intentlab.live}/#reflections`}
          className="button button-yellow"
          target="_blank"
          rel="noopener noreferrer"
        >
          Read my reflections ↗
        </a>
      </div>
    </>
  );
}
