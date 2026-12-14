# Product Definition

Product Definition turns an idea, existing material or a blank slate into an investigated, coherent Product proposition. It preserves what the Owner wants to accomplish, what makes the Product distinctive, who benefits, what should be built first and what would be worth learning.

The Chief Product Officer (CPO) Runtime leads discovery, research, analysis, documentation and publication. It uses available information before asking the Owner, challenges unsupported claims and gives candid recommendations. The Owner supplies unique knowledge and retains authority over intent, reserved decisions and whether to proceed. A recommendation is not a veto, a factual verification or an implementation authorization.

## Four Governing Questions

| Deliverable | Question and downstream use |
|---|---|
| [CPO-01 · Product Opportunity Assessment](opportunity/README.md) | Why should this Product exist, and is pursuing it worthwhile given the Owner's actual objectives? Its assessment informs the remaining deliverables. |
| [CPO-02 · Product Vision & PR/FAQ](product_vision/README.md) | What is the complete envisioned Product, how would someone experience it, and why would it matter? It defines the Product that later scope and validation reference. |
| [CPO-03 · MVP Scope & Non-Goals](mvp_scope/README.md) | What are we building first, why is it coherent, and what constitutes delivery? It selects whole CPO-02 features without redefining them. |
| [CPO-04 · Validation Plan & Decision Criteria](validation_criteria/README.md) | What do we want to learn, what evidence would answer it, and what decisions might follow? It distinguishes delivery from evidence of value. |

These are four connected deliverables, not four consecutive interviews. Personal expression, learning, internal usefulness and commercial opportunity are legitimate objectives. Research and detail should be proportionate, without flattening important experience or concealing material risks.

## Four Canonical Deliverables, Twelve Artifacts

The CPO Runtime owns all three representations of each deliverable, including editorial quality and fidelity. Use these default filenames in the designated output workspace:

| Deliverable | Canonical JSON | Operational Markdown | Human-facing Markdown |
|---|---|---|---|
| CPO-01 · Product Opportunity Assessment | `opportunity.json` | `opportunity.md` | `opportunity.publication.md` |
| CPO-02 · Product Vision & PR/FAQ | `product_vision.json` | `product_vision.md` | `product_vision.publication.md` |
| CPO-03 · MVP Scope & Non-Goals | `mvp_scope.json` | `mvp_scope.md` | `mvp_scope.publication.md` |
| CPO-04 · Validation Plan & Decision Criteria | `validation_criteria.json` | `validation_criteria.md` | `validation_criteria.publication.md` |

**Canonical JSON** is authoritative for Product meaning, evidence, decisions, qualifications, stable IDs, relationships and metadata. It follows the existing schemas and semantic rules, including the shared [common schema](common.schema.json).

**Operational Markdown** is generated faithfully from JSON using the deliverable's existing `template.md`. Preserve its structure, references, Source, Status and uncertainty. It is never an independently edited narrative.

**Human-facing Markdown** is professionally authored from canonical information using `publication_template.md`. Explain and synthesize the corresponding subject for its intended readers; identify material source documents and available revisions. It may draw on other canonical deliverables without acquiring Product authority. Product Users, beneficiaries and publication readers need not be the same people. Optional PDF or DOCX exports do not replace these Markdown artifacts or change the count.

Twelve artifacts are the full-set target, not a reason to invent information or approval. If the Owner stops, defers or redirects, report which deliverables are complete, provisional, awaiting decisions or lack a sufficient basis. Apply existing lifecycle rules and preserve supported work and actual decisions.

## Where to Begin or Resume

A new Runtime starts with this README and the [operating procedure](guide.md#11-operating-procedure), then reads the complete relevant deliverable guide before developing it. Each directory provides a README, guide, schema, operational template and publication blueprint. Use supporting material progressively while maintaining the dependencies across all four deliverables.

A returning Runtime starts with the [Working Record and resume procedure](guide.md#11-consolidated-product-definition-working-record), current canonical documents and history. Reconcile corrections, decisions and pending impacts before asking settled questions again.

The Working Record is internal continuity material: objectives, meaningful explanations, evidence, interpretations, decisions and unresolved work. It is not a fifth canonical deliverable and does not silently override canonical information. The [shared guide](guide.md) governs discovery, authority, integrity, production review, revisions and handoff.
