import Link from 'next/link';
import { site } from '../../lib/content';

export function Footer() {
  return <footer className="site-footer"><div className="container">
    <div className="footer-grid"><div><strong>{site.name} · {site.institution}</strong><p>{site.fullName}</p><p className="note">Development preview. Text identity is not an approved university mark.</p></div>
      <nav aria-label="Footer navigation"><Link href="/#research">Research areas</Link><Link href="/#publications">Publications</Link><Link href="/#join">Joining information</Link><Link href="/#contact">Contact information</Link></nav>
      <div><h2 className="footer-heading">About this preview</h2><p>Content, media and institutional approval are pending. No application or contact submissions are collected.</p><Link href="/#preview-information">Privacy & accessibility information</Link></div>
    </div><div className="footer-bottom">CVIS website development preview · {new Date().getFullYear()}</div>
  </div></footer>;
}
