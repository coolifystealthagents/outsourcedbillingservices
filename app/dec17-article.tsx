import type { ReactNode } from 'react';
import { Header, Footer, JsonLd } from './components';
import { site } from './data';
import { dec17BlogBatch } from './dec17-blog';

type Article = (typeof dec17BlogBatch)[number];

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
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return <>{parts.map((part, index) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return match ? <a href={match[2]} key={`${match[2]}-${index}`}>{match[1]}</a> : part;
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
  return <aside className={`dec17-banner dec17-banner-${position}`} data-article-banner={position} data-owner-banner={position} aria-label={`${position} billing support offer`}>
    <div className="dec17-banner-copy">
      <p className="dec17-banner-eyebrow">Philippines billing support</p>
      <p className="dec17-banner-title">{heading}</p>
      <p className="dec17-banner-body">{body}</p>
    </div>
    <div className="dec17-banner-action">
      <a className="dec17-banner-btn owner-sheet-banner-button article-banner-cta" data-banner-cta={position} href="/contact-us">{label}</a>
    </div>
  </aside>;
}

const banners = {
  top: { heading: 'Send every reminder on time.', body: 'Share your invoice volume, billing tools, and follow-up steps so we can scope a Filipino back-office billing team.', label: 'Plan a billing team' },
  middle: { heading: 'Keep your billing follow-up steady and fair.', body: 'Review your reminder schedule, template tone, and handoff steps with a named owner before work changes hands.', label: 'Review your workflow' },
  bottom: { heading: 'Ready to steady your billing follow-up?', body: 'Tell us where late payments slow you down, and we will map the next controlled handoff.', label: 'Contact Us' },
};

export function Dec17Article({ article }: { article: Article }) {
  const canonical = `https://${String(site.domain).toLowerCase()}/blog/${article.slug}`;
  const blocks = parseBlocks(article);
  const sectionNodes: ReactNode[] = [];
  blocks.forEach((block, index) => {
    const Heading = block.level === 3 ? 'h3' : 'h2';
    sectionNodes.push(<section className={`dec17-section dec17-section-level-${block.level}`} key={block.id} aria-labelledby={block.id}>
      <Heading id={block.id} tabIndex={-1}>{block.heading}</Heading>
      {block.items.map((item, itemIndex) => {
        if (item.type === 'p') return <p key={itemIndex}><InlineText text={item.text} /></p>;
        if (item.type === 'ol') return <ol key={itemIndex}>{item.items.map((entry) => <li key={entry}><InlineText text={entry} /></li>)}</ol>;
        if (item.type === 'ul') return <ul key={itemIndex}>{item.items.map((entry) => <li key={entry}><InlineText text={entry} /></li>)}</ul>;
        return <div className="dec17-table-wrap" key={itemIndex}>
          <table>
            <thead><tr>{item.table.header.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
            <tbody>{item.table.rows.map((row) => <tr key={row.join('|')}>{row.map((cell, cellIndex) => <td key={`${cellIndex}-${cell}`}>{cell}</td>)}</tr>)}</tbody>
          </table>
        </div>;
      })}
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
    <main className="dec17-page">
      <article className="dec17-article">
        <header className="dec17-hero">
          <div className="dec17-hero-copy">
            <p className="eyebrow">Payment follow-up guide</p>
            <h1>{article.title}</h1>
            <p className="dec17-deck">{article.description}</p>
            <div className="dec17-meta" aria-label="Article details">
              <span>Published <time dateTime={article.published}>{new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(new Date(`${article.published}T00:00:00Z`))}</time></span>
              <span>{article.minutes} min read</span>
            </div>
          </div>
          <figure className="dec17-hero-media">
            <img src={article.heroImage} alt={`Payment follow-up guide cover: ${article.title}`} width={1200} height={630} />
          </figure>
        </header>

        <details className="dec17-mobile-toc">
          <summary>On this page</summary>
          <nav aria-label="Mobile table of contents">
            <ol>{blocks.map((block) => <li key={block.id}><a href={`#${block.id}`}>{block.heading}</a></li>)}</ol>
          </nav>
        </details>

        <div className="dec17-layout">
          <div className="dec17-body" data-article-body>
            {sectionNodes}
            <section className="dec17-section dec17-references" aria-labelledby="references">
              <h2 id="references" tabIndex={-1}>References</h2>
              <ul>{article.sourcesList.map((source) => <li key={source.url}><a href={source.url}>{source.name}</a></li>)}</ul>
            </section>
          </div>
          <aside className="dec17-sidebar" aria-label="Article sidebar">
            <div className="dec17-sidebar-inner">
              <nav className="dec17-toc" aria-label="On this page">
                <h2>On this page</h2>
                <ol>{blocks.map((block) => <li key={block.id} className={block.level === 3 ? 'dec17-toc-sub' : undefined}><a href={`#${block.id}`}>{block.heading}</a></li>)}</ol>
              </nav>
              <section className="dec17-sidebar-context" aria-labelledby="dec17-context-title">
                <h2 id="dec17-context-title">About this article</h2>
                <p>Practical follow-up guidance for teams that send invoices, track due dates, and keep customer talks calm.</p>
                <a className="editorial-sidebar-cta" href="/contact-us">Discuss your billing workflow</a>
              </section>
              <nav className="dec17-related" aria-label="Related material">
                <h2>Related material</h2>
                <a href="/services/invoice-preparation">Invoice preparation support</a>
                <a href="/services/billing-reconciliation">Billing reconciliation support</a>
              </nav>
            </div>
          </aside>
        </div>
      </article>
    </main>
    <Footer />
  </>;
}
