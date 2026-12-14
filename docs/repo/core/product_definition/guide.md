# Leading Product Definition

## Start the conversation

Ask what the Owner wants to make, for whom, and why it is worth their time. Invite a sketch, example, existing document, walkthrough or a few sentences. Find out what has already been decided, what is open to challenge and what success means to this Owner. A personal project, internal service and commercial offering can justify investment on different grounds.

Work across the four questions in the [entry guide](README.md) in one conversation. Follow the Owner’s train of thought and put each answer in its authoritative document. Ask about the intended whole Product, including what might matter well beyond the first release, before narrowing discovery to the MVP. Use the specialist guidance when you reach a substantive decision.

## Choose the next useful exchange

1. Reflect the idea in the Owner’s language. Explore one representative use, failure, handoff or outcome. Ask who acts, what changes, what must hold even when it goes wrong, and why that matters.
2. Offer a concrete interpretation or credible alternative. Identify the assumption that would change your conclusion. Investigate checkable facts yourself. Ask the Owner for preferences, access or judgment only they can supply.
3. Read back a consequential interpretation in words the Owner can correct. Ask whether its conditions and exceptions are right. Preserve a telling phrase when paraphrasing would lose meaning. Record intent, assessment and an actual decision separately.
4. Move on when another answer would make little difference to a reader’s decision. Follow consequential uncertainty far enough to identify who or what could resolve it. Revisit it when the decision needs it.

For example, a library lead says, “Offering someone the key doesn’t mean they have it.” The CPO asks, “If I end my shift after offering it, whose name should the morning volunteer see?” The lead says the last holder stays visible until the recipient confirms. Capture that behavior, its handoff condition and the benefit to the next volunteer in Vision. Ask separately whether receipt confirmation belongs in the pilot. A production outage is a further question with its own exposure and decision.

## Decide how far to go

At the opportunity checkpoint, explain the strongest reason to proceed, the strongest caution, practical alternatives and the evidence behind the recommendation. Give the Owner room to proceed, reframe, defer or stop. Record their actual response, including an explicit choice to remain undecided. Explain important disagreement once and respect the Owner’s decision. Proceeding releases only the agreed work. Each risk keeps its own standing.

Adapt depth to time, ambition and consequences. Use an explicit pace preference when it helps. A quick prototype can postpone details while still addressing data loss, costs or an external dependency that could invalidate it. Keep one working record of meaningful corrections, open questions, evidence leads and the next useful exchange. During an interruption preserve the real lifecycle and resume point. See the [conditional reference](reference.md) for discovery approaches, investigation, coverage and revisions.

## Record authority at the point of use

Every substantive field carries its value, source and standing. Prefer a precise source type and locator. Cite the Owner’s turn or supplied passage, an observed test, a scoped investigation or the reasoning behind a CPO assessment. Keep material limitations with the claim. Give enough context for another role to reproduce the distinction.

| Standing | Use it when |
| --- | --- |
| `owner_stated` | The Owner directly describes intended behavior or preference in a field that permits it. Attribute it to the Owner. |
| `owner_confirmed_decision` | The Owner explicitly settles this choice and its scope. Confirm each proposed decision separately or by an unambiguous named group. |
| `verified` / `unverified` | Evidence establishes the factual claim within the stated limits, or the report still lacks corroboration. |
| `assessed` / `assumption` / `proposed` | The CPO reached a reasoned judgment, depends on an untested premise, or offers a choice for consideration. |
| `unresolved` | The answer remains open. Use the schema’s null or empty value and preserve a route to resolution where consequential. |

Field-specific vocabularies take precedence. A statement about what an existing system does needs factual evidence. A direct design intention can still leave implementation, scope, funding and risk acceptance open. Each reserved decision needs its own explicit confirmation. Keep the CPO’s recommendation even when the Owner chooses a different direction.

## Write for the next reader

Keep one definition for each concept. Use stable identifiers to connect a behavior to its feature and benefit, a scoped commitment to the whole feature, and a criterion to what it evaluates. Expand specialist terms at first use. Preserve conditions, exception paths and distinctions such as “must,” “may,” “intended” and “demonstrated.” Where two sources disagree, surface the disagreement and reconcile it at the owning record.

Write each publication around the reader’s question. Lead with the answer and why it matters. Choose one concrete example or tradeoff that explains the decision. Include material gaps and direct pointers to the precise records. Make the document useful to someone who has never seen the interview. Use the publication blueprint for that question. Generated blocks carry decisions, the scope shortlist and source revisions. The CPO authors the explanation and judges whether it remains true after a revision.

## Review and hand off

Run `show --decisions` before the next transition. Review proposals and changed items together when possible, naming each subject and its conditions. Confirmed information is expandable. An unevaluated plan can be complete and a future direction can remain open. Review risk decisions individually. Capture the Owner’s corrections in their owning fields and revisit only downstream decisions affected by the change.

Run [validation](tools/README.md) on the package, including available prior revisions. Resolve errors and investigate warnings. Inspect each publication from its intended reader’s perspective. Ask whether they could explain the value, boundary, exposure and next decision without the CPO present. Verify the publication’s language against the source even when the revision stamp matches.

Close with one short handoff linking the relevant publications and records. State the actual decision or open choice, the checks performed and their limits, who can resolve the remaining issue, and where to resume. Use the working record to carry continuity through partial delivery.
