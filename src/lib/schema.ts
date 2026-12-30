// Structured data (schema.org JSON-LD) for the home pages and the vulnerability management page.
// Deliberately without email/phone: contact data stays protected (see protect.ts).
import { getImage } from 'astro:assets';
import portrait from '../assets/portrait.jpg';
import { t, contact, routes, type Lang } from '../i18n/content';
import { check } from '../data/schwachstellenmanagement';

const KNOWS_ABOUT = [
  'Kubernetes',
  'OpenShift',
  'Rancher',
  'VMware vSphere Tanzu',
  'Platform Engineering',
  'GitOps',
  'ArgoCD',
  'Crossplane',
  'Tekton',
  'Terraform',
  'Ansible',
  'Helm',
  'Apache Kafka',
  'MLOps',
  'KServe',
  'vLLM',
  'LLM Inference',
  'AI Agents',
  'HashiCorp Vault',
  'Istio',
  'Kubernetes Security',
  'Vulnerability Management',
  'Observability',
  'Cloud Architecture',
  'IT Architecture',
  'Linux',
  'Virtualization',
  'Storage',
  'Backup and Recovery',
  'Network Security',
  'Infrastructure as Code',
  'Air-gapped Environments',
  'Data Platforms',
  'Event Streaming',
  'GPU Infrastructure',
];

// Technologies from the page, without qualifiers in brackets, merged with the topics above
const knowsAbout = (c: ReturnType<typeof t>) => [
  ...new Set([...KNOWS_ABOUT, ...c.tech.groups.flatMap((g) => g.items.map((i) => i.replace(/\s*\(.*\)$/, '')))]),
];

export async function homeSchema(lang: Lang, site: URL) {
  const c = t(lang);
  const home = new URL(routes[lang].home, site).href;
  const person = new URL('/#person', site).href;
  const business = new URL('/#business', site).href;
  const image = await getImage({ src: portrait, width: 512, format: 'jpg' });
  const credly = c.certs.categories.flatMap((cat) => cat.items).find((i) => 'url' in i)?.url;

  const address = {
    '@type': 'PostalAddress',
    addressLocality: 'Nürnberg',
    addressRegion: 'Bayern',
    addressCountry: 'DE',
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': person,
        name: contact.name,
        givenName: 'Thomas',
        familyName: 'Tischner',
        jobTitle: c.meta.jobTitle,
        alternateName: contact.company,
        description: c.meta.description,
        url: home,
        image: new URL(image.src, site).href,
        address,
        worksFor: { '@id': business },
        knowsAbout: knowsAbout(c),
        knowsLanguage: ['de', 'en'],
        sameAs: [contact.linkedin, contact.github, ...(credly ? [credly] : [])],
        hasCredential: c.certs.categories.flatMap((cat) =>
          cat.items.map((item) => ({
            '@type': 'EducationalOccupationalCredential',
            name: item.name,
            credentialCategory: 'certification',
          })),
        ),
      },
      {
        '@type': 'ProfessionalService',
        '@id': business,
        name: contact.company,
        url: home,
        image: new URL(`/og-${lang}.jpg`, site).href,
        description: c.meta.description,
        founder: { '@id': person },
        address,
        areaServed: ['Germany', 'Austria', 'Switzerland'].map((name) => ({ '@type': 'Country', name })),
        knowsAbout: knowsAbout(c),
        sameAs: [contact.linkedin],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: c.services.title,
          itemListElement: [
            ...c.services.items.map((s) => ({
              '@type': 'Offer',
              itemOffered: { '@type': 'Service', name: s.title, description: s.blocks.map((b) => b.name.replace(/\u00AD/g, '')).join(', '), provider: { '@id': business } },
            })),
            // German-only landing page
            ...(lang === 'de'
              ? [{ '@type': 'Offer', itemOffered: { '@type': 'Service', '@id': new URL(`${check.path}#service`, site).href, name: check.teaser.title, description: check.description, url: new URL(check.path, site).href, provider: { '@id': business } } }]
              : []),
          ],
        },
      },
      {
        '@type': 'WebSite',
        '@id': new URL('/#website', site).href,
        url: new URL('/', site).href,
        name: contact.company,
        inLanguage: ['de', 'en'],
        publisher: { '@id': business },
      },
    ],
  };
}

export function checkSchema(site: URL) {
  const url = new URL(check.path, site).href;
  const business = new URL('/#business', site).href;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#page`,
        url,
        name: check.title,
        description: check.description,
        inLanguage: 'de',
        dateModified: check.updated,
        isPartOf: { '@id': new URL('/#website', site).href },
        about: { '@id': `${url}#service` },
        author: { '@type': 'Person', '@id': new URL('/#person', site).href, name: contact.name },
      },
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: check.teaser.title,
        serviceType: check.breadcrumb,
        description: check.description,
        url,
        image: new URL(check.ogImage, site).href,
        provider: { '@type': 'ProfessionalService', '@id': business, name: contact.company, url: new URL('/', site).href },
        areaServed: ['Germany', 'Austria', 'Switzerland'].map((name) => ({ '@type': 'Country', name })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t('de').blog.breadcrumbHome, item: new URL('/', site).href },
          { '@type': 'ListItem', position: 2, name: check.breadcrumb, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: check.faq.map(({ q, a }) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a },
        })),
      },
    ],
  };
}
