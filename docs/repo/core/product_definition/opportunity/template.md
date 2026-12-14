# Product Opportunity Assessment

> **Purpose:** Establish why the proposed Product should exist, evaluate the opportunity in the context of the Owner's objectives, and provide an evidence-informed recommendation.
>
> **Document type:** `product_opportunity_assessment`
> **Schema version:** `0.2.0`
>
> This template defines the human-readable rendering of a canonical JSON assessment. The completed JSON instance conforming to `schema.json` is the authoritative record. This Markdown document must be rendered from that JSON instance rather than maintained independently.

---

## Document Metadata

| Field | Value |
|---|---|
| Document ID | <!-- Field: metadata.document_id --> `[document_id]` |
| Document Type | <!-- Field: metadata.document_type --> `product_opportunity_assessment` |
| Schema Version | <!-- Field: metadata.schema_version --> `0.2.0` |
| Lifecycle Status | <!-- Field: metadata.lifecycle_status --> `[draft / in_progress / ready_for_owner_review / completed / superseded]` |
| Organization Reference | <!-- Field: metadata.organization_ref --> `[organization_ref]` |
| Product Reference | <!-- Field: metadata.product_ref --> `[product_ref or null]` |
| Created At | <!-- Field: metadata.created_at --> `[ISO 8601 date-time]` |
| Updated At | <!-- Field: metadata.updated_at --> `[ISO 8601 date-time]` |
| Supersedes | <!-- Field: metadata.supersedes --> `[List of earlier assessment document IDs, or empty]` |
| Superseded By | <!-- Field: metadata.superseded_by --> `[Replacement document ID, or null]` |

---

## 1. Owner Objectives

### 1.1 Primary Objective

<!-- Field: owner_objectives.primary_objective -->

[Describe the Owner's primary reason for creating the Product.]

_Status:_ `[proposed / owner_confirmed_decision / unresolved]`  
_Sources:_ `[Source references]`

### 1.2 Objective Categories

<!-- Field: owner_objectives.objective_categories -->

Select all applicable categories:

- `commercial`
- `internal`
- `personal`
- `open_source`
- `educational_experimental`
- `research`
- `portfolio_demonstration`
- `other`

_Status:_ `[proposed / owner_confirmed_decision / unresolved]`  
_Sources:_ `[Source references]`

### 1.3 Desired Outcomes

<!-- Field: owner_objectives.desired_outcomes -->

- [Desired outcome]
- [Desired outcome]

_Status:_ `[proposed / owner_confirmed_decision / unresolved]`  
_Sources:_ `[Source references]`

### 1.4 Owner Priorities

<!-- Field: owner_objectives.owner_priorities -->

- [Owner priority]
- [Owner priority]

_Status:_ `[proposed / owner_confirmed_decision / unresolved]`  
_Sources:_ `[Source references]`

### 1.5 Owner's Definition of Success

<!-- Field: owner_objectives.owner_success_definition -->

[Describe how the Owner personally or organizationally defines a successful outcome.]

_Status:_ `[proposed / owner_confirmed_decision / unresolved]`  
_Sources:_ `[Source references]`

---

## 2. Problem & Opportunity

### 2.1 Problem Statement

<!-- Field: problem_and_opportunity.problem_statement -->

[Clearly describe the problem, need or opportunity the proposed Product addresses.]

_Status:_ `[Status]`  
_Sources:_ `[Source references]`

### 2.2 Current Context

<!-- Field: problem_and_opportunity.current_context -->

[Describe the circumstances in which the problem or opportunity exists.]

_Status:_ `[Status]`  
_Sources:_ `[Source references]`

### 2.3 Problem Frequency

<!-- Field: problem_and_opportunity.problem_frequency -->

[Describe how frequently the problem occurs or the opportunity arises.]

_Status:_ `[Status]`  
_Sources:_ `[Source references]`

### 2.4 Problem Impact

<!-- Field: problem_and_opportunity.problem_impact -->

[Describe the severity, consequences or significance of the problem.]

_Status:_ `[Status]`  
_Sources:_ `[Source references]`

### 2.5 Current Workarounds

<!-- Field: problem_and_opportunity.current_workarounds -->

- [Existing workaround or alternative approach]
- [Existing workaround or alternative approach]

_Status:_ `[Status]`  
_Sources:_ `[Source references]`

### 2.6 Consequences If Unaddressed

<!-- Field: problem_and_opportunity.consequences_if_unaddressed -->

[Describe what happens if the problem remains unresolved.]

_Status:_ `[Status]`  
_Sources:_ `[Source references]`

### 2.7 Supporting Problem Evidence

<!-- Field: problem_and_opportunity.problem_evidence -->

Repeat for each supporting evidence item:

#### Evidence: `[title]`

- **Record ID:** <!-- Field: problem_and_opportunity.problem_evidence[].id --> `OPA-EVD-001`
- **Title:** <!-- Field: problem_and_opportunity.problem_evidence[].title --> `[Evidence title or null]`
- **Reference:** <!-- Field: problem_and_opportunity.problem_evidence[].reference --> `[URL, document ID, locator or null]`
- **Description:** <!-- Field: problem_and_opportunity.problem_evidence[].description --> `[What this evidence supports or establishes]`
- **Accessed At:** <!-- Field: problem_and_opportunity.problem_evidence[].accessed_at --> `[ISO 8601 date-time or null]`

Collection Status: `[Status]`  
Collection Sources: `[Source references]`

---

## 3. Intended Audience

### 3.1 Audience Summary

<!-- Field: intended_audience.audience_summary -->

[Describe the intended audience and the people or entities associated with the Product.]

_Status:_ `[Status]`  
_Sources:_ `[Source references]`

### 3.2 Audience Groups

<!-- Field: intended_audience.audience_groups -->

Repeat for each relevant audience group:

#### Audience Group: `[group_name]`

- **Record ID:** <!-- Field: intended_audience.audience_groups[].id --> `OPA-AUD-001`

**Group Name**  
<!-- Field: intended_audience.audience_groups[].group_name -->

[Name or description of the audience group.]  
_Status:_ `[Status]` · _Sources:_ `[Source references]`

**Relationship Types**  
<!-- Field: intended_audience.audience_groups[].relationship_types -->

Select all applicable values:

- `user`
- `beneficiary`
- `stakeholder`
- `purchaser`
- `decision_maker`
- `other`

_Status:_ `[Status]` · _Sources:_ `[Source references]`

**Characteristics**  
<!-- Field: intended_audience.audience_groups[].characteristics -->

[Relevant characteristics of this group.]  
_Status:_ `[Status]` · _Sources:_ `[Source references]`

**Needs and Goals**  
<!-- Field: intended_audience.audience_groups[].needs_and_goals -->

- [Need or goal]
- [Need or goal]

_Status:_ `[Status]` · _Sources:_ `[Source references]`

**Priority**  
<!-- Field: intended_audience.audience_groups[].priority -->

`[primary / secondary / other / null]`  
_Status:_ `[proposed / owner_confirmed_decision / unresolved]` · _Sources:_ `[Source references]`

Collection Status: `[Status]`  
Collection Sources: `[Source references]`

---

## 4. Existing Landscape

### 4.1 Product Analogues

<!-- Field: existing_landscape.product_analogues -->

Repeat for each relevant Product Analogue:

#### Product Analogue: `[reference_name]`

- **Record ID:** <!-- Field: existing_landscape.product_analogues[].id --> `OPA-ANA-001`

**Reference Name**  
<!-- Field: existing_landscape.product_analogues[].reference_name -->

[Name of the referenced Product or technology.]  
_Status:_ `[Status]` · _Sources:_ `[Source references]`

**Reference Level**  
<!-- Field: existing_landscape.product_analogues[].reference_level -->

`[entire_product / product_category / capability / feature / user_experience / interface_design / interaction_pattern / other / null]`  
_Status:_ `[Status]` · _Sources:_ `[Source references]`

**Aspects of Interest**  
<!-- Field: existing_landscape.product_analogues[].aspects_of_interest -->

- [Capability, feature, experience or characteristic]
- [Capability, feature, experience or characteristic]

_Status:_ `[Status]` · _Sources:_ `[Source references]`

**Desired Treatment**  
<!-- Field: existing_landscape.product_analogues[].desired_treatment -->

Select all applicable values:

- `adopt`
- `adapt`
- `avoid`
- `inspiration_only`
- `other`

_Status:_ `[Status]` · _Sources:_ `[Source references]`

**Runtime Analysis**  
<!-- Field: existing_landscape.product_analogues[].runtime_analysis -->

[Independent analysis of the reference, including relevant trade-offs, limitations and implications.]  
_Status:_ `[assessed / unresolved]` · _Sources:_ `[Source references]`

Collection Status: `[Status]`  
Collection Sources: `[Source references]`

### 4.2 Product Alternatives

<!-- Field: existing_landscape.product_alternatives -->

Repeat for each relevant Product Alternative:

#### Product Alternative: `[alternative_name]`

- **Record ID:** <!-- Field: existing_landscape.product_alternatives[].id --> `OPA-ALT-001`

**Alternative Name**  
<!-- Field: existing_landscape.product_alternatives[].alternative_name -->

[Name of the Product, service or alternative approach.]  
_Status:_ `[Status]` · _Sources:_ `[Source references]`

**Alternative Type**  
<!-- Field: existing_landscape.product_alternatives[].alternative_type -->

`[direct_competitor / indirect_competitor / adjacent_product / internal_system_or_process / manual_workaround / combination_of_tools / status_quo / do_nothing / other / null]`  
_Status:_ `[Status]` · _Sources:_ `[Source references]`

**Description**  
<!-- Field: existing_landscape.product_alternatives[].description -->

[Describe what the alternative provides or how it addresses the problem.]  
_Status:_ `[Status]` · _Sources:_ `[Source references]`

**Strengths**  
<!-- Field: existing_landscape.product_alternatives[].strengths -->

- [Strength]
- [Strength]

_Status:_ `[Status]` · _Sources:_ `[Source references]`

**Limitations**  
<!-- Field: existing_landscape.product_alternatives[].limitations -->

- [Limitation]
- [Limitation]

_Status:_ `[Status]` · _Sources:_ `[Source references]`

**Relevance**  
<!-- Field: existing_landscape.product_alternatives[].relevance -->

[Explain how this alternative compares with the proposed Product and the Owner's objectives.]  
_Status:_ `[assessed / unresolved]` · _Sources:_ `[Source references]`

Collection Coverage Status: `[verified / unresolved]`  
Investigation Scope and Sources: `[Source references; describe what was searched or considered]`

### 4.3 Landscape Summary

<!-- Field: existing_landscape.landscape_summary -->

[Summarize the existing landscape, the alternatives identified and the scope or limitations of the research.]  
_Status:_ `[Status]`  
_Sources:_ `[Source references]`

### 4.4 Differentiation Summary

<!-- Field: existing_landscape.differentiation_summary -->

[Explain how the proposed Product differs from existing alternatives, or why differentiation is not an objective.]  
_Status:_ `[Status]`  
_Sources:_ `[Source references]`

---

## 5. Opportunity Rationale

### 5.1 Why Now?

<!-- Field: opportunity_rationale.why_now -->

[Explain why pursuing the opportunity makes sense at this time.]  
_Status:_ `[Status]`  
_Sources:_ `[Source references]`

### 5.2 Why This Owner or Organization?

<!-- Field: opportunity_rationale.why_this_owner_or_organization -->

[Explain why this Owner or Organization may be particularly suited to pursue the opportunity.]  
_Status:_ `[Status]`  
_Sources:_ `[Source references]`

### 5.3 Unique Advantages

<!-- Field: opportunity_rationale.unique_advantages -->

- [Relevant expertise, asset or advantage]
- [Relevant expertise, asset or advantage]

_Status:_ `[Status]`  
_Sources:_ `[Source references]`

### 5.4 Expected Value to Audience

<!-- Field: opportunity_rationale.expected_value_to_audience -->

[Describe the anticipated value provided to the intended audience.]  
_Status:_ `[proposed / owner_confirmed_decision / unresolved]`  
_Sources:_ `[Source references]`

### 5.5 Expected Value to Owner or Organization

<!-- Field: opportunity_rationale.expected_value_to_owner_or_organization -->

[Describe the anticipated value to the Owner or Organization.]  
_Status:_ `[Status]`  
_Sources:_ `[Source references]`

### 5.6 Opportunity Rationale

<!-- Field: opportunity_rationale.opportunity_rationale -->

[Explain why pursuing the opportunity may be worthwhile in the context of the Owner's objectives.]  
_Status:_ `[Status]`  
_Sources:_ `[Source references]`

---

## 6. Sustainability & Adoption

### 6.1 Sustainability Approach

<!-- Field: sustainability_and_adoption.sustainability_approach -->

[Describe how the Product may be maintained, supported, funded or otherwise sustained.]  
_Status:_ `[proposed / owner_confirmed_decision / unresolved]`  
_Sources:_ `[Source references]`

### 6.2 Adoption Path

<!-- Field: sustainability_and_adoption.adoption_path -->

[Describe how the intended audience might discover, obtain or begin using the Product.]  
_Status:_ `[Status]`  
_Sources:_ `[Source references]`

### 6.3 Adoption Channels

<!-- Field: sustainability_and_adoption.adoption_channels -->

- [Potential adoption or distribution channel]
- [Potential adoption or distribution channel]

_Status:_ `[Status]`  
_Sources:_ `[Source references]`

### 6.4 Adoption Barriers

<!-- Field: sustainability_and_adoption.adoption_barriers -->

- [Potential adoption barrier]
- [Potential adoption barrier]

_Status:_ `[Status]`  
_Sources:_ `[Source references]`

### 6.5 Ongoing Operational Needs

<!-- Field: sustainability_and_adoption.ongoing_operational_needs -->

- [Ongoing service, maintenance or resource requirement]
- [Ongoing service, maintenance or resource requirement]

_Status:_ `[Status]`  
_Sources:_ `[Source references]`

---

## 7. Opportunity Size & Significance

### 7.1 Opportunity Scope

<!-- Field: opportunity_size_and_significance.opportunity_scope -->

Select all applicable values:

- `individual`
- `small_team`
- `organization`
- `defined_community`
- `broader_audience`
- `public`
- `other`

_Status:_ `[Status]`  
_Sources:_ `[Source references]`

### 7.2 Estimated Reach

<!-- Field: opportunity_size_and_significance.estimated_reach -->

[Provide a qualitative or quantitative estimate of the potential audience or affected population, where practical.]  
_Status:_ `[Status]`  
_Sources:_ `[Source references]`

### 7.3 Significance Assessment

<!-- Field: opportunity_size_and_significance.significance_assessment -->

[Assess the overall size, importance and potential impact of the opportunity.]  
_Status:_ `[assessed / unresolved]`  
_Sources:_ `[Source references]`

---

## 8. Preliminary Resources & Feasibility

### 8.1 Preliminary Resource Summary

<!-- Field: preliminary_resources_and_feasibility.preliminary_resource_summary -->

[Provide a high-level overview of the resources that may be required.]  
_Status:_ `[Status]`  
_Sources:_ `[Source references]`

### 8.2 Preliminary Effort Level

<!-- Field: preliminary_resources_and_feasibility.preliminary_effort_level -->

`[small / moderate / substantial / unknown / null]`  
_Status:_ `[Status]`  
_Sources:_ `[Source references]`

### 8.3 Resource Needs

<!-- Field: preliminary_resources_and_feasibility.resource_needs -->

Repeat for each relevant resource:

#### Resource: `[description]`

- **Record ID:** <!-- Field: preliminary_resources_and_feasibility.resource_needs[].id --> `OPA-RES-001`

**Resource Category**  
<!-- Field: preliminary_resources_and_feasibility.resource_needs[].resource_category -->

`[people_and_runtimes / development_effort / model_and_provider_costs / infrastructure / external_services / data_and_content / ongoing_maintenance / other / null]`  
_Status:_ `[Status]` · _Sources:_ `[Source references]`

**Description**  
<!-- Field: preliminary_resources_and_feasibility.resource_needs[].description -->

[Describe the resource and why it may be needed.]  
_Status:_ `[Status]` · _Sources:_ `[Source references]`

**Rough Estimate**  
<!-- Field: preliminary_resources_and_feasibility.resource_needs[].rough_estimate -->

[Provide a rough estimate or null if unknown.]  
_Status:_ `[Status]` · _Sources:_ `[Source references]`

Collection Status: `[Status]`  
Collection Sources: `[Source references]`

### 8.4 Constraints

<!-- Field: preliminary_resources_and_feasibility.constraints -->

- [Known limitation or constraint]
- [Known limitation or constraint]

_Status:_ `[Status]`  
_Sources:_ `[Source references]`

### 8.5 Dependencies

<!-- Field: preliminary_resources_and_feasibility.dependencies -->

- [External service, technology, resource or prerequisite]
- [External service, technology, resource or prerequisite]

_Status:_ `[Status]`  
_Sources:_ `[Source references]`

### 8.6 Preliminary Feasibility

<!-- Field: preliminary_resources_and_feasibility.preliminary_feasibility -->

`[favorable / feasible_with_constraints / uncertain / significant_obstacles / not_assessed / null]`  
_Status:_ `[Status]`  
_Sources:_ `[Source references]`

### 8.7 Prototype / Proof of Concept Status

<!-- Field: preliminary_resources_and_feasibility.prototype_poc_status -->

`[existing / in_progress / proposed / not_needed / unknown / null]`  
_Status:_ `[Status]`  
_Sources:_ `[Source references]`

### 8.8 Prototype / Proof of Concept Summary

<!-- Field: preliminary_resources_and_feasibility.prototype_poc_summary -->

[Describe existing or proposed prototypes or PoCs, their purpose and what they demonstrate.]  
_Status:_ `[Status]`  
_Sources:_ `[Source references]`

### 8.9 Prototype / Proof of Concept Findings

<!-- Field: preliminary_resources_and_feasibility.prototype_poc_findings -->

[Describe demonstrated capabilities, findings, limitations and remaining uncertainties.]  
_Status:_ `[Status]`  
_Sources:_ `[Source references]`

### 8.10 Prototype / Proof of Concept Recommendation

<!-- Field: preliminary_resources_and_feasibility.prototype_poc_recommendation -->

[Explain whether a prototype or PoC would be useful or necessary to reduce uncertainty, and why.]  
_Status:_ `[assessed / unresolved]`  
_Sources:_ `[Source references]`

---

## 9. Risks, Assumptions & Unknowns

The three collections below are required. Their collection-level Status records investigation coverage. Each record also carries field-level Source and Status information.

### 9.1 Risks

<!-- Field: risks_assumptions_and_unknowns.risks -->

**Collection Coverage Status:** `[verified / unresolved]`  
**Investigation Scope and Sources:** `[Describe the scope examined and provide source references. An empty verified list means no risks were identified within that scope.]`

Repeat for each identified risk:

#### Risk: `[risk_description]`

- **Record ID:** <!-- Field: risks_assumptions_and_unknowns.risks[].id --> `OPA-RSK-001`

**Risk Description**  
<!-- Field: risks_assumptions_and_unknowns.risks[].risk_description -->

[Describe what could go wrong.]  
_Status:_ `[Status]` · _Sources:_ `[Source references]`

**Potential Impact**  
<!-- Field: risks_assumptions_and_unknowns.risks[].potential_impact -->

[Describe the potential consequences.]  
_Status:_ `[Status]` · _Sources:_ `[Source references]`

**Significance**  
<!-- Field: risks_assumptions_and_unknowns.risks[].significance -->

`[low / moderate / high / unknown / null]`  
_Status:_ `[Status]` · _Sources:_ `[Source references]`

**Potential Response**  
<!-- Field: risks_assumptions_and_unknowns.risks[].potential_response -->

[Describe a possible response or mitigation, where known.]  
_Status:_ `[Status]` · _Sources:_ `[Source references]`

**Owner Accepted**  
<!-- Field: risks_assumptions_and_unknowns.risks[].owner_accepted -->

`[true / false / null]`  
_Status:_ `[owner_confirmed_decision / unresolved]` · _Sources:_ `[Source references]`

### 9.2 Assumptions

<!-- Field: risks_assumptions_and_unknowns.assumptions -->

**Collection Coverage Status:** `[verified / unresolved]`  
**Investigation Scope and Sources:** `[Describe the scope examined and provide source references. An empty verified list means no assumptions were identified within that scope.]`

Repeat for each important assumption:

#### Assumption: `[assumption]`

- **Record ID:** <!-- Field: risks_assumptions_and_unknowns.assumptions[].id --> `OPA-ASM-001`

**Assumption**  
<!-- Field: risks_assumptions_and_unknowns.assumptions[].assumption -->

[Describe the statement being provisionally accepted.]  
_Status:_ `[Status]` · _Sources:_ `[Source references]`

**Importance**  
<!-- Field: risks_assumptions_and_unknowns.assumptions[].importance -->

`[low / moderate / high / null]`  
_Status:_ `[Status]` · _Sources:_ `[Source references]`

**Validation Needed**  
<!-- Field: risks_assumptions_and_unknowns.assumptions[].validation_needed -->

`[true / false / null]`  
_Status:_ `[Status]` · _Sources:_ `[Source references]`

### 9.3 Unresolved Questions

<!-- Field: risks_assumptions_and_unknowns.unresolved_questions -->

**Collection Coverage Status:** `[verified / unresolved]`  
**Investigation Scope and Sources:** `[Describe the scope examined and provide source references. An empty verified list means no unresolved questions were identified within that scope.]`

Repeat for each unresolved question:

#### Question: `[question]`

- **Record ID:** <!-- Field: risks_assumptions_and_unknowns.unresolved_questions[].id --> `OPA-QST-001`

**Question**  
<!-- Field: risks_assumptions_and_unknowns.unresolved_questions[].question -->

[Describe what remains unanswered.]  
_Status:_ `[Status]` · _Sources:_ `[Source references]`

**Why It Matters**  
<!-- Field: risks_assumptions_and_unknowns.unresolved_questions[].why_it_matters -->

[Explain why the answer is relevant.]  
_Status:_ `[Status]` · _Sources:_ `[Source references]`

**Likely Resolution**  
<!-- Field: risks_assumptions_and_unknowns.unresolved_questions[].likely_resolution -->

`[owner_input / independent_research / technical_investigation / future_evaluation / other / null]`  
_Status:_ `[Status]` · _Sources:_ `[Source references]`

---

## 10. Product Opportunity Hypothesis

### 10.1 Primary Opportunity Hypothesis

<!-- Field: product_opportunity_hypothesis.primary_opportunity_hypothesis -->

[Describe the opportunity, intended audience, proposed value and Owner's objectives.]

A useful formulation is:

> For [intended audience] experiencing [problem or need], [proposed Product or approach] could provide [anticipated value or outcome], supporting [Owner's objective], because [supporting rationale].

_Status:_ `[assessed / proposed / unresolved]`  
_Sources:_ `[Source references]`

### 10.2 Supporting Hypotheses

<!-- Field: product_opportunity_hypothesis.supporting_hypotheses -->

Repeat for each supporting hypothesis:

#### Supporting Hypothesis: `[hypothesis]`

- **Record ID:** <!-- Field: product_opportunity_hypothesis.supporting_hypotheses[].id --> `OPA-HYP-001`

**Hypothesis**  
<!-- Field: product_opportunity_hypothesis.supporting_hypotheses[].hypothesis -->

[Describe the supporting proposition.]  
_Status:_ `[Status]` · _Sources:_ `[Source references]`

Collection Status: `[Status]`  
Collection Sources: `[Source references]`

---

## 11. Assessment & Recommendation

### 11.1 Assessment Summary

<!-- Field: assessment_and_recommendation.assessment_summary -->

[Synthesize the findings and provide an overall assessment of the opportunity.]  
_Status:_ `[assessed / unresolved]`  
_Sources:_ `[Source references]`

### 11.2 CPO Recommendation

<!-- Field: assessment_and_recommendation.recommendation -->

Select one:

- `proceed`
- `reframe`
- `do_not_proceed`
- `null` while insufficient information exists to form a meaningful recommendation

**Selected Value:** `[Recommendation]`  
_Status:_ `[assessed / unresolved]`  
_Sources:_ `[Source references]`

### 11.3 Recommendation Rationale

<!-- Field: assessment_and_recommendation.recommendation_rationale -->

[Explain why the CPO reached this recommendation, including the most important supporting evidence and uncertainties.]  
_Status:_ `[assessed / unresolved]`  
_Sources:_ `[Source references]`

### 11.4 Strengths

<!-- Field: assessment_and_recommendation.strengths -->

- [Significant strength]
- [Significant strength]

_Status:_ `[Status]`  
_Sources:_ `[Source references]`

### 11.5 Concerns

<!-- Field: assessment_and_recommendation.concerns -->

- [Significant concern]
- [Significant concern]

_Status:_ `[Status]`  
_Sources:_ `[Source references]`

### 11.6 Conditions or Prerequisites

<!-- Field: assessment_and_recommendation.conditions_or_prerequisites -->

- [Condition or prerequisite]
- [Condition or prerequisite]

_Status:_ `[Status]`  
_Sources:_ `[Source references]`

### 11.7 Recommended Next Steps

<!-- Field: assessment_and_recommendation.recommended_next_steps -->

- [Recommended action]
- [Recommended action]

_Status:_ `[Status]`  
_Sources:_ `[Source references]`

### 11.8 Owner Decision

<!-- Field: assessment_and_recommendation.owner_decision -->

Select one:

- `proceed`
- `reframe`
- `do_not_proceed`
- `defer`
- `undecided`
- `null` if the decision has not yet been presented or obtained

**Selected Value:** `[Owner decision]`  
_Status:_ `[owner_confirmed_decision / unresolved]`  
_Sources:_ `[Source references]`

`undecided` means the Owner has considered the matter and explicitly chosen not to decide yet. `null` means no decision has yet been obtained.

### 11.9 Owner Decision Rationale

<!-- Field: assessment_and_recommendation.owner_decision_rationale -->

[Explain the Owner's decision, particularly when it differs from the CPO recommendation.]  
_Status:_ `[Status]`  
_Sources:_ `[Source references]`

---

## Assessment Completion Summary

This summary is rendered from the canonical JSON data; it is not an additional schema section.

- **CPO Recommendation:** `[Proceed / Reframe / Do Not Proceed / Not yet assessed]`
- **Owner Decision:** `[Proceed / Reframe / Do Not Proceed / Defer / Undecided / Not yet obtained]`
- **Significant Assumptions:** `[Count or concise summary]`
- **Material Risks:** `[Count or concise summary]`
- **Unresolved Questions:** `[Count or concise summary]`
- **Lifecycle Status:** `[Lifecycle status]`
