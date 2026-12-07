import { site } from '../../lib/content';
import { CollaborationLogo } from './CollaborationLogo';

export function Collaborations() {
  const logos = site.media.collaborationLogos.map((logo) => (
    <li key={logo.name}>
      <CollaborationLogo {...logo} />
    </li>
  ));

  return (
    <section
      id="collaborations"
      className="section surface research-collaborations"
      aria-labelledby="collaborations-title"
    >
      <div className="container">
        <h2 id="collaborations-title">Collaborations</h2>
        <div className="collaborations-viewport">
          <div className="collaborations-track">
            <ul className="collaborations-list" role="list">
              {logos}
            </ul>
            <ul className="collaborations-list collaborations-copy" aria-hidden="true">
              {logos}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
