import { site } from '../../lib/content';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { ResearchLeadership } from '../people/ResearchLeadership';
import { Collaborations } from './Collaborations';

export function Community() {
  return <>
    <ResearchLeadership />
    <Collaborations />
    <section id="facilities" className="section surface"><div className="container"><SectionHeading eyebrow="Spaces for discovery" title="Laboratory Facilities" description="Development gallery placeholders. Equipment specifications, photographs and availability require owner verification." />
      <div className="facilities-grid">{site.facilities.map((facility) => <figure className="facility-card" key={facility}><div className="facility-placeholder"><svg viewBox="0 0 300 150" aria-hidden="true" fill="none"><path d="M40 120H260M70 120V55H230V120M100 55V30H200V55M150 30V120M70 88H230" /><circle cx="150" cy="75" r="18" /></svg><span>Approved photograph pending</span></div><figcaption><h3>{facility}</h3><p>Illustrative gallery category; no equipment inventory or access commitment is implied.</p></figcaption></figure>)}</div>
    </div></section>
    <section id="seminars" className="section"><div className="container"><SectionHeading eyebrow="Intellectual exchange" title="Seminars, Colloquia & Workshops" /><div className="empty-state"><h3>Event information is awaiting verification</h3><p>No reviewed event dates are available in this preview. Registration is not enabled.</p></div></div></section>
  </>;
}
