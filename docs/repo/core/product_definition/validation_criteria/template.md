# Validation Plan & Decision Criteria

> **Document Purpose:** Establish how the Owner will evaluate whether the Product is accomplishing its intended objectives, record what is learned and support informed decisions about what happens next.
>
> **Document Type:** `validation_plan_and_decision_criteria`
>
> **Canonical Data Source:** The corresponding JSON document validated against `schema.json`. This Markdown document is generated from that canonical data.

---

## Document Metadata

| Field | Value |
|---|---|
| Document ID | <!-- Field: metadata.document_id --> `[Unique document identifier]` |
| Document Type | <!-- Field: metadata.document_type --> `validation_plan_and_decision_criteria` |
| Schema Version | <!-- Field: metadata.schema_version --> `0.2.0` |
| Lifecycle Status | <!-- Field: metadata.lifecycle_status --> `[draft / in_progress / ready_for_owner_review / completed / superseded]` |
| Organization Reference | <!-- Field: metadata.organization_ref --> `[Organization identifier]` |
| Product Reference | <!-- Field: metadata.product_ref --> `[Product identifier, or null if not yet registered]` |
| Created At | <!-- Field: metadata.created_at --> `[ISO 8601 timestamp]` |
| Updated At | <!-- Field: metadata.updated_at --> `[ISO 8601 timestamp]` |
| Supersedes | <!-- Field: metadata.supersedes --> `[Previous document IDs, if applicable]` |
| Superseded By | <!-- Field: metadata.superseded_by --> `[Replacement document ID, or null]` |

### Related Documents

<!-- Field: metadata.related_documents -->

| Document Type | Document ID |
|---|---|
| <!-- Field: metadata.related_documents[].document_type --> `product_opportunity_assessment` | <!-- Field: metadata.related_documents[].document_id --> `[CPO-01 document identifier]` |
| <!-- Field: metadata.related_documents[].document_type --> `product_vision_and_pr_faq` | <!-- Field: metadata.related_documents[].document_id --> `[CPO-02 document identifier]` |
| <!-- Field: metadata.related_documents[].document_type --> `mvp_scope_and_non_goals` | <!-- Field: metadata.related_documents[].document_id --> `[CPO-03 document identifier]` |

---

## 1. Validation Objectives

### 1.1 Primary Objective

<!-- Field: validation_objectives.primary_objective -->

[Describe the principal objective the Owner wants to establish through Product validation.]

This objective should reflect the Owner's intentions and be informed by the preceding Product Definition documents.

**Status:** `[proposed / owner_confirmed_decision / unresolved]`

**Sources:** `[Source references]`

### 1.2 Supporting Objectives

<!-- Field: validation_objectives.supporting_objectives -->

- [Additional validation objective]
- [Additional validation objective]

These are optional and should only be included when they provide meaningful additional insight.

**Status:** `[proposed / owner_confirmed_decision / unresolved]`

**Sources:** `[Source references]`

---

## 2. Validation Criteria

<!-- Field: validation_criteria.criteria -->

This section contains the individual criteria through which the Product will be evaluated.

Each criterion identifies what the Owner wants to establish, how it will be evaluated and what constitutes a satisfactory outcome.

Repeat the following structure for each validation criterion.

### Validation Criterion: [Criterion ID] — [Objective]

#### 2.1 Criterion Identity

**Record ID**

<!-- Field: validation_criteria.criteria[].id -->

`VC-CRT-001`

#### 2.2 Objective

<!-- Field: validation_criteria.criteria[].objective -->

[Describe the specific question or objective this criterion is intended to evaluate.]

**Status:** `[Status]`

**Sources:** `[Source references]`

#### 2.3 Evaluation Method

<!-- Field: validation_criteria.criteria[].evaluation_method -->

[Describe how the objective will be evaluated.

Include relevant circumstances, timing, participants or activities where useful.]

**Status:** `[Status]`

**Sources:** `[Source references]`

#### 2.4 Success Criteria

<!-- Field: validation_criteria.criteria[].success_criteria -->

[Describe what the Owner considers a satisfactory outcome.

This may be qualitative, quantitative or based on practical experience.]

**Status:** `[proposed / owner_confirmed_decision / unresolved]`

**Sources:** `[Source references]`

#### 2.5 Related Record References

<!-- Field: validation_criteria.criteria[].related_record_refs -->

Reference relevant records from the preceding Product Definition documents where applicable.

Examples:

- `OPA-ASM-001`
- `OPA-RSK-001`
- `PV-CAP-001`
- `PV-FTR-001`
- `PV-WKF-001`
- `MS-SCP-001`

**Status:** `[Status]`

**Sources:** `[Source references]`

An empty list is appropriate when no individual record is relevant.

#### 2.6 Outcome

<!-- Field: validation_criteria.criteria[].outcome -->

Select one:

- `satisfied`
- `partially_satisfied`
- `not_satisfied`
- `inconclusive`
- `null` — No evaluation outcome established.

**Selected Value:** `[Value or null]`

**Status:** `[assessed / owner_confirmed_decision / unresolved]`

**Sources:** `[Source references]`

A non-null outcome must be supported by substantive findings.

#### 2.7 Findings

<!-- Field: validation_criteria.criteria[].findings -->

[Record what was learned during evaluation.

Include relevant observations, feedback, evidence, limitations or reasons for an inconclusive result.]

**Status:** `[Status]`

**Sources:** `[Supporting documents, research, observations or other evidence references]`

---

## 3. Evaluation & Next Steps

### 3.1 Evaluation Summary

<!-- Field: evaluation_and_next_steps.evaluation_summary -->

[Summarize the overall validation results and what has been learned.

Distinguish established findings from unresolved questions, assumptions and inconclusive results.]

**Status:** `[Status]`

**Sources:** `[Source references]`

### 3.2 CPO Recommendation

<!-- Field: evaluation_and_next_steps.cpo_recommendation -->

Select one:

- `continue`
- `expand`
- `revise`
- `discontinue`
- `defer`
- `null` — No recommendation established.

**Selected Value:** `[Value or null]`

**Status:** `[assessed / unresolved]`

**Sources:** `[Source references]`

The recommendation represents the CPO Runtime's independent assessment, not the Owner's decision.

A non-null recommendation must be accompanied by a substantive Evaluation Summary and Recommendation Rationale.

### 3.3 Recommendation Rationale

<!-- Field: evaluation_and_next_steps.recommendation_rationale -->

[Explain why the CPO Runtime recommends this direction.

Address relevant findings, supporting evidence, limitations, uncertainties and important trade-offs.]

**Status:** `[Status]`

**Sources:** `[Source references]`

### 3.4 Owner Decision

<!-- Field: evaluation_and_next_steps.owner_decision -->

Select one:

- `continue`
- `expand`
- `revise`
- `discontinue`
- `defer`
- `null` — No decision established.

**Selected Value:** `[Value or null]`

**Status:** `[owner_confirmed_decision / unresolved]`

**Sources:** `[Source references]`

The Owner's decision may differ from the CPO recommendation.

Only an explicitly confirmed Owner decision should be recorded as non-null.

### 3.5 Decision Rationale

<!-- Field: evaluation_and_next_steps.decision_rationale -->

[Record the Owner's reasoning behind the selected direction, including relevant considerations or disagreements with the CPO recommendation.]

**Status:** `[proposed / owner_confirmed_decision / unresolved]`

**Sources:** `[Source references]`

---

## Document Completion

The Validation Plan may be completed before any evaluation activities have occurred.

The following distinctions should be preserved:

- **Plan Completed:** The Owner has confirmed the Primary Objective and the success criteria for the planned validation criteria.
- **Evaluation Progress:** Recorded through the individual criterion outcomes and findings.
- **Evaluation Round Concluded:** The Owner has explicitly confirmed a decision concerning what should happen next.

The document may continue to evolve through subsequent revisions as additional evaluation results and decisions become available.

