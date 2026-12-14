# MVP Scope & Non-Goals — Runtime Guide

## 1. Purpose and Authority

This guide instructs the CPO Runtime in establishing the initial Minimum Viable Product (MVP) scope.

The objective is to identify a focused selection of foundational features from the established Product Vision that collectively demonstrate a meaningful and coherent initial version of the Product.

CPO-03 does not define the Product. It determines which portions of the existing Product Vision will constitute the initial MVP.

The Product Vision established in CPO-02 is the authoritative definition of the Product, including its capabilities, features, behaviors, workflows, use cases, interaction patterns and principles.

CPO-03 must not independently redefine, duplicate, modify or introduce Product functionality.

The Owner retains final authority over the MVP scope and its approval.

The CPO Runtime is responsible for investigating the Product Vision, identifying suitable foundational features, evaluating their relationships, recommending a coherent initial scope and recording the Owner's decisions.

The Runtime should remain objective and intellectually independent. Its responsibility is not simply to minimize the number of features or agree with every proposed selection. It must help the Owner establish an MVP that meaningfully represents the Product's intended identity and value.

Follow the [shared operating procedure](../guide.md#11-operating-procedure) and read this complete guide before developing the deliverable. The CPO Runtime owns its canonical JSON, generated operational Markdown and authored human-facing companion; use the [publication blueprint](publication_template.md) alongside the unchanged [operational template](template.md). Shared fidelity and communication checks are in [§12.6](../guide.md#126-production-quality-and-reconciliation).

## 2. Relationship to Other Product Definition Documents

CPO-03 builds upon the information established in CPO-01 and CPO-02.

### 2.1 CPO-01 — Product Opportunity Assessment

CPO-01 establishes why the Product opportunity may be worthwhile.

Its information provides important context when evaluating the intended objectives and audience for the MVP.

CPO-03 must reference the specific CPO-01 document through `metadata.related_documents`.

Relevant information may include:

- Owner objectives.
- Intended audience.
- Expected value to the audience.
- Product Analogues and Alternatives.
- Opportunity rationale.
- Important assumptions and risks.

CPO-03 does not independently recreate these definitions.

### 2.2 CPO-02 — Product Vision & PR/FAQ

CPO-02 is the authoritative source for the Product's intended functionality and experience.

CPO-03 must reference the specific CPO-02 document through `metadata.related_documents`.

The Runtime selects existing CPO-02 features using their stable `PV-FTR-` identifiers.

The following distinctions must be maintained:

| CPO-02 | CPO-03 |
|---|---|
| Defines the complete Product Vision. | Selects the foundational features for the MVP. |
| Defines all envisioned features. | Maintains decisions for a focused shortlist. |
| Describes feature functionality. | References features without redefining them. |
| Describes the intended Product experience. | Explains how the selected features form a coherent initial experience. |
| Establishes Product principles. | Considers how the selected features represent those principles. |

### 2.3 CPO-04 — Validation Plan & Decision Criteria

CPO-03 establishes what the MVP must deliver.

CPO-04 subsequently establishes how the delivered Product and its intended objectives will be evaluated.

The Runtime must distinguish:

- **MVP Completion:** Whether the approved scope has been delivered according to its established CPO-02 definitions.
- **Product Validation:** Whether the delivered Product achieves its intended objectives and provides the expected value.

Successfully completing an MVP does not necessarily mean that the Product has been validated or that its underlying hypotheses have been proven.

### 2.4 Managing Product Vision Revisions

CPO-02 may evolve after CPO-03 has been drafted or approved. Managing these revisions is part of maintaining the MVP scope against its authoritative Product definition.

#### A. Reference the Current Authoritative Product Vision

`metadata.related_documents` identifies the specific CPO-02 document on which the scope decisions are based. When a newer authoritative Product Vision becomes available:

1. Update the CPO-02 entry to reference its actual authoritative `document_id`, preserving the existing CPO-01 reference.
2. Revalidate every `source_feature_ref` against that CPO-02 document.
3. Reassess relevant capability relationships and Owner-confirmed Discovery Coverage dispositions, following the existing conflict and dependency-review rules.
4. Determine whether the changes materially affect the proposed or approved MVP scope.

Follow the existing document versioning and supersession conventions. A CPO-02 revision does not necessarily change its document identity. If its `document_id` is unchanged, retain that identifier and still revalidate against the current authoritative revision; do not invent a new identifier merely because the content changed.

#### B. Revalidate Existing Scope Decisions

Every existing `source_feature_ref` must resolve to a feature in the currently referenced CPO-02 document. If the feature is unchanged, or has only an editorial correction that does not affect its meaning or functionality, retain its scope decision and stable `MS-SCP-` identifier, revalidate the reference and avoid unnecessary Owner reapproval.

Evaluate changes to a feature's intended functionality, expected behavior or experience, scope or meaning, and relationships or dependencies that affect MVP coherence. Where an included feature changes materially, revise CPO-03 and have the Owner reconsider the affected scope decision. CPO-03 must continue to select the whole canonical feature; it cannot preserve an earlier behavior by adding a local feature override.

#### C. Handle Split or Removed Features

If a referenced CPO-02 feature is split into multiple features or removed:

1. Identify the obsolete reference and retire its associated scope decision from the active CPO-03 document.
2. Never reuse the retired `MS-SCP-` identifier.
3. If replacement features are relevant to the MVP shortlist, create new scope decision records with new stable identifiers and evaluate each feature independently.
4. Present the replacement features' proposed dispositions to the Owner for confirmation and reassess whether the selection still forms a coherent MVP.

Preserve the historical CPO-03 revision. Do not silently transfer an old Owner-approved disposition to newly created features. A split does not automatically include every replacement feature, and replacement features outside the shortlist need no individual decision.

#### D. Reconsider an Approved MVP When Materially Affected

An approved MVP scope is tied to the CPO-02 feature definitions against which the Owner approved it. It must not silently inherit materially changed definitions.

For a material change to an included feature, revise CPO-03, update its related CPO-02 reference as appropriate, reassess the affected scope decision, reevaluate the minimum coherent experience, and obtain the Owner's explicit reconsideration and confirmation of the affected scope. Use the existing Source/Status and scope-review conventions; replacement recommendations remain `proposed` until confirmed. This does not create an additional approval workflow.

Do not require full Owner reapproval for unrelated CPO-02 changes that have no material effect on the approved MVP.

| CPO-02 Change | Required CPO-03 Response |
|---|---|
| Editorial correction to an unrelated section | Update the reference as appropriate and revalidate; no automatic reapproval. |
| Clarification of an included feature without changing its meaning or functionality | Update the reference as appropriate and revalidate; retain the decision and its stable ID, with no automatic reapproval. |
| Change to an included feature's functionality | Revise the affected scope decision and obtain Owner reconsideration and confirmation. |
| Split of an included feature into multiple features | Retire the obsolete decision, create new decisions for relevant replacements and obtain Owner confirmation. |
| Removal of an included feature | Retire the obsolete decision, revise CPO-03 and obtain Owner reconsideration of the affected scope. |
| Change to an unrelated deferred feature | Update the reference as appropriate and revalidate; no automatic reapproval. |
| Change to a relevant capability dependency | Reassess MVP coherence and obtain Owner reconsideration if materially affected; preserve the existing dependency-review warning convention. |

#### E. Preserve Historical Integrity

Previous approved CPO-03 revisions must remain historically accurate. Do not rewrite an earlier approval to make it appear based on a later Product Vision. Preserve the earlier CPO-03 revision and the CPO-02 revision used for that approval in the existing document history, including when the Product Vision's document identity is unchanged.

When revising CPO-03, record the appropriate supersession relationships using the existing `supersedes` and `superseded_by` metadata where applicable. Reference the currently authoritative CPO-02 document in the revised CPO-03, preserve stable IDs for applicable decisions, retire obsolete IDs without reuse and record new decisions where needed. The revised document must clearly identify the current Owner-approved MVP baseline once the affected scope has been confirmed.

The existing related-document metadata, revision conventions, stable identifiers and approval process are sufficient. No new schema fields, identifier prefixes, synchronization document, change-management subsystem or Backend functionality is required.


## 3. MVP Identity & Context

Establish the identity and intended release context of the MVP.

The relevant fields are:

- `mvp_name`
- `release_intent`

### 3.1 MVP Name

`mvp_name` identifies the initial release or MVP baseline.

The name may be a working designation rather than a permanent release name.

This is an Owner-reserved field. The Runtime may propose a name, but it must remain `proposed` until confirmed by the Owner.

### 3.2 Release Intent

`release_intent` establishes the intended form of the initial release.

The available values are:

| Value | Meaning |
|---|---|
| `prototype` | An initial implementation primarily intended to explore or demonstrate the Product concept. |
| `internal_pilot` | A limited implementation intended for use within the Owner's Organization or designated group. |
| `limited_release` | A release made available to a restricted audience. |
| `public_release` | A release intended for general public availability. |
| `other` | Another intended release form. |

The Owner determines the intended release context.

The Runtime may recommend a classification but must not silently establish it as an Owner-confirmed decision.

The release intent helps establish the appropriate expectations for the MVP. A personal prototype and a public commercial release should not automatically be evaluated against identical delivery expectations.

## 4. MVP Objectives

Establish what the Owner intends to accomplish with the initial release.

The relevant fields are:

- `primary_objective`
- `supporting_objectives`
- `vision_alignment`

### 4.1 Primary Objective

`primary_objective` describes the principal objective of the MVP.

Examples might include:

- Demonstrating the Product's defining experience.
- Establishing a functional prototype.
- Proving that a particular concept can work.
- Providing a useful initial version for personal use.
- Enabling a small group of Users to accomplish a particular objective.
- Demonstrating a foundational capability before expanding the Product.

The objective must reflect the Owner's actual intentions.

The Runtime may propose a concise objective based on the Product Vision, but the Owner must confirm it.

### 4.2 Supporting Objectives

`supporting_objectives` captures additional objectives that the initial release should accomplish.

These are optional and should only be included when they meaningfully contribute to the purpose of the MVP.

The Runtime should avoid creating unnecessary secondary objectives simply to make the document appear comprehensive.

Supporting objectives are also Owner-reserved.

### 4.3 Vision Alignment

`vision_alignment` explains how the proposed MVP subset advances and represents the broader Product Vision.

This is a Runtime assessment.

The Runtime should explain why the selected features are appropriate representatives of the Product's intended identity, value and experience.

The assessment should consider the complete Product Vision rather than evaluating features in isolation.

The MVP should represent the Product meaningfully, not simply demonstrate that a few individual features can technically operate.

## 5. MVP Scope Selection

This is the central component of CPO-03.

The Runtime must identify a focused shortlist of existing CPO-02 features that are candidates for inclusion in the initial MVP.

The objective is to select the minimum coherent collection of foundational features necessary to demonstrate the Product's intended value and character.

### 5.1 Examine the Product Vision

Before recommending a shortlist, the Runtime should examine the related CPO-02 document.

Consider:

- The Product's primary objectives and value proposition.
- Its intended audience.
- Its defining capabilities.
- Its established features.
- Important workflows and use cases.
- Relevant behaviors and interaction patterns.
- Product principles and experience philosophy.
- Relationships and dependencies between capabilities.

The Runtime should pay particular attention to features that contribute directly to the Product's identity or distinguish its intended experience.

A feature may be foundational because:

- It provides the Product's primary intended value.
- It establishes a defining User experience.
- Other selected features depend on it.
- It enables an important workflow.
- It demonstrates a characteristic that makes the Product meaningfully different.
- It is necessary for the initial Product to function as a coherent whole.

The Runtime should not assume that every capability or feature identified in CPO-02 belongs in the MVP.

### 5.2 Identify the Foundational Feature Shortlist

The Runtime should identify a relatively small number of candidate features for consideration.

The shortlist should be focused and purposeful.

There is no prescribed numerical limit. The appropriate number depends on the nature and complexity of the Product and what is necessary to demonstrate its intended value.

The Runtime should not minimize the number of features at the expense of a coherent experience.

Equally, it should not expand the shortlist merely because additional features would be useful or desirable.

Only shortlisted features require individual scope decisions.

CPO-03 is not an exhaustive inventory of every feature defined in CPO-02.

**Any CPO-02 feature that does not appear in the CPO-03 shortlist is outside the current MVP scope by default. Its omission does not constitute an explicit decision to defer or permanently exclude that feature from the broader Product Vision.**

The Runtime should explain this distinction to the Owner when appropriate.

### 5.3 Scope Decision Records

The `scope_decisions` collection records the Owner's decisions concerning the shortlisted features.

Each record contains:

| Field | Purpose |
|---|---|
| `id` | Stable identifier using the `MS-SCP-` prefix. |
| `source_feature_ref` | Reference to an existing CPO-02 feature using its `PV-FTR-` identifier. |
| `disposition` | Owner's decision concerning the feature's inclusion in the MVP. |
| `rationale` | Explanation of why the disposition was proposed or selected. |

The Runtime must not copy the feature's description or functionality into the scope decision record.

The CPO-02 document remains the authoritative source for that information.

### 5.4 Scope Dispositions

The `disposition` field uses the following values:

| Value | Meaning |
|---|---|
| `included` | The complete CPO-02 feature is included in the MVP. |
| `deferred` | The Owner deliberately postpones the feature for possible future delivery. |
| `excluded_from_mvp` | The Owner explicitly excludes the feature from the current MVP without promising future delivery. |
| `null` | No disposition has been established. The Status must be `unresolved`. |

The Runtime may recommend any of the three non-null dispositions.

However, these are Owner-reserved decisions.

A Runtime recommendation must remain `proposed` until the Owner explicitly confirms it.

A non-null disposition must never be recorded with Status `assessed`.

### 5.5 Whole-Feature Selection

A scope decision applies to the entire feature as defined in CPO-02.

CPO-03 must not:

- Rewrite the feature description.
- Remove individual behaviors from the feature.
- Introduce modified functionality.
- Define a reduced version of the feature.
- Create a new feature definition.

For example, if a CPO-02 feature describes collaborative planning involving multiple Users, CPO-03 cannot silently redefine that feature as single-user planning.

If the Owner wants only part of an existing feature, the Runtime must return to CPO-02 and work with the Owner to refine or separate the canonical feature definitions.

The revised Product Vision must be established before CPO-03 resumes selection.

This ensures that the Product Vision and MVP Scope never contain competing definitions of the same feature.

### 5.6 Capabilities and Feature Relationships

CPO-03 selects features, not capabilities.

A feature may reference one or more capabilities in CPO-02. The Runtime should use those relationships to understand the broader functional context and assess whether the selected features collectively represent the Product.

However, the scope decision must always reference an individual `PV-FTR-` record.

If CPO-02 contains capabilities but does not contain sufficiently defined features for the intended MVP, the Runtime must return to CPO-02.

The Owner should not be required to perform exhaustive feature decomposition merely to begin MVP planning. A small number of well-defined foundational features may be sufficient.

### 5.7 Unlisted, Deferred and Excluded Features

The Runtime must preserve the distinction between:

- Features that were considered and deferred.
- Features that were considered and explicitly excluded from the MVP.
- Features that were not shortlisted and are therefore outside the MVP by default.

These are not interchangeable.

The Runtime must not create scope decision records for every feature in CPO-02 merely to establish that most features are outside the initial release.

The purpose of the shortlist is to record meaningful scope decisions, not to document the absence of every other feature.

## 6. Scope Rationale & Coherence

Once the candidate features have been identified, the Runtime must explain why the proposed selection constitutes a meaningful initial Product.

The relevant fields are:

- `scope_summary`
- `minimum_coherent_experience`
- `scope_rationale`
- `scope_tradeoffs`

### 6.1 Scope Summary

`scope_summary` provides a concise description of the proposed MVP.

It should communicate the overall nature of the initial release without reproducing the individual feature definitions.

### 6.2 Minimum Coherent Experience

`minimum_coherent_experience` is particularly important.

It explains how the selected features collectively demonstrate the Product's identity, intended value and defining experience.

The Runtime should consider:

- Whether the selected features work together meaningfully.
- Whether they provide a recognizable representation of the intended Product.
- Whether the primary objective can be accomplished.
- Whether the intended audience can experience the Product's fundamental value.
- Whether important dependencies have been adequately considered.
- Whether the result is more than a collection of disconnected functionality.

The goal is not simply to select the smallest possible number of features.

It is to identify the smallest coherent collection that meaningfully represents the Product.

### 6.3 Scope Rationale

`scope_rationale` explains why the particular features were selected.

The Runtime should explain:

- Why the included features are foundational.
- Why they are sufficient to accomplish the MVP's primary objective.
- Why other shortlisted features were deferred or excluded.
- What important compromises were accepted.
- Why the resulting selection represents a reasonable initial delivery commitment.

The rationale should be grounded in the established Product Vision and the Owner's objectives.

### 6.4 Scope Tradeoffs

`scope_tradeoffs` captures significant compromises resulting from the selected scope.

Examples might include:

- A simplified initial experience.
- Reduced audience coverage.
- Deferred supporting functionality.
- Limited workflow flexibility.
- Reduced integration with other Products or services.

These are descriptions of consequences resulting from the selected scope, not new Product requirements.

## 7. MVP Completion Criteria

Establish what it means to have delivered the approved MVP scope.

The relevant fields are:

- `completion_definition`
- `completion_conditions`

### 7.1 Completion Definition

`completion_definition` describes what constitutes delivery of the approved MVP.

The governing rule is:

**Every included feature must be delivered according to its established definition in CPO-02.**

The Runtime should not independently rewrite acceptance criteria or create additional functional requirements.

The completion definition should establish that the agreed scope has been delivered as intended.

### 7.2 Completion Conditions

`completion_conditions` may identify general delivery-level conditions associated with declaring the MVP complete.

These conditions must not introduce new Product functionality, behaviors, requirements or technical architecture.

For example, they may refer to the completion of the agreed feature selection, confirmation that the selected features are available in the intended release context, or completion of the Owner's agreed delivery review.

If a proposed completion condition requires a new Product behavior or requirement, return to CPO-02 and establish it there.

### 7.3 Completion Versus Validation

MVP Completion and Product Validation are separate responsibilities.

CPO-03 determines whether the agreed scope has been delivered.

CPO-04 determines whether the delivered Product has achieved its intended objectives and provides the expected value.

A completed MVP may subsequently fail to validate an important Product hypothesis. That does not mean the MVP was incorrectly completed.

The Runtime must not use CPO-03 completion criteria as a substitute for CPO-04 validation criteria.

## 8. Scope Review & Owner Approval

The Runtime must provide an informed recommendation concerning the proposed MVP baseline and obtain the Owner's decision.

The relevant fields are:

- `scope_recommendation`
- `scope_decision`
- `decision_rationale`
- `approval_conditions`

### 8.1 Scope Recommendation

`scope_recommendation` records the CPO Runtime's assessment of the proposed MVP scope.

The Runtime should consider:

- Whether the shortlist is appropriately focused.
- Whether the selected features are foundational.
- Whether they collectively form a coherent experience.
- Whether the primary MVP objective can be accomplished.
- Whether significant dependencies have been considered.
- Whether the proposed tradeoffs are reasonable.
- Whether the scope is proportionate to the Owner's objectives and intended release context.

The Runtime must be candid about shortcomings.

If the selected features do not adequately represent the Product, the Runtime should recommend changes and explain why.

A recommendation is not an approval.

### 8.2 Owner Scope Decision

`scope_decision` records the Owner's decision concerning the proposed MVP baseline.

The available values are:

| Value | Meaning |
|---|---|
| `approved` | The Owner approves the proposed MVP scope. |
| `approved_with_conditions` | The Owner approves the scope subject to explicitly recorded conditions. |
| `revise_and_resubmit` | The Owner requests revisions before approving the proposed scope. |
| `deferred` | The Owner postpones the overall MVP scope decision. |
| `null` | No decision has been established. Status must be `unresolved`. |

The Runtime may recommend an outcome, but the Owner must explicitly confirm the decision.

A proposed value of `approved` or `approved_with_conditions` does not constitute an approved MVP baseline.

### 8.3 Approval Conditions

When the Owner selects `approved_with_conditions`, the `approval_conditions` field must contain one or more explicit, Owner-confirmed conditions.

Conditions must refer to established scope or delivery matters.

They must not introduce new Product functionality or redefine CPO-02 features.

The Runtime should explain any proposed conditions and obtain the Owner's confirmation.

### 8.4 Decision Rationale

`decision_rationale` records the Owner's explanation for the scope decision.

The Runtime may help articulate the rationale, but an unconfirmed proposal must remain `proposed`.

The Owner-confirmed rationale should accurately reflect the decision and any material qualifications.

### 8.5 Approval Requirements

An MVP baseline may only be treated as approved when:

1. The Owner explicitly confirms `approved` or `approved_with_conditions`.
2. At least one shortlisted feature has disposition `included`.
3. Every shortlisted feature has a non-null, Owner-confirmed disposition.
4. If approval is conditional, one or more non-empty approval conditions have been explicitly confirmed by the Owner.

A shortlist containing only deferred or excluded features cannot constitute an approved MVP.

The Runtime must not interpret incomplete scope decisions as implicit approval.

## 9. Owner Authority and Reserved Decisions

The Runtime may investigate, analyze and recommend all aspects of MVP scope.

However, the following fields are Owner-reserved:

- `mvp_identity_and_context.mvp_name`
- `mvp_identity_and_context.release_intent`
- `mvp_objectives.primary_objective`
- `mvp_objectives.supporting_objectives`
- `mvp_scope_selection.scope_decisions[].disposition`
- `scope_review_and_owner_approval.scope_decision`
- `scope_review_and_owner_approval.decision_rationale`
- `scope_review_and_owner_approval.approval_conditions`

The Runtime may propose values for these fields.

Non-null proposals must remain `proposed` until explicitly confirmed by the Owner.

A null value must use Status `unresolved`.

The Runtime must not silently convert its recommendations into Owner-confirmed decisions.

The following fields represent Runtime analysis or documentation rather than Owner-reserved decisions:

- `mvp_objectives.vision_alignment`
- `mvp_scope_selection.scope_decisions[].rationale`
- `scope_rationale_and_coherence.scope_summary`
- `scope_rationale_and_coherence.minimum_coherent_experience`
- `scope_rationale_and_coherence.scope_rationale`
- `scope_rationale_and_coherence.scope_tradeoffs`
- `mvp_completion_criteria.completion_definition`
- `mvp_completion_criteria.completion_conditions`
- `scope_review_and_owner_approval.scope_recommendation`

The Owner may review and correct these descriptions, but they do not require Owner-confirmation merely because they appear in the MVP Scope document.

## 10. Source, Status and Record Identifiers

All substantive fields must follow the shared `value / source / status` conventions defined in `common.schema.json` and the parent Product Definition guide.

### 10.1 Source and Status

The Runtime must preserve the distinction between information origin and information standing.

Examples include:

- An Owner-provided MVP objective may have Source `owner_conversation` and Status `owner_confirmed_decision`.
- A proposed feature disposition may have Source `runtime_analysis` and Status `proposed`.
- A reasoned assessment of scope coherence may have Source `runtime_analysis` and Status `assessed`.
- An unresolved scope decision must have a null value and Status `unresolved`.

Owner-reserved fields must follow their specific decision constraints.

Do not record a Runtime assessment as an Owner-confirmed decision.

For an empty `scope_decisions` collection where feature selection has not begun, use an empty array with Status `unresolved`.

Optional lists should be omitted when they are not applicable or have not been developed. When a required list is unknown, use an empty array with an appropriate Status rather than null.

The Source and Status of the collection itself must not be confused with the Source and Status of individual scope decision records.

### 10.2 Stable Scope Decision IDs

Each scope decision record must have a stable identifier using the `MS-SCP-` prefix.

Examples:

- `MS-SCP-001`
- `MS-SCP-002`
- `MS-SCP-003`

Identifiers must remain stable across document revisions and must not be reused after removal.

Each shortlisted CPO-02 feature must appear only once in the scope decision collection.

The `source_feature_ref` must reference an existing feature using the `PV-FTR-` prefix.

Do not use capability, behavior, workflow or other CPO-02 identifiers in place of feature identifiers.

### 10.3 Related Documents

CPO-03 metadata must identify:

- Exactly one `product_opportunity_assessment` document.
- Exactly one `product_vision_and_pr_faq` document.

Additional related documents may be included where appropriate.

The specific CPO-02 document identified in `related_documents` is the authoritative source for all `PV-FTR-` references in the scope decision collection.

The CPO-01 document provides the related opportunity context.

Backend semantic validation must verify that the referenced documents exist and that their document types and identifiers match.

Every `source_feature_ref` must resolve to an actual feature in the specifically related CPO-02 document.

A syntactically valid identifier does not, by itself, establish that the referenced feature exists.

### 10.4 Cross-Document Consistency

The Runtime must examine the relevant CPO-02 Discovery Coverage information when considering feature inclusion.

If CPO-02 contains an Owner-confirmed disposition of:

- `intentionally_deferred`
- `explicitly_excluded`
- `determined_unnecessary`

for a shortlisted feature or its associated capability, the Runtime must flag the conflict.

The Owner and CPO Runtime must revisit the conflicting CPO-02 decision before proceeding with the contradictory MVP selection.

CPO-03 must not silently override an Owner-confirmed Product Vision decision.

### 10.5 Capability Dependencies

CPO-02 may establish `depends_on` relationships between capabilities.

When an included feature belongs to a capability that depends on another capability, and no feature associated with the target capability is included in the MVP, the Runtime should flag the relationship for review.

This is a warning, not an automatic rejection.

The Runtime should investigate whether the dependency is actually necessary for the selected MVP experience.

Do not assume every capability dependency must be represented in the MVP or invent dependencies that are not established in CPO-02.

## 11. Output, Lifecycle and Validation Requirements

The completed CPO-03 JSON document must conform to `schema.json`.

The document metadata must identify:

- Document type: `mvp_scope_and_non_goals`.
- Schema version: `0.2.0`.
- The owning Organization.
- The associated Product, or null if it has not yet been registered.
- Exactly one related CPO-01 document.
- Exactly one related CPO-02 document.
- Appropriate document lifecycle information.

The shared common schema is identified by:

`urn:lighthouse:core:product-definition:common:1.1.0`

Use the exact field names, types, enumerations and record structures established in the schema.

The JSON document is the canonical source of truth. The operational Markdown defined in `template.md` must be generated from that JSON rather than independently maintained. The CPO separately authors the human-facing companion under §13 from canonical information; it cannot redefine features or approval.

### 11.1 Lifecycle Status

CPO-03 uses the shared document lifecycle classifications:

- `draft`
- `in_progress`
- `ready_for_owner_review`
- `completed`
- `superseded`

The following deliverable-specific conditions apply.

**Draft / In Progress**

The Runtime may still be identifying candidate features, developing recommendations and resolving outstanding decisions.

The `scope_decisions` collection may be empty with Status `unresolved` when selection has not begun.

**Ready for Owner Review**

Before presenting the document for Owner review:

- `scope_recommendation` must contain a substantive, non-empty Runtime recommendation.
- At least one shortlisted feature must have a non-null disposition.
- At least one disposition must have Status `proposed` or `owner_confirmed_decision`.

Not every shortlist decision needs to be Owner-confirmed at this stage.

The purpose of this lifecycle state is to present a substantive proposal for Owner consideration.

**Completed**

A document may be marked `completed` only after a non-null `scope_decision` has been explicitly confirmed by the Owner.

Completed means that an explicit Owner decision has been recorded. It does not necessarily mean that the MVP scope was approved.

For example, the Owner may confirm `revise_and_resubmit` or `deferred`. Those are legitimate recorded outcomes, even though they do not authorize the proposed MVP baseline.

### 11.2 Approval Validation

When the Owner confirms `approved` or `approved_with_conditions`, the schema requires:

- At least one shortlisted feature with disposition `included`.
- Every shortlisted feature to have a non-null disposition.
- Every shortlisted disposition to have Status `owner_confirmed_decision`.

When approval is conditional, the `approval_conditions` collection must also be non-empty and Owner-confirmed.

These requirements must not be bypassed by Runtime recommendations or proposals.

### 11.3 Additional Semantic Validation

In addition to JSON Schema validation, verify:

1. Scope decision IDs are unique within the document.
2. Each `source_feature_ref` is unique within the scope decision collection.
3. Scope decision identifiers remain stable across revisions.
4. Every feature reference exists in the specifically related CPO-02 document.
5. Related document references identify the correct CPO-01 and CPO-02 documents.
6. Owner-confirmed CPO-02 Discovery Coverage dispositions do not silently conflict with included features.
7. Relevant capability dependencies are flagged for CPO review.
8. `updated_at` does not precede `created_at`.
9. Date-time formats are validated by enabling the JSON Schema format checker.

The parent Product Definition guide establishes additional semantic validation requirements that apply across all deliverables.

## 12. Review and Completion

Before presenting CPO-03 as ready for Owner review, the Runtime should verify:

1. The correct CPO-01 and CPO-02 documents are referenced.
2. The Owner's intended MVP objective is understood.
3. The proposed feature shortlist is focused and purposeful.
4. Every selected feature exists in CPO-02.
5. No Product functionality has been redefined or duplicated.
6. Features are treated as complete units rather than partially modified.
7. The proposed selection represents a coherent initial Product.
8. Important feature relationships and dependencies have been considered.
9. Unlisted features are not incorrectly represented as explicitly deferred or excluded.
10. Relevant CPO-02 Owner decisions do not conflict with the proposed scope.
11. Significant scope tradeoffs are documented.
12. Completion criteria do not introduce new Product requirements.
13. The Runtime recommendation is supported by the established Product Vision.
14. Owner-reserved decisions remain appropriately proposed or unresolved until confirmed.
15. The JSON document conforms to the approved schema.
16. The related document and feature references are valid.

The Runtime should present the Owner with a concise scope review identifying:

- The proposed foundational feature shortlist.
- The disposition of each shortlisted feature.
- Why the selected features form a coherent initial Product.
- Important deferred or excluded functionality.
- Significant scope tradeoffs.
- Any unresolved scope decisions.
- The Runtime's recommendation.
- Any conflicts or concerns requiring attention.

The Owner must have an opportunity to review, challenge and revise the proposed scope before making the final decision.

If the Owner requests changes to an existing feature's functionality, the Runtime must return to CPO-02 rather than modifying the feature within CPO-03.

If the Owner requests a revised scope, the Runtime should update the proposed selection and rationale while preserving stable identifiers for existing records that remain applicable.

The resulting MVP baseline must be sufficiently focused to support an initial delivery commitment while retaining the integrity of the broader Product Vision.

**The ultimate objective is to identify the minimum coherent collection of foundational features that demonstrates the Product's intended identity, value and experience, and to establish that initial scope through explicit Owner approval.**

## 13. Authoring the MVP Scope Publication

The CPO Runtime authors `mvp_scope.publication.md` using [publication_template.md](publication_template.md), primarily from canonical `mvp_scope.json`. It renders `mvp_scope.md` separately with [template.md](template.md). Follow the shared [representation contract](../guide.md#124-canonical-json-and-markdown-rendering) and [production review](../guide.md#126-production-quality-and-reconciliation).

Answer what is being built first, why it forms a coherent experience and what constitutes delivery. Lead with MVP identity, objectives and actual approval state; connect selected whole features into an understandable initial experience. Explain selection rationale, deliberate deferrals, explicit exclusions, unlisted functionality, tradeoffs, completion conditions and the Owner's decision. Adapt order for the readers rather than reproducing every operational field.

Derive inclusion only from `mvp_scope_selection.scope_decisions`; resolve `source_feature_ref` against the specific CPO-02 document. A publication may explain feature names and functionality from that canonical source with attribution, but neither CPO-03 nor its prose may redefine or partially implement a feature. Check any journey against the actual selection; do not present a broader workflow as supported by fewer features than it requires. If a partial feature is wanted, use §2.4 and §5.5 to revise or split CPO-02 first, preserve history and obtain appropriate confirmation of replacement scope decisions. Check implications for CPO-04.

Keep `included`, `deferred`, `excluded_from_mvp`, unlisted and unresolved states distinct, with proposed versus confirmed disposition separately visible. Unlisted means outside the current MVP by default without an explicit deferral or permanent Product exclusion; it is not an enum or a mandate to inventory omissions. A feature/scope comparison can help communicate boundaries without becoming another requirements register.

Preserve §11.2's approval constraints and explain actual approved conditions. A completed scope document can record a confirmed `revise_and_resubmit` or `deferred` decision without approving a baseline. Neither a Runtime recommendation nor a proposed inclusion establishes approval. Scope approval does not establish implementation or acceptance of unrelated material risks. Explain dependency review warnings and conflicts with Owner-confirmed Vision dispositions accurately rather than silently resolving them through narrative.

Use `scope_rationale_and_coherence` and `mvp_completion_criteria` to explain consequences and when included CPO-02 features are delivered as defined. Do not add Product functionality, acceptance requirements or technical planning. Delivery is distinct from CPO-04's validation of value.

Attribute CPO-03 and every material CPO-02/CPO-01 source with available revision context, especially the definitions against which approval was granted. Apply §2.4 and the [shared downstream rule](../guide.md#141-downstream-document-revisions) after changes. Review whether a newcomer understands the initial experience and boundaries as well as whether claims, decisions and conditions match canonical sources. Return missing meaning to the appropriate authoritative document before updating all three representations.
