/**
 * Agent Security series, part 6 — article body in Markdown.
 * Kept as a TypeScript module because *.md files are excluded from the repo and the build.
 */

const content = `This series has followed one thread. AI agents get tricked by what they read. They get used as attack tools. They cross lines nobody told them to cross. Each time, the size of the damage came down to access: which keys the agent held, what data it could reach, and which exits nobody was watching.

Many companies respond with a ban. No AI with company data. No pasting into chatbots. No connecting new tools.

Bans fail quietly. People still have work to finish, so they turn to personal accounts, personal devices, and tools nobody approved. The risk stays. The company just loses sight of it.

AI Guard takes the opposite approach. Let your team use AI. Stop the sensitive data.

## The risky moment is the paste

Most data leaks through AI tools involve no bad intent at all. A support rep pastes a customer record to help draft a reply. A researcher pastes an unpublished result to get a summary. A developer pastes a log file with a password buried in it.

Everyone in those examples is trying to do the job faster. The exposure is real anyway.

Training helps. Written policies help. Neither is present at the second someone hits paste. AI Guard is built for that second.

## Checking on your own device

AI Guard inspects content on the user's own device, before anything goes out to an AI service.

It looks for kinds of sensitive data: passwords and keys, personal information, financial details, and whatever else an organization defines as sensitive. When it finds something, it can warn the user, block the send, or guide the user to remove the sensitive part and carry on.

The work goes ahead. The secret stays home.

Why check on the device? For a cloud service to decide whether your data is sensitive, you'd first have to send it the data. That recreates the exposure you wanted to avoid. Checking on the device examines the content where it already sits.

## We don't collect what you type

One design commitment deserves plain words. AI Guard doesn't collect the text your team types into AI tools. Prompts aren't uploaded for inspection, aren't stored for later review, and aren't turned into a feed for watching employees.

There are two reasons. People won't use a safety tool that feels like surveillance. A stored archive of everyone's prompts would also become the most valuable target in the building.

AI Guard is built to know less.

## What administrators see

| Admins see | Admins never see |
| --- | --- |
| The kinds of sensitive data that were blocked | The text of any prompt |
| Counts, such as password blocks and personal-data warnings | Customer names |
| Which category is rising, in which team, over what period | Unpublished results |

That's enough to manage with. If key-pasting jumps in one team, you give that team targeted training and fix the workflow that pushes people to paste keys. If personal-data warnings cluster around one support process, you redesign the process. You manage the pattern without reading anyone's words.

One honest limit. AI Guard is a data-loss prevention layer for AI use. It isn't a compliance certification, and it won't make an organization compliant by itself. It reduces one specific, common, and growing exposure: sensitive data leaving through AI tools.

## Where it fits

Parts 1 to 5 described the defenses as eight layers:

| # | Layer | In plain words |
| --- | --- | --- |
| 1 | Least privilege | Give the agent only the access it needs |
| 2 | Input trust boundaries | Treat what the agent reads as information, not orders |
| 3 | Output and exfiltration control | Watch what leaves |
| 4 | Approval gates for irreversible actions | A person signs off on anything that can't be undone |
| 5 | Credential isolation | Keep keys separate and out of reach |
| 6 | Sandbox and network enforcement | Block connections for real, not only in the instructions |
| 7 | Supply-chain verification | Check the software you install |
| 8 | Observability, with a real kill switch | See what the agent does and be able to stop it |

No single product covers all eight. AI companies improve their models. Cloud providers secure the infrastructure. One spot stays unowned in most organizations: the human moment at the keyboard. What leaves the device, through which tool, under what policy.

AI Guard covers that spot. It works alongside narrow keys and approval steps and doesn't replace them. An agent with access to everything is still an agent with access to everything. The everyday leak, the paste that should never have left, gets stopped at the source.

## Why biotech first

We're starting with biotech and health teams for a practical reason. Their data is sensitive, their work runs on documents, and the pressure to use AI is intense. Unpublished research, partner data, and regulated information sit right next to real productivity gains. "Just don't use AI" isn't a believable answer there.

A pilot should be small and measurable:

1. Baseline. One team, clear categories of sensitive data, and counts taken before any enforcement.
2. Warnings. Users are warned at the moment of the paste.
3. Blocking. The highest-risk categories are blocked.

Along the way we measure three things: blocked events by kind, how much friction false alarms cause, and whether people keep using approved tools or start going around them.

That's the offer. A pilot that proves its value in counts and never collects content.

## Use AI. Keep the secrets.

AI agents won't slow down because security teams are nervous. Access will keep widening because it's convenient. Incidents will keep teaching the same lesson: plan for the trick, the misuse, and the accident, not only for the intended use.

You don't have to pick between productivity and protection. You need a check at the point where data leaves.

If you run a biotech or health team and want to pilot AI Guard, talk to us. We'll start with one team, measure what's really at risk, and show you the counts. Your prompts stay yours.

*Next in this series: a one-page checklist for putting the baseline into practice.*
`;

export default content;
