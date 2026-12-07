export type Research = {
  id: string;
  title: string;
  summary: string;
  tags: string[];
  status: 'draft';
};
export type Site = {
  name: string;
  fullName: string;
  institution: string;
  media: {
    logo: string;
    portraits: { asa: string; gra: string };
    collaborationLogos: { name: string; src: string }[];
  };
  previewNotice: string;
  hero: { title: string; summary: string; status: 'draft' };
  navigation: { label: string; href: string }[];
  research: Research[];
  publication: { title: string; sourceUrl: string; status: 'draft'; notice: string };
  facilities: string[];
  collaborations: { sourceUrl: string; logoReuse: 'NEEDS_APPROVAL' };
  legacyContact: string;
  legacyJoin: string;
};
export type Goal = {
  id: string;
  status: 'draft';
  approvalStatus: 'NEEDS_APPROVAL';
  source: string;
  reviewNotice: string;
  eyebrow: string;
  title: string;
  paragraphs: string[];
};

function record(value: unknown): Record<string, unknown> {
  if (typeof value !== 'object' || !value || Array.isArray(value)) throw new Error('Expected content object');
  return value as Record<string, unknown>;
}
function text(value: unknown, maximum = 2000): string {
  if (typeof value !== 'string' || !value.trim() || value.length > maximum || /[<>]/.test(value)) {
    throw new Error('Invalid plain-text content');
  }
  return value;
}
function list(value: unknown, maximum = 50): unknown[] {
  if (!Array.isArray(value) || value.length > maximum) throw new Error('Invalid content collection');
  return value;
}
export function safeSource(value: unknown): string {
  const input = text(value, 2000);
  const url = new URL(input);
  if (url.protocol !== 'https:' || url.hostname !== 'cvis.bracu.ac.bd' || url.username || url.password || url.port) {
    throw new Error('Unapproved source URL');
  }
  return url.href;
}
function draft(value: unknown): 'draft' {
  if (value !== 'draft') throw new Error('Editorial approval is required before publishing this preview');
  return value;
}
export function parseSite(input: unknown): Site {
  const value = record(input);
  const hero = record(value.hero);
  const publication = record(value.publication);
  const collaborations = record(value.collaborations);
  if (collaborations.logoReuse !== 'NEEDS_APPROVAL') {
    throw new Error('Collaboration logo reuse is pending institutional approval');
  }
  const media = record(value.media);
  const portraits = record(media.portraits);
  const cloudinaryAsset = (candidate: unknown): string => {
    const url = new URL(text(candidate, 500));
    if (
      url.protocol !== 'https:' ||
      url.hostname !== 'res.cloudinary.com' ||
      url.username || url.password || url.port || url.search || url.hash ||
      !url.pathname.startsWith('/ttja25gl/image/upload/f_auto,q_auto,')
    ) {
      throw new Error('Unapproved Cloudinary media URL');
    }
    return url.href;
  };
  const research = list(value.research).map((item): Research => {
    const row = record(item);
    const id = text(row.id, 80);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) throw new Error('Invalid research ID');
    return { id, title: text(row.title, 200), summary: text(row.summary), tags: list(row.tags, 10).map((tag) => text(tag, 80)), status: draft(row.status) };
  });
  const collaborationLogos = list(media.collaborationLogos, 12).map((entry) => {
    const item = record(entry);
    return { name: text(item.name, 100), src: cloudinaryAsset(item.src) };
  });
  if (
    collaborationLogos.length < 2 ||
    new Set(collaborationLogos.map(({ name }) => name)).size !== collaborationLogos.length ||
    new Set(collaborationLogos.map(({ src }) => src)).size !== collaborationLogos.length
  ) {
    throw new Error('Expected distinct collaboration institutions and logos');
  }
  if (new Set(research.map((item) => item.id)).size !== research.length) throw new Error('Duplicate research ID');
  return {
    name: text(value.name), fullName: text(value.fullName), institution: text(value.institution), previewNotice: text(value.previewNotice),
    media: { logo: cloudinaryAsset(media.logo), portraits: { asa: cloudinaryAsset(portraits.asa), gra: cloudinaryAsset(portraits.gra) }, collaborationLogos },
    hero: { title: text(hero.title), summary: text(hero.summary), status: draft(hero.status) },
    research,
    navigation: list(value.navigation, 10).map((item) => {
      const row = record(item);
      const href = text(row.href, 100);
      if (!/^\/#(?:goal|research|publications|people|facilities|seminars)$/.test(href)) throw new Error('Invalid navigation target');
      return { label: text(row.label, 80), href };
    }),
    publication: { title: text(publication.title), sourceUrl: safeSource(publication.sourceUrl), status: draft(publication.status), notice: text(publication.notice) },
    facilities: list(value.facilities, 10).map((item) => text(item, 100)),
    collaborations: { sourceUrl: safeSource(collaborations.sourceUrl), logoReuse: collaborations.logoReuse },
    legacyContact: safeSource(value.legacyContact), legacyJoin: safeSource(value.legacyJoin),
  };
}
export function parseGoal(input: unknown): Goal {
  const value = record(input);
  if (value.approvalStatus !== 'NEEDS_APPROVAL') throw new Error('Goal approval must remain pending');
  const reviewNotice = text(value.reviewNotice);
  if (!reviewNotice.includes('pending CVIS review')) throw new Error('Missing editorial review notice');
  return {
    id: text(value.id), status: draft(value.status), approvalStatus: 'NEEDS_APPROVAL', source: text(value.source), reviewNotice,
    eyebrow: text(value.eyebrow), title: text(value.title), paragraphs: list(value.paragraphs, 10).map((item) => text(item)),
  };
}

export const facultySectionTitles = {
  education: 'Education and qualifications',
  experience: 'Academic and professional experience',
  interests: 'Research interests',
  awards: 'Awards and honors',
  patents: 'Patents',
  activities: 'Memberships and professional activities',
  courses: 'Courses taught',
} as const;

type FacultySection = keyof typeof facultySectionTitles;
type FacultyPublication = { title: string; authors: string; venue: string; year: number; url: string };
type PortraitKey = keyof Site['media']['portraits'];

export type Faculty = {
  slug: string;
  name: string;
  designation: string;
  role: string;
  department: string;
  summary: string;
  biography: string[];
  portrait: PortraitKey;
  portraitApproval: 'NEEDS_APPROVAL';
  contact: { email: string; office: string; extension: string };
  sections: Partial<Record<FacultySection, string[]>>;
  academicLinks: { label: string; url: string }[];
  scholarUrl: string;
  leadershipSource: string;
  verifiedOn: string;
  status: 'draft';
  publications: { verifiedOn: string | null; latestTen: boolean; items: FacultyPublication[] };
};

const academicHosts = [
  'www.bracu.ac.bd', 'cse.bracu.ac.bd', 'orcid.org', 'www.scopus.com',
  'ieeexplore.ieee.org',
];

function approvedHttps(value: unknown, hosts: readonly string[]): URL {
  const url = new URL(text(value));
  if (url.protocol !== 'https:' || !hosts.includes(url.hostname) || url.username || url.password || url.port) {
    throw new Error('Unapproved faculty URL');
  }
  return url;
}

function verificationDate(value: unknown): string {
  const date = text(value, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || new Date(date).toISOString().slice(0, 10) !== date) {
    throw new Error('Invalid faculty verification date');
  }
  return date;
}

export function parseFaculty(input: unknown, portraits: Site['media']['portraits']): Faculty[] {
  const people = list(input).map((item): Faculty => {
    const row = record(item);
    const slug = text(row.slug, 80);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw new Error('Invalid faculty slug');

    const portrait = row.portrait;
    if ((portrait !== 'asa' && portrait !== 'gra') || !portraits[portrait] || row.portraitApproval !== 'NEEDS_APPROVAL') {
      throw new Error('Faculty portrait provenance or approval status is missing');
    }

    const contact = record(row.contact);
    const email = text(contact.email, 100);
    const extension = text(contact.extension, 8);
    if (!/^[a-z0-9]+(?:[._-][a-z0-9]+)*@bracu\.ac\.bd$/i.test(email) || !/^\d{3,6}$/.test(extension)) {
      throw new Error('Invalid institutional faculty contact');
    }

    const rawSections = record(row.sections);
    const sections: Faculty['sections'] = {};
    for (const key of Object.keys(facultySectionTitles) as FacultySection[]) {
      if (rawSections[key] !== undefined) sections[key] = list(rawSections[key]).map((entry) => text(entry, 500));
    }

    const scholar = approvedHttps(row.scholarUrl, ['scholar.google.com']);
    const scholarId = scholar.searchParams.get('user');
    if (scholar.pathname !== '/citations' || !scholarId || !/^[\w-]+$/.test(scholarId) || scholar.searchParams.has('view_op')) {
      throw new Error('Invalid Google Scholar profile');
    }

    const bibliography = record(row.publications);
    const seen = new Set<string>();
    const titles = new Set<string>();
    const publications = list(bibliography.items, 10).map((entry): FacultyPublication => {
      const paper = record(entry);
      const url = approvedHttps(paper.url, ['scholar.google.com']);
      const citation = url.searchParams.get('citation_for_view') ?? '';
      const citationId = citation.slice(scholarId.length + 1);
      if (url.pathname !== '/citations' || url.searchParams.get('view_op') !== 'view_citation' ||
          url.searchParams.get('user') !== scholarId || !citation.startsWith(`${scholarId}:`) ||
          !/^[\w-]+$/.test(citationId) || seen.has(citation)) {
        throw new Error('Duplicate or mismatched Google Scholar article');
      }
      seen.add(citation);
      const year = paper.year;
      if (typeof year !== 'number' || !Number.isInteger(year) || year < 1900 || year > 9999) {
        throw new Error('Invalid faculty publication year');
      }
      const title = text(paper.title, 500);
      const titleKey = title.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
      if (titles.has(titleKey)) throw new Error('Duplicate faculty publication title');
      titles.add(titleKey);
      return { title, authors: text(paper.authors), venue: text(paper.venue, 300), year, url: url.href };
    }).sort((a, b) => b.year - a.year);

    const latestTen = bibliography.latestTen;
    const verifiedOn = bibliography.verifiedOn === null ? null : verificationDate(bibliography.verifiedOn);
    if (typeof latestTen !== 'boolean' || (latestTen && publications.length !== 10) || (publications.length && !verifiedOn)) {
      throw new Error('Incomplete or undated faculty bibliography');
    }

    const biography = list(row.biography, 8).map((paragraph) => text(paragraph));
    if (!biography.length) throw new Error('Missing faculty biography');
    return {
      slug, name: text(row.name, 120), designation: text(row.designation, 100),
      role: text(row.role, 100), department: text(row.department, 150),
      summary: text(row.summary, 350), biography, portrait, portraitApproval: row.portraitApproval,
      contact: { email, extension, office: text(contact.office, 180) }, sections,
      academicLinks: list(row.academicLinks, 10).map((entry) => {
        const link = record(entry);
        return { label: text(link.label, 70), url: approvedHttps(link.url, academicHosts).href };
      }),
      scholarUrl: scholar.href, leadershipSource: safeSource(row.leadershipSource),
      verifiedOn: verificationDate(row.verifiedOn), status: draft(row.status),
      publications: { verifiedOn, latestTen, items: publications },
    };
  });

  for (const field of ['slug', 'portrait'] as const) {
    if (new Set(people.map((person) => person[field])).size !== people.length) {
      throw new Error(`Duplicate faculty ${field}`);
    }
  }
  const accounts = people.map((person) => new URL(person.scholarUrl).searchParams.get('user'));
  if (new Set(accounts).size !== accounts.length) throw new Error('Duplicate faculty Scholar account');
  return people;
}
