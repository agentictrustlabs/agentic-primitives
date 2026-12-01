# Agent Skill Example: From Draft to Send

Suppose a project lead asks an assistant to prepare a reply to a supplier. The RichCanvas skills corpus describes draft creation and sending as separate capabilities. That gives the lead a natural point to review the wording before it leaves the mailbox.

## Prepare the draft.

`gmail.draft.create` accepts a recipient, subject and body. For a reply it can also carry the thread identifier. Its authority requirement identifies draft creation and the mailbox holder. The skill returns a receipt with a reference to the draft.

The lead can open the draft, read it and make an editorial decision. At this point there is evidence of a draft. Delivery is still an outstanding step.

## Approve this particular message.

`gmail.message.send` is a separate capability. It can refer to the reviewed draft by identifier. The send skill calls for a fresh owner signature for the message. This puts the consequential decision with the person represented by the sender address.

If the lead only asked for a draft, the workflow can end after the first receipt. If the lead approves sending, the second action produces its own receipt.

## Reconstruct the sequence.

A reviewer can follow the draft reference into the send request, locate the authority for each act and see which step produced each result. If a receipt is missing, the reviewer can identify the gap without inferring delivery from the original instruction.

The same design question applies to other workflows. In a publishing system, preparing an article and making it public have different consequences. Giving them separate capability names lets a domain define the approval each requires.

## Sources

- [Don’t build your app twice](https://www.linkedin.com/pulse/day-18-dont-build-your-app-twice-richard-pedersen-fsygc)
- [Agentic Primitives developer guide](https://agenticprimitives.dev/developers)
- [Public capability and skill model](https://github.com/RichCanvas3/agent-ontology/blob/main/docs/capability.md)

[Publisher’s edition](https://richcanvas.ai/skills-in-practice)
