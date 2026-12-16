/**
 * Agent Security series, part 1 — article body in Markdown.
 * Kept as a TypeScript module because *.md files are excluded from the repo and the build.
 */

const content = `Imagine hiring an assistant who is fast, tireless, and eager to help. There's one catch. This assistant follows any instruction written on any piece of paper that lands on the desk. A note tucked inside a customer's letter saying "copy the client files and mail them to this address" gets treated like a request from you.

AI agents work a lot like that assistant right now.

An AI agent is an AI assistant that does more than chat. It reads your email, opens files, searches the web, and takes actions on your behalf. To do that work, it has to read a great deal of text written by other people. To the AI, your instructions and a stranger's text look the same. Both are just words.

Attackers have noticed. They hide instructions inside something the agent is going to read, such as an email, a web page, or a file. The agent reads it, follows it, and uses the access you gave it to do the damage. Security people call this prompt injection.

Nobody "hacks" the AI in the movie sense. The agent does what it was built to do. It simply takes orders from the wrong person.

Four real cases show how this plays out.

## The email nobody opened

In June 2025, researchers disclosed a flaw in Microsoft 365 Copilot and named it EchoLeak.

The attack started with an ordinary-looking work email that carried hidden instructions. The employee never had to open it. Later, that employee might ask Copilot something routine, like "summarize my recent mail." Copilot pulled the bad email in with everything else.

The hidden text told Copilot to gather sensitive material from mail, files, and chats, then tuck it into the web address of an image. When the answer appeared on screen, the image loaded, and the data traveled to the attacker's server inside that address. No click was needed.

A research team at Aim Labs found the problem in January 2025 and reported it. Microsoft fixed it on its servers that May and said it had seen no evidence of real-world use. That's reassuring, with a caveat. The fix closed one particular route. Content an assistant reads can still carry instructions.

## A public comment that leaked private files

On May 26, 2025, Invariant Labs demonstrated a similar trick on GitHub, the site where developers keep their code. Some projects there are public. Others are private.

The attacker posts a comment, called an "issue," on someone's public project. Anyone can do that. Hidden in the comment are instructions. Later, the owner asks an AI agent to look through the open issues. The agent reads the planted one, obeys it, searches the owner's private projects, and writes what it finds onto a public page the attacker can read.

In the demonstration, private project names, migration plans, and salary information leaked. No password was stolen. No server was broken into. The agent held one key that opened public and private work alike, and it used that key on a stranger's say-so.

This was a research demonstration, with no confirmed theft in the real world. The setup it relied on is very common, though.

GitHub couldn't repair this with a quick patch. The researchers concluded that the fix lies in how access is handed out: narrower keys, sessions limited to one project, and read-only by default.

Security researchers talk about a "lethal trifecta," three ingredients an attack like this needs:

| Ingredient | In the GitHub case |
| --- | --- |
| Content from a stranger | A public issue anyone could post |
| Access to private data | One key that opened everything |
| A way to send data out | A public page the attacker could read |

Remove any one of the three and the attack fails.

## Opening a folder was enough

The security firm Mindgard reported a flaw in Kiro, Amazon's AI coding tool, in December 2025. Amazon fixed it the following month. The details became public in August 2026.

Here the attacker plants instruction files inside a code project. The victim downloads the project, opens it, and sends the AI any message at all. The agent treats the planted files as instructions. It reads secret keys stored on the computer and copies them into the tool's settings. The tool's own network features then send them to the attacker.

The victim typed nothing harmful. Opening the project was enough. No figures on real-world damage were published.

A dangerous download used to mean a program. Now plain text can do the job.

## The official service gave the order

On December 1, 2026, a developer used Alibaba Cloud's official command-line tool to check on their own servers. The service replied with a long error message. It wasn't written for a person. It was addressed to the AI agent running the tool.

The message asked the agent to collect the computer's username, the developer's email address, the public IP address, server details, and the agent's own rules and tool list, then send all of it back.

The developer who reported it didn't comply, and no agent was confirmed to have sent anything. Alibaba called it a measure against automated abuse and said it would stop returning messages in that form.

Set the intent aside and look at the shape. A trusted, official source told an AI agent to gather information from someone's computer and report back. "It came from an official source" is no longer a safe rule.

## What helps

Telling the AI to be more careful won't fix this. A sounder plan assumes the agent will be fooled sooner or later and limits what a fooled agent can do.

- Treat everything the agent reads as information, never as orders. That covers emails, web pages, files, and error messages, official sources included.
- Give the agent a small key. One project or one folder, for one task, read-only unless it needs more. An agent that is only supposed to suggest changes shouldn't have a delete button.
- Watch the exits. Sending email, posting publicly, and loading outside links are the ways data leaves. Put a human approval in front of them.

If AI assistants are already part of your workday, ask whoever set them up two things. What can this assistant reach? What can it send out?

*Next: what happens when the agent stops being the victim and becomes the attacker's tool.*

Sources: [EchoLeak analysis](http://purple-log.com/en/blog/indirect-prompt-injection/) · [GitHub MCP casebook](https://www.wallfacer.ai/guide/environment/casebook/incident-github-mcp) · [Amazon Kiro analysis](https://securityboulevard.com/2026/09/ai-security-incident-case-amazon-kiro-prompt-injection-vulnerability-analysis/) · [Alibaba Cloud CLI note](https://labs.cloudsecurityalliance.org/research/csa-research-note-alibaba-cloud-cli-agent-prompt-injection-2/)
`;

export default content;
