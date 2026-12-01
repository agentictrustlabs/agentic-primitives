# The Ontology-Driven Agent Harness

Suppose a design studio asks its agent to pay a print shop 40 USDC as a deposit on some posters. Follow that request from the studio’s words to the mandate its owner signs and the evidence the treasury returns.

## Establish what the words refer to.

The harness checks the playbook’s content digest and selects the payment capability. It must resolve “the print shop” to a payee and the studio’s treasury to a funding account. The amount and asset come from the request.

If the studio has two print suppliers and the request could refer to either, the planner needs clarification. Choosing the wrong supplier would change the terms presented for approval.

## Put the proposal in front of the right owner.

The proposed transfer names a funding account, a payee and an amount of 40 USDC. If no current mandate covers those terms, the harness pauses and presents them to the studio’s owner for approval.

When the run resumes, the verifier checks the grant against the transfer the treasury is about to submit. A changed payee or a revoked mandate stops execution.

## Reconcile the effect before retrying it.

Suppose the connection drops after the treasury submits the deposit. The assistant has no response, and the owner still sees a pending request. Before trying again, the executor checks the record for that specific transfer.

If the treasury already committed the payment, the executor can return the recorded result. That check prevents a lost response from turning one deposit into two.

## Answer at the level the evidence supports.

A step receipt can identify the selected capability, the versioned playbook, the mandate and the arguments bound to the operation. The harness distinguishes an attempted action, an accepted request, a committed effect and an independently confirmed outcome.

The user-facing answer can now say exactly what happened. Another party can inspect the provenance later, even if the conversation or original runtime is gone.

## Sources

- [A Great Agent Harness requires an Agentic Primitives Substrate](https://www.linkedin.com/pulse/great-agent-harness-requires-agentic-primitives-richard-pedersen-b6f6c)
- [Planning, mandates, execution and receipts in Agentic Primitives](https://agenticprimitives.dev/writing/planner-mandate-executor-receipt)
- [Receipts that travel with the agent](https://www.linkedin.com/pulse/day-19-receipts-travel-agent-richard-pedersen-ju8yc)

[Publisher’s edition](https://richcanvas.ai/agent-harness)
