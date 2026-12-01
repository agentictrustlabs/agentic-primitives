# Delegated Authority and Agent Mandates

An assistant preparing a reply in a shared inbox needs access to that inbox and permission to create a draft. Sending the reply has a different consequence for the person whose name appears on it.

## Write down the scope of the grant.

A useful mandate identifies the author, the delegate, the permitted operation and the resource it applies to. Caveats narrow the grant further, for example to a period of time or a specific request. Together these details make “manage my mail” precise enough to evaluate.

For a draft, the resource is the holder’s mailbox and the action is draft creation. A request to use someone else’s mailbox needs its own authority.

## Check the request when it arrives.

The enforcement point evaluates the request against current authority. It can check the requested action and holder, the applicable caveats and any required approval. An earlier signed record can help explain a past decision. A new request needs a current decision.

In the skills example, the send operation requires the owner’s signature for that message. Approval to prepare the draft ends at the draft.

## Make a grant findable and revocable.

The grant-audit skill describes a view of recorded grants, including the holder, scope, identifying digest and revocation status. A person can use it to find the grant they intend to withdraw.

The revocation skill identifies that grant for withdrawal. Subsequent checks can consider its revoked status while the earlier records remain available to explain actions taken while it was active.

## Sources

- [Send Alice 10 dollars — confirmation is a signature](https://www.linkedin.com/pulse/day-9-send-alice-10-dollars-confirmation-signature-richard-pedersen-xmjyc)
- [Public delegation model](https://github.com/RichCanvas3/agent-ontology/blob/main/docs/delegation.md)
- [Agentic Primitives architecture](https://agenticprimitives.dev/architecture)

[Publisher’s edition](https://richcanvas.ai/delegated-authority)
