# MVP Scope & Non-Goals

> **Document Purpose:** Establish the Owner-approved selection of foundational features from the Product Vision that will constitute the initial Minimum Viable Product (MVP).
>
> **Document Type:** `mvp_scope_and_non_goals`
>
> **Canonical Data Source:** The corresponding JSON document validated against `schema.json`. This Markdown document is generated from that canonical data.

---

## Document Metadata

<!-- Field: metadata -->

| Field | Value |
|---|---|
| Document ID | <!-- Field: metadata.document_id --> `[Unique document identifier]` |
| Document Type | <!-- Field: metadata.document_type --> `mvp_scope_and_non_goals` |
| Schema Version | <!-- Field: metadata.schema_version --> `0.2.0` |
| Lifecycle Status | <!-- Field: metadata.lifecycle_status --> `[draft / in_progress / ready_for_owner_review / completed / superseded]` |
| Organization Reference | <!-- Field: metadata.organization_ref --> `[Organization identifier]` |
| Product Reference | <!-- Field: metadata.product_ref --> `[Product identifier, or null if not yet registered]` |
| Created At | <!-- Field: metadata.created_at --> `[ISO 8601 timestamp]` |
| Updated At | <!-- Field: metadata.updated_at --> `[ISO 8601 timestamp]` |
| Supersedes | <!-- Field: metadata.supersedes --> `[Previous document IDs, if applicable]` |
| Superseded By | <!-- Field: metadata.superseded_by --> `[Replacement document ID, or null]` |
| Related Documents | <!-- Field: metadata.related_documents --> See the related-document references below. |

### Related Documents

<!-- Field: metadata.related_documents -->

| Document Type | Document ID |
|---|---|
| <!-- Field: metadata.related_documents[].document_type --> `product_opportunity_assessment` | <!-- Field: metadata.related_documents[].document_id --> `[CPO-01 document identifier]` |
| <!-- Field: metadata.related_documents[].document_type --> `product_vision_and_pr_faq` | <!-- Field: metadata.related_documents[].document_id --> `[CPO-02 document identifier]` |

---

## 1. MVP Identity & Context

<!-- Field: mvp_identity_and_context -->

### 1.1 MVP Name

<!-- Field: mvp_identity_and_context.mvp_name -->

[Established or proposed name or designation for the MVP.]

**Status:** `[proposed / owner_confirmed_decision / unresolved]`

**Sources:** `[Source references]`

### 1.2 Release Intent

<!-- Field: mvp_identity_and_context.release_intent -->

Select one:

- `prototype`
- `internal_pilot`
- `limited_release`
- `public_release`
- `other`

**Selected Value:** `[Value or null]`

**Status:** `[proposed / owner_confirmed_decision / unresolved]`

**Sources:** `[Source references]`

---

## 2. MVP Objectives

<!-- Field: mvp_objectives -->

### 2.1 Primary Objective

<!-- Field: mvp_objectives.primary_objective -->

[Describe the principal objective the Owner intends to accomplish with the MVP.]

**Status:** `[proposed / owner_confirmed_decision / unresolved]`

**Sources:** `[Source references]`

### 2.2 Supporting Objectives

<!-- Field: mvp_objectives.supporting_objectives -->

- [Supporting objective]
- [Supporting objective]

**Status:** `[proposed / owner_confirmed_decision / unresolved]`

**Sources:** `[Source references]`

### 2.3 Vision Alignment

<!-- Field: mvp_objectives.vision_alignment -->

[Explain how the proposed MVP advances and represents the broader Product Vision established in CPO-02.]

**Status:** `[Status]`

**Sources:** `[Source references]`

---

## 3. MVP Scope Selection

<!-- Field: mvp_scope_selection -->

This section identifies the foundational CPO-02 features selected for consideration in the initial MVP.

Only shortlisted features receive individual scope decisions.

Every feature reference must resolve to an existing feature in the specifically related CPO-02 document.

### 3.1 Foundational Feature Shortlist

<!-- Field: mvp_scope_selection.scope_decisions -->

Repeat the following structure for each shortlisted feature.

#### Scope Decision: [Feature Name]

**Scope Decision ID**

<!-- Field: mvp_scope_selection.scope_decisions[].id -->

`MS-SCP-001`

**Source Feature Reference**

<!-- Field: mvp_scope_selection.scope_decisions[].source_feature_ref -->

`PV-FTR-001` — [Feature name resolved from CPO-02.]

**Disposition**

<!-- Field: mvp_scope_selection.scope_decisions[].disposition -->

Select one:

- `included`
- `deferred`
- `excluded_from_mvp`
- `null` — No decision established.

**Selected Value:** `[Value or null]`

**Status:** `[proposed / owner_confirmed_decision / unresolved]`

**Sources:** `[Source references]`

**Rationale**

<!-- Field: mvp_scope_selection.scope_decisions[].rationale -->

[Explain why this feature was selected, deferred or excluded from the MVP.]

**Status:** `[Status]`

**Sources:** `[Source references]`

---

### 3.2 Scope Decision Summary

The following table is a human-readable summary generated from the scope decision records above. It is not a separate source of information.

| Feature ID | Feature Name | Disposition |
|---|---|---|
| `PV-FTR-001` | [Feature name] | [Disposition] |
| `PV-FTR-002` | [Feature name] | [Disposition] |
| `PV-FTR-003` | [Feature name] | [Disposition] |

**Important:** CPO-02 features not appearing in this shortlist are outside the current MVP scope by default. Their omission does not constitute an explicit decision to defer or permanently exclude them from the broader Product Vision.

---

## 4. Scope Rationale & Coherence

<!-- Field: scope_rationale_and_coherence -->

### 4.1 Scope Summary

<!-- Field: scope_rationale_and_coherence.scope_summary -->

[Provide a concise description of the proposed MVP and the functionality it encompasses.]

**Status:** `[Status]`

**Sources:** `[Source references]`

### 4.2 Minimum Coherent Experience

<!-- Field: scope_rationale_and_coherence.minimum_coherent_experience -->

[Explain how the selected foundational features collectively demonstrate the Product's identity, intended value and defining experience.]

Consider:

- Whether the selected features work together meaningfully.
- Whether they accomplish the primary MVP objective.
- Whether they provide a recognizable representation of the intended Product.
- Whether the intended audience can experience its fundamental value.
- Whether important dependencies have been considered.

**Status:** `[Status]`

**Sources:** `[Source references]`

### 4.3 Scope Rationale

<!-- Field: scope_rationale_and_coherence.scope_rationale -->

[Explain why these particular features were selected for the initial release and why the resulting selection represents a reasonable MVP.]

**Status:** `[Status]`

**Sources:** `[Source references]`

### 4.4 Scope Tradeoffs

<!-- Field: scope_rationale_and_coherence.scope_tradeoffs -->

- [Significant compromise resulting from the selected scope.]
- [Significant compromise resulting from the selected scope.]

**Status:** `[Status]`

**Sources:** `[Source references]`

---

## 5. MVP Completion Criteria

<!-- Field: mvp_completion_criteria -->

### 5.1 Completion Definition

<!-- Field: mvp_completion_criteria.completion_definition -->

[Describe what constitutes delivery of the approved MVP scope.]

The governing expectation is that every included feature must be delivered according to its established definition in CPO-02.

This section must not introduce new Product functionality, redefine existing features or duplicate detailed functional acceptance criteria.

**Status:** `[Status]`

**Sources:** `[Source references]`

### 5.2 Completion Conditions

<!-- Field: mvp_completion_criteria.completion_conditions -->

- [Agreed delivery-level completion condition.]
- [Agreed delivery-level completion condition.]

These conditions must not introduce new Product definitions or technical implementation specifications.

**Status:** `[Status]`

**Sources:** `[Source references]`

---

## 6. Scope Review & Owner Approval

<!-- Field: scope_review_and_owner_approval -->

### 6.1 CPO Scope Recommendation

<!-- Field: scope_review_and_owner_approval.scope_recommendation -->

[Provide the CPO Runtime's assessment of the proposed MVP scope.

Explain whether the selected features form a sufficiently focused and coherent initial Product, whether they demonstrate the intended value, and whether any significant concerns remain.]

**Status:** `[Status]`

**Sources:** `[Source references]`

### 6.2 Owner Scope Decision

<!-- Field: scope_review_and_owner_approval.scope_decision -->

Select one:

- `approved`
- `approved_with_conditions`
- `revise_and_resubmit`
- `deferred`
- `null` — No decision established.

**Selected Value:** `[Value or null]`

**Status:** `[proposed / owner_confirmed_decision / unresolved]`

**Sources:** `[Source references]`

### 6.3 Decision Rationale

<!-- Field: scope_review_and_owner_approval.decision_rationale -->

[Record the Owner's reasoning behind the scope decision, including any material considerations or disagreements.]

**Status:** `[proposed / owner_confirmed_decision / unresolved]`

**Sources:** `[Source references]`

### 6.4 Approval Conditions

<!-- Field: scope_review_and_owner_approval.approval_conditions -->

Include this section when the Owner selects `approved_with_conditions`.

- [Explicit approval condition.]
- [Explicit approval condition.]

Conditions must refer to established scope or delivery matters and must not introduce new Product functionality.

**Status:** `[proposed / owner_confirmed_decision / unresolved]`

**Sources:** `[Source references]`

---

## Document Completion Summary

**MVP Name:** `[MVP name]`

**Release Intent:** `[Prototype / Internal Pilot / Limited Release / Public Release / Other]`

**Primary Objective:** `[Brief summary]`

**Related Product Vision:** `[CPO-02 document identifier]`

**Shortlisted Features:** `[Number of shortlisted features]`

**Included Features:** `[Number of included features]`

**Deferred Features:** `[Number of deferred features]`

**Explicitly Excluded Features:** `[Number of excluded features]`

**Unresolved Scope Decisions:** `[Number of unresolved decisions]`

**CPO Recommendation:** `[Recommendation summary]`

**Owner Decision:** `[Approved / Approved with Conditions / Revise and Resubmit / Deferred / Unresolved]`

**Document Lifecycle Status:** `[draft / in_progress / ready_for_owner_review / completed / superseded]`

---

## Supporting References

[Optional consolidated index of supporting documents and evidence referenced throughout this MVP Scope.]

