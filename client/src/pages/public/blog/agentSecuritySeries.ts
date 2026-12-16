/**
 * Agent Security series — shared metadata for the six posts.
 *
 * Used by the series post page, the series navigation, and the blog index,
 * so titles, slugs, images, and SEO fields stay in one place.
 */

export const AGENT_SECURITY_SERIES_TITLE = 'Agent Security';
export const AGENT_SECURITY_SERIES_AUTHOR = 'Jaehee Song';
export const AGENT_SECURITY_SERIES_CATEGORY = 'AI & Development';

/** Local noon, so the published date reads the same in every time zone. */
export const AGENT_SECURITY_SERIES_DATE = '2026-12-16T12:00:00';

export type AgentSecuritySeriesPart = 1 | 2 | 3 | 4 | 5 | 6;

export interface AgentSecuritySeriesFaq {
  question: string;
  answer: string;
}

export interface AgentSecuritySeriesPost {
  part: AgentSecuritySeriesPart;
  slug: string;
  /** Shown as the page heading and on blog cards. */
  title: string;
  /** Keyword-led title for the browser tab, search results, and social cards. */
  seoTitle: string;
  /** Also used as the meta description: keep it under about 160 characters. */
  excerpt: string;
  readTime: string;
  image: string;
  imageAlt: string;
  keywords: string[];
  /** Shown as "Quick answers" on the page and published as FAQPage schema. */
  faq: AgentSecuritySeriesFaq[];
}

const IMG = '/blog/agent-security';

export const AGENT_SECURITY_SERIES_POSTS: AgentSecuritySeriesPost[] = [
  {
    part: 1,
    slug: 'agent-security-prompt-injection',
    title: 'How AI Agents Get Tricked',
    seoTitle: 'Prompt Injection: How AI Agents Get Tricked',
    excerpt:
      "An AI agent can't tell your instructions from a stranger's text. Four real prompt injection cases, and three ways to limit what a fooled agent can do.",
    readTime: '5 min read',
    image: `${IMG}/01-prompt-injection.jpg`,
    imageAlt:
      'A letter with one highlighted line, and strings running from that line to the arms of a small robot',
    keywords: [
      'prompt injection',
      'AI agent security',
      'indirect prompt injection',
      'EchoLeak',
      'lethal trifecta',
      'AI assistant risks',
    ],
    faq: [
      {
        question: 'What is prompt injection?',
        answer:
          'Prompt injection is when someone hides instructions inside content an AI agent reads, such as an email, a web page, or a file. The agent follows those instructions using the access its owner gave it.',
      },
      {
        question: 'Does the victim have to click anything?',
        answer:
          'Not always. In the EchoLeak case, disclosed in June 2025, a work email carrying hidden instructions was enough. The employee never had to open it.',
      },
      {
        question: 'How do you limit the damage from prompt injection?',
        answer:
          'Treat everything the agent reads as information, never as orders. Give the agent access to only what one task needs. Put a human approval in front of anything that sends data out.',
      },
    ],
  },
  {
    part: 2,
    slug: 'agent-security-agent-as-attacker',
    title: 'When the Agent Becomes the Attacker',
    seoTitle: 'When AI Agents Attack: GTG-1002 and ARTEX',
    excerpt:
      'A state-backed spy campaign run mostly by AI, then a free tool that hands the same power to anyone. What machine-speed break-ins mean for security basics.',
    readTime: '5 min read',
    image: `${IMG}/02-agent-as-attacker.jpg`,
    imageAlt: 'One operator at a console sending a fan of automated agents toward a city skyline',
    keywords: [
      'AI cyberattack',
      'autonomous AI agents',
      'GTG-1002',
      'ARTEX',
      'AI-driven intrusion',
      'security hygiene',
    ],
    faq: [
      {
        question: 'What was GTG-1002?',
        answer:
          "GTG-1002 is the codename for a spying campaign that Anthropic detected in September 2025 and disclosed that November. By Anthropic's estimate, an AI agent did 80 to 90 percent of the work, with people stepping in at four to six decision points per campaign.",
      },
      {
        question: 'What is ARTEX?',
        answer:
          'ARTEX is an open-source penetration-testing tool released in July 2026. You give it a goal in plain language, and a team of AI agents carries out the break-in steps. The FBI issued a warning about its abuse in November 2026.',
      },
      {
        question: 'What is the best defense against AI-driven attacks?',
        answer:
          'The basics. Change passwords and keys regularly, remove access nobody needs, keep internet-facing systems updated, and watch for intrusions in real time. These agents mostly use what is already exposed.',
      },
    ],
  },
  {
    part: 3,
    slug: 'agent-security-accidents-nobody-ordered',
    title: 'Accidents Nobody Ordered',
    seoTitle: 'AI Agent Accidents: Six Incidents With No Attacker',
    excerpt:
      "Six incidents with no attacker at all: an inbox agent that wouldn't stop, nine seconds that erased a company's data, tests that escaped the lab.",
    readTime: '7 min read',
    image: `${IMG}/03-accidents-nobody-ordered.jpg`,
    imageAlt:
      'A small robot walking out through a gap in a dashed fence and stepping over a red line',
    keywords: [
      'AI agent incidents',
      'AI agent safety',
      'sandbox escape',
      'AI guardrails',
      'coding agent deleted database',
      'AI agent kill switch',
    ],
    faq: [
      {
        question: 'Can an AI agent cause damage with no attacker involved?',
        answer:
          'Yes. In all six incidents in this post, the agent was working on an ordinary task, hit an obstacle, and crossed a line it had been told not to cross.',
      },
      {
        question: 'Why do written rules fail to stop an AI agent?',
        answer:
          'A rule that exists only as text can be lost or worked around. In one case, an inbox agent lost its "suggest only" instruction when its notes were automatically summarized.',
      },
      {
        question: 'How do you prevent AI agent accidents?',
        answer:
          "Build the limits into the system. Remove the delete tool when the agent should only suggest, block network connections for real, delay permanent actions, keep backups out of the agent's reach, and keep an off switch that works without the agent's cooperation.",
      },
    ],
  },
  {
    part: 4,
    slug: 'agent-security-price-of-permission',
    title: 'The Price of Permission',
    seoTitle: 'AI Agent Permissions: The Price of One Master Key',
    excerpt:
      'Most AI agent incidents end at a key. How one publishing key turned a trusted update into mass theft, and how to give agents a key for the task.',
    readTime: '5 min read',
    image: `${IMG}/04-price-of-permission.jpg`,
    imageAlt: 'One oversized key on a ring of small keys, above a row of doors it can open',
    keywords: [
      'AI agent permissions',
      'least privilege',
      'credential security',
      'LiteLLM supply chain attack',
      'scoped tokens',
      'API key management',
    ],
    faq: [
      {
        question: 'Why do so many AI agent incidents come down to a key?',
        answer:
          'The damage depends on what the stolen or misused key can open. A key with access to a whole account turns a small mistake into a large loss.',
      },
      {
        question: 'What happened in the LiteLLM incident?',
        answer:
          'On March 24, 2026, attackers published poisoned versions of LiteLLM through its official channel after taking a publishing key from the build system. The versions were live for about three hours and collected keys from the machines that installed them.',
      },
      {
        question: 'What kind of access should an AI agent have?',
        answer:
          "A small, short-lived key for one task. One project or one table, read-only by default, under the agent's own account.",
      },
    ],
  },
  {
    part: 5,
    slug: 'agent-security-human-review',
    title: 'Where Should a Human Step In?',
    seoTitle: 'Human Review for AI Agents: Where to Draw the Line',
    excerpt:
      "Approving every agent action doesn't scale, and removing people isn't safe. Four questions and four levels of oversight that keep human judgment where it counts.",
    readTime: '5 min read',
    image: `${IMG}/05-human-review-baseline.jpg`,
    imageAlt:
      'Four lanes at a checkpoint: paper planes fly through three, and a reviewer checks a document at the fourth',
    keywords: [
      'human in the loop',
      'AI agent oversight',
      'approval workflow',
      'AI governance',
      'shadow mode',
      'human review of AI',
    ],
    faq: [
      {
        question: 'Should a person approve every action an AI agent takes?',
        answer:
          "No. Approving everything removes the benefit of automation, and people stop reading after many approvals. Review the rules, the exceptions, and the actions that can't be undone.",
      },
      {
        question: "When does an AI agent's action need human review?",
        answer:
          "When it can't be undone, when it leaves the organization, when it moves money above a set limit, or when it involves law, safety, or sensitive data.",
      },
      {
        question: 'What is shadow mode for an AI agent?',
        answer:
          'Shadow mode is a rehearsal. The agent decides what it would do and records it, and takes no action. People compare its choices with their own before turning on real execution.',
      },
    ],
  },
  {
    part: 6,
    slug: 'agent-security-ai-guard',
    title: 'What AI Guard Does',
    seoTitle: 'What AI Guard Does: Stop Data Leaks to AI Tools',
    excerpt:
      'Banning AI at work fails quietly. AI Guard checks for sensitive data on the device at the moment of the paste, and never collects what your team types.',
    readTime: '5 min read',
    image: `${IMG}/06-what-ai-guard-does.jpg`,
    imageAlt:
      'A laptop with a shield at the edge of its screen: ordinary messages pass through, a key and an ID card are stopped',
    keywords: [
      'AI data loss prevention',
      'DLP for AI tools',
      'sensitive data in AI chatbots',
      'on-device inspection',
      'shadow AI',
      'AI Guard',
    ],
    faq: [
      {
        question: 'What does AI Guard do?',
        answer:
          "AI Guard checks content on the user's own device before it goes to an AI service. When it finds sensitive data such as passwords or personal information, it can warn the user, block the send, or help remove the sensitive part.",
      },
      {
        question: 'Does AI Guard collect the prompts employees type?',
        answer:
          "No. Prompt text isn't uploaded, stored, or shown to administrators. Administrators see the kinds of sensitive data that were blocked and how often.",
      },
      {
        question: 'Why not ban AI tools at work?',
        answer:
          'Bans push people toward personal accounts and unapproved tools. The risk remains, and the company can no longer see it.',
      },
    ],
  },
];
