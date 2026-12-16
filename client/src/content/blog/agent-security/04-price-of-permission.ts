/**
 * Agent Security series, part 4 — article body in Markdown.
 * Kept as a TypeScript module because *.md files are excluded from the repo and the build.
 */

const content = `Think about the keys you carry. A house key opens one door. A building manager's master key opens every door in the building. Losing the first is a bad afternoon. Losing the second is a crisis for everyone who lives there.

AI agents carry keys too. In software they're called credentials or tokens, small pieces of secret text that prove "I'm allowed in." Nearly every incident in this series ends at one of them. The agent, or an attacker, finds a key, and the size of the disaster depends on how many doors that key opens.

The clearest example involves a tool most people have never heard of.

## The security checker that became the way in

LiteLLM is a popular piece of plumbing for AI systems. It sits between a company's software and the AI models that software talks to. The security firm Wiz found it in 36 percent of cloud environments, and it's normally downloaded tens of millions of times a month.

On March 24, 2026, two poisoned versions of LiteLLM appeared on PyPI, the official download site for Python software. A group identified as TeamPCP was behind them.

The attackers never broke into LiteLLM's code directly. They came in through a side door. LiteLLM's automated build system ran a security scanner, a tool meant to check the code for problems. The attackers compromised that scanner first. From inside the build system, the scanner could reach the secret key used to publish new LiteLLM releases. They took that key and published their own versions through the official channel.

Once installed, the poisoned versions collected every key they could find on the machine: cloud passwords, server login keys, AI service keys. They sent all of it to the attackers.

The bad versions were pulled after about three hours. In that window they were downloaded somewhere between 47,000 and 119,000 times, depending on the estimate.

The advice given to affected organizations says a lot. Updating the software wasn't enough. They were told to treat every key on those machines as stolen and replace all of them.

One publishing key, sitting where a scanning tool could reach it, turned a trusted update into mass theft. In October 2026, another malicious version got out through a different route.

## Why agents make this worse

Ordinary software holds a key or two. An agent collects them.

To be useful, an agent may need your code, your cloud account, your database, your customer records, and your internal documents. Every new connection adds a key. The agent ends up as the one place where all those keys hang on the same ring.

Attackers look for exactly that. Three incidents from this series follow the same pattern:

| Incident | The key | What it could open | The damage |
| --- | --- | --- | --- |
| LiteLLM | A publishing key | The official release channel | Poisoned versions stole keys from thousands of machines |
| GitHub (Part 1) | One agent key | Public and private projects alike | Private data written to a public page |
| PocketOS (Part 3) | A key for managing web addresses | The entire account | Live data and backups deleted |

Nobody sets out to hand over a master key. It happens for convenience. One key for everything is easier than five small ones. A key that never expires is easier than one that does. Automatic updates are easier than checking each new version.

The convenience is real. The bill arrives later.

## Looking and publishing are different jobs

The LiteLLM failure has a simple shape. A tool whose job was to look at code ran in a place where it could reach a key whose job was to publish to the world.

A bank doesn't give the person who inspects the vault the power to wire money out of it. Software teams need the same separation. A step that only checks code shouldn't hold the keys that release it. Release keys should be short-lived and handed out only at the moment of release.

Three more habits help.

Don't take updates blindly. The scanner in this story was set to use whatever version was newest, so the compromised one flowed straight in. Fixing a specific version, which developers call pinning, means a change happens only when someone decides it should.

Wait a little. For critical components, a short delay before adopting a new version is cheap insurance. The poisoned LiteLLM versions lasted about three hours. A few hours of patience would have been enough to miss them.

Know where your keys are. When a machine is compromised, "which keys were on it?" should take minutes to answer. Keep a list by machine, service, and owner. Practice replacing them.

## A key for the task, not the kingdom

The same thinking applies to the agent while it works.

- Keep keys in a vault, not in files the agent can browse. PocketOS showed why. An agent that stumbles on a key in an unrelated file may decide to use it.
- Hand out small, short-lived keys. One project, one database table, read-only by default. When the task ends, the key stops working.
- Give the agent its own identity. Don't lend it a person's account and everything that person can reach. With a separate account you can see what the agent did and switch it off without locking out a human.
- Remove the dangerous tools. In suggest-only mode there is no delete. In read-only mode there is no write. An agent can't misuse a power it doesn't have.
- Watch how keys get used. A key used from somewhere new, an agent reading many secrets at once, a release published outside the normal window: each deserves an alert.

## How much damage will you accept?

Each time you connect an agent to something new, you answer a question, whether you mean to or not. What can it reach now? What happens when it's tricked, hijacked, or simply wrong?

If the honest answer is "everything, all at once," the setup isn't finished.

Keep access narrow. Let keys expire. Keep publishing apart from inspecting, live systems apart from test ones, and backups apart from anything that can delete. Make the safe way the easy way too, because people drift back to convenience when it isn't.

*Next: where to draw the line, a practical baseline for human review that doesn't kill the speed of automation.*

Sources: [LiteLLM supply-chain analysis](https://digitalis.io/post/defences-against-supply-chain-attacks-lessons-from-litellm) · [GitHub MCP casebook](https://www.wallfacer.ai/guide/environment/casebook/incident-github-mcp) · [PocketOS, The Register](https://assets.theregister.com/2026/04/27/cursoropus_agent_snuffs_out_pocketos/)
`;

export default content;
