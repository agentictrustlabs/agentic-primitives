# The Agentic Trust Ontology Model

A person, the treasury they control and the software acting for them are three different participants. A payment system needs to agree on those distinctions from the first question through the final receipt.

## Follow the relationship to the right account.

An early resolver constructed a treasury name from its owner’s name. In the documented example it guessed `alice.treasury`. The account it needed was `alice2.treasury`. A plausible string had pointed the planner at the wrong counterparty.

The repair was to follow the recorded relationship between the owner and the treasury. That relationship answers which account is involved. To move funds, the executor must also verify a live mandate covering the proposed payment.

## Carry the same term through the whole stack.

A domain ontology gives each important concept a stable identifier. In the Agentic Trust vocabulary, a versioned `at:Skill` realizes an `at:Capability`. A new skill version can still refer to the same capability. A signed discovery card can advertise a capability by that identifier. The playbook can admit it, the planner can select a skill that realizes it, and the receipt can identify the operation that ran.

Agentic Trust supplies shared concepts for authors, delegates, capabilities, plans and evidence. A domain extends them with the relationships it needs. A study coach, for example, can have a grant to read one player’s seat and recommend a move. Debiting a treasury is a different capability and calls for its own authority.

## Separate the owner and the actor.

The author is the source of delegated authority. The delegate acts on the author’s behalf. Keeping separate identities for the two lets a record name both the person who authorized the work and the agent that carried it out.

The same agent can act for different people. A delegation situation puts one relationship in context, including the participants, the permitted action and any conditions that apply.

## Give the ability a stable name.

A capability names an operation, such as creating a draft. A skill is a versioned artifact that describes how to carry it out. Publishing a revised skill can change the instructions while keeping the capability recognizable to callers.

A domain can extend this model with its own records and controlled terms. The shared vocabulary lets a developer ask which skill realizes a capability across domains, without having to interpret a different field for each one.

## Link the intended step to the run.

A coordination plan describes the work and its steps. An execution trace records a particular run. If a plan calls for review before release, a reviewer can look for the review activity, its input and its result. A missing review stays an open question.

Agentic Trust draws on P-Plan for planned steps and PROV-O for activities and entities. The model connects those records to domain concepts such as an email draft, an approval or a receipt.

## Sources

- [How an Ontology Becomes an Agentic Rail](https://www.linkedin.com/pulse/how-ontology-becomes-agentic-rail-richard-pedersen-7fujc)
- [The documented treasury lookup and ontology bindings](https://agenticprimitives.dev/writing/one-description-of-the-world)
- [Game Night study and treasury roles](https://agenticprimitives.dev/examples/game-night)
- [Agentic Primitives ontology architecture](https://agenticprimitives.dev/ontology)
- [RichCanvas upper ontology principles](https://richcanvas3.com/ontology-principles)

[Publisher’s edition](https://richcanvas.ai/ontology)
