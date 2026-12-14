# Validation Plan & Decision Criteria

**Governing question:** What do we want to learn, what evidence would answer it, and what decisions might follow?

## Purpose

CPO-04 establishes how the Owner will determine whether the Product is accomplishing what they intended and whether further development is worthwhile. It translates the established Product objectives into a focused set of practical validation criteria, records what is learned and supports informed decisions about what to do next.

The plan should be proportionate to the Product, the Owner's objectives and the resources available. An individual Owner evaluating a personal prototype may need only a handful of meaningful criteria and a few days of practical use. Commercial metrics, formal research methods and numerical thresholds are not mandatory.

## Three Sections

| Section | Purpose |
|---|---|
| Validation Objectives | Establish what the Owner wants to learn or determine. |
| Validation Criteria | Define how each objective will be evaluated, what constitutes a satisfactory outcome and, when available, what was learned. |
| Evaluation & Next Steps | Summarize the findings, record the CPO Runtime's recommendation and preserve the Owner's actual decision. |

## Practical Validation

The CPO Runtime should review the Opportunity Assessment (CPO-01), Product Vision (CPO-02) and MVP Scope (CPO-03), then propose a small set of meaningful validation criteria. Reuse relevant assumptions, hypotheses, features and scope decisions through their existing record identifiers rather than reproducing their definitions.

Prioritize assumptions whose failure would materially undermine the Product's objectives. Consider inexpensive ways to investigate them before significant development investment. Validation may also occur during development or after release, according to the nature of the criterion.

Semantic validation warns when an assumption in the specifically related CPO-01 has `importance.value` of `high` and `validation_needed.value` of `true`, but no criterion references its ID through `related_record_refs`. This prompts review, not rejection or a dedicated criterion for every assumption. The Runtime should consider adding coverage, recognizing coverage through another criterion, revisiting whether validation is still needed, or asking the Owner to accept the uncertainty explicitly. Do not duplicate CPO-01 assumptions.

Each criterion identifies its objective, evaluation method and success criteria. The Owner confirms what constitutes a satisfactory outcome. Qualitative criteria, including the Owner's practical experience, are legitimate when appropriate; quantitative measures can be used when they add value. Establish success criteria before evaluation whenever practical.

Criteria may be revised when changed objectives, impractical criteria, new information or lessons from the evaluation method genuinely warrant it. Compare revisions using the stable `VC-CRT-` identifier. A change made in the same revision that first records an outcome, or after any earlier outcome was recorded, generates a review warning identifying the criterion, previous and current success criteria, relevant revisions and whether an outcome already existed. Changes before any outcome do not automatically trigger this warning. The warning requires explicit review, not automatic rejection; the Runtime must explain the change and its implications.

Use existing document revision and supersession conventions to preserve the criteria and findings that existed at each point. Never silently adjust criteria to make results appear more favorable, or rewrite historical criteria and outcomes.

For example, an Owner building a personal project-management Product might use it on an actual project for several days and determine whether its workflow is more intuitive and useful than their previous approach. This is a valid form of evaluation without a formal study or commercial success targets.

Record the outcome and findings in the same criterion record as evidence becomes available. Preserve supporting observations, research and documents through the shared Source references. Distinguish satisfactory, partially satisfactory, unsatisfactory and inconclusive outcomes; an unevaluated criterion remains null with Status `unresolved`. Non-null outcomes may be Runtime assessments with Status `assessed` or the Owner's own evaluation verdict with Status `owner_confirmed_decision`. An individual criterion outcome is separate from the Owner's subsequent Product direction decision. Be candid about contradictory evidence, limitations and unknowns.

CPO-04 is not a research management system, software QA plan, engineering test specification or new Product definition. It does not require separate hypothesis, activity, evidence or priority registers, formal validation stages or a separate plan-approval workflow.

## MVP Completion Versus Product Validation

CPO-03 establishes whether the agreed initial scope has been delivered according to the selected CPO-02 feature definitions. CPO-04 evaluates whether the Product actually provides the intended value and meets the Owner's objectives.

An MVP can be delivered successfully without satisfying the Product's validation criteria. Conversely, an inexpensive prototype or experiment can provide valuable evidence before the MVP has been delivered. Discovering that an assumption is incorrect is a useful validation outcome, not a failure of the process.

## Evaluation and Owner Authority

The CPO Runtime develops practical evaluation methods, considers the available evidence and recommends a direction: continue, expand, revise, discontinue or defer. A non-null recommendation requires a non-empty, non-whitespace evaluation summary and recommendation rationale. It need not claim a satisfactory outcome: for example, `defer` may be justified because evaluation has not yet occurred. The Owner retains authority over the validation objectives, success criteria and ultimate decision. The Runtime must not treat its recommendation as the Owner's decision.

Document lifecycle status `completed` means the initial Validation Plan is established, with the required Owner-confirmed primary objective and success criteria for every planned criterion. A review-ready plan has a substantive proposed or confirmed primary objective and at least one usable criterion. Plan completion does not mean that validation activities have been performed.

Evaluation progress is represented by individual criterion outcomes, which remain unresolved until evaluation occurs. An evaluation round concludes when `owner_decision` has been explicitly confirmed. The plan may therefore remain `completed` while evaluation is partially or entirely outstanding. Do not return it to `in_progress` merely to add results; record subsequent findings, recommendations and decisions through document revisions while preserving earlier versions.

These are requirements for a meaningful plan, not a separate approval gate or a prerequisite for starting every prototype or inexpensive investigation.

| Owner Decision | Intended Next Step |
|---|---|
| `continue` | Continue pursuing the Product in its existing direction. |
| `expand` | Consider expanding the initial MVP through a revised CPO-03 scope. |
| `revise` | Revisit CPO-02 and/or CPO-03, depending on whether the Product Vision or MVP scope needs to change. |
| `discontinue` | Conclude the active Product initiative while preserving its documentation and historical records. |
| `defer` | Postpone further activity or decisions while retaining the existing validation information. |

These are intended directions, not automatic workflows. The Owner retains final authority. The Runtime must explain its recommendation's implications and must not automatically trigger revisions, expansion or discontinuation.

## Related Documents and Data Contract

CPO-04 metadata identifies exactly one CPO-01, one CPO-02 and one CPO-03 document through `related_documents`. Resolve individual `OPA-`, `PV-` and `MS-SCP-` record references against those specific documents. A criterion evaluating the overall Product need not reference an individual record. Preserve stable `VC-CRT-` criterion identifiers across revisions.

The [JSON Schema](schema.json) defines the canonical machine-readable contract (version `0.2.0`) using the shared [common schema](../common.schema.json) version `1.1.0`. Follow the shared [Product Definition guide](../guide.md) for methodology, Source and Status conventions, document lifecycle, revision handling and validation. The operational Markdown rendering is derived from the canonical JSON rather than maintained as an independent record. The authored companion explains learning and evidence without acquiring Product authority.

## Three Representations and Reading Route

The CPO Runtime produces `validation_criteria.json`, `validation_criteria.md` and `validation_criteria.publication.md` in the designated output workspace:

- **Canonical JSON:** Authoritative Product information, evidence, decisions and references under the existing schema and semantic rules.
- **Operational Markdown:** Faithfully rendered from JSON using [template.md](template.md), preserving structure, IDs, Source, Status and uncertainty; never independently maintained.
- **Human-facing Markdown:** Professionally authored from canonical information using [publication_template.md](publication_template.md). Connect objectives, evaluation methods, success criteria, findings and next-step decisions for the actual readers, distinguishing plan completion from evaluation progress and an Owner-confirmed direction. It does not establish new Product facts or decisions.

Start with the [local Runtime guide](guide.md), [schema](schema.json) and both templates, following the [shared operating procedure](../guide.md#11-operating-procedure), [representation contract](../guide.md#124-canonical-json-and-markdown-rendering) and [production review](../guide.md#126-production-quality-and-reconciliation). Readers of a publication need not be Product Users or beneficiaries. Identify material canonical sources and their available revisions, and keep the three representations synchronized after changes. Optional exports do not replace the Markdown companion.

**The objective is to help the Owner decide whether the Product is doing what they wanted, learn from the evidence and make a practical decision about what to do next.**
