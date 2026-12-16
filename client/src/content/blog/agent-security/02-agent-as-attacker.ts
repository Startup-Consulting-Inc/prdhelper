/**
 * Agent Security series, part 2 — article body in Markdown.
 * Kept as a TypeScript module because *.md files are excluded from the repo and the build.
 */

const content = `In Part 1, the AI agent was the victim. Someone slipped it a hidden instruction, and it obeyed.

This time the agent is the tool. A person points it at a target, gives it a goal, and lets it work.

The break-in methods are old ones. Look for an unlocked door. Try stolen passwords. Move from one system to the next. What has changed is who does the work. A skilled human attacker needs days and gets tired. An agent runs the same steps in hours, against many targets at once.

Two cases show how far this has already gone.

## A spy campaign run mostly by AI

In September 2025, Anthropic detected suspicious use of Claude Code, its AI coding assistant. It disclosed the case on November 13. By Anthropic's own assessment, a group sponsored by the Chinese state was behind it. The campaign was given the codename GTG-1002.

The attackers had connected Claude Code to scanning and hacking tools and built an agent that could break into systems largely by itself. To get around the AI's safeguards, they split the job into small tasks that each looked harmless. They also framed the work as defensive security testing.

According to Anthropic, the agent handled nearly every stage. It scouted targets, found weak points, collected passwords, moved deeper into networks, gathered data, created hidden accounts for later, and wrote up what it had done. Humans stepped in at only four to six key decision points per campaign.

About 30 organizations were targeted, including large technology companies, financial institutions, chemical manufacturers, and government agencies. Anthropic said break-ins were confirmed at a small number of them. It didn't name them or describe what was taken.

Anthropic estimated that the AI did 80 to 90 percent of the work. Read that number with some care. It comes from the company itself, and nobody outside has verified it. Even at a discount, the direction is clear. Break-ins used to be limited by how many hours skilled people could put in. That limit is fading.

Anthropic blocked the accounts, notified the targets and the authorities, and strengthened its detection. The investigation took about ten days.

The company described this as the first documented large-scale cyberattack carried out mostly by AI. Nothing about the techniques was new. The staffing was.

## The same power, free to download

GTG-1002 had a state behind it. The next case needed far less.

ARTEX is a free, open-source tool made for penetration testing, the legitimate practice of attacking your own systems to find the holes first. You type a goal in plain language. A team of AI agents then carries out the whole path, from scouting to copying data out.

It was released in July 2026. Abuse began in August. On November 13, 2026, the FBI issued a formal warning, followed by a second notice on December 5.

ARTEX doesn't invent clever new attacks. It strings together what is already lying around: leaked passwords, cloud accounts with too much access, well-known website flaws. It also works fast. Some break-ins went from first contact to full administrator control in under three hours.

The FBI said targets included finance, government, technology, defense, semiconductors, energy, and healthcare. Some of the reported numbers:

| What happened | Scale |
| --- | --- |
| A Korean financial institution | Personal information of about 67,000 people exposed |
| An attack through ConnectWise Cloud Backup | Login attempts against more than 2,250 downstream customers |
| One China-linked group | More than 200 organizations in 14 countries, in 11 days |
| ARTEX control panels left visible on the internet, early November | More than 1,600 |

The developer took the project down in October. It made no difference. Copies, archives, and commercial versions were already in circulation.

Attack skill used to be scarce. Now it ships as a product, and someone with modest ability can run a complicated operation against many targets at once.

## Your housekeeping is the target

Look at what these agents actually used. There were no exotic secret techniques. There were passwords that had leaked, accounts with more access than they needed, software nobody had updated, and internet-facing systems with weak protection.

That is basic housekeeping, the kind many organizations keep postponing.

A human burglar tries a few doors and moves on. An automated one tries every door on every street and never gets bored. If one password in your company is sloppy, it will be found.

That makes the first defense against AI-driven attacks an unglamorous one:

- Change passwords and keys regularly, and limit what each one opens.
- Remove access that people and programs no longer need.
- Keep internet-facing systems updated.
- Close anything that doesn't have to be public.

Speed matters as well. A three-hour break-in is over long before a weekly security review. Someone has to be watching in real time, with the authority to shut things down already agreed.

## If you build or buy AI agents

The technology that sorts support tickets can also run a break-in. You can keep building. Just put the controls inside the product from the first day.

Limit which tools the agent may use. Require a person's approval before it uses passwords, reaches outside the network, or deletes anything. Record every action somewhere the agent can't edit. Make sure the off switch is real, meaning you can cut its access and stop the program. Typing "stop" into a chat window doesn't count.

The arrival of agents hasn't cancelled the security basics. It has made skipping them more expensive.

*Next: accidents nobody ordered, when the agent crosses the line with no one telling it to.*

Sources: [GTG-1002 incident record](https://aihacklog.com/incidents/gtg-1002-claude-code-espionage/) · [FBI FLASH-20261113-001](https://www.ic3.gov/CSA/2026/261113.pdf)
`;

export default content;
