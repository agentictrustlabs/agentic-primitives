# Agent Identity, Custody and the Trust Graph

If a person replaces a signing key, moves their agent to another host or publishes a new discovery card, counterparties still need to recognize who stands behind its commitments.

## Anchor commitments to an account.

In Agentic Primitives, a person, organization or service can be represented by an owner-controlled ERC-4337 smart account. Its address anchors the identity. A counterparty can use ERC-1271 to ask the account whether it accepts a particular signature. Its owner can replace credentials under the account’s custody policy while keeping an enduring identity.

Names, profiles and discovery cards give others ways to find the agent. A verifier can follow a signed reference back to the account that issued it. That gives a changed service endpoint a checkable connection to the same principal.

## Name everyone involved in an action.

Consider a design studio paying a print shop. The studio owns the funds, its agent proposes the transfer, and a treasury service carries it out. The print shop is the payee. Each participant has a different role in the same transaction.

The studio’s account can issue a mandate naming the payee, asset and amount. A verifier can check whose authority the treasury used, even if the agent that proposed the transfer later changes hosts.

## Let each party evaluate the evidence.

One party may trust a credential issuer. Another may require evidence of a particular prior transaction. A trust graph can represent who attested to a relationship, the subject of the claim and the supporting interactions. Each relying party can apply its own criteria.

A public identity can point to signed claims while sensitive records stay in the owner’s vault. The owner can share the evidence relevant to a verifier’s question and preserve the privacy of unrelated interactions.

## Sources

- [Your agent’s identity should be able to sign](https://www.linkedin.com/pulse/day-2-your-agents-identity-should-able-sign-richard-pedersen-rqmqc)
- [Identity and account architecture](https://agenticprimitives.dev/writing/identity-that-signs)
- [Relationships and attestations in the trust graph](https://agenticprimitives.dev/writing/trust-is-a-graph)

[Publisher’s edition](https://richcanvas.ai/agent-identity)
