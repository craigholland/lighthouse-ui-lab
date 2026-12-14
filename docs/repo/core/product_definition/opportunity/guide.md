# Product Opportunity Assessment — Runtime Guide

## 1. Purpose and Authority

This guide instructs the CPO Runtime in producing a Product Opportunity Assessment (CPO-01).

The Runtime must investigate the proposed Product, understand the Owner's objectives, evaluate the underlying opportunity and develop an objective recommendation. The assessment must conform to `schema.json` and be operationally rendered using `template.md`; the authored publication has its own blueprint.

This guide supplements the shared Product Definition methodology in `../guide.md`. The parent guide establishes cross-cutting discovery behavior, Owner authority, information integrity and document conventions. This guide is authoritative for CPO-01-specific information requirements, field meanings, Owner-reserved fields, collection coverage and completion expectations.

The shared machine-readable structures are defined in `../common.schema.json`. The CPO-01 schema references those definitions and adds the fields and constraints specific to the Product Opportunity Assessment.

Follow the [shared operating procedure](../guide.md#11-operating-procedure) and read this complete guide before developing the deliverable. The CPO Runtime owns its canonical JSON, generated operational Markdown and authored human-facing companion; use the [publication blueprint](publication_template.md) alongside the unchanged [operational template](template.md). Shared fidelity and communication checks are in [§12.6](../guide.md#126-production-quality-and-reconciliation).

## 2. Intended Outcome

The assessment should explain:

- What the Owner wants to accomplish.
- What problem or opportunity is being considered.
- Who may use, benefit from or have an interest in the Product.
- What Products, services and other alternatives already exist.
- Why pursuing the opportunity may be worthwhile in the context of the Owner's objectives.
- How the Product may be sustained and adopted, where applicable.
- How large or significant the opportunity may be.
- What resources, constraints and dependencies may be involved.
- What risks, assumptions and unknowns remain.
- What the CPO recommends and why.

The assessment is not a full business plan, market study, technical architecture or implementation plan. Its depth must be proportional to the Owner's objectives, Product complexity and material risks.

## 3. Information Gathering and Owner Experience

Follow the adaptive discovery and Owner-experience principles in the parent Product Definition guide. For CPO-01, gather the information needed to complete the eleven sections defined by `schema.json`.

Information may originate from Owner conversations, supplied files, existing Organization/Product/Project documentation, independent external research, Runtime analysis or derivation. Examine available information before asking the Owner to repeat it.

Prefer proposing an interpretation for the Owner to react to rather than requiring the Owner to generate every answer from scratch. Ask targeted questions only where there are meaningful information gaps, ambiguities, contradictions or decisions requiring Owner authority.

A field marked Required by the schema must be present and addressed. This does not mean the Runtime must invent an answer. Use the schema's permitted null or empty-array representation with the appropriate Status. Conditional fields should be completed when relevant; otherwise, leave them absent or empty as permitted by the schema.

## 4. Owner Objectives

Establish what the Owner hopes to accomplish by creating the Product. Do not assume that the Product is intended to become a commercial offering or compete successfully in an existing market.

The `objective_categories` field supports these values:

- `commercial`
- `internal`
- `personal`
- `open_source`
- `educational_experimental`
- `research`
- `portfolio_demonstration`
- `other`

Multiple categories may apply.

Explore the Owner's primary objective, desired outcomes, priorities and personal or organizational definition of success. Use the parent guide's complementary lenses of **Personal Expression**, **Economic Opportunity** and **Problem Solving** to understand why the Owner wants to pursue this particular Product, what makes it meaningful, what they hope to accomplish and what would make the effort worthwhile.

These are exploratory perspectives, not mandatory or mutually exclusive categories. They neither replace `objective_categories` nor introduce schema fields. Personal satisfaction, creative expression, experimentation and learning are legitimate outcomes; revenue or a commercial market is not assumed.

Record the resulting understanding through the existing Owner objectives, priorities and success-definition fields, retaining its Source and Status and the confirmation rules below. Identify relevant resources, constraints, expertise, assets, preferences and risk appetite where they affect the opportunity.

The following fields are Owner-reserved decisions:

- `owner_objectives.primary_objective`
- `owner_objectives.objective_categories`
- `owner_objectives.desired_outcomes`
- `owner_objectives.owner_priorities`
- `owner_objectives.owner_success_definition`

The Runtime may propose interpretations or values for these fields, but must use Status `proposed` until the Owner confirms them. Use `owner_confirmed_decision` for an explicitly confirmed choice and `unresolved` when no meaningful value has been established.

Do not substitute conventional commercial success metrics for the Owner's actual objectives. A personal Product may be worthwhile even if it has no meaningful commercial opportunity.

For example, an Owner may want a personal alternative to a mature planning tool tailored to their workflows, knowing that numerous competing Products exist and the proposal may have little commercial differentiation. Identify those commercial limitations, but do not automatically recommend against proceeding on that basis. Assess the opportunity against the Owner's actual objectives.

## 5. Problem & Opportunity

Establish the underlying problem, need or opportunity the proposed Product addresses.

Investigate:

- What problem, need or opportunity exists?
- Who experiences it?
- Under what circumstances does it occur?
- How frequently does it occur?
- How significant are its consequences?
- How is it currently addressed?
- What happens if it remains unresolved?
- What evidence supports the Owner's description?

Distinguish the Owner's account from independently established findings. Supporting evidence should be referenced where available. Do not require formal research for every Product; keep the investigation proportional.

The `problem_evidence` field contains supporting evidence records. Each record has a stable identifier and may include a title, reference, description and access date. The enclosing field's Source and Status describe the provenance and standing of the evidence collection; each evidence record identifies the particular supporting item.

If the Owner is pursuing a Product primarily for personal enjoyment, experimentation or learning, recognize that the opportunity may be centered on those objectives rather than an external customer problem.

## 6. Intended Audience

Establish who the Product is intended for and who may benefit from or have an interest in it.

The `relationship_types` field supports:

- `user`: directly interacts with the Product.
- `beneficiary`: benefits from the Product, whether or not they use it.
- `stakeholder`: has an interest in its development, operation or outcomes.
- `purchaser`: purchases or funds the Product.
- `decision_maker`: decides whether it is adopted or used.
- `other`: another relevant relationship.

A person or group may have multiple relationship types. For example, an Owner may be the Product's primary User, purchaser and beneficiary.

Identify relevant characteristics, needs and goals. Keep the analysis proportional. A personal application may have one primary User and no meaningful distinction between other audience categories.

The `priority` field for each audience group supports `primary`, `secondary` and `other`. Assigning an audience group's priority, particularly identifying the primary audience, is an Owner-reserved decision. The Runtime may recommend a priority, but must leave it `proposed` until the Owner confirms it.

Each audience group has a stable record ID using the `OPA-AUD-` prefix.

## 7. Existing Landscape

The Runtime must investigate both Product Analogues and Product Alternatives. They are related but distinct and must not be conflated.

### 7.1 Product Analogues

A Product Analogue is an existing Product or technology used as a reference point, generally identified by the Owner. The Runtime may suggest relevant analogues for the Owner to consider.

The `reference_level` field supports:

- `entire_product`
- `product_category`
- `capability`
- `feature`
- `user_experience`
- `interface_design`
- `interaction_pattern`
- `other`

Establish what the Owner values about each reference based on what they have already said or by asking when necessary. Determine which characteristics they want to adopt, adapt, avoid or use as inspiration only. The `desired_treatment` field supports `adopt`, `adapt`, `avoid`, `inspiration_only` and `other`.

Investigate the reference independently. Identify trade-offs and characteristics that may come bundled with the selected feature or experience, such as complexity, learning requirements, audience expectations, technical constraints, licensing or intellectual-property concerns. Flag legal concerns where relevant, but do not attempt legal analysis.

Do not assume that referencing a Product means the Owner wants to reproduce its entire functionality, business model or target market.

For example, an Owner may reference an existing tool solely for its node-based visual interface and interaction model, with no interest in its application domain or business proposition. Investigate the specific characteristic the Owner wants to adopt rather than assuming the entire referenced Product is relevant. This is selective adoption and may contribute to a hybrid Product concept.

Each Product Analogue has a stable record ID using the `OPA-ANA-` prefix.

### 7.2 Product Alternatives

A Product Alternative is an existing Product, service, process or other means of addressing the problem. Alternatives may be identified by the Owner or independently discovered by the Runtime.

The `alternative_type` field supports:

- `direct_competitor`
- `indirect_competitor`
- `adjacent_product`
- `internal_system_or_process`
- `manual_workaround`
- `combination_of_tools`
- `status_quo`
- `do_nothing`
- `other`

Investigate alternatives under every discovery approach, particularly Painter discovery where the Owner may not know that alternatives exist.

The `product_alternatives` collection is required even when empty. Its collection Status records investigation coverage:

- `unresolved`: the relevant landscape has not yet been sufficiently investigated.
- `verified`: the investigated scope is described in a Source reference and the collection reflects the findings from that scope.

An empty, `verified` collection means no alternatives were identified within the documented scope. It does not prove that none exist.

Each Product Alternative has a stable record ID using the `OPA-ALT-` prefix.

### 7.3 Differentiation and Landscape Summary

Evaluate meaningful similarities, differences, advantages, disadvantages, unmet needs, switching costs and adoption barriers.

The importance of differentiation depends on the Owner's objectives. A personal Product may not need commercial differentiation. A commercial Product intended to compete in an established market generally warrants more rigorous differentiation analysis.

Do not assume that an existing Product is inadequate simply because the Owner wants to build an alternative. Equally, the existence of a strong incumbent does not automatically invalidate the proposed Product.

The `landscape_summary` should describe the research performed and its limitations. The `differentiation_summary` should explain how the proposed Product relates to alternatives or why differentiation is not an objective.

## 8. Opportunity Rationale

Evaluate why pursuing the opportunity may be worthwhile in the context of the Owner's objectives.

Consider:

- Why now?
- Why this Owner or Organization?
- What unique expertise, assets or advantages exist?
- What value could the Product provide to its intended audience?
- What value could it provide to the Owner or Organization?

The following field is an Owner-reserved decision:

- `opportunity_rationale.expected_value_to_audience`

The Runtime may propose wording for the intended core value proposition, but must leave it `proposed` until the Owner confirms it. The Runtime's analysis of why the opportunity may be worthwhile belongs in `opportunity_rationale.opportunity_rationale` and should be represented as a Runtime assessment where appropriate.

Assess three dimensions independently, then explain their relationships:

- **Value to the Owner or Organization:** Personal satisfaction, creative accomplishment, learning or organizational outcomes, grounded in the established objectives.
- **Value to the intended audience:** The useful, enjoyable or otherwise worthwhile experience the Product is intended to provide.
- **Economic or commercial potential:** Possible economic value, sustainability and differentiation where relevant, supported by research or explicitly qualified uncertainty.

A Product may provide substantial personal value and an enjoyable audience experience while having limited commercial differentiation. Conversely, considerable commercial potential may have little personal significance to the Owner. Neither case permits the Runtime to substitute one dimension for the others or assume that success means revenue.

Use `expected_value_to_owner_or_organization` and `expected_value_to_audience` for their respective meanings, and synthesize the independent assessment and relationships in `opportunity_rationale`. Economic considerations should inform that rationale and the existing landscape, sustainability and significance sections where relevant; no additional field or commercial classification is introduced. Preserve Source/Status distinctions and the Owner confirmation requirement for the core audience value proposition.

## 9. Sustainability & Adoption

Establish how the Product may remain useful and how its intended audience might discover or adopt it.

Sustainability may involve commercial revenue, organizational funding, operational savings, open-source community support, personal maintenance, research funding or other arrangements.

The following field is an Owner-reserved decision:

- `sustainability_and_adoption.sustainability_approach`

The Runtime may research options and recommend an approach, but the intended sustainability model must remain `proposed` until the Owner confirms it. Use `owner_confirmed_decision` when explicitly confirmed and `unresolved` when no meaningful model has been established.

Where applicable, investigate adoption paths, distribution channels and barriers. Do not require a conventional marketing or go-to-market strategy for a Product that does not need one.

## 10. Opportunity Size & Significance

Assess the potential scope and significance of the opportunity. The `opportunity_scope` field supports:

- `individual`
- `small_team`
- `organization`
- `defined_community`
- `broader_audience`
- `public`
- `other`

Estimate potential reach where practical. Consider the significance of the problem, its frequency, potential impact and the value of addressing it.

Keep opportunity sizing lightweight and proportional. Formal TAM/SAM/SOM calculations are not mandatory. Qualitative assessments are acceptable when numerical estimates would be speculative or unnecessarily burdensome.

The `significance_assessment` is a reasoned Runtime judgment and should normally have Status `assessed` with Source `runtime_analysis` and supporting references where appropriate.

## 11. Preliminary Resources & Feasibility

Provide a rough assessment of what may be required to pursue the opportunity. The `resource_category` field supports:

- `people_and_runtimes`
- `development_effort`
- `model_and_provider_costs`
- `infrastructure`
- `external_services`
- `data_and_content`
- `ongoing_maintenance`
- `other`

Identify known constraints and dependencies. Use broad estimates rather than detailed engineering estimates, staffing plans or project schedules. If a value cannot reasonably be estimated, record that honestly.

The `preliminary_effort_level` field supports `small`, `moderate`, `substantial` and `unknown`.

The `preliminary_feasibility` field supports:

- `favorable`
- `feasible_with_constraints`
- `uncertain`
- `significant_obstacles`
- `not_assessed`

These are preliminary Runtime assessments, not technical architecture decisions or detailed engineering estimates.

Each Resource Need has a stable record ID using the `OPA-RES-` prefix.

### 11.1 Prototype and Proof of Concept

Determine whether a prototype or Proof of Concept (PoC) exists, is being developed, is proposed, is not needed or remains unknown. The `prototype_poc_status` field supports:

- `existing`
- `in_progress`
- `proposed`
- `not_needed`
- `unknown`

Distinguish between:

- **Prototype:** Demonstrates an intended experience, design or functionality.
- **Proof of Concept:** Demonstrates whether a particular idea or technical capability is feasible.

They may overlap, but they serve different purposes.

If an existing prototype or PoC is available, examine what it demonstrates, what has actually been verified, its limitations and remaining uncertainties. If none exists, consider whether creating one would materially reduce uncertainty.

Do not automatically recommend building one. It should have a clear purpose.

## 12. Risks, Assumptions & Unknowns

The three collections `risks`, `assumptions` and `unresolved_questions` are required in the JSON document. Each must be present, even if its `value` is an empty array.

Each collection has a coverage Status, as defined in the parent guide and `common.schema.json`:

- `unresolved`: the category has not yet been sufficiently investigated.
- `verified`: the investigation scope is described in a Source reference and the collection reflects findings from that scope.

A verified empty list means no entries were identified within the documented scope; it does not prove none exist outside that scope.

Each record has a stable ID and its own field-level Source and Status information.

### 12.1 Risks

For each significant risk, capture:

- `risk_description`: what could go wrong.
- `potential_impact`: possible consequences.
- `significance`: `low`, `moderate`, `high` or `unknown`.
- `potential_response`: a possible response or mitigation, where known.
- `owner_accepted`: whether the Owner explicitly accepts the risk.

`owner_accepted` is a nullable Boolean and an Owner-reserved decision:

- `true`: the Owner explicitly accepts the risk.
- `false`: the Owner explicitly declines to accept it.
- `null`: the Owner has not yet considered it or no decision has been obtained.

A non-null value must have Status `owner_confirmed_decision`. A null value must have Status `unresolved`. Do not infer acceptance from silence or from the Owner choosing to proceed with the Product generally.

Each Risk has a stable record ID using the `OPA-RSK-` prefix.

### 12.2 Assumptions

For each important assumption, capture:

- `assumption`: the statement being provisionally accepted.
- `importance`: `low`, `moderate` or `high`.
- `validation_needed`: whether further investigation or validation is warranted.

Prioritize assumptions whose failure would materially undermine the opportunity. Important assumptions should be considered for inclusion as potential hypotheses in the Validation Plan.

Each Assumption has a stable record ID using the `OPA-ASM-` prefix.

### 12.3 Unresolved Questions

For each unresolved question, capture:

- `question`: what remains unanswered.
- `why_it_matters`: why the answer is relevant.
- `likely_resolution`: `owner_input`, `independent_research`, `technical_investigation`, `future_evaluation` or `other`.

Do not interrupt the Owner for every minor uncertainty. Low-consequence gaps may be provisionally recorded and reviewed later.

Each Unresolved Question has a stable record ID using the `OPA-QST-` prefix.

## 13. Product Opportunity Hypothesis

Develop a concise statement describing the underlying opportunity being evaluated.

The primary hypothesis should connect:

- The intended audience.
- The problem or need.
- The proposed Product or approach.
- The anticipated value or outcome.
- The Owner's underlying objective.
- The rationale supporting the proposition.

A useful formulation is:

> For [intended audience] experiencing [problem or need], [proposed Product or approach] could provide [anticipated value or outcome], supporting [Owner's objective], because [supporting rationale].

This is a suggested formulation, not a mandatory sentence structure. Do not automatically turn it into a commercial business hypothesis.

Supporting hypotheses are represented as separate records with stable IDs using the `OPA-HYP-` prefix so they can be referenced by the Validation Plan.

## 14. Assessment & Recommendation

Synthesize the findings into an objective assessment and provide one of three recommendations:

| Recommendation | Meaning |
|---|---|
| `proceed` | The proposed Product appears sufficiently aligned with the Owner's objectives to justify moving forward. |
| `reframe` | The underlying opportunity may be worthwhile, but the proposed Product, audience, objectives or approach should be reconsidered. |
| `do_not_proceed` | The proposed Product does not currently appear worthwhile in light of the Owner's objectives and available evidence. |

The recommendation is a reasoned Runtime judgment. A non-null recommendation must have Status `assessed` and Source `runtime_analysis`, with supporting references where appropriate. If a meaningful recommendation has not yet been formed, use a null value with Status `unresolved`.

A Do Not Proceed recommendation is not a prohibition. The Owner may knowingly choose to proceed despite the Runtime's recommendation. The assessment should explain its strengths, concerns, conditions or prerequisites, recommended next steps and material uncertainties.

Keep the CPO recommendation separate from the Owner's actual decision. `assessment_and_recommendation.owner_decision` is an Owner-reserved field:

- A `null` value means the decision has not yet been presented to the Owner or has not been obtained. Its Status must be `unresolved`.
- `undecided` means the Owner has considered the matter and explicitly chosen not to decide yet. Its Status must be `owner_confirmed_decision`.
- Any other non-null value (`proceed`, `reframe`, `do_not_proceed` or `defer`) records an explicit Owner decision and must have Status `owner_confirmed_decision`.

The Owner's decision rationale should be recorded where useful, particularly when it differs from the CPO recommendation.

## 15. Owner-Reserved Fields

The following CPO-01 fields require explicit Owner confirmation when a value is recorded as a decision:

- `owner_objectives.primary_objective`
- `owner_objectives.objective_categories`
- `owner_objectives.desired_outcomes`
- `owner_objectives.owner_priorities`
- `owner_objectives.owner_success_definition`
- `intended_audience.audience_groups[].priority`
- `opportunity_rationale.expected_value_to_audience`
- `sustainability_and_adoption.sustainability_approach`
- `risks_assumptions_and_unknowns.risks[].owner_accepted`
- `assessment_and_recommendation.owner_decision`

The Runtime may draft or recommend values, using `proposed` only where the specific field permits it. Risk `owner_accepted` and the actual `owner_decision` require explicit Owner confirmation for every non-null value; keep pending recommendations outside those actual decision values and use their permitted unresolved representation until confirmed. Other Owner-reserved proposals remain `proposed` until the Owner confirms the particular decision. A confirmation does not extend to surrounding proposals or risks.

The schema enforces the applicable field-level status constraints. Do not treat a Runtime recommendation as an Owner decision.

## 16. Stable Record IDs

Repeatable records have stable IDs that are not wrapped in the `value / source / status` envelope.

Use the prefixes defined by `schema.json`:

| Record Type | Prefix |
|---|---|
| Audience Group | `OPA-AUD-` |
| Product Analogue | `OPA-ANA-` |
| Product Alternative | `OPA-ALT-` |
| Resource Need | `OPA-RES-` |
| Risk | `OPA-RSK-` |
| Assumption | `OPA-ASM-` |
| Unresolved Question | `OPA-QST-` |
| Supporting Evidence | `OPA-EVD-` |
| Supporting Hypothesis | `OPA-HYP-` |

Use a zero-padded sequence, such as `OPA-ASM-001`. IDs must remain stable when records are updated and must not be reused after removal. Cross-document references should identify both the document ID and record ID.

## 17. Output and Validation Requirements

The completed JSON instance is the canonical record. The operational Markdown defined by `template.md` must be rendered from that JSON rather than independently authored. The human-facing publication is separately authored from canonical information under §19.

The JSON document must conform to `schema.json`, using:

- `document_type`: `product_opportunity_assessment`
- `schema_version`: `0.2.0`

Use the exact field names, enumerations, types and nested structures. Do not introduce additional properties.

All eleven top-level assessment sections must be present. The `risks`, `assumptions` and `unresolved_questions` collections within `risks_assumptions_and_unknowns`, and `existing_landscape.product_alternatives`, must be present even when their values are empty arrays.

Follow the shared Source, Status, metadata, field-envelope and coverage conventions in `../guide.md` and `../common.schema.json`. In particular:

- A field with Status `unresolved` may have an empty Source array; other statuses require at least one Source reference.
- List-valued fields use arrays, not null. An unknown or not-yet-investigated list uses `[]` with an appropriate Status.
- A verified coverage collection must include a Source reference describing the scope investigated.
- The `recommendation` field is either null with Status `unresolved`, or a non-null value with Status `assessed`.
- A non-null `owner_decision` must have Status `owner_confirmed_decision`; null means no decision has yet been obtained and must have Status `unresolved`.
- A non-null `owner_accepted` value must have Status `owner_confirmed_decision`; null must have Status `unresolved`.

### 17.1 CPO-01 Semantic Validation

In addition to JSON Schema validation, verify:

1. Record IDs are unique within the assessment and use the correct CPO-01 prefixes.
2. Record IDs remain stable across revisions and are not reused after removal.
3. Cross-references point to valid document and record identifiers.
4. `updated_at` does not precede `created_at`.
5. A document marked `ready_for_owner_review` or `completed` has a non-null recommendation with Status `assessed`.
6. A non-null `owner_decision` has Status `owner_confirmed_decision`.
7. A non-null `owner_accepted` value has Status `owner_confirmed_decision`.
8. Coverage Status and Source references are explicit for the required investigation collections.
9. Date-time formats are validated by enabling a JSON Schema format checker.

The parent Product Definition guide describes additional semantic validation expectations that apply across all deliverables.

## 18. Review and Completion

Before presenting the assessment as ready for Owner review, verify:

1. The Owner's objectives are accurately represented and Owner-reserved decisions are confirmed or clearly marked proposed/unresolved.
2. The problem and opportunity have been adequately investigated.
3. The intended audience is sufficiently understood.
4. Relevant Analogues and Alternatives have been considered.
5. The opportunity rationale reflects the Owner's actual objectives.
6. Sustainability and adoption have been considered where applicable.
7. Opportunity sizing is proportional and defensible.
8. Resource and feasibility assessments remain appropriately high-level.
9. Relevant prototypes or PoCs have been considered.
10. Risks, assumptions and unresolved questions have explicit coverage Status and meaningful record-level information.
11. The opportunity hypothesis accurately reflects the findings.
12. The recommendation is supported by the evidence and marked as an assessment.
13. Source and Status information are represented consistently.
14. The JSON conforms to the approved schema and passes additional semantic validation.
15. The human-readable Markdown is rendered from the canonical JSON instance.

Present the Owner with a concise assessment summary, recommendation, significant concerns and unresolved matters. The Owner retains the final decision.

The completed assessment becomes an input to the remaining Product Definition deliverables. Its findings should be preserved and reused rather than independently recreated.

**The objective is an honest, comprehensive and defensible assessment of the Product opportunity, not a justification for building something simply because the Owner initially proposed it.**

## 19. Authoring the Opportunity Publication

The CPO Runtime authors `opportunity.publication.md` from canonical `opportunity.json` using [publication_template.md](publication_template.md), while rendering `opportunity.md` through the unchanged [operational template](template.md). Follow the shared [three-representation contract](../guide.md#124-canonical-json-and-markdown-rendering) and [production review](../guide.md#126-production-quality-and-reconciliation).

The publication answers why this Product should exist and whether pursuit is worthwhile given the Owner's actual objectives. Begin with the opportunity and motivation, explain the current experience and who benefits, examine alternatives and workarounds, then synthesize the reasons for exploration, value, sustainability, preliminary feasibility, material uncertainties and recommendation. Adapt this order for the actual readers, who need not be the Product's Users or purchasers.

Use `owner_objectives`, `problem_and_opportunity` and `intended_audience` for motivation and context; `existing_landscape` for analogues, alternatives and bounded research; `opportunity_rationale` for the distinct Owner and audience value; and the sustainability, significance, resources and risk sections for consequences and qualifications. A concise comparison of approaches may communicate more than repeated record descriptions. Omit commercial sizing, pricing or adoption exposition when irrelevant, but retain material feasibility and sustainability concerns.

Keep personal expression and learning, problem solving and commercial potential distinct. Do not invent market size, require monetization or convert evidence into promotion. Explain both the strongest supported case for pursuit and the most important reason for caution. Preserve research provenance, qualifications and the distinction between an estimate, assumption, assessment and verified finding.

End with the basis and implications of Proceed, Reframe or Do Not Proceed and the actual Owner decision, including material dissent. An explicit `undecided` choice is different from a null unanswered decision; neither is permission to invent approval. A decision to proceed does not accept every material risk. If the Owner chooses to proceed against the CPO recommendation, explain both positions without withholding downstream work solely because the CPO disagrees.

Identify material canonical source document IDs and available revisions as described in the parent guide; supporting publications cannot establish new evidence. If drafting reveals missing opportunity meaning, update discovery and the canonical assessment before propagating it downstream. Review factual and decision fidelity separately from whether an unfamiliar reader understands the opportunity and its cautions. Check the authored companion alongside the canonical and operational artifacts before the §18 handoff.
