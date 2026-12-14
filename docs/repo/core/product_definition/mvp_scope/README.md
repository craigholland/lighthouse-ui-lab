# MVP Scope & Non-Goals

**Governing question:** What are we building first, why is it coherent, and what constitutes delivery?

CPO-03 establishes the Owner-approved subset of foundational features from CPO-02, the authoritative Product Vision, that constitutes the initial Minimum Viable Product (MVP). The aim is the minimum coherent representation of the Product's identity, intended value and experience. It does not catalog every Product feature or create another Product specification.

## Six Sections

| Section | Purpose |
|---|---|
| MVP Identity & Context | Identifies the MVP and its relationship to the authoritative Product Vision. |
| MVP Objectives | Establishes what the initial release is intended to demonstrate or accomplish. |
| MVP Scope Selection | Identifies a focused shortlist of foundational CPO-02 features and records the Owner's scope decisions. |
| Scope Rationale & Coherence | Explains why the selected features collectively form a meaningful initial Product. |
| MVP Completion Criteria | Establishes when the selected CPO-02 features have been delivered as defined. |
| Scope Review & Owner Approval | Records the CPO recommendation and the Owner's decision concerning the MVP baseline. |

## Feature Selection and Non-Goals

Select existing CPO-02 features using stable `PV-FTR-` identifiers. Only shortlisted candidates need individual decisions. Keep the selection focused on foundational functionality; there is no arbitrary numerical limit, and minimizing the count must not undermine a coherent experience.

Each disposition applies to the entire CPO-02 feature. CPO-03 does not redefine, copy or partially modify its functionality, behavior or description. If only part of a feature is wanted, return to CPO-02 and refine or separate the canonical features before resuming selection.

**Any CPO-02 feature that does not appear in the CPO-03 shortlist is outside the current MVP scope by default. Its omission does not constitute an explicit decision to defer or permanently exclude that feature from the broader Product Vision.**

Non-Goals are represented by the scope decisions, without a separate exhaustive register:

| Disposition | Meaning |
|---|---|
| `included` | The complete CPO-02 feature is included in the MVP. |
| `deferred` | The Owner deliberately postpones the feature for possible future delivery. |
| `excluded_from_mvp` | The Owner explicitly excludes the feature from the current MVP without promising future delivery. |
| null with Status `unresolved` | No disposition has been established. |

The Runtime may use a feature's capability relationships to understand context, but scope selection references features only. If CPO-02 has capabilities without sufficiently defined foundational features, return to CPO-02 and establish them with the Owner. This also applies to `rapid_prototype` discovery; exhaustive feature decomposition is unnecessary.

## Completion and Owner Authority

Completion criteria verify that the approved features have been delivered as defined in CPO-02. They must not introduce new functionality, behaviors or acceptance requirements. Included features are derived from scope decisions, rather than maintained in a second list. CPO-03 determines whether the agreed scope has been delivered; CPO-04 subsequently evaluates whether the delivered Product achieves its intended objectives.

The CPO Runtime may recommend scope, but the Owner retains final approval authority. Non-null dispositions remain `proposed` until Owner-confirmed; null uses Status `unresolved`. Follow the shared Source/Status conventions. A Runtime recommendation alone does not approve the MVP baseline.

A review-ready document needs a non-empty recommendation and at least one non-null proposed or Owner-confirmed disposition. A completed document needs an explicit Owner-confirmed scope decision. Approval requires at least one included feature and Owner-confirmed dispositions for every shortlisted feature. Conditional approval also requires non-empty, Owner-confirmed approval conditions.

## What CPO-03 Does Not Do

CPO-03 does not create independent:

- Functional requirements or non-functional requirement registers.
- Security or privacy specifications, or compliance registers.
- Dependency or risk registers.
- Technical architecture specifications.
- Partial-feature implementation definitions.

Missing Product-level definitions or requirements must be established with the Owner in CPO-02 before proceeding. Implementation details and technical delivery constraints belong in subsequent engineering planning. Important security, privacy and other concerns must be addressed in their appropriate Product Definition or engineering context.

## Cross-Document Checks

Metadata must identify exactly one CPO-01 Product Opportunity Assessment and exactly one CPO-02 Product Vision; other related document types may also be listed. Semantic validation must verify their existence and types, resolve every `source_feature_ref` in that specific CPO-02 document, enforce unique scope decision IDs and feature references, validate other cross-document and cross-record references, and check identifier stability against prior revisions where available. JSON Schema validates reference syntax, not record existence or uniqueness by a particular record property.

Flag an included feature if CPO-02 has an Owner-confirmed Discovery Coverage disposition of `intentionally_deferred`, `explicitly_excluded` or `determined_unnecessary` for that feature or an associated capability. The Owner and CPO Runtime must revisit the conflicting CPO-02 decision before proceeding.

If an included feature's capability has a recorded `depends_on` relationship and no feature from the target capability is included, raise a CPO review warning. This is not an automatic schema rejection: investigate whether that dependency is necessary for this MVP. Do not invent dependencies or assume every capability needs MVP representation.

## Three Representations and Reading Route

The CPO Runtime produces `mvp_scope.json`, `mvp_scope.md` and `mvp_scope.publication.md` in the designated output workspace:

- **Canonical JSON:** Authoritative Product information, evidence, decisions and references under the existing schema and semantic rules.
- **Operational Markdown:** Faithfully rendered from JSON using [template.md](template.md), preserving structure, IDs, Source, Status and uncertainty; never independently maintained.
- **Human-facing Markdown:** Professionally authored from canonical information using [publication_template.md](publication_template.md). Explain the proposed or approved initial experience, whole-feature boundaries, selection rationale, tradeoffs and what constitutes delivery; keep delivery separate from value validation. It does not establish new Product facts or decisions.

Start with the [local Runtime guide](guide.md), [schema](schema.json) and both templates, following the [shared operating procedure](../guide.md#11-operating-procedure), [representation contract](../guide.md#124-canonical-json-and-markdown-rendering) and [production review](../guide.md#126-production-quality-and-reconciliation). Readers of a publication need not be Product Users or beneficiaries. Identify material canonical sources and their available revisions, and keep the three representations synchronized after changes. Optional exports do not replace the Markdown companion.

The schema version is **0.2.0**, with common schema **1.1.0**. The Owner retains final review and acceptance authority over the MVP scope.
