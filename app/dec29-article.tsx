import type { ReactNode } from 'react';
import { Header, Footer, JsonLd } from './components';
import { site } from './data';
import { dec29BlogBatch } from './dec29-blog';

type Article = (typeof dec29BlogBatch)[number];

type TableData = { header: string[]; rows: string[][] };
type ContentItem =
  | { type: 'p'; text: string }
  | { type: 'ol'; items: string[] }
  | { type: 'ul'; items: string[] }
  | { type: 'table'; table: TableData };

type Block = {
  heading: string;
  level: 2 | 3;
  id: string;
  items: ContentItem[];
};

function slugify(value: string) {
  return value.toLowerCase().normalize('NFKD').replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-') || 'section';
}

function splitRow(line: string) {
  return line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((cell) => cell.trim());
}

function InlineText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g);
  return <>{parts.map((part, index) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (match) return <a href={match[2]} key={`${match[2]}-${index}`}>{match[1]}</a>;
    const bold = part.match(/^\*\*([^*]+)\*\*$/);
    if (bold) return <strong key={`bold-${index}`}>{bold[1]}</strong>;
    return part;
  })}</>;
}

function parseBlocks(article: Article): Block[] {
  const blocks: Block[] = [];
  const seen = new Map<string, number>();
  let activeTable: TableData | null = null;
  for (const line of article.body) {
    if (line.startsWith('## ') || line.startsWith('### ')) {
      const level = line.startsWith('### ') ? 3 : 2;
      const heading = line.replace(/^#{2,3}\s+/, '');
      const base = slugify(heading);
      const count = (seen.get(base) || 0) + 1;
      seen.set(base, count);
      blocks.push({ heading, level, id: count === 1 ? base : `${base}-${count}`, items: [] });
      activeTable = null;
    } else if (line.startsWith('|')) {
      const block = blocks[blocks.length - 1];
      const cells = splitRow(line);
      if (!activeTable) {
        activeTable = { header: cells, rows: [] };
        block.items.push({ type: 'table', table: activeTable });
      } else if (cells.every((cell) => /^:?-{2,}:?$/.test(cell))) {
        continue;
      } else {
        activeTable.rows.push(cells);
      }
    } else if (activeTable && !line.startsWith('|')) {
      activeTable = null;
      if (/^\d+\.\s/.test(line)) {
        const block = blocks[blocks.length - 1];
        const last = block.items[block.items.length - 1];
        if (last && last.type === 'ol') last.items.push(line.replace(/^\d+\.\s+/, ''));
        else block.items.push({ type: 'ol', items: [line.replace(/^\d+\.\s+/, '')] });
      } else if (/^-\s/.test(line)) {
        const block = blocks[blocks.length - 1];
        const last = block.items[block.items.length - 1];
        if (last && last.type === 'ul') last.items.push(line.replace(/^-\s+/, ''));
        else block.items.push({ type: 'ul', items: [line.replace(/^-\s+/, '')] });
      } else {
        blocks[blocks.length - 1].items.push({ type: 'p', text: line });
      }
    } else if (/^\d+\.\s/.test(line)) {
      const block = blocks[blocks.length - 1];
      const last = block.items[block.items.length - 1];
      if (last && last.type === 'ol') last.items.push(line.replace(/^\d+\.\s+/, ''));
      else block.items.push({ type: 'ol', items: [line.replace(/^\d+\.\s+/, '')] });
    } else if (/^-\s/.test(line)) {
      const block = blocks[blocks.length - 1];
      const last = block.items[block.items.length - 1];
      if (last && last.type === 'ul') last.items.push(line.replace(/^-\s+/, ''));
      else block.items.push({ type: 'ul', items: [line.replace(/^-\s+/, '')] });
    } else {
      blocks[blocks.length - 1].items.push({ type: 'p', text: line });
    }
  }
  return blocks;
}

function CtaBanner({ position, heading, body, label }: { position: string; heading: string; body: string; label: string }) {
  return <aside className={`dec29-banner dec29-banner-${position}`} data-article-banner={position} data-owner-banner={position} aria-label={`${position} billing support offer`}>
    <div className="dec29-banner-copy">
      <p className="dec29-banner-eyebrow">Philippines billing support</p>
      <p className="dec29-banner-title">{heading}</p>
      <p className="dec29-banner-body">{body}</p>
    </div>
    <div className="dec29-banner-action">
      <a className="dec29-banner-btn owner-sheet-banner-button article-banner-cta" data-banner-cta={position} href="/contact-us">{label}</a>
    </div>
  </aside>;
}

const banners = {
  top: { heading: 'Make billing reconciliation clear and steady.', body: 'Share your matching steps, open-item list, and sign-off notes so we can scope a billing support team.', label: 'Plan a billing team' },
  middle: { heading: 'Keep every payment tied to the right bill.', body: 'Review your payment matching, invoice checks, and weekly routine before work moves to a new team.', label: 'Review your workflow' },
  bottom: { heading: 'Ready to make billing reconciliation easier?', body: 'Tell us where matching payments to bills slows down, and we will map the next checked handoff.', label: 'Contact Us' },
};

export function Dec29Article({ article }: { article: Article }) {
  const canonical = `https://${String(site.domain).toLowerCase()}/blog/${article.slug}`;
  const blocks = parseBlocks(article);
  const sectionNodes: ReactNode[] = [];
  blocks.forEach((block, index) => {
    const Heading = block.level === 3 ? 'h3' : 'h2';
    sectionNodes.push(<section className={`dec29-section dec29-section-level-${block.level}`} key={block.id} aria-labelledby={block.id}>
      <Heading id={block.id} tabIndex={-1}>{block.heading}</Heading>
      {block.items.map((item, itemIndex) => {
        if (item.type === 'p') return <p key={itemIndex}><InlineText text={item.text} /></p>;
        if (item.type === 'ol') return <ol key={itemIndex}>{item.items.map((entry) => <li key={entry}><InlineText text={entry} /></li>)}</ol>;
        if (item.type === 'ul') return <ul key={itemIndex}>{item.items.map((entry) => <li key={entry}><InlineText text={entry} /></li>)}</ul>;
        return <div className="dec29-table-wrap" key={itemIndex}>
          <table>
            <thead><tr>{item.table.header.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
            <tbody>{item.table.rows.map((row) => <tr key={row.join('|')}>{row.map((cell, cellIndex) => <td key={`${cellIndex}-${cell}`}>{cell}</td>)}</tr>)}</tbody>
          </table>
        </div>;
      })}
    </section>);
    if (index === 0) sectionNodes.push(<CtaBanner position="top" key="banner-top" {...banners.top} />);
    if (index === 6) sectionNodes.push(<CtaBanner position="middle" key="banner-middle" {...banners.middle} />);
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
    <main className="dec29-page">
      <article className="dec29-article">
        <header className="dec29-hero">
          <div className="dec29-hero-copy">
            <p className="eyebrow">Billing reconciliation guide</p>
            <h1>{article.title}</h1>
            <p className="dec29-deck">{article.description}</p>
            <div className="dec29-meta" aria-label="Article details">
              <span>Published <time dateTime={article.published}>{new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(new Date(`${article.published}T00:00:00Z`))}</time></span>
              <span>{article.minutes} min read</span>
            </div>
          </div>
          <figure className="dec29-hero-media">
            <img src={article.heroImage} alt={`Billing reconciliation guide cover: ${article.title}`} width={1200} height={630} />
          </figure>
        </header>

        <details className="dec29-mobile-toc">
          <summary>On this page</summary>
          <nav aria-label="Mobile table of contents">
            <ol>{blocks.map((block) => <li key={block.id}><a href={`#${block.id}`}>{block.heading}</a></li>)}</ol>
          </nav>
        </details>

        <div className="dec29-layout">
          <div className="dec29-body" data-article-body>
            {sectionNodes}
            <section className="dec29-section dec29-references" aria-labelledby="references">
              <h2 id="references" tabIndex={-1}>References</h2>
              <ul>{article.sourcesList.map((source) => <li key={source.url}><a href={source.url}>{source.name}</a></li>)}</ul>
            </section>
          </div>
          <aside className="dec29-sidebar" aria-label="Article sidebar">
            <div className="dec29-sidebar-inner">
              <nav className="dec29-toc" aria-label="On this page">
                <h2>On this page</h2>
                <ol>{blocks.map((block) => <li key={block.id} className={block.level === 3 ? 'dec29-toc-sub' : undefined}><a href={`#${block.id}`}>{block.heading}</a></li>)}</ol>
              </nav>
              <section className="dec29-sidebar-context" aria-labelledby="dec29-context-title">
                <h2 id="dec29-context-title">About this article</h2>
                <p>Plain-language steps for matching bills and payments, fixing gaps, and keeping your records right.</p>
                <a className="editorial-sidebar-cta" href="/contact-us">Discuss your reconciliation workflow</a>
              </section>
              <nav className="dec29-related" aria-label="Related material">
                <h2>Related material</h2>
                <a href="/services/billing-reconciliation">Billing reconciliation services</a>
                <a href="/services/month-end-billing-support">Month-end billing support</a>
              </nav>
            </div>
          </aside>
        </div>
      </article>
    </main>
    <Footer />
  </>;
}
