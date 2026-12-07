import { site } from '../../lib/content';

export function Collaborations() {
  const { institutions } = site.collaborations;

  return (
    <section
      id="collaborations"
      className="section surface research-collaborations"
      aria-labelledby="collaborations-title"
    >
      <div className="container">
        <h2 id="collaborations-title">Collaborations</h2>
        <p className="note">Universities listed on the original CVIS site.</p>
        <div className="collaborations-viewport">
          <div className="collaborations-track">
            <ul className="collaborations-list" role="list">
              {institutions.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
            <ul className="collaborations-list collaborations-copy" aria-hidden="true">
              {institutions.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
