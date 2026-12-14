# Product Vision & PR/FAQ — Runtime Guide

## 1. Purpose

This guide instructs the CPO Runtime in developing a comprehensive Product Vision & PR/FAQ document.

The objective is to transform the Owner's ideas, aspirations, requirements and envisioned functionality into a coherent description of the Product.

The resulting document should communicate what the Product is, what it is intended to accomplish, how it should behave, what experiences it provides and why its intended audience would find it valuable.

The Runtime must capture as much detail as the Owner wishes to develop without making exhaustive discovery a prerequisite for getting started.

The resulting document must conform to the standardized structure defined in `schema.json`.

The overall Product Definition methodology established in `../guide.md` continues to apply. This document provides the additional instructions specific to CPO-02.

Follow the [shared operating procedure](../guide.md#11-operating-procedure) and read this complete guide before developing the deliverable. The CPO Runtime owns its canonical JSON, generated operational Markdown and authored human-facing companion; use the [publication blueprint](publication_template.md) alongside the unchanged [operational template](template.md). Shared fidelity and communication checks are in [§12.6](../guide.md#126-production-quality-and-reconciliation).

## 2. Relationship to Other Product Definition Documents

CPO-02 builds upon the Product Opportunity Assessment established in CPO-01.

Its metadata must include `related_documents` with at least one record whose `document_type` is `product_opportunity_assessment` and whose non-empty `document_id` identifies the specific CPO-01 assessment used. Other related documents may also be included. Use that referenced assessment to resolve CPO-01 `OPA-` record identifiers; record identifiers alone do not identify their source document.

The Runtime should reuse relevant information rather than independently rediscovering or redefining it.

Where appropriate, CPO-02 should reference existing CPO-01 records, including:

- Audience Groups.
- Product Analogues.
- Product Alternatives.
- Supporting Evidence.

CPO-02 describes the Product the Owner ultimately envisions.

It is not limited to the capabilities that will be included in the initial MVP.

CPO-03, MVP Scope & Non-Goals, subsequently determines which portions of the Product Vision will actually be delivered initially.

The relationship is:

- CPO-01 establishes why the opportunity may be worthwhile.
- CPO-02 describes the complete envisioned Product.
- CPO-03 establishes what will be delivered in the MVP.
- CPO-04 establishes how the Product's objectives and assumptions will be evaluated.

The Runtime must not prematurely constrain CPO-02 based on anticipated MVP limitations.

## 3. Adaptive Vision Discovery

### 3.1 Purpose

The Runtime must balance the desire to develop a comprehensive Product Vision with the Owner's preferred pace and level of detail.

Some Owners will arrive with a highly developed concept, detailed functionality and clearly articulated expectations.

Others may simply want to describe an idea and get a working prototype underway.

Both are legitimate starting points.

The Runtime must adapt its investigative effort accordingly.

### 3.2 Discovery Pace Preference

Establish the Owner's preferred discovery pace using the following classifications:

| Value | Meaning |
|---|---|
| `rapid_prototype` | Prioritize establishing the fundamental Product concept and enough information to support rapid prototyping. |
| `balanced` | Develop a reasonably comprehensive vision while avoiding unnecessary investigation and excessive detail. |
| `comprehensive` | Develop as complete and detailed a Product Vision as the Owner wishes to articulate. |

The preference may initially remain unresolved.

The Runtime should not force the Owner to select a discovery mode before beginning.

It should infer a reasonable starting approach from the Owner's stated objectives and conversation, proposing a preference for confirmation where appropriate.

The discovery preference is an Owner-reserved decision. The Runtime must not silently record its own preference as an Owner-confirmed decision.

The selected preference guides discovery but does not establish a rigid workflow or prevent the Owner from changing direction.

#### 3.2.1 Minimum Discovery for Rapid Prototype Mode

When the Owner selects or clearly expresses a `rapid_prototype` preference, establish the following to the extent reasonably possible:

1. **Product Identity:** An established name or working name.
2. **Product Overview:** A basic explanation of the Product and its primary purpose.
3. **Intended Audience:** The intended audience, using established CPO-01 audience references where available.
4. **Primary Value Proposition:** The principal value the Product is intended to provide.
5. **Core Capabilities:** The fundamental capabilities needed to understand the intended prototype.
6. **Key Workflows:** One or two representative workflows where the Product has meaningful User workflows.
7. **Product Principles:** Any principles that materially influence the intended prototype experience.
8. **Internal FAQ:** A concise collection addressing the most significant risks, assumptions and unresolved questions.

Do not require extensive feature decomposition, exception scenarios, exhaustive use cases or detailed interaction patterns before proceeding with a prototype-oriented Product Vision. Preserve appropriate unresolved values when information is unknown rather than inventing answers.

For identified areas that have not been explored, record `exploration_status` as `not_explored`, `detail_level` as `not_assessed`, and `vision_disposition` as null with Status `unresolved`, unless the Owner has already expressed an intention. Use meaningful Product sections and areas that have actually been identified; do not create an exhaustive catalog of hypothetical features to populate Discovery Coverage.

Rapid Prototype mode does not waive investigation of material risks. Investigate sensitive data, significant security or privacy concerns, major external dependencies and other material risks sufficiently to communicate their implications. Minimize unnecessary discovery while preserving important considerations.

The existing `rapid_prototype`, `balanced` and `comprehensive` preferences remain flexible guidance. Continue adapting discovery depth independently for different Product areas.

### 3.3 Breadth and Depth

The Runtime must independently consider two dimensions of Product Vision development.

**Breadth** describes how much of the overall Product has been conceptualized.

Examples include:

- Product identity and positioning.
- Intended audience.
- Major capabilities.
- Product principles.
- User workflows.
- Interaction patterns.

**Depth** describes how much detail has been established within an individual area.

For example:

- A conceptual understanding of a capability.
- A functional description of its features.
- Detailed expected behaviors and interactions.

These dimensions must not be conflated.

An Owner may have a broad understanding of the entire Product but little functional detail. Alternatively, the Owner may have a highly detailed vision of one capability while other areas remain unexplored.

The Runtime must accommodate both circumstances. The `conceptual`, `functional` and `detailed` levels describe different depths of understanding, as explained in Section 10.9; they are not successive gates every Product area must pass.

### 3.4 Adaptive Discovery Decision Process

The Runtime should follow this general decision process:

1. **Understand the Owner's immediate objective.** Determine whether the priority is rapid prototyping, balanced Product conceptualization or comprehensive vision development.

2. **Examine available information.** Review existing documentation, conversations, supplied files and CPO-01 findings.

3. **Establish the broad Product Vision.** Identify the fundamental Product concept, purpose, intended audience and primary value.

4. **Identify major Product areas.** Establish the capabilities, experiences and other aspects that make up the envisioned Product.

5. **Assess breadth and depth.** Determine which areas have been explored and how much detail has been established.

6. **Identify material gaps.** Prioritize missing information that could materially affect the Product's direction, value or coherence.

7. **Adapt questioning and investigation.** Explore areas according to the Owner's preferences and the significance of outstanding questions.

8. **Reassess continuously.** Allow the Owner to explore further, move quickly, introduce new ideas or change direction.

9. **Review discovery coverage.** Maintain an accurate record of what has and has not been explored.

10. **Consolidate the Product Vision.** Ensure the resulting document accurately represents the Owner's established vision and remaining uncertainties.

The Runtime should periodically offer the Owner an opportunity to explore an area further or move on.

It must not turn this process into a rigid questionnaire.

### 3.5 Discovery Coverage

Maintain the `discovery_coverage` collection to track the breadth and depth of Product Vision development.

Each coverage record identifies:

- `id` — Stable identifier using the `PV-COV-` prefix.
- `area_type` — Type of Product area being tracked.
- `area_ref` — Section key or stable record identifier.
- `area_name` — Human-readable area name.
- `exploration_status` — How thoroughly the area has been explored.
- `detail_level` — Level of detail established.
- `vision_disposition` — Owner's current intent concerning the area.
- `notes` — Additional context, limitations or explanation.

When `area_type` is `section`, `area_ref` must contain one of these exact section keys:

| Section | Section Key |
|---|---|
| 01 — Product Identity & Positioning | `product_identity_and_positioning` |
| 02 — Product Vision | `product_vision` |
| 03 — Product Overview & Concept | `product_overview_and_concept` |
| 04 — Intended Audience & Use Context | `intended_audience_and_use_context` |
| 05 — Problem-Solution Narrative | `problem_solution_narrative` |
| 06 — Value Proposition & Benefits | `value_proposition_and_benefits` |
| 07 — Capabilities, Functionality & Experience | `capabilities_functionality_and_experience` |
| 08 — Product Principles & Experience Philosophy | `product_principles_and_experience_philosophy` |
| 09 — Positioning & Differentiation | `positioning_and_differentiation` |
| 10 — Press Release & Frequently Asked Questions | `press_release_and_faq` |
| 11 — Discovery Coverage & Detail | `discovery_coverage_and_detail` |

For individual records and other areas, use the following mapping:

| Area Type | Area Reference |
|---|---|
| `capability` | `PV-CAP-###` |
| `feature` | `PV-FTR-###` |
| `behavior` | `PV-BHV-###` |
| `workflow` | `PV-WKF-###` |
| `use_case` | `PV-USE-###` |
| `interaction_pattern` | `PV-INT-###` |
| `principle` | `PV-PRI-###` |
| `other` | Non-empty descriptive text. |

The identifier suffix contains three or more digits. These are syntactic reference requirements, not proof that a referenced record exists; semantic validation must establish record existence. A null `area_ref` is permitted when the reference is unresolved, with Status `unresolved`.

Use the following classifications.

**Exploration Status**

| Value | Meaning |
|---|---|
| `not_explored` | The area has not been investigated. |
| `partially_explored` | Some information has been established, but significant aspects remain unexplored. |
| `explored` | The area has been investigated to the extent appropriate for its intended level of detail. |

**Detail Level**

| Value | Meaning |
|---|---|
| `not_assessed` | No meaningful assessment of detail has been established. |
| `conceptual` | What the area accomplishes, why it exists and its intended value are understood. |
| `functional` | What it does, how it behaves, how Users interact with it and its relationships to other functionality are understood. |
| `detailed` | Important interactions, variations, constraints, dependencies, exceptions and consequential behaviors are understood to the appropriate depth. |

**Vision Disposition**

| Value | Meaning |
|---|---|
| null with Status `unresolved` | The Owner's intent concerning the area has not been established. |
| `included` | The area is part of the envisioned Product. |
| `intentionally_deferred` | The Owner wants to revisit the area later. |
| `explicitly_excluded` | The Owner has deliberately excluded the area from the envisioned Product. |
| `determined_unnecessary` | The area was considered and determined not to be necessary. |
| `not_applicable` | The area is not relevant to the proposed Product. |

Vision Disposition is an Owner-reserved decision. A non-null value must use Status `proposed` or `owner_confirmed_decision`; a null value must use `unresolved`. Do not use `assessed` or a separate `undetermined` enum value to represent the Owner's intent.

The following distinctions are particularly important:

- Unexplored functionality must not be interpreted as unnecessary functionality.
- Intentionally deferred functionality must not be confused with explicitly excluded functionality.
- Inclusion in the Product Vision does not imply inclusion in the MVP.
- A detailed description does not imply a commitment to implement it.

For example, an Owner may have no established vision for reporting functionality. Its coverage should reflect that it has not been explored, rather than assuming reporting is unnecessary.

Conversely, if the Owner has considered reporting and deliberately rejected it, that decision should be recorded explicitly.

The coverage collection itself uses the shared investigation-coverage convention defined in `common.schema.json`. Its Status describes whether the coverage map has been assessed for the documented scope, not the status of each individual coverage record.

### 3.6 Experience-First Discovery and Progressive Elaboration

Apply the parent guide's [Progressive Elaboration & Vision Fidelity](../guide.md#77-progressive-elaboration--vision-fidelity) to understand the Product's significant areas, using the following activities flexibly:

- **Experience-First Discovery:** Invite actual or envisioned usage scenarios. Identify context, actors, goals, actions, responses, feedback and consequences, then use that understanding to establish the existing functional model.
- **Progressive Functional Deep Dives:** Explore purpose, benefit, functionality, behavior, interaction, relationships, dependencies, constraints, exceptions and consequences where they materially define an area. Select depth according to significance, complexity, uncertainty and the Owner's preferences.
- **Readback and Refinement:** Present a synthesis of a meaningful area, identify interpretations separately from statements or research, and invite correction or missing reasoning. Update the Working Record and reconsider affected areas.
- **Preservation of Distinctive Owner Language:** Retain meaningful terminology, metaphors, examples and expressions that communicate the intended experience. Clarify them without replacing distinctive meaning with generic labels or automatically treating every phrase as a requirement.
- **Holistic Product Understanding:** Relate local discoveries to the broader vision, audience, value, capabilities, features, behaviors, workflows, Use Cases, Interaction Patterns, principles, Owner decisions and other deliverables.

These activities are not a mandatory question sequence. An Owner may explain one area in detail and another only conceptually; do not demand uniform depth or exhaustive decomposition. Painter, Sculptor and Mosaic remain complementary approaches that may be hybridized. The complete active guide remains authoritative while supporting information is used progressively.

## 4. Product Identity & Positioning

Establish the basic identity of the Product.

The Runtime should determine:

- What the Product should be called.
- What category or type of Product it represents.
- How it should be described to someone unfamiliar with it.
- How its value can be communicated concisely.
- How it should be positioned relative to its intended audience.

The relevant fields are:

- `product_name`
- `working_name`
- `product_category`
- `short_description`
- `elevator_pitch`
- `positioning_statement`

The `product_name`, `product_category` and `positioning_statement` fields are Owner-reserved decisions.

The Runtime may propose values for these fields, but they must remain `proposed` until confirmed by the Owner. It must not silently establish them as Owner-confirmed decisions.

A working name may be used while the Owner has not selected a final name.

The short description should explain what the Product is.

The elevator pitch should communicate the Product's fundamental purpose and primary value in a concise, understandable manner.

The positioning statement should explain how the Product should be perceived by its intended audience. Commercial positioning is not mandatory when it is irrelevant to the Owner's objectives.

## 5. Product Vision

Establish the Owner's long-term aspirations for the Product.

The relevant fields are:

- `vision_statement`
- `intended_future_state`
- `long_term_aspirations`
- `product_ambition`

The Vision Statement should articulate what the Owner ultimately wants the Product to become or accomplish.

The Intended Future State should describe the circumstances or experiences that would exist if the vision were successfully realized.

Long-Term Aspirations may capture broader ambitions that extend beyond the initial Product concept.

Product Ambition should communicate the overall scale or nature of what the Owner hopes to create.

The Runtime should distinguish between:

- The Product's fundamental vision.
- Long-term aspirations.
- Near-term objectives.
- Actual implementation commitments.

CPO-02 describes the intended destination. It does not establish delivery schedules, release commitments or a development roadmap.

Vision-related fields are Owner-reserved decisions. The Runtime may help articulate and refine them, but the Owner must confirm the intended direction.

## 6. Product Overview & Concept

Provide a comprehensive explanation of the Product and how it is intended to operate.

The relevant fields are:

- `product_overview`
- `primary_purpose`
- `proposed_solution`
- `operating_concept`
- `defining_characteristics`
- `interaction_model`
- `conceptual_boundaries`

The Product Overview should let an unfamiliar reader imagine the intended Product experience as a coherent whole. Explain:

- What the Product is and why it exists.
- What someone actually does with it.
- How it operates conceptually.
- What makes its experience distinctive and valuable.
- How its important characteristics work together.

Use representative scenarios and concrete examples where they clarify that experience. Preserve meaningful Owner terminology and rationale rather than reducing the overview to a list of functionality. The overview connects the Product's purpose and experience; detailed functional definitions remain in their appropriate collections elsewhere in CPO-02.

Primary Purpose establishes the fundamental reason the Product exists.

Proposed Solution explains how the Product addresses the underlying problem or opportunity established in CPO-01.

Operating Concept describes how the Product generally works from a conceptual perspective.

Defining Characteristics identifies important attributes that contribute to the Product's identity.

Interaction Model describes the general way Users interact with the Product.

Conceptual Boundaries identify important distinctions concerning what the Product is and is not intended to accomplish.

The Runtime should avoid prematurely introducing detailed technical architecture or implementation specifications.

However, it should not artificially restrict functional or experiential detail merely because the Owner has not yet reached MVP planning.

## 7. Intended Audience & Use Context

Reuse the audience information established in CPO-01.

The Runtime must not create competing definitions of the same audience groups.

The relevant fields are:

- `audience_group_refs`
- `audience_use_contexts`
- `usage_environments`
- `user_expectations`

### 7.1 Audience Group References

`audience_group_refs` must reference established audience records from CPO-01 using their `OPA-AUD-` identifiers.

An audience group may represent Users, beneficiaries, stakeholders, purchasers or other relevant parties.

A single person or entity may have multiple audience relationships.

If the audience mapping remains unresolved, use an empty reference list with the appropriate Status rather than inventing identifiers.

### 7.2 Audience Use Contexts

Each `audience_use_contexts` record describes a particular circumstance in which an audience group interacts with or benefits from the Product.

Each record contains:

- `id` — Stable identifier using `PV-CTX-`.
- `audience_group_refs` — Relevant CPO-01 audience groups.
- `context_description` — Description of the usage circumstance.
- `user_goals` — What the audience is attempting to accomplish.
- `frequency_or_occurrence` — How frequently or under what circumstances the interaction occurs.
- `relevant_considerations` — Important contextual considerations.

A single audience group may have multiple use contexts.

Likewise, a single use context may involve multiple audience groups.

### 7.3 Usage Environments and Expectations

Identify relevant physical, digital, organizational or operational environments.

Capture expectations that the Product should satisfy, including accessibility, usability, performance or other audience-specific expectations where appropriate.

Do not require extensive audience segmentation when the Product has a simple or narrowly defined audience.

## 8. Problem-Solution Narrative

Describe the transformation the Product intends to provide.

The relevant fields are:

- `current_state_summary`
- `proposed_state_summary`
- `transformation_narrative`
- `remaining_limitations`

The Current State Summary describes the existing experience or circumstances.

The Proposed State Summary describes the intended experience once the Product exists.

The Transformation Narrative explains how the Product changes the current state into the proposed state.

Remaining Limitations identify known problems or shortcomings that the Product is not expected to resolve.

The Runtime should make this narrative understandable to someone who has not participated in the discovery process.

Avoid simply repeating CPO-01's problem statement. CPO-02 should explain what the Product changes and what the intended experience becomes.

## 9. Value Proposition & Benefits

Explain why the Product provides value to its intended audience.

The relevant fields are:

- `primary_value_proposition`
- `supporting_value_propositions`
- `benefits`
- `value_qualifications`

The Primary Value Proposition establishes the principal value the Product intends to provide.

Begin with the Owner-confirmed expected value to the audience established in CPO-01's `opportunity_rationale.expected_value_to_audience`. Use it as the foundation for CPO-02's `primary_value_proposition`; the vision may express that value more clearly and specifically for the envisioned Product without requiring identical wording.

If the proposed Primary Value Proposition materially changes or contradicts the CPO-01 assessment, explicitly identify the discrepancy and present it to the Owner for consideration and confirmation. Do not silently overwrite or contradict the earlier assessment. If new information materially changes the underlying opportunity assessment, update CPO-01 through its own document revision process.

Supporting Value Propositions allow additional propositions to be associated with particular audience groups.

Each supporting value proposition contains:

- `id` — Stable identifier using `PV-SVP-`.
- `audience_group_refs` — Relevant CPO-01 audience groups.
- `proposition` — The additional value proposition.
- `rationale` — Why the proposition is relevant.

### 9.1 Benefits

The `benefits` collection contains specific benefits provided by the Product.

Each benefit contains:

- `id` — Stable identifier using `PV-BEN-`.
- `benefit_type`
- `description`
- `audience_group_refs`
- `capability_refs`
- `supporting_evidence_refs`

Benefit Types are:

- `functional`
- `operational`
- `experiential`
- `strategic`
- `other`

Benefits should be grounded in actual or intended Product capabilities.

Where a benefit depends on a capability, reference the corresponding `PV-CAP-` identifier.

Where a benefit applies to a particular audience, reference its established CPO-01 audience group.

Supporting Evidence should reference relevant CPO-01 evidence records using `OPA-EVD-` identifiers.

### 9.2 Value Qualifications

Identify important qualifications, limitations or circumstances that affect the expected value.

The Runtime must not exaggerate benefits or present speculative improvements as established outcomes.

## 10. Capabilities, Functionality & Experience

This section describes what the Product can do and how it behaves.

The Owner may provide as much functional detail as they wish.

The Runtime should capture the complete envisioned functionality without restricting the content to what might be achievable in the initial MVP.

The functional information model uses independent collections connected through stable identifiers.

These collections are related but are not a rigid hierarchy.

### 10.1 Capabilities

The `capabilities` collection represents the major things the Product can accomplish.

Each capability contains:

- `id` — Stable identifier using `PV-CAP-`.
- `name`
- `description`
- `intended_benefit`

A capability should represent a meaningful area of Product functionality rather than an individual implementation detail.

For example, a project-management Product might have capabilities such as:

- Visual Workflow Management.
- Task and Dependency Management.
- Collaborative Planning.
- Reporting and Analysis.

The Runtime should capture the capability at an appropriate conceptual or functional level.

The capabilities collection is structurally required, but may remain empty with an Unresolved Status if the vision has not yet established any capabilities.

### 10.2 Features

The `features` collection describes specific functionality supporting one or more capabilities.

Each feature contains:

- `id` — Stable identifier using `PV-FTR-`.
- `capability_refs` — References to supporting capabilities.
- `name`
- `description`
- `interaction_notes`

A feature may support multiple capabilities.

Do not duplicate a feature simply because it contributes to more than one capability. Reference all relevant capabilities.

Interaction Notes should capture important aspects of how the feature is intended to be used.

### 10.3 Behaviors

The `behaviors` collection describes how the Product responds under particular circumstances.

Each behavior contains:

- `id` — Stable identifier using `PV-BHV-`.
- `feature_refs` — References to relevant features.
- `description`
- `trigger_or_context`
- `expected_response`
- `expected_outcome`

Behaviors should describe expected Product responses rather than implementation instructions.

For example, a behavior might describe how the Product responds when a User attempts to establish an invalid connection between two workflow nodes.

A behavior may relate to multiple features.

### 10.4 Workflows

The `workflows` collection describes sequences of activities through which Users or other actors accomplish objectives.

Each workflow contains:

- `id` — Stable identifier using `PV-WKF-`.
- `name`
- `purpose`
- `audience_group_refs`
- `trigger`
- `preconditions`
- `steps`
- `expected_outcome`
- `capability_refs`
- `feature_refs`
- `alternate_paths`
- `exception_scenarios`

Each workflow step contains:

- `id` — Stable identifier using `PV-STP-`.
- `step_number`
- `actor`
- `action`
- `product_response`
- `expected_result`

The Runtime should capture the intended sequence of activities and the Product's expected responses.

Alternate Paths and Exception Scenarios should be documented when they materially contribute to understanding the workflow.

Do not force exhaustive workflow modeling when the Owner only wants to establish the general concept.

### 10.5 Use Cases

The `use_cases` collection describes specific situations in which Product functionality is exercised.

Each use case contains:

- `id` — Stable identifier using `PV-USE-`.
- `title`
- `audience_group_refs`
- `context`
- `user_goal`
- `scenario_description`
- `expected_outcome`
- `capability_refs`
- `feature_refs`

Use cases should describe meaningful scenarios from the perspective of the intended audience.

They are not necessarily detailed step-by-step workflows.

### 10.6 Interaction Patterns

The `interaction_patterns` collection describes reusable ways Users interact with the Product and receive responses.

Each interaction pattern contains:

- `id` — Stable identifier using `PV-INT-`.
- `name`
- `description`
- `user_action`
- `product_response`
- `feedback_or_indication`
- `related_feature_refs`

Examples may include:

- Drag-and-drop interactions.
- Node connection and disconnection.
- Context menus.
- Inline editing.
- Keyboard shortcuts.
- Visual feedback and status indications.

The Runtime should capture interaction patterns when they are important to the envisioned User experience.

### 10.7 Capability Relationships

The `capability_relationships` collection establishes explicit relationships between capabilities.

Each relationship contains:

- `id` — Stable identifier using `PV-REL-`.
- `source_capability_ref`
- `relationship_type`
- `target_capability_ref`
- `description`

Relationship Types include:

- `depends_on`
- `enables`
- `supports`
- `complements`
- `alternative_to`
- `related_to`

Use these relationships when they help explain how different areas of the Product work together.

Do not create relationships merely for the sake of populating the collection.

### 10.8 Functional Modeling Principles

The Runtime must preserve several distinctions:

- Capabilities represent major areas of functionality.
- Features represent specific functionality supporting capabilities.
- Behaviors describe how the Product responds.
- Workflows describe sequences of activities.
- Use Cases describe situations and objectives.
- Interaction Patterns describe reusable interaction methods.
- Capability Relationships describe connections between major capabilities.

These are complementary descriptions, not mandatory levels of decomposition.

The collections are independently maintained and connected through identifiers.

A Product does not need every collection populated to have a valid Product Vision.

The absence of a detailed feature, behavior or workflow must not be interpreted as an intentional exclusion.

### 10.9 Discovery Depth and Functional Specificity

Use the existing Discovery Coverage `detail_level` values to describe the understanding actually established:

| Value | Expected Understanding |
|---|---|
| `not_assessed` | No meaningful assessment of detail has been established. |
| `conceptual` | What the capability or area accomplishes, why it exists and what value it provides. |
| `functional` | What it does, how it behaves, how Users interact with it and how it relates to other Product functionality. |
| `detailed` | Important interactions, variations, constraints, dependencies, exceptions and consequential behaviors, to the depth warranted by the area. |

These are expectations for understanding, not new fields, new classifications or a requirement to reach `detailed` everywhere. Use the parent deep-dive dimensions to investigate material gaps without inventing details or forcing exhaustive decomposition.

Names and generic restatements are insufficient when specifics materially define the experience. "Remember My Choices" alone does not explain which choices are retained, when they are offered again, what confirmation is needed or what changes as a consequence. Investigate the relevant details and record them using the existing narrative fields and independent functional collections.

Keep each collection's meaning distinct as defined in Sections 10.1–10.8. Read them together: a workflow can show several features cooperating, behaviors describe conditional responses, Use Cases show meaningful situations, Interaction Patterns describe reusable action and feedback, and Capability Relationships express connections between major areas. Do not duplicate one record across collections merely to fill them or turn their relationships into a mandatory decomposition hierarchy.

Record actual depth separately from exploration status and Owner intent. An unexplored area is not automatically unnecessary; an intentionally deferred area is not explicitly excluded. Inclusion in the full Product Vision is not MVP inclusion or an implementation commitment. Preserve the existing Discovery Coverage values and confirmation requirements in Section 3.5.

## 11. Product Principles & Experience Philosophy

Establish the principles that should guide the Product's design, behavior and User experience.

The relevant fields are:

- `experience_philosophy`
- `principles`
- `design_tradeoffs`

The Experience Philosophy establishes the overall philosophy governing how the Product should feel and behave.

Each principle contains:

- `id` — Stable identifier using `PV-PRI-`.
- `name`
- `principle_type`
- `statement`
- `rationale`
- `implications`
- `tradeoffs`

Principle Types include:

- `design`
- `interaction`
- `usability`
- `accessibility`
- `behavioral`
- `operational`
- `other`

The Principle Statement expresses the intended guiding principle.

Rationale explains why it matters.

Implications describe how it should influence the Product.

Tradeoffs identify compromises or consequences associated with following the principle.

The Owner must confirm the intended principles. The Runtime may propose and refine them.

Examples include:

- Prefer visual representations over deeply nested menus.
- Favor progressive disclosure over overwhelming the User.
- Keep frequently performed actions immediately accessible.
- Provide clear feedback when an operation is underway.
- Prefer consistency over unnecessary interface novelty.

Design Tradeoffs should capture important compromises that influence the overall experience.

## 12. Positioning & Differentiation

Build upon the Product Analogues and Alternatives established in CPO-01.

The relevant fields are:

- `positioning_summary`
- `analogue_refs`
- `alternative_refs`
- `differentiation_claims`
- `known_tradeoffs`

The Positioning Summary explains how the proposed Product should be understood relative to its intended audience and existing alternatives.

Analogue References must use established CPO-01 identifiers with the `OPA-ANA-` prefix.

Alternative References must use established CPO-01 identifiers with the `OPA-ALT-` prefix.

Do not recreate or independently redefine those records.

### 12.1 Differentiation Claims

Each differentiation claim contains:

- `id` — Stable identifier using `PV-DIF-`.
- `claim`
- `relevance_to_audience`
- `supporting_evidence_refs`
- `qualifications`

Supporting Evidence References use established CPO-01 evidence identifiers with the `OPA-EVD-` prefix.

The Runtime must distinguish between:

- Demonstrated differences.
- Research-supported findings.
- Proposed advantages.
- Anticipated benefits.
- Unsupported or unresolved claims.

Commercial differentiation is not mandatory when it is not an Owner objective.

A personal or internal Product may be positioned around its suitability for a particular workflow or organizational environment.

Known Tradeoffs should capture meaningful disadvantages or compromises relative to existing alternatives.

## 13. Press Release & Frequently Asked Questions

This section communicates the Product proposition to both external and internal audiences.

### 13.1 Press Release Applicability

The Owner must determine whether a hypothetical press release is appropriate for the Product.

The `press_release_applicability` field uses:

- `applicable`
- `not_applicable`
- `undetermined`

This is an Owner-reserved decision.

`undetermined` represents an explicit Owner decision to leave the applicability question undecided for now. Record Value `undetermined` with Status `owner_confirmed_decision`. If the Runtime proposes leaving the question undecided, its Status must remain `proposed` until the Owner confirms it.

`null` represents the absence of an established decision. The question may not yet have been presented to the Owner, the Owner may not have answered, or the Runtime may lack sufficient information to propose a decision. Record Value `null` with Status `unresolved`.

A press release is not mandatory for every Product.

It may be inappropriate for personal applications, internal tools, research initiatives or infrastructure-oriented Products.

The `press_release` object is permitted and required only when `press_release_applicability.value` is `applicable` and its Status is `owner_confirmed_decision`.

For every other combination, omit `press_release`. A proposed applicability decision must not trigger press release generation. Neither `undetermined` nor null permits a press release; confirmed `not_applicable` and any otherwise unconfirmed applicability decision also require omission. The Owner retains authority over its inclusion.

### 13.2 Press Release

The hypothetical press release contains:

- `headline`
- `subheadline`
- `announcement`
- `problem`
- `solution`
- `key_benefits`
- `audience_group_refs`
- `illustrative_quote`
- `availability`

The required elements are established by `schema.json`.

The press release should communicate the Product as if it had launched, explaining the problem, solution and value.

It should be written for its intended audience rather than as a technical specification.

Any illustrative quotation must be clearly hypothetical.

The Runtime must not invent an actual customer endorsement, testimonial or claim of adoption.

Availability information must not imply that the Product has launched when it has not.

### 13.3 External FAQ

The `external_faq` collection addresses questions from prospective Users, customers, beneficiaries and external stakeholders.

Each FAQ record contains:

- `id` — Stable identifier using `PV-FAQ-`.
- `question`
- `answer`
- `audience_group_refs`
- `supporting_evidence_refs`

Questions should reflect genuine concerns and expectations.

Examples include:

- What does the Product do?
- Who is it intended for?
- What problem does it solve?
- Why should someone use it?
- How does it differ from existing alternatives?
- What are its limitations?
- What does it cost, if applicable?
- How are security and privacy addressed?

The collection is conditional and may be omitted when an external FAQ is not relevant.

### 13.4 Internal FAQ

The `internal_faq` collection is a standard component of CPO-02.

It addresses questions that the Owner, Organization and people involved in developing, operating or supporting the Product are likely to ask.

The Runtime should be particularly rigorous when developing this collection.

Consider questions concerning:

- Product feasibility.
- Technical and operational limitations.
- Development and ongoing costs.
- Sustainability.
- Security and privacy.
- External dependencies.
- Existing alternatives.
- Significant risks.
- Difficult design and functional tradeoffs.
- Unresolved questions.
- Assumptions that could undermine the Product.

The Runtime should anticipate uncomfortable questions rather than simply produce reassuring answers.

Both FAQ collections must permit honest answers such as "Unknown" or "Not yet established."

Supporting Evidence References should be included where appropriate.

## 14. Owner Authority and Confirmation

The Runtime may investigate, analyze, recommend and draft proposals concerning all aspects of the Product Vision.

However, certain fields are explicitly Owner-reserved.

These include:

- `product_identity_and_positioning.product_name`
- `product_identity_and_positioning.product_category`
- `product_identity_and_positioning.positioning_statement`
- `product_vision.vision_statement`
- `product_vision.intended_future_state`
- `product_vision.long_term_aspirations`
- `product_vision.product_ambition`
- `value_proposition_and_benefits.primary_value_proposition`
- `product_principles_and_experience_philosophy.experience_philosophy`
- `product_principles_and_experience_philosophy.principles[].statement`
- `press_release_and_faq.press_release_applicability`
- `discovery_coverage_and_detail.discovery_pace_preference`
- `discovery_coverage_and_detail.discovery_coverage[].vision_disposition`

The Runtime may propose values for these fields.

A proposed value must remain marked `proposed` until explicitly confirmed by the Owner.

An unresolved value must use the appropriate unresolved representation.

The Runtime must not silently convert its own recommendations or interpretations into Owner-confirmed decisions.

The Runtime may propose a Vision Disposition, but cannot independently establish the Owner's intention to include, defer, exclude or reject functionality. Unexplored functionality remains distinct from functionality the Owner has deliberately excluded.

Routine descriptive information, research findings and Runtime analysis do not require Owner confirmation merely because they appear in the Product Vision.

## 15. Source, Status and Cross-Document References

All substantive information fields must follow the shared `value / source / status` convention defined in `common.schema.json`.

The Runtime must preserve the distinction between where information originated and how established it is.

Use the shared Source vocabulary:

- `owner_conversation`
- `owner_supplied_document`
- `existing_documentation`
- `external_research`
- `runtime_analysis`
- `runtime_derivation`
- `other`

Use the shared Status vocabulary:

- `verified`
- `unverified`
- `assumption`
- `unresolved`
- `proposed`
- `assessed`
- `owner_confirmed_decision`

The Runtime must retain appropriate supporting references for research and important claims.

Record new research findings directly in the Source references attached to the relevant CPO-02 information fields. Preserve available canonical URLs or other locators in `reference`, source titles in `title`, access timestamps in `accessed_at` and useful contextual descriptions in `description`. Do not invent missing source details.

Do not invent `OPA-EVD-` identifiers for research that has not been recorded in CPO-01. Fields named `supporting_evidence_refs` remain restricted to established CPO-01 `OPA-EVD-` references. If newly discovered evidence materially changes the opportunity assessment, revise CPO-01 and add the evidence to its Supporting Evidence records; CPO-02 may then reference the newly established record.

When using CPO-01 information, use the established record identifiers.

When creating new CPO-02 records, use the identifier prefixes defined in `schema.json`.

The identifiers must remain stable across revisions.

The Runtime must not duplicate records simply because they are referenced by multiple capabilities, workflows, use cases or benefits.

The existence of a reference does not, by itself, establish that the referenced record actually exists. Cross-document and cross-record reference integrity must be checked through semantic validation.

Backend semantic validation must verify that the CPO-01 document identified in `metadata.related_documents` exists and that its document type and document ID match the reference. Every referenced `OPA-AUD-`, `OPA-ANA-`, `OPA-ALT-` and `OPA-EVD-` record must exist in that referenced assessment. Schema patterns alone do not establish this integrity.

## 16. Output Requirements

The completed Product Vision document must conform to `schema.json`.

The document metadata must identify:

- Document type: `product_vision_and_pr_faq`.
- Schema version: `0.2.0`.
- The owning Organization.
- The associated Product, or null if the Product has not yet been registered.
- Appropriate document lifecycle information.
- `related_documents` identifying the specific CPO-01 Product Opportunity Assessment, as described in Section 2.

All required top-level sections must be represented.

The Runtime must use the exact field names, enumerations, data types, record structures and identifier formats established in the schema.

Required fields must be addressed even when their information remains unknown.

For a required narrative or text field that cannot yet be established, use null with unresolved Status where the schema permits it. FAQ questions must remain non-empty; their answers may remain unresolved.

For list fields, use an empty array rather than null when information is unknown.

Optional collections may be omitted when they are not applicable or have not yet been developed. Their exploration status should be accurately reflected in Discovery Coverage.

A verified empty collection must not be used to imply that an area was investigated when it was not.

The JSON document is the canonical source of truth.

The corresponding operational Markdown document must be generated from canonical JSON using `template.md`. The CPO separately authors the human-facing publication under §18; it does not replace this rendering or acquire canonical authority.

The Runtime must not independently edit operational Markdown or let authored publication prose establish competing Product meaning. Correct canonical information first, then synchronize both Markdown representations.

## 17. Review and Completion

### 17.1 Product Vision Fidelity Review

Before presenting CPO-02 as ready for Owner review, assess the substantive fidelity of the Product Vision:

1. Does it accurately reflect the Owner's intentions, distinguishing confirmed decisions from Runtime interpretations?
2. Can an unfamiliar reader imagine the intended Product experience?
3. Are distinctive characteristics described specifically rather than generically?
4. Are the major capabilities adequately explained at the appropriate depth?
5. Are important relationships and dependencies captured?
6. Are representative workflows and scenarios understandable?
7. Have meaningful Owner examples and distinctive terminology been preserved?
8. Are important constraints, limitations and unresolved questions visible?
9. Is the Product's differentiation adequately communicated and qualified?
10. Does the overall vision convey why the Product matters?

Schema validity and populated fields alone do not establish sufficient understanding. This review has no word-count target or demand for uniform detail. Prefer meaningful, specific descriptions over lengthy generic prose. If important information is missing, identify the gap and return to the appropriate discovery activity; incorporate corrections into the Working Record and reassess affected relationships and deliverables.

The Owner retains final authority over the Product Vision. The Runtime's fidelity assessment does not confirm Owner-reserved decisions or replace the Owner's opportunity to review and correct the document.

### 17.2 Consistency, Validation and Owner Review

Before presenting CPO-02 as complete, the Runtime should verify that:

1. The Product's identity and positioning are adequately represented.
2. Its vision and intended future state reflect the Owner's objectives.
3. The Product overview communicates its general concept.
4. Intended audience references correctly reuse CPO-01 records.
5. The problem-solution narrative clearly describes the intended transformation.
6. The value proposition and benefits are supported by the envisioned capabilities.
7. Capabilities, features, behaviors and other functional records are consistently identified and related.
8. Product principles and experience philosophy are represented.
9. Product Analogues and Alternatives are correctly referenced.
10. Differentiation claims are appropriately qualified and supported.
11. Press release applicability has been addressed.
12. The Internal FAQ has been developed.
13. External FAQ content has been considered where applicable.
14. Discovery pace, breadth and depth are accurately represented.
15. Unexplored, deferred, excluded and unnecessary functionality are clearly distinguished.
16. Owner-reserved decisions remain appropriately proposed or confirmed.
17. Source and Status information are represented consistently.
18. The document conforms to the approved JSON Schema.
19. Cross-document and cross-record references are valid.
20. The resulting Product Vision is internally consistent and sufficiently comprehensive for the Owner's chosen level of detail.

The Runtime should present a concise review summary identifying:

- Important decisions requiring Owner confirmation.
- Significant assumptions.
- Unexplored areas.
- Intentionally deferred or excluded functionality.
- Material uncertainties.
- Any recommendations or concerns that remain unresolved.

The Owner must have an opportunity to review and correct the Product Vision.

Completion does not require every possible capability, feature, behavior or workflow to be documented.

The required level of detail is determined by the Owner's objectives and discovery preferences, subject to appropriate attention to material risks and uncertainties.

CPO-02 must not impose MVP scope limitations or create implementation commitments.

**The objective is to capture the richest and most coherent Product Vision the Owner wishes to develop, while preserving the flexibility to move quickly and begin prototyping without unnecessary discovery overhead.**

## 18. Authoring the Product Vision Publication

The CPO Runtime authors `product_vision.publication.md` from canonical `product_vision.json` using [publication_template.md](publication_template.md). It also renders `product_vision.md` with [template.md](template.md). Apply the shared [representation contract](../guide.md#124-canonical-json-and-markdown-rendering) and [production review](../guide.md#126-production-quality-and-reconciliation). The human-facing vision is a separate required companion for the full set regardless of press release applicability.

Answer what the complete envisioned Product is, how someone would experience it and why it matters. Make this companion expressive through established scenarios, important Owner language, connected interactions, feedback and consequences. Do not flatten distinctive behavior into feature labels or invent missing interactions to make a story smoother. Use §17.1's Product Vision Fidelity Review for the underlying meaning and again when assessing the publication.

Build a narrative from identity and inspiration through vision, audience and need, a representative experience, capabilities and functionality, differentiation, principles, significant workflows/use cases and relevant FAQs. Adapt order and local depth to the readers. Draw Product meaning primarily from CPO-02; resolve audience, analogy, alternatives and evidence against the specifically related CPO-01. Use established CPO-03 scope only to explain the initial subset, keeping pending proposals visible and the broader vision distinct from delivery promises.

Preserve the functional model: capabilities, features, behaviors, workflows, use cases, interaction patterns and capability relationships are independent, linked descriptions. A journey or conceptual relationship diagram can explain how they cooperate without inventing an implementation or decomposition hierarchy. Keep material constraints and tradeoffs, Discovery Coverage dimensions and the difference between unexplored, deferred, excluded and unnecessary areas visible. No particular illustration or publishing tool is required.

The §13.1 rule remains exact: canonical `press_release` is permitted and required only for `applicable` with Status `owner_confirmed_decision`, and prohibited otherwise. Proposed applicability, `undetermined`, null or `not_applicable` never permits one. The publication is not an alternative way to generate a prohibited press release. Internal and external FAQ material should suit the actual readers, preserving difficult answers and uncertainty; external FAQ remains conditional and Internal FAQ remains standard. Do not invent endorsements, adoption, uniqueness, investment invitations or public availability. Include a participation invitation only where canonical intent and current stage support it.

Identify every materially used canonical source and available revision evidence, without equating stable IDs or schema versions with content revisions. Review publication fidelity and newcomer comprehension independently. An unsupported promise or a newly discovered experience detail belongs back in discovery and canonical reconciliation, not solely in polished prose. After a canonical change, regenerate operational Markdown and review this publication and affected downstream deliverables under the shared revision rule.
