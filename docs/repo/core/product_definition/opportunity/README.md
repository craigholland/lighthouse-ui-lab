# Product Opportunity Assessment

**Governing question:** Why should this Product exist, and is pursuing it worthwhile given the Owner's actual objectives?

Use authorized Owner input, supplied materials and proportionate independent research. There is no preceding CPO deliverable; its findings become authoritative opportunity context for CPO-02, CPO-03 and CPO-04.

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

## Three Representations and Reading Route

The CPO Runtime produces `opportunity.json`, `opportunity.md` and `opportunity.publication.md` in the designated output workspace:

- **Canonical JSON:** Authoritative Product information, evidence, decisions and references under the existing schema and semantic rules.
- **Operational Markdown:** Faithfully rendered from JSON using [template.md](template.md), preserving structure, IDs, Source, Status and uncertainty; never independently maintained.
- **Human-facing Markdown:** Professionally authored from canonical information using [publication_template.md](publication_template.md). Explain the strongest supported case for pursuit and the most important reason for caution, preserving motivation, evidence and the actual Owner decision. It does not establish new Product facts or decisions.

Start with the [local Runtime guide](guide.md), [schema](schema.json) and both templates, following the [shared operating procedure](../guide.md#11-operating-procedure), [representation contract](../guide.md#124-canonical-json-and-markdown-rendering) and [production review](../guide.md#126-production-quality-and-reconciliation). Readers of a publication need not be Product Users or beneficiaries. Identify material canonical sources and their available revisions, and keep the three representations synchronized after changes. Optional exports do not replace the Markdown companion.

The current schema version is `0.2.0`.

## Relationship to the Other Deliverables

The Product Opportunity Assessment is the first of four Product Definition deliverables. Its findings inform:

- Product Vision & PR/FAQ.
- MVP Scope & Non-Goals.
- Validation Plan & Decision Criteria.

Important assumptions identified here should be considered as potential hypotheses for the Validation Plan. Information should be reused across the four deliverables rather than independently recreated.
