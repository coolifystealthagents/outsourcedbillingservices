import type { ReactNode } from 'react';
import { Header, Footer, JsonLd } from './components';
import { site } from './data';
import { dec15BlogBatch } from './dec15-blog';

type Article = (typeof dec15BlogBatch)[number];

type Block = {
  heading: string;
  level: 2 | 3;
  id: string;
  paragraphs: string[];
  ordered: string[];
};

function slugify(value: string) {
  return value.toLowerCase().normalize('NFKD').replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-') || 'section';
}

function InlineText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return <>{parts.map((part, index) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return match ? <a href={match[2]} key={`${match[2]}-${index}`}>{match[1]}</a> : part;
  })}</>;
}

function parseBlocks(article: Article): Block[] {
  const blocks: Block[] = [];
  const seen = new Map<string, number>();
  for (const line of article.body) {
    if (line.startsWith('## ') || line.startsWith('### ')) {
      const level = line.startsWith('### ') ? 3 : 2;
      const heading = line.replace(/^#{2,3}\s+/, '');
      const base = slugify(heading);
      const count = (seen.get(base) || 0) + 1;
      seen.set(base, count);
      blocks.push({ heading, level, id: count === 1 ? base : `${base}-${count}`, paragraphs: [], ordered: [] });
    } else if (/^\d+\.\s/.test(line)) {
      blocks[blocks.length - 1]?.ordered.push(line.replace(/^\d+\.\s+/, ''));
    } else {
      blocks[blocks.length - 1]?.paragraphs.push(line);
    }
  }
  return blocks;
}

function CtaBanner({ position, heading, body, label }: { position: string; heading: string; body: string; label: string }) {
  return <aside className={`dec15-banner dec15-banner-${position}`} data-article-banner={position} data-owner-banner={position} aria-label={`${position} billing support offer`}>
    <div className="dec15-banner-copy">
      <p className="dec15-banner-eyebrow">Philippines billing support</p>
      <p className="dec15-banner-title">{heading}</p>
      <p className="dec15-banner-body">{body}</p>
    </div>
    <div className="dec15-banner-action">
      <a className="dec15-banner-btn owner-sheet-banner-button article-banner-cta" data-banner-cta={position} href="/contact-us">{label}</a>
    </div>
  </aside>;
}

const banners = {
  top: { heading: 'Clean up the utility billing handoff.', body: 'Share your account volume, billing tools, and approval limits so we can scope a Filipino back-office billing team.', label: 'Plan a billing team' },
  middle: { heading: 'Make every payment easy to match.', body: 'Review your payment posting and billing reconciliation steps with a named owner before work changes hands.', label: 'Review your workflow' },
  bottom: { heading: 'Ready to document the billing desk?', body: 'Tell us where bills, payments, and customer questions slow down, and we will map the next controlled handoff.', label: 'Contact Us' },
};

export function Dec15Article({ article }: { article: Article }) {
  const canonical = `https://${String(site.domain).toLowerCase()}/blog/${article.slug}`;
  const blocks = parseBlocks(article);
  const tocBlocks = blocks.map((block, index) => ({ ...block, index }));
  const sectionNodes: ReactNode[] = [];
  blocks.forEach((block, index) => {
    const Heading = block.level === 3 ? 'h3' : 'h2';
    sectionNodes.push(<section className={`dec15-section dec15-section-level-${block.level}`} key={block.id} aria-labelledby={block.id}>
      <Heading id={block.id} tabIndex={-1}>{block.heading}</Heading>
      {block.paragraphs.map((paragraph) => <p key={paragraph}><InlineText text={paragraph} /></p>)}
      {block.ordered.length > 0 && <ol>{block.ordered.map((item) => <li key={item}><InlineText text={item} /></li>)}</ol>}
    </section>);
    if (index === 0) sectionNodes.push(<CtaBanner position="top" key="banner-top" {...banners.top} />);
    if (index === 3) sectionNodes.push(<CtaBanner position="middle" key="banner-middle" {...banners.middle} />);
    if (index === blocks.length - 1) sectionNodes.push(<CtaBanner position="bottom" key="banner-bottom" {...banners.bottom} />);
  });

  return <>
    <Header hidePricing />
    <JsonLd data={{
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: article.title,
      description: article.description,
      url: canonical,
      datePublished: article.published,
      dateModified: article.published,
      mainEntityOfPage: canonical,
      image: `https://${String(site.domain).toLowerCase()}${article.featuredImage}`,
      author: { '@type': 'Organization', name: site.brand },
      publisher: { '@type': 'Organization', name: site.brand },
      citation: article.sourcesList.map((source) => source.url),
    }} />
    <main className="dec15-page">
      <article className="dec15-article">
        <header className="dec15-hero">
          <div className="dec15-hero-copy">
            <p className="eyebrow">Utility billing guide</p>
            <h1>{article.title}</h1>
            <p className="dec15-deck">{article.description}</p>
            <div className="dec15-meta" aria-label="Article details">
              <span>Published <time dateTime={article.published}>{new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(new Date(`${article.published}T00:00:00Z`))}</time></span>
              <span>{article.minutes} min read</span>
            </div>
          </div>
          <figure className="dec15-hero-media">
            <img src={article.heroImage} alt={`Utility billing services guide cover: ${article.title}`} width={1200} height={630} />
          </figure>
        </header>

        <details className="dec15-mobile-toc">
          <summary>On this page</summary>
          <nav aria-label="Mobile table of contents">
            <ol>{tocBlocks.map((block) => <li key={block.id}><a href={`#${block.id}`}>{block.heading}</a></li>)}</ol>
          </nav>
        </details>

        <div className="dec15-layout">
          <div className="dec15-body" data-article-body>
            {sectionNodes}
            <section className="dec15-section dec15-references" aria-labelledby="references">
              <h2 id="references" tabIndex={-1}>References</h2>
              <ul>{article.sourcesList.map((source) => <li key={source.url}><a href={source.url}>{source.name}</a></li>)}</ul>
            </section>
          </div>
          <aside className="dec15-sidebar" aria-label="Article sidebar">
            <div className="dec15-sidebar-inner">
              <nav className="dec15-toc" aria-label="On this page">
                <h2>On this page</h2>
                <ol>{tocBlocks.map((block) => <li key={block.id} className={block.level === 3 ? 'dec15-toc-sub' : undefined}><a href={`#${block.id}`}>{block.heading}</a></li>)}</ol>
              </nav>
              <section className="dec15-sidebar-context" aria-labelledby="dec15-context-title">
                <h2 id="dec15-context-title">About this article</h2>
                <p>Practical billing operations guidance for utility teams reviewing bills, payments, and customer accounts.</p>
                <a className="editorial-sidebar-cta" href="/contact-us">Discuss your billing workflow <span aria-hidden="true">→</span></a>
              </section>
              <nav className="dec15-related" aria-label="Related material">
                <h2>Related material</h2>
                <a href="/services/billing-reconciliation">Billing reconciliation support</a>
                <a href="/services/payment-posting">Payment posting support</a>
              </nav>
            </div>
          </aside>
        </div>
      </article>
    </main>
    <Footer />
  </>;
}
