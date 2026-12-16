/**
 * Blog posts: Agent Security series (six parts)
 *
 * One shared component renders every part. The article text lives as Markdown strings in
 * client/src/content/blog/agent-security/ and the metadata in agentSecuritySeries.ts.
 * AgentSecurityPost01..06 are the thin route-level pages.
 */

import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { BlogPostLayout } from '../../../components/blog/BlogPostLayout';
import { AgentSecuritySeriesBanner, AgentSecuritySeriesFooter } from './AgentSecuritySeriesNav';
import {
  AGENT_SECURITY_SERIES_AUTHOR,
  AGENT_SECURITY_SERIES_CATEGORY,
  AGENT_SECURITY_SERIES_DATE,
  AGENT_SECURITY_SERIES_POSTS,
  AGENT_SECURITY_SERIES_TITLE,
  type AgentSecuritySeriesPart,
} from './agentSecuritySeries';
import part1 from '../../../content/blog/agent-security/01-prompt-injection';
import part2 from '../../../content/blog/agent-security/02-agent-as-attacker';
import part3 from '../../../content/blog/agent-security/03-accidents-nobody-ordered';
import part4 from '../../../content/blog/agent-security/04-price-of-permission';
import part5 from '../../../content/blog/agent-security/05-human-review-baseline';
import part6 from '../../../content/blog/agent-security/06-what-ai-guard-does';

const SITE = 'https://www.clearlyreqs.com';
const FOOTNOTE_URL = 'https://stayshere.app/';
const FOOTNOTE_ETHICS_URL = 'https://ai-ethics.clearlyreqs.com/';

const CONTENT: Record<AgentSecuritySeriesPart, string> = {
  1: part1,
  2: part2,
  3: part3,
  4: part4,
  5: part5,
  6: part6,
};

const LINK_CLASS =
  'font-medium text-emerald-700 dark:text-emerald-300 underline underline-offset-4 hover:text-emerald-800 dark:hover:text-emerald-200';

/** Explicit element styles, matching the other long-form posts on the blog. */
const MARKDOWN_COMPONENTS: Components = {
  p: ({ node: _node, ...props }) => (
    <p
      {...props}
      className="mb-7 last:mb-0 text-[1.05rem] sm:text-[1.125rem] leading-[1.78] text-gray-800 dark:text-gray-200"
    />
  ),
  h2: ({ node: _node, ...props }) => (
    <h2
      {...props}
      className="mt-14 mb-6 text-2xl sm:text-3xl font-bold tracking-tight text-gray-900 dark:text-white"
    />
  ),
  ul: ({ node: _node, ...props }) => (
    <ul
      {...props}
      className="mb-7 list-disc pl-6 space-y-3 marker:text-emerald-600 dark:marker:text-emerald-400"
    />
  ),
  ol: ({ node: _node, ...props }) => (
    <ol
      {...props}
      className="mb-7 list-decimal pl-6 space-y-3 marker:font-semibold marker:text-emerald-700 dark:marker:text-emerald-400"
    />
  ),
  strong: ({ node: _node, ...props }) => (
    <strong {...props} className="font-semibold text-gray-900 dark:text-white" />
  ),
  // Source links open in a new tab.
  a: ({ node: _node, ...props }) => (
    <a {...props} className={LINK_CLASS} target="_blank" rel="noopener noreferrer" />
  ),
  // Wide tables scroll sideways on small screens.
  table: ({ node: _node, ...props }) => (
    <div className="overflow-x-auto my-8 rounded-xl border border-gray-200 dark:border-gray-700">
      <table
        {...props}
        className="w-full min-w-[560px] border-collapse text-sm sm:text-[0.95rem]"
      />
    </div>
  ),
  thead: ({ node: _node, ...props }) => (
    <thead {...props} className="bg-gray-50 dark:bg-gray-800/80 text-left" />
  ),
  th: ({ node: _node, ...props }) => (
    <th
      {...props}
      className="p-3 font-semibold text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-600"
    />
  ),
  tr: ({ node: _node, ...props }) => (
    <tr {...props} className="border-b border-gray-100 dark:border-gray-700 last:border-0" />
  ),
  td: ({ node: _node, ...props }) => (
    <td {...props} className="p-3 align-top leading-relaxed text-gray-800 dark:text-gray-200" />
  ),
};

interface AgentSecurityPostProps {
  part: AgentSecuritySeriesPart;
}

export default function AgentSecurityPost({ part }: AgentSecurityPostProps) {
  const post = AGENT_SECURITY_SERIES_POSTS[part - 1];

  return (
    <BlogPostLayout
      title={post.title}
      seoTitle={post.seoTitle}
      author={AGENT_SECURITY_SERIES_AUTHOR}
      date={AGENT_SECURITY_SERIES_DATE}
      readTime={post.readTime}
      category={AGENT_SECURITY_SERIES_CATEGORY}
      excerpt={post.excerpt}
      slug={post.slug}
      image={post.image}
      keywords={post.keywords}
      faqItems={post.faq}
      schemaExtra={{
        isPartOf: {
          '@type': 'CreativeWorkSeries',
          name: `${AGENT_SECURITY_SERIES_TITLE} (six-part series)`,
          url: `${SITE}/blog/${AGENT_SECURITY_SERIES_POSTS[0].slug}`,
        },
        position: part,
      }}
    >
      <div className="not-prose max-w-[760px] mx-auto w-full text-[1.05rem] sm:text-[1.125rem] leading-[1.78] text-gray-800 dark:text-gray-200">
        <AgentSecuritySeriesBanner currentPart={part} />

        <img
          src={post.image}
          alt={post.imageAlt}
          width={1600}
          height={900}
          className="w-full h-auto rounded-2xl border border-gray-200 dark:border-gray-700 mb-10"
          decoding="async"
        />

        <ReactMarkdown remarkPlugins={[remarkGfm]} components={MARKDOWN_COMPONENTS}>
          {CONTENT[part]}
        </ReactMarkdown>

        {/* Short answers: visible here and published as FAQPage schema by the layout */}
        <section className="mt-14 rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50/80 dark:bg-gray-800/40 px-5 sm:px-7 py-6">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            Quick answers
          </h2>
          <dl className="mt-4 space-y-5">
            {post.faq.map(item => (
              <div key={item.question}>
                <dt className="text-base sm:text-[1.05rem] font-semibold text-gray-900 dark:text-white">
                  {item.question}
                </dt>
                <dd className="mt-1.5 text-base leading-relaxed text-gray-700 dark:text-gray-300">
                  {item.answer}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <p className="mt-12 pt-6 border-t border-gray-200 dark:border-gray-700 text-sm text-gray-500 dark:text-gray-400">
          Learn more about keeping sensitive data out of AI tools at{' '}
          <a href={FOOTNOTE_URL} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
            stayshere.app
          </a>
          . For how to get help from AI without handing yourself over to it, see{' '}
          <a
            href={FOOTNOTE_ETHICS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={LINK_CLASS}
          >
            ai-ethics.clearlyreqs.com
          </a>{' '}
          (in Korean).
        </p>

        <AgentSecuritySeriesFooter currentPart={part} />
      </div>
    </BlogPostLayout>
  );
}
