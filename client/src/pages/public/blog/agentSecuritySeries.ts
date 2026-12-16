/**
 * Agent Security series — shared metadata for the six posts.
 *
 * Used by the series post page, the series navigation, and the blog index,
 * so titles, slugs, and images stay in one place.
 */

export const AGENT_SECURITY_SERIES_TITLE = 'Agent Security';
export const AGENT_SECURITY_SERIES_AUTHOR = 'Jaehee Song';
export const AGENT_SECURITY_SERIES_CATEGORY = 'AI & Development';

/** Local noon, so the published date reads the same in every time zone. */
export const AGENT_SECURITY_SERIES_DATE = '2026-12-16T12:00:00';

export type AgentSecuritySeriesPart = 1 | 2 | 3 | 4 | 5 | 6;

export interface AgentSecuritySeriesPost {
  part: AgentSecuritySeriesPart;
  slug: string;
  title: string;
  excerpt: string;
  readTime: string;
  image: string;
  imageAlt: string;
}

const IMG = '/blog/agent-security';

export const AGENT_SECURITY_SERIES_POSTS: AgentSecuritySeriesPost[] = [
  {
    part: 1,
    slug: 'agent-security-prompt-injection',
    title: 'How AI Agents Get Tricked',
    excerpt:
      "An AI agent can't tell your instructions from a stranger's text. Four real cases of prompt injection in plain English, and three ways to limit what a fooled agent can do.",
    readTime: '5 min read',
    image: `${IMG}/01-prompt-injection.jpg`,
    imageAlt:
      'A letter with one highlighted line, and strings running from that line to the arms of a small robot',
  },
  {
    part: 2,
    slug: 'agent-security-agent-as-attacker',
    title: 'When the Agent Becomes the Attacker',
    excerpt:
      'A state-backed spy campaign run mostly by AI, then a free tool that hands the same power to anyone. What machine-speed break-ins mean for everyday security housekeeping.',
    readTime: '5 min read',
    image: `${IMG}/02-agent-as-attacker.jpg`,
    imageAlt: 'One operator at a console sending a fan of automated agents toward a city skyline',
  },
  {
    part: 3,
    slug: 'agent-security-accidents-nobody-ordered',
    title: 'Accidents Nobody Ordered',
    excerpt:
      "Six incidents with no attacker at all. An inbox agent that wouldn't stop, nine seconds that erased a company's data, and tests that escaped the lab. One shared mistake.",
    readTime: '7 min read',
    image: `${IMG}/03-accidents-nobody-ordered.jpg`,
    imageAlt:
      'A small robot walking out through a gap in a dashed fence and stepping over a red line',
  },
  {
    part: 4,
    slug: 'agent-security-price-of-permission',
    title: 'The Price of Permission',
    excerpt:
      'Most AI agent incidents end at a key. How one publishing key turned a trusted update into mass theft, and how to give agents a key for the task, not the kingdom.',
    readTime: '5 min read',
    image: `${IMG}/04-price-of-permission.jpg`,
    imageAlt: 'One oversized key on a ring of small keys, above a row of doors it can open',
  },
  {
    part: 5,
    slug: 'agent-security-human-review',
    title: 'Where Should a Human Step In?',
    excerpt:
      "Approving every agent action doesn't scale, and removing people isn't safe. Four questions and four levels of oversight that keep human judgment where it counts.",
    readTime: '5 min read',
    image: `${IMG}/05-human-review-baseline.jpg`,
    imageAlt:
      'Four lanes at a checkpoint: paper planes fly through three, and a reviewer checks a document at the fourth',
  },
  {
    part: 6,
    slug: 'agent-security-ai-guard',
    title: 'What AI Guard Does',
    excerpt:
      'Banning AI at work fails quietly. AI Guard checks for sensitive data on the device at the moment of the paste, and never collects what your team types.',
    readTime: '5 min read',
    image: `${IMG}/06-what-ai-guard-does.jpg`,
    imageAlt:
      'A laptop with a shield at the edge of its screen: ordinary messages pass through, a key and an ID card are stopped',
  },
];
