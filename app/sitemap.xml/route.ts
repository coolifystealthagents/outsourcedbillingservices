import aug19Meta from "../aug19-meta.json";
import aug20Meta from "../aug20-meta.json";
import aug21Meta from "../aug21-meta.json";
import { aug23Slugs } from "../aug23-blog";
import { sep3Slugs } from "../sep3-blog";
import { sep4BlogSlugs } from "../sep4-content";
import { sep7BlogSlugs } from "../sep7-content";
import { sep8BlogSlugs } from "../sep8-content";
import { sep9BlogSlugs } from "../sep9-content";
import { sep10BlogSlugs } from "../sep10-content";
import { sep18bBlogSlugs } from "../sep18b-content";
import { sep22BlogSlugs } from "../sep22-content";
import { sep23BlogSlugs } from "../sep23-content";
import { sep24BlogSlugs } from "../sep24-content";
import { sep25BlogSlugs } from "../sep25-content";
import { sep28BlogSlugs } from "../sep28-blog";
import { oct2BlogSlugs } from "../oct2-blog";
import { oct5BlogSlugs } from "../oct5-blog";
import { oct8BlogSlugs } from "../oct8-content";
import { oct12BlogSlugs } from "../oct12-content";
import { oct13BlogSlugs } from "../oct13-content";
import { oct22BlogSlugs } from "../oct22-content";
import { oct25BlogSlugs } from "../oct25-blog";
import { oct26BlogSlugs } from "../oct26-blog";
import { oct28BlogSlugs } from "../oct28-blog";
import { nov02BlogSlugs } from "../nov02-blog";
import { nov04BlogSlugs } from "../nov04-blog";
import { nov05BlogSlugs } from "../nov05-blog";
import { nov06BlogSlugs } from "../nov06-blog";
import { nov07BlogSlugs } from "../nov07-blog";
import { nov10BlogSlugs } from "../nov10-blog";
import { nov11BlogSlugs } from "../nov11-blog";
import { nov09BlogSlugs } from "../nov09-blog";
import { nov08BlogSlugs } from "../nov08-blog";
import { nov03BlogSlugs } from "../nov03-blog";
import { oct27BlogSlugs } from "../oct27-blog";
import { oct5ResearchTopics } from "../oct5-research";
import { dec17BlogSlugs } from "../dec17-blog";
import { dec19BlogSlugs } from "../dec19-blog";
import { dec29BlogSlugs } from "../dec29-blog";
import { dec16BlogSlugs } from "../dec16-blog";
import { site, services, blogPosts, researchPosts } from "../data";
import { redirectPaths } from "../route-aliases";
export function GET() {
  const base = `https://${String(site.domain).toLowerCase()}`;
  const pages = Math.max(
    1,
    Math.ceil(
      (blogPosts.length +
        Object.keys(aug20Meta).length +
        Object.keys(aug21Meta).length +
        aug23Slugs.length +
        sep3Slugs.length +
        sep4BlogSlugs.length +
        sep7BlogSlugs.length +
        sep8BlogSlugs.length +
        sep9BlogSlugs.length +
        sep10BlogSlugs.length +
        sep18bBlogSlugs.length +
        sep22BlogSlugs.length +
        sep23BlogSlugs.length +
        sep24BlogSlugs.length +
        sep25BlogSlugs.length +
        sep28BlogSlugs.length +
        oct2BlogSlugs.length +
        oct5BlogSlugs.length +
        oct8BlogSlugs.length +
        oct12BlogSlugs.length +
        oct13BlogSlugs.length + oct22BlogSlugs.length + oct25BlogSlugs.length + oct26BlogSlugs.length + oct27BlogSlugs.length + nov07BlogSlugs.length + nov08BlogSlugs.length + nov09BlogSlugs.length + nov10BlogSlugs.length + nov11BlogSlugs.length) /
        20,
    ),
  );
  const aug19Paths = Object.entries(aug19Meta).map(
    ([slug, value]) => `/${(value as { family: string }).family}/${slug}`,
  );
  const aug20Paths = Object.keys(aug20Meta).map((slug) => `/blog/${slug}`);
  const aug21Paths = Object.keys(aug21Meta).map((slug) => `/blog/${slug}`);
  const aug23Paths = aug23Slugs.map((slug) => `/blog/${slug}`);
  const sep3Paths = sep3Slugs.map((slug) => `/blog/${slug}`);
  const sep7Paths = sep7BlogSlugs.map((slug) => `/blog/${slug}`);
  const sep8Paths = sep8BlogSlugs.map((slug) => `/blog/${slug}`);
  const sep9Paths = sep9BlogSlugs.map((slug) => `/blog/${slug}`);
  const sep10Paths = sep10BlogSlugs.map((slug) => `/blog/${slug}`);
  const sep18bPaths = sep18bBlogSlugs.map((slug) => `/blog/${slug}`);
  const sep22Paths = sep22BlogSlugs.map((slug) => `/blog/${slug}`);
  const sep23Paths = sep23BlogSlugs.map((slug) => `/blog/${slug}`);
  const sep24Paths = sep24BlogSlugs.map((slug) => `/blog/${slug}`);
  const sep25Paths = sep25BlogSlugs.map((slug) => `/blog/${slug}`);
  const sep28Paths = sep28BlogSlugs.map((slug) => `/blog/${slug}`);
  const oct2Paths = oct2BlogSlugs.map((slug) => `/blog/${slug}`);
  const oct5Paths = oct5BlogSlugs.map((slug) => `/blog/${slug}`);
  const oct8Paths = oct8BlogSlugs.map((slug) => `/blog/${slug}`);
  const oct12Paths = oct12BlogSlugs.map((slug) => `/blog/${slug}`);
  const oct22Paths = oct22BlogSlugs.map((slug) => `/blog/${slug}`);
  const oct25Paths = oct25BlogSlugs.map((slug) => `/blog/${slug}`);
  const oct26Paths = oct26BlogSlugs.map((slug) => `/blog/${slug}`);
  const oct28Paths = oct28BlogSlugs.map((slug) => `/blog/${slug}`);
  const nov02Paths = nov02BlogSlugs.map((slug) => `/blog/${slug}`);
  const nov06Paths = nov06BlogSlugs.map((slug) => `/blog/${slug}`);
  const nov07Paths = nov07BlogSlugs.map((slug) => `/blog/${slug}`);
  const nov10Paths = nov10BlogSlugs.map((slug) => `/blog/${slug}`);
  const nov11Paths = nov11BlogSlugs.map((slug) => `/blog/${slug}`);
  const dec17Paths = dec17BlogSlugs.map((slug) => `/blog/${slug}`);
  const dec19Paths = dec19BlogSlugs.map((slug) => `/blog/${slug}`);
  const dec29Paths = dec29BlogSlugs.map((slug) => `/blog/${slug}`);
  const dec16Paths = dec16BlogSlugs.map((slug) => `/blog/${slug}`);
  const nov09Paths = nov09BlogSlugs.map((slug) => `/blog/${slug}`);
  const nov08Paths = nov08BlogSlugs.map((slug) => `/blog/${slug}`);
  const nov05Paths = nov05BlogSlugs.map((slug) => `/blog/${slug}`);
  const nov04Paths = nov04BlogSlugs.map((slug) => `/blog/${slug}`);
  const nov03Paths = nov03BlogSlugs.map((slug) => `/blog/${slug}`);
  const oct27Paths = oct27BlogSlugs.map((slug) => `/blog/${slug}`);
  const oct13Paths = oct13BlogSlugs.map((slug) => `/blog/${slug}`);
  const sep4Paths = sep4BlogSlugs.map((slug) => `/blog/${slug}`);
  const paths = ["/services/claims-administration-outsourcing","/services/billing-exception-handling","/services/billing-compliance-review","/services/automated-billing-workflow-setup","/services/billing-system-data-migration","/services/billing-performance-reporting","/services/credit-risk-assessment-support","/services/billing-audit-preparation","/services/billing-software-integration","/services/billing-process-optimization",
    "",
    "/services",
    "/blog",
    "/blog/top-25-billing-back-office-outsourcing-companies",
    "/research",
    "/contact-us",
    "/privacy",
    "/terms",
    "/cancellation-policy",
    ...services.map((s) => `/services/${s.slug}`),
    ...blogPosts.map((p) => `/blog/${p.slug}`),
    ...researchPosts.map((p) => `/research/${p.slug}`),
    ...Array.from(
      { length: Math.max(0, pages - 1) },
      (_, i) => `/blog/page/${i + 2}`,
    ),
    ...aug19Paths,
    ...aug20Paths,
    ...aug21Paths,
    ...aug23Paths,
    ...sep3Paths,
    ...sep4Paths,
    ...sep7Paths,
    ...sep8Paths,
    ...sep9Paths,
    ...sep10Paths,
    ...sep18bPaths,
    ...sep22Paths,
    ...sep23Paths,
    ...sep24Paths,
    ...sep25Paths,
    ...sep28Paths,
    ...oct2Paths,
    ...oct5Paths,
    ...oct8Paths,
    ...oct12Paths,
    ...oct22Paths, ...oct13Paths, ...oct25Paths, ...oct26Paths, ...oct28Paths, ...nov02Paths, ...oct27Paths, ...nov05Paths, ...nov06Paths, ...nov07Paths, ...nov08Paths, ...nov09Paths, ...nov10Paths, ...nov11Paths, ...dec16Paths, ...dec17Paths, ...dec19Paths, ...dec29Paths,
  ];
  const oct5ReleasePaths = new Set([
    ...oct5BlogSlugs.map((slug) => `/blog/${slug}`),
    ...oct5ResearchTopics.map(({ slug }) => `/research/${slug}`),
  ]);
  const body = Array.from(new Set(paths.filter((path) => !redirectPaths.has(path))))
    .map((x) => `<url><loc>${base}${x}</loc>${oct5ReleasePaths.has(x) ? "<lastmod>2026-10-06</lastmod>" : ""}</url>`)
    .join("");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}</urlset>`,
    { headers: { "content-type": "application/xml" } },
  );
}
