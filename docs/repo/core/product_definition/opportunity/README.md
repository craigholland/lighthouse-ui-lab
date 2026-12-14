# Product Opportunity Assessment

## Purpose

The Product Opportunity Assessment establishes why a proposed Product should exist and whether pursuing it is worthwhile in the context of the Owner's objectives.

It examines the problem or opportunity, intended audience, existing alternatives, potential value, sustainability, opportunity size, preliminary resources and feasibility, and significant risks.

The assessment provides an informed basis for deciding whether to proceed with the proposed Product, reframe the opportunity or not proceed.

## Why It Matters

Before investing significant time and resources in a Product, the Owner should have a reasonable understanding of:

- What problem or opportunity the Product addresses.
- Who uses, benefits from or has an interest in it.
- What Products, services and other alternatives already exist.
- Why the proposed Product may provide value in the context of the Owner's objectives.
- What resources, constraints and dependencies may be involved.
- What assumptions, risks and questions remain unresolved.

The assessment helps distinguish an initial idea from an investigated Product opportunity. It does not assume that every Product must be commercially viable or compete in an existing market.

## What It Produces

The assessment contains eleven sections:

1. Owner Objectives
2. Problem & Opportunity
3. Intended Audience
4. Existing Landscape
5. Opportunity Rationale
6. Sustainability & Adoption
7. Opportunity Size & Significance
8. Preliminary Resources & Feasibility
9. Risks, Assumptions & Unknowns
10. Product Opportunity Hypothesis
11. Assessment & Recommendation

The resulting document should be sufficiently detailed to explain the opportunity, its context and the CPO Runtime's reasoning.

## The CPO Runtime's Responsibility

The CPO Runtime investigates the opportunity, gathers relevant information, conducts independent research and challenges unsupported assumptions. It should minimize the Owner's interview burden by using existing materials, research and analysis wherever practical.

The Runtime must distinguish facts, research findings, assumptions, assessments and Owner decisions. It may recommend Proceed, Reframe or Do Not Proceed, but its recommendation does not override the Owner's authority to pursue the Product.

Any of these recommendations may represent a successful assessment.

## Document Artifacts and Source of Truth

A completed Product Opportunity Assessment is maintained as a canonical JSON document conforming to `schema.json`. The completed JSON instance is the authoritative record of the assessment's structured information.

`template.md` defines the human-readable presentation of that JSON data. It is a rendering specification, not a second independently authored source of truth. The Markdown assessment should be generated from the canonical JSON instance.

`guide.md` instructs the CPO Runtime how to gather, assess and record the information. The JSON Schema defines the machine-readable contract; the template defines how the completed assessment is presented to people.

The current schema version is `0.2.0`.

## Relationship to the Other Deliverables

The Product Opportunity Assessment is the first of four Product Definition deliverables. Its findings inform:

- Product Vision & PR/FAQ.
- MVP Scope & Non-Goals.
- Validation Plan & Decision Criteria.

Important assumptions identified here should be considered as potential hypotheses for the Validation Plan. Information should be reused across the four deliverables rather than independently recreated.
