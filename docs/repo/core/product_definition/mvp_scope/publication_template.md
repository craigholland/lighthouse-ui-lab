# MVP Scope and Non-Goals — Publication Blueprint

## Reader, Question and Sources

Author `mvp_scope.publication.md` to answer: **What are we building first, why is it coherent, and what constitutes delivery?** Use canonical `mvp_scope.json` as the primary source, resolving feature definitions from its specifically related CPO-02 Product Vision and opportunity context from CPO-01. Follow the [CPO-03 guide](guide.md#13-authoring-the-mvp-scope-publication) and [shared review](../guide.md#126-production-quality-and-reconciliation).

Discover whether readers need to decide scope, understand the initial experience or recognize delivery boundaries. They are not necessarily the Product's Users. This is an authored explanation, separate from [operational Markdown](template.md), not a new Product specification or engineering plan.

Adapt the order below, combining or omitting inapplicable sections without losing material boundaries or decisions. If approval is pending, label the document and relevant selections as proposals. Do not make a polished proposal appear approved.

## MVP at a Glance and Objectives

Use `mvp_identity_and_context` and `mvp_objectives` to explain the release intent and what this initial version is meant to demonstrate or accomplish. Convey value to the Owner and intended audience without assuming a public or commercial release.

Make the current `scope_review_and_owner_approval.scope_decision` visible. Document lifecycle `completed` means an explicit Owner decision was recorded; it does not necessarily mean approval. An Owner-confirmed request to revise or defer can complete the document without authorizing the baseline.

## The Initial Coherent Experience

Connect `scope_rationale_and_coherence.minimum_coherent_experience` with the included CPO-02 features. Show how they work together toward the MVP objectives. If using a representative journey, check every described action and response against included whole features and their canonical definitions. Do not portray a broader CPO-02 workflow as delivered by a smaller selection unless the source and scope actually support it.

A simple journey or included-versus-broader-vision comparison may help. Label intended experience as intended; neither approval nor publication establishes implementation.

## Included Features and Why These Were Selected

Derive inclusion from `mvp_scope_selection.scope_decisions`, using the stable `MS-SCP-` decision ID and `source_feature_ref` to resolve each complete `PV-FTR-` feature. Explain names and functionality from CPO-02 with attribution; do not add feature descriptions or partial implementation overrides to CPO-03.

Use the decision rationale and `scope_rationale_and_coherence` to explain why these features are foundational, why they fit together and what compromises follow. A compact table may show feature reference, scope disposition, confirmation state and selection rationale. Do not collapse a proposed `included` disposition into Owner-approved inclusion.

If only part of a feature is wanted, return to CPO-02 to clarify or split it, preserve history, then reconsider the affected scope decisions. Newly defined features never inherit an old approval automatically.

## Deliberate Deferrals, Explicit Exclusions and Unlisted Functionality

Explain the actual shortlist decisions distinctly:

- `deferred`: the Owner deliberately postpones a feature for possible future delivery.
- `excluded_from_mvp`: it is explicitly outside this MVP without a promise of future delivery.
- Unlisted CPO-02 features: outside this MVP by default, without an explicit deferral or permanent exclusion from the broader vision.
- Null disposition: unresolved; do not infer intent from missing confirmation.

“Unlisted” is an explanation, not a new enum or a reason to catalog every omitted feature. Explain material boundaries relevant to the reader rather than creating an exhaustive Non-Goals register. Preserve proposal versus confirmation independently of the disposition label.

## Tradeoffs, Dependencies and Completion

Explain material `scope_tradeoffs`, relevant capability relationships from CPO-02 and the consequences for the initial experience. A `depends_on` gap prompts CPO review, not automatic rejection; do not assume every capability must be represented. Preserve conflicts with Owner-confirmed Product Vision dispositions and the need to resolve them upstream.

Use `mvp_completion_criteria` to explain when approved features have been delivered as defined. Completion conditions cannot introduce new Product functionality, acceptance requirements or technical architecture. Delivering the agreed scope is distinct from validating whether it provides value; the latter belongs to CPO-04.

## Owner Scope Decision and Outstanding Attention

Present the Runtime recommendation separately from the actual Owner decision, rationale and qualifications. Approval requires at least one included feature and Owner-confirmed dispositions for the whole shortlist. `approved_with_conditions` also requires non-empty, Owner-confirmed conditions. Explain those conditions without extending the Product definition.

Identify unresolved decisions or required reconsideration proportionately. Approval of scope is not acceptance of unrelated risks and does not itself authorize implementation through this publication.

## Source and Revision Context

Identify the primary CPO-03 document and the specific CPO-02 definitions and CPO-01 context materially used, with document IDs and available revision/history references. Preserve the context against which approval was given. A stable ID or schema version is not an exact content revision; disclose unavailable precision and do not invent version fields.

## Final Editorial Review

- Is the proposed or approved initial experience understandable and coherent?
- Does every included feature remain whole and faithful to the related CPO-02 definition?
- Are deferred, excluded, unlisted and unresolved states distinct, with confirmation visible?
- Are approval conditions, dependencies, tradeoffs and delivery boundaries accurate?
- Are scope-document completion, baseline approval, delivery and value validation separate?

Review source fidelity and communication quality. If the explanation reveals a scope conflict or missing Product definition, revisit canonical discovery rather than resolving it through prose.
