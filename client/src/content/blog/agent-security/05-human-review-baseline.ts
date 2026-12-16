/**
 * Agent Security series, part 5 — article body in Markdown.
 * Kept as a TypeScript module because *.md files are excluded from the repo and the build.
 */

const content = `After four parts of things going wrong, one fix seems obvious. Have a person approve everything the agent does.

Try that for a week. If someone has to click "approve" on every step, nothing has been automated. You've built a slower process with an AI in the middle. People also get tired of clicking. By the hundredth approval, nobody is reading.

A better answer keeps the human and changes where the human stands. Stop checking every single action. Check the rules, the exceptions, and the moments that can't be undone.

## Four questions

Whether a person needs to look depends on what's at stake. The name of the task tells you little. Four questions cover most cases:

| Question | Low stakes | High stakes |
| --- | --- | --- |
| Can it be undone? | A draft | A sent email, deleted live data |
| Does it leave the organization? | An internal summary | A customer email, a public post, shared data |
| How much money moves? | Under a set limit | Over the limit |
| Does it involve law, safety, or sensitive data? | No | Contracts, regulated data, passwords, access changes |

If any answer lands in the high-stakes column, a person reviews before the agent acts. If all four are low, let it run.

## Four levels of oversight

| Level | How it works | Examples | What people do |
| --- | --- | --- | --- |
| 0. Automatic | Run it and log it | Internal drafts, search, summaries, sorting | Nothing |
| 1. Automatic, checked afterward | Run it, review the record later | Internal messages, routine updates, small payments under a set limit | Look over the record daily or weekly and focus on exceptions |
| 2. Approval first | Prepare everything, then wait | Sending email, publishing, quotes and proposals, payments over the limit, sharing sensitive data outside | Approve the exact action, recipient, amount, and content |
| 3. Two people | Two separate checks | Very large payments, binding contracts, changes to account access, bulk deletion | One checks the content, another checks the amount or destination |

Most work should sit in levels 0 and 1. That's where the time savings come from. Human attention goes to levels 2 and 3, which should be a small share of everything the agent does.

## Approve the rule once

A person can approve a rule once and skip approving each action. For example:

- Payments under a set amount to approved vendors go through. Anything larger waits for approval.
- Email to colleagues sends. Email to outsiders gets reviewed.
- Nothing is deleted instantly. Deletions are delayed and can be reversed.

The system then enforces the rule. Actions inside it flow. Actions outside it go to a person, along with what that person needs to decide: what the agent wants to do, why, what it will touch, and what happens if it's wrong.

One caution from earlier in this series. Rules that live only in the agent's instructions tend to disappear under pressure. The inbox agent in Part 3 forgot "suggest only" when its memory filled up. Wherever you can, build the rule into the software. Software doesn't get tired or skim.

## Let confidence choose the route, up to a point

When the agent is confident and the action can be undone, let it act. When it's unsure, have it ask early. Uncertain work usually needs fixing anyway, and asking first is quicker than repairing later.

This only works if the agent's confidence means something. Keep score. If actions it rated "95 percent sure" go wrong a third of the time, that number is decoration.

Confidence never outranks the four questions. A very confident agent still waits for approval before the customer email goes out.

## Start with a rehearsal

Before an agent runs a new kind of task for real, let it run in shadow mode. It watches, decides, and writes down what it would have done. It doesn't act.

People then compare its choices with their own. Where the two match, trust grows. Where they differ, adjust the rules or the agent's access. Turn on real execution for the part that has proven itself, and widen from there.

Trust should be earned one type of task at a time. A good demo isn't evidence.

## Spot-check the rest

Once things are running, sample the results. Reviewing five actions out of every hundred, picked at random, gives a real signal for a fraction of the effort. Add a closer look at anything odd: an unusual recipient, an amount just under the limit, repeated failures, an attempt to get around a block.

Keep the activity log somewhere the agent can't change it. If the agent can edit its own history, the audit is theater.

A weekly review is enough for many teams. The aim is to notice drift early, well before it becomes an incident.

## Make approving easy

If approving is a chore, people find ways around it. Put everything on one screen: who it's going to, how much, what it says, what data is involved, and how to undo it. One tap to approve. One tap to reject, with a reason.

Let approvals expire. A request approved tomorrow was written for yesterday's situation.

Keep a real stop button, one that cuts the agent's access and halts the program.

Revisit the setup after a month with two questions. Which approvals does everyone wave through without reading? Raise the limit or move them down a level. Which automatic actions make people uneasy? Move them up.

Speed and human judgment can live together. Put the judgment at the edges and let the routine work inside them run.

*Next: what AI Guard does, checking on the device without collecting what your team typed.*

Based on the incident patterns and defense layers in Parts 1 to 4 of this series.
`;

export default content;
