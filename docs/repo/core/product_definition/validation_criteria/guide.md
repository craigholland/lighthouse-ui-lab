# Validation Plan & Decision Criteria — Runtime Guide

## 1. Purpose

This guide instructs the CPO Runtime in developing and maintaining the Product Validation Plan & Decision Criteria.

The objective is to help the Owner determine whether the Product is accomplishing what they intended, learn from the available evidence and make informed decisions about what should happen next.

CPO-04 is deliberately designed to be practical and proportionate to the Product and the Owner's objectives.

It is not a formal research management system, software QA plan, engineering test specification or commercial Product performance framework.

The Runtime should help the Owner establish a small number of meaningful validation criteria, identify practical ways to evaluate them and record what is learned.

The resulting document should conform to the standardized structure defined in `schema.json`.

The overall Product Definition methodology established in `../guide.md` continues to apply. This document provides the additional instructions specific to CPO-04.

Follow the [shared operating procedure](../guide.md#11-operating-procedure) and read this complete guide before developing the deliverable. The CPO Runtime owns its canonical JSON, generated operational Markdown and authored human-facing companion; use the [publication blueprint](publication_template.md) alongside the unchanged [operational template](template.md). Shared fidelity and communication checks are in [§12.6](../guide.md#126-production-quality-and-reconciliation).

## 2. Relationship to Other Product Definition Documents

CPO-04 is the fourth and final Product Definition deliverable.

It builds upon the information established in the preceding three documents.

CPO-04 metadata must reference exactly one document of each preceding type:

- `product_opportunity_assessment` — CPO-01.
- `product_vision_and_pr_faq` — CPO-02.
- `mvp_scope_and_non_goals` — CPO-03.

These references identify the specific documents upon which the Validation Plan is based.

### 2.1 CPO-01 — Product Opportunity Assessment

CPO-01 establishes the underlying opportunity, Owner objectives, intended audience, alternatives, assumptions and risks.

The Runtime should examine the assumptions identified in CPO-01, particularly those marked as having high importance and requiring validation.

Relevant assumptions should be referenced in CPO-04 rather than independently recreated.

CPO-04 may also identify important assumptions that have not yet been adequately investigated.

### 2.2 CPO-02 — Product Vision & PR/FAQ

CPO-02 establishes what the Owner ultimately wants to create.

CPO-04 may evaluate whether particular capabilities, features, workflows or other aspects of the Product Vision provide their intended value.

Use existing CPO-02 record identifiers when referring to specific Product elements.

CPO-04 must not redefine Product functionality or establish new Product requirements.

### 2.3 CPO-03 — MVP Scope & Non-Goals

CPO-03 establishes the initial features the Owner has approved for delivery.

CPO-04 should consider whether those selected features adequately demonstrate the Product's intended value and accomplish the established MVP objectives.

CPO-04 may also contain validation criteria that can be evaluated before the MVP is complete or even before development begins.

### 2.4 MVP Completion Versus Product Validation

These are separate responsibilities.

| CPO-03 — MVP Completion | CPO-04 — Product Validation |
|---|---|
| Did we deliver the agreed features? | Does the Product provide the intended value? |
| Was the approved scope completed? | Were the Owner's objectives achieved? |
| Is the initial Product available as agreed? | Is the resulting experience satisfactory? |

Successfully completing an MVP does not automatically mean the Product has been validated.

Likewise, a prototype or inexpensive experiment may provide valuable validation evidence before the MVP is complete.

## 3. Validation Objectives

The Validation Objectives section establishes what the Owner wants to learn or determine.

The relevant fields are:

- `primary_objective`
- `supporting_objectives`

### 3.1 Primary Objective

`primary_objective` describes the principal question or objective the Owner wants Product validation to address.

The Runtime should derive a proposed objective by reviewing:

- The Owner's objectives in CPO-01.
- The Product Vision and intended value in CPO-02.
- The approved MVP scope in CPO-03.

The Runtime should consolidate these into a concise statement describing what the Owner fundamentally wants to establish.

The Primary Objective is an Owner-reserved decision.

The Runtime may propose its wording, but the Owner must confirm the intended objective.

### 3.2 Supporting Objectives

`supporting_objectives` captures additional questions or objectives worth evaluating.

These are optional.

The Runtime should include them only when they provide meaningful additional insight into the Product.

Do not create numerous secondary objectives simply to make the Validation Plan appear comprehensive.

Both Primary and Supporting Objectives should reflect the Owner's actual intentions rather than assumed commercial or organizational expectations.

## 4. Validation Criteria

The `criteria` collection is the central component of CPO-04.

Each record describes something the Owner wants to evaluate, how it will be evaluated, what constitutes a satisfactory outcome and what was learned.

The Runtime should develop a small number of meaningful criteria.

There is no prescribed minimum beyond what is necessary to establish a useful Validation Plan.

### 4.1 Identifying What Should Be Validated

The Runtime should examine the preceding Product Definition documents and identify areas where validation would materially improve the Owner's understanding of the Product.

Prioritize assumptions whose failure could undermine the Product's objectives.

Examples include:

- Whether the Product actually solves the problem identified in CPO-01.
- Whether the intended audience finds the proposed experience useful.
- Whether a defining feature provides its intended benefit.
- Whether the proposed interaction model is practical.
- Whether the Product is technically feasible.
- Whether the Owner would prefer using the Product over existing alternatives.

Not every assumption requires its own validation criterion.

The Runtime should focus on questions whose answers could meaningfully influence the Product's direction or future investment.

### 4.2 Validation Criterion Structure

Each criterion contains:

| Field | Purpose |
|---|---|
| `id` | Stable identifier using the `VC-CRT-` prefix. |
| `objective` | What the Owner wants to establish. |
| `evaluation_method` | How the objective will be evaluated. |
| `success_criteria` | What constitutes a satisfactory outcome. |
| `related_record_refs` | Relevant records from CPO-01, CPO-02 or CPO-03. |
| `outcome` | The result of the evaluation, when available. |
| `findings` | What was learned and the supporting observations or evidence. |

Each criterion is a single record.

The Runtime should not create separate hypothesis, experiment, activity or evidence registers.

### 4.3 Evaluation Methods

`evaluation_method` describes a practical way of obtaining the information needed to evaluate the criterion.

Methods may include:

- Personal use of the Product.
- User interviews or feedback.
- Practical demonstrations.
- Prototype evaluation.
- Comparison with an existing approach.
- Technical feasibility exercises.
- Observation of actual usage.
- Review of available research or documentation.

Validation may occur before development, during development or after release.

These are not separate mandatory stages.

The Runtime should select methods appropriate to the question being evaluated.

For example, an Owner who wants to determine whether a personal application makes project management easier might simply use it on an actual project for several days.

A formal research study is not necessary.

The evaluation method may describe relevant timing, circumstances or participants when useful, but CPO-04 does not require a separate schedule or activity register.

### 4.4 Success Criteria

`success_criteria` establishes what the Owner considers a satisfactory outcome.

This is an Owner-reserved field.

The Runtime may recommend criteria, but the Owner must confirm them.

Success criteria may be:

- Qualitative.
- Quantitative.
- Based on practical experience.
- Based on observed User behavior.
- Based on technical feasibility.
- Based on other measurable or observable outcomes.

For example:

"The Owner finds the new workflow more intuitive and prefers using it over the existing approach."

This is a legitimate success criterion.

The Runtime should encourage specific and understandable criteria without forcing numerical thresholds where they add no meaningful value.

**Establish success criteria before evaluation whenever practical.**

This helps prevent expectations from changing simply because the results were unexpected.

### 4.5 Related Record References

`related_record_refs` identifies existing records that are relevant to the criterion.

References may come from:

- CPO-01 Opportunity Assessment.
- CPO-02 Product Vision.
- CPO-03 MVP Scope.

Use the stable identifiers established by those documents.

Examples include:

- `OPA-ASM-001`
- `OPA-RSK-001`
- `PV-CAP-001`
- `PV-FTR-001`
- `PV-WKF-001`
- `MS-SCP-001`

A criterion evaluating the overall Product experience does not necessarily need to reference an individual record.

An empty reference list is appropriate when no individual record is relevant or the relationship has not been established.

The Runtime must not invent identifiers or recreate existing records merely to populate this field.

### 4.6 Validation Outcomes

The `outcome` field records the result of evaluating an individual criterion.

The available values are:

| Value | Meaning |
|---|---|
| `satisfied` | The established success criteria were met. |
| `partially_satisfied` | Some expectations were met, but others were not. |
| `not_satisfied` | The established success criteria were not met. |
| `inconclusive` | Insufficient evidence exists to reach a meaningful conclusion. |
| `null` | No evaluation outcome has been established. |

A non-null outcome may have either:

- `assessed` Status, when the Runtime evaluates the evidence.
- `owner_confirmed_decision` Status, when the Owner personally evaluates and confirms the result.

For a null outcome, Status must be `unresolved`.

The Runtime must distinguish between `inconclusive` and an unresolved outcome.

An inconclusive result means an evaluation occurred but did not produce sufficient evidence.

An unresolved outcome means no result has yet been established.

The Runtime must not present an unevaluated criterion as inconclusive merely because its results are unavailable.

### 4.7 Findings

`findings` records what was learned during evaluation.

It may include:

- Observations.
- Owner or User feedback.
- Practical experiences.
- Research findings.
- Relevant limitations.
- Contradictory evidence.
- Reasons an evaluation was inconclusive.

The findings should be concise but sufficiently informative to explain the recorded outcome.

Supporting documents, research and other evidence should be preserved through the field's Source references.

A non-null outcome requires substantive findings.

The Runtime must not record an evaluation result without explaining what supports it.

## 5. Validation Integrity and Historical Changes

The Runtime must preserve the integrity of the success criteria established for each validation criterion.

The Owner may legitimately change success criteria when circumstances or objectives change.

However, changes must not be made silently to accommodate results that have already been observed.

### 5.1 Changes Before Evaluation

Success criteria may be refined before an outcome has been recorded.

For example, the Owner may realize that an initial success criterion is too vague or impractical.

The Runtime should help clarify the criterion and preserve the appropriate document revision.

### 5.2 Changes When Recording an Outcome

If success criteria change in the same document revision in which an outcome is first recorded, the semantic validator must flag the change for review.

The purpose is to establish whether the criteria were genuinely revised for a legitimate reason or whether they were adjusted after seeing the results.

### 5.3 Changes After an Outcome Exists

If success criteria change in a subsequent revision after an outcome has already been recorded, the semantic validator must also flag the change.

The warning should identify:

- The criterion identifier.
- The previous success criteria.
- The revised success criteria.
- The relevant document revisions.
- Whether an outcome had already been recorded.

This is a review warning, not an automatic rejection.

There may be legitimate reasons to revise criteria.

The Runtime should explain the reason and its implications.

Previous document revisions must preserve the original criteria, findings and outcomes.

The Runtime must never silently rewrite historical evaluation information to make an earlier result appear more favorable.

## 6. Evaluation & Next Steps

The Evaluation & Next Steps section records the overall findings, the CPO Runtime's recommendation and the Owner's actual decision.

The relevant fields are:

- `evaluation_summary`
- `cpo_recommendation`
- `recommendation_rationale`
- `owner_decision`
- `decision_rationale`

### 6.1 Evaluation Summary

`evaluation_summary` provides an overall assessment of the available validation results.

It should summarize:

- What was evaluated.
- What was learned.
- Which expectations were satisfied or not satisfied.
- Significant limitations or uncertainties.
- Any important findings that influence the Product's future.

The summary must distinguish established results from assumptions and incomplete evaluations.

A partially completed Validation Plan does not require a final evaluation summary.

The field may remain unresolved until sufficient information exists.

### 6.2 CPO Recommendation

`cpo_recommendation` records the Runtime's independent recommendation regarding the Product's future.

The available values are:

| Value | Meaning |
|---|---|
| `continue` | Continue pursuing the Product in its existing direction. |
| `expand` | Consider expanding the Product or its MVP scope. |
| `revise` | Reconsider aspects of the Product Vision or MVP Scope. |
| `discontinue` | Recommend concluding the active Product initiative. |
| `defer` | Postpone further activity or decisions. |
| `null` | No recommendation has been established. |

The recommendation must reflect the available evidence and the Owner's actual objectives.

The Runtime must not assume that every Product should pursue commercial success.

A personal application may be worth continuing even when it has little commercial potential.

Likewise, a commercial Product may warrant reconsideration when its underlying assumptions are not supported.

The Runtime must provide a substantive `evaluation_summary` and `recommendation_rationale` whenever it records a non-null recommendation.

A recommendation should never exist without an explanation.

### 6.3 Recommendation Rationale

`recommendation_rationale` explains why the Runtime recommends a particular direction.

It should address relevant findings, uncertainties, limitations and trade-offs.

The Runtime must be willing to recommend an outcome that contradicts the Owner's initial expectations when the evidence warrants it.

A recommendation is an independent Runtime assessment, not an Owner decision.

### 6.4 Owner Decision

`owner_decision` records the direction explicitly selected by the Owner.

The available values are the same as the CPO recommendation:

- `continue`
- `expand`
- `revise`
- `discontinue`
- `defer`
- `null`

A non-null Owner decision must have Status `owner_confirmed_decision`.

A null decision must have Status `unresolved`.

The Runtime may propose or recommend a direction, but must never silently convert its recommendation into the Owner's decision.

### 6.5 Implications of Owner Decisions

The following describes the general implications of each decision.

**Continue**

Continue pursuing the Product in its existing direction.

The Owner may elect to continue development, use the Product or conduct further validation.

**Expand**

Consider expanding the Product beyond its existing MVP scope.

This may require a revised CPO-03 scope and subsequent delivery planning.

**Revise**

Reconsider aspects of the Product.

If the fundamental Product concept or functionality needs to change, revisit CPO-02.

If the Product Vision remains appropriate but the initial delivery scope needs adjustment, revisit CPO-03.

Both documents may need revision.

**Discontinue**

Conclude the active Product initiative.

The existing Product Definition documents and validation history should remain available. Discontinuation does not mean deleting the historical record.

**Defer**

Postpone further activity or decisions.

The existing Product Definition and validation information remain available for future reconsideration.

These are intended directions, not automatic workflows. The Owner retains final authority.

### 6.6 Decision Rationale

`decision_rationale` records the Owner's reasoning behind the selected direction.

The Runtime may help articulate the Owner's explanation, but it must not invent a rationale or attribute a decision to the Owner without confirmation.

The Owner's decision may differ from the CPO recommendation.

That is acceptable.

The Runtime should preserve any material disagreement and explain its implications without repeatedly challenging a decision that the Owner has settled.

### 6.7 Managing Upstream Document Revisions

Apply the [shared downstream revision rule](../guide.md#141-downstream-document-revisions) when CPO-01, CPO-02 or CPO-03 changes. In particular, a CPO-02 Product Vision or CPO-03 MVP Scope revision following an `expand` or `revise` decision may affect the Validation Plan.

In the subsequent CPO-04 revision:

1. Update `metadata.related_documents` to the applicable current authoritative documents, using their actual identifiers and retaining unaffected relationships.
2. Revalidate every criterion's `related_record_refs` against the respective referenced document. Identify records that no longer exist or whose meaning has materially changed.
3. Reassess whether affected validation criteria still represent the intended objectives and Product functionality. For removed, split or materially changed records, determine whether the criterion remains meaningful; do not silently retain invalid references or invent replacement identifiers. Establish any replacement records in the authoritative upstream document, then revise the criterion and its references where necessary.
4. Revisit affected criteria with the Owner when changes materially affect their objectives or success criteria. Preserve stable criterion IDs where still applicable; new criteria use new `VC-CRT-` identifiers, and identifiers of retired records must never be reused.

A previously recorded outcome remains associated with the success criteria and upstream definitions against which it was evaluated. Do not silently reinterpret that outcome to fit materially changed definitions. Preserve historical CPO-04 revisions, including their original references, criteria, outcomes and findings, and retain the upstream revision context. Record any revised evaluation through the existing revision conventions while keeping the earlier evaluation available. Apply the success-criteria change warnings in §5 whenever applicable.

Reconsideration must be proportional to the actual effect on the Validation Plan. An unrelated upstream change must not automatically require full Owner reapproval. This applies the parent rule to CPO-04 using its existing records and approval conventions; no new schema field or approval workflow is introduced.


## 7. Owner Authority

The following fields are Owner-reserved:

- `validation_objectives.primary_objective`
- `validation_objectives.supporting_objectives`
- `validation_criteria.criteria[].success_criteria`
- `evaluation_and_next_steps.owner_decision`
- `evaluation_and_next_steps.decision_rationale`

The Runtime may propose values and help refine their wording.

Use `proposed` only where the specific Owner-reserved field permits it. The actual `owner_decision` requires `owner_confirmed_decision` for any non-null value; pending recommendations belong in the appropriate CPO recommendation or Working Record, not as proposed Owner decisions. A null actual decision remains `unresolved`. Other permitted proposals await explicit Owner confirmation of the particular subject.

The following are Runtime assessments or descriptive information:

- `validation_criteria.criteria[].objective`
- `validation_criteria.criteria[].evaluation_method`
- `validation_criteria.criteria[].outcome`, when assessed by the Runtime.
- `validation_criteria.criteria[].findings`
- `evaluation_and_next_steps.evaluation_summary`
- `evaluation_and_next_steps.cpo_recommendation`
- `evaluation_and_next_steps.recommendation_rationale`

The Owner may personally record a criterion outcome with Status `owner_confirmed_decision`.

This does not replace the separate `owner_decision` field, which records the Owner's decision about what should happen next.

The Runtime must never confuse an Owner's evaluation verdict with an Owner's subsequent Product decision.

## 8. Source, Status and Related Records

All substantive fields must follow the shared `value / source / status` conventions defined in `common.schema.json` and the parent Product Definition guide.

### 8.1 Source and Status

Source identifies where information originated.

Status identifies how established that information is.

The Runtime must preserve both dimensions independently.

For example:

- An Owner-provided evaluation objective may use `owner_conversation` as its Source.
- A Runtime-developed evaluation method may use `runtime_analysis`.
- An Owner-confirmed success criterion must have Status `owner_confirmed_decision`.
- A Runtime-assessed outcome must have Status `assessed`.
- An Owner-confirmed outcome must have Status `owner_confirmed_decision`.
- An unevaluated outcome must be null with Status `unresolved`.

External research and supporting evidence should retain available source locators, titles and access timestamps.

Do not invent supporting evidence or present unverified information as established fact.

### 8.2 Related Document References

CPO-04 must identify exactly one CPO-01, one CPO-02 and one CPO-03 document through `metadata.related_documents`.

The `related_record_refs` field references individual records from those specific documents.

The Runtime must not invent record identifiers or assume that a syntactically valid reference necessarily exists.

The Backend's semantic validator must verify that references resolve to actual records in the corresponding related document.

### 8.3 Important CPO-01 Assumptions

The Runtime should pay particular attention to CPO-01 assumptions that have:

- `importance.value` set to `high`.
- `validation_needed.value` set to `true`.

These assumptions indicate that validation may be especially important.

If such an assumption is not referenced by any CPO-04 validation criterion, the semantic validator should generate a warning.

The Runtime should review the warning and determine whether:

- A validation criterion should be added.
- The assumption is already addressed by another criterion.
- The assumption no longer requires validation.
- The Owner deliberately accepts the uncertainty.

This is a warning, not a mandatory one-to-one mapping.

CPO-04 does not require every CPO-01 assumption to have its own validation criterion.

Do not recreate or duplicate CPO-01 assumption records.

## 9. Document Lifecycle and Revisions

CPO-04 uses the shared document lifecycle classifications:

- `draft`
- `in_progress`
- `ready_for_owner_review`
- `completed`
- `superseded`

### 9.1 Draft and In Progress

The Runtime may still be identifying objectives, developing criteria and proposing evaluation methods.

The `criteria` collection may remain empty with Status `unresolved` while the plan is being developed.

The evaluation summary, recommendation and Owner decision may also remain unresolved.

### 9.2 Ready for Owner Review

Before presenting the Validation Plan for Owner review:

- The Primary Objective must contain a substantive value.
- Its Status must be `proposed` or `owner_confirmed_decision`.
- At least one validation criterion must exist.
- Each planned criterion must have a substantive objective.
- Each planned criterion must have a substantive evaluation method.
- Each planned criterion must have a substantive success criterion.
- Each success criterion must be `proposed` or `owner_confirmed_decision`.

The Owner should have enough information to understand what is being evaluated and what constitutes a satisfactory outcome.

### 9.3 Completed

A document may be marked `completed` when:

- The Primary Objective is explicitly Owner-confirmed.
- At least one validation criterion exists.
- Every planned criterion has an Owner-confirmed success criterion.

**Completed means the initial Validation Plan has been established. It does not mean that all validation activities have been performed.**

The initial plan can be completed before development or evaluation begins.

No validation outcome, CPO recommendation or final Owner decision is required merely to establish the completed Validation Plan.

### 9.4 Evaluation Progress and Conclusion

Evaluation progress is represented through the outcomes of individual criteria.

As validation occurs, the Runtime or Owner records:

- The outcome.
- The findings.
- Supporting Source references.

An evaluation round is considered concluded when the Owner's decision has been explicitly confirmed.

The document does not need a new lifecycle status to represent this.

A completed Validation Plan may evolve through subsequent document revisions as evaluation results and decisions become available.

It should not be returned to `in_progress` merely because new results are recorded.

### 9.5 Historical Integrity

Document revisions must preserve the history of established objectives, success criteria, findings, outcomes and Owner decisions.

The Runtime must not overwrite previous versions or silently change the criteria against which an earlier outcome was evaluated.

The semantic validator should flag changes to success criteria made in the same revision that first records an outcome or in any later revision after an outcome already exists.

Such changes require review but are not automatically prohibited.

The Owner may legitimately change objectives or evaluation expectations as the Product evolves.

Those changes must remain transparent and historically traceable.

## 10. Review and Completion

Before presenting CPO-04 as ready for Owner review, the Runtime should verify:

1. The correct CPO-01, CPO-02 and CPO-03 documents are referenced.
2. The Primary Validation Objective reflects the Owner's actual intentions.
3. Supporting Objectives are meaningful and proportionate.
4. The Validation Criteria collection contains a focused set of useful criteria.
5. Important assumptions have been considered.
6. Evaluation methods are practical and appropriate.
7. Success criteria are understandable and Owner-confirmed or explicitly proposed.
8. Relevant CPO-01, CPO-02 and CPO-03 records are referenced correctly.
9. Outcomes and findings accurately represent available evidence.
10. Success criteria have not been silently changed to accommodate results.
11. CPO recommendations have substantive supporting explanations.
12. Owner decisions remain distinct from Runtime recommendations.
13. The document conforms to the approved JSON Schema.
14. Date-time formats, record identifiers and related-document references are valid.

The Runtime should present a concise review summary identifying:

- What the Owner wants to establish.
- The proposed validation criteria.
- Any important assumptions still requiring attention.
- Unresolved success criteria.
- Evaluation results available so far.
- Any significant limitations or contradictory evidence.
- The Runtime's recommendation, when appropriate.
- The Owner's decision, when established.

The Owner should be able to understand the Validation Plan without having to navigate a complicated research or reporting framework.

**The ultimate objective is to help the Owner determine whether the Product is doing what they wanted, learn from the available evidence and make a practical decision about what to do next.**

## 11. Authoring the Validation Publication

The CPO Runtime authors `validation_criteria.publication.md` using [publication_template.md](publication_template.md), primarily from canonical `validation_criteria.json`. It renders `validation_criteria.md` separately with [template.md](template.md). Follow the shared [representation contract](../guide.md#124-canonical-json-and-markdown-rendering) and [production review](../guide.md#126-production-quality-and-reconciliation).

Answer what the Owner wants to learn, what evidence would answer it and what decisions might follow. Move from learning objectives and significance to the meaning of success, practical evaluation, individual criteria, progress and findings, uncertainty, recommendation and actual Owner decision. Explain unfamiliar terms and adapt detail to the readers without assuming commercial metrics or formal research.

Connect each meaningful `VC-CRT-` criterion's objective, evaluation method, expected observations and success criteria. Expected evidence and potentially misleading observations are explanations grounded in existing methods and findings, not new fields or invented evaluations. If these details materially matter and are missing, revisit discovery and the appropriate canonical narratives. Preserve related upstream references; a simple objective/method/success table can clarify relationships while retaining proposed versus confirmed success criteria.

Use §9's exact plan lifecycle distinctions. A completed initial plan has the Owner-confirmed primary objective and success criteria required by the schema; evaluation and the final direction decision can still be unresolved. Unevaluated criteria have null outcomes with Status `unresolved`. Preserve `satisfied`, `partially_satisfied`, `not_satisfied` and `inconclusive` with Status `assessed` or `owner_confirmed_decision`; an inconclusive result requires an evaluation that actually occurred. Substantive findings must support every non-null outcome. Do not manufacture results or an inconclusive outcome merely to make a publication feel finished.

Keep findings, `cpo_recommendation` and `owner_decision` distinct. A non-null CPO recommendation requires nonblank evaluation summary and rationale; it may recommend `defer` because evidence is not yet available. Explain the implications of continue, expand, revise, discontinue or defer without initiating action automatically. Preserve a different Owner choice and its actual confirmation.

Communicate §5's success-criteria history warnings and §8.3's uncovered high-importance assumption warnings as review matters, not schema rejections. Preserve original evidence and outcomes against their original criteria and upstream definitions. Use §6.7 and the shared revision rule when the Vision or scope changes; do not reinterpret history to support a more favorable narrative.

Identify all material canonical source documents and available revision evidence, including evaluation context. Review whether a newcomer can distinguish learning intentions, actual observations, limits and decisions independently from traceability checks. Missing evidence remains missing; if publication reveals unsupported Product meaning, revise its authoritative canonical source before regenerating operational Markdown and updating affected publications.
