# Product Vision & PR/FAQ

**Governing question:** What is the complete envisioned Product, how would someone experience it, and why would it matter?

## Purpose

The Product Vision & PR/FAQ document describes the Product the Owner ultimately wants to create.

It transforms the initial concept and opportunity established during Product Definition into a comprehensive description of the proposed Product, including its purpose, intended audience, capabilities, functionality, User experience and overall value.

The document should provide enough substance that someone unfamiliar with the Product can understand what it is, what it does, how it works conceptually and why someone would want to use it.

## Why It Matters

A Product needs more than an explanation of the problem it intends to solve. It needs a clear and coherent description of the solution itself.

The Product Vision establishes a common understanding of:

- What the Product is intended to accomplish.
- What the Owner ultimately envisions creating.
- Who the Product is intended for and how they will use it.
- What capabilities and functionality the Product should provide.
- How the Product should behave and how Users should interact with it.
- What principles should guide its design and experience.
- What makes the Product valuable and how it relates to existing alternatives.

CPO-02 is the authoritative Product definition within the four-document set: identity, capabilities, functionality and intended experience. The CPO Runtime also authors a human-facing Product Vision from that canonical information, making its experiences and relationships understandable without creating another source of Product authority.

## Three Representations and Reading Route

The CPO Runtime produces `product_vision.json`, `product_vision.md` and `product_vision.publication.md` in the designated output workspace:

- **Canonical JSON:** Authoritative Product information, evidence, decisions and references under the existing schema and semantic rules.
- **Operational Markdown:** Faithfully rendered from JSON using [template.md](template.md), preserving structure, IDs, Source, Status and uncertainty; never independently maintained.
- **Human-facing Markdown:** Professionally authored from canonical information using [publication_template.md](publication_template.md). Show how the envisioned Product works as a whole through meaningful scenarios, interactions and consequences; distinguish the complete vision from the MVP and from implementation. It does not establish new Product facts or decisions.

Start with the [local Runtime guide](guide.md), [schema](schema.json) and both templates, following the [shared operating procedure](../guide.md#11-operating-procedure), [representation contract](../guide.md#124-canonical-json-and-markdown-rendering) and [production review](../guide.md#126-production-quality-and-reconciliation). Readers of a publication need not be Product Users or beneficiaries. Identify material canonical sources and their available revisions, and keep the three representations synchronized after changes. Optional exports do not replace the Markdown companion.

## What It Produces

The Product Vision & PR/FAQ produces a standardized document organized into eleven sections:

1. **Product Identity & Positioning:** Establishes the Product's name, category and basic identity.
2. **Product Vision:** Describes the Owner's long-term aspirations and intended future state.
3. **Product Overview & Concept:** Explains what the Product does and how it operates conceptually.
4. **Intended Audience & Use Context:** Identifies the intended audience and the circumstances in which they use or benefit from the Product.
5. **Problem-Solution Narrative:** Describes the transformation the Product intends to provide.
6. **Value Proposition & Benefits:** Explains the value the Product provides to its intended audience.
7. **Capabilities, Functionality & Experience:** Captures the Product's capabilities, features, behaviors, workflows, use cases and interaction patterns.
8. **Product Principles & Experience Philosophy:** Establishes the principles guiding the Product's design and behavior.
9. **Positioning & Differentiation:** Explains how the Product relates to existing alternatives and where meaningful differences exist.
10. **Press Release & Frequently Asked Questions:** Communicates the Product proposition through an optional hypothetical press release and internal and external FAQs.
11. **Discovery Coverage & Detail:** Records how extensively different aspects of the Product have been explored and the Owner's intentions concerning them.

## Adaptive Vision Discovery

The Product Vision process must accommodate Owners with very different levels of preparation and detail.

Some Owners may arrive with extensive documentation, detailed functionality and a well-developed vision. Others may simply want to describe an idea and get a prototype underway.

The CPO Runtime should adapt its discovery process to the Owner's preferred pace and level of detail.

It must balance two objectives:

- Capture as much of the Owner's vision as they wish to develop.
- Avoid overwhelming the Owner with unnecessary questions, exhaustive interviews or premature detail.

The Runtime considers both the breadth of the Product Vision and the depth established within individual areas.

Unexplored functionality must remain distinguishable from functionality that has been intentionally deferred, explicitly excluded or determined to be unnecessary.

The Owner should never be required to produce a comprehensive Product specification before beginning to develop a prototype.

## Complete Product Vision vs. MVP Scope

An important distinction exists between describing the Product the Owner ultimately envisions and deciding what will actually be delivered initially.

**CPO-02 describes the complete envisioned Product.**

The Owner may provide extensive details about capabilities, features, workflows, behaviors and interactions, regardless of whether those capabilities will be implemented immediately.

**CPO-03 establishes the MVP Scope & Non-Goals.**

It determines which portions of the broader Product Vision will be delivered in the initial release, which will be deferred and which will be excluded.

CPO-03 selects whole established CPO-02 features using `PV-FTR-` identifiers, considering their capability relationships without independently selecting or redefining capabilities.

The Product Vision should not be artificially restricted by anticipated MVP limitations.

## The CPO Runtime's Responsibility

The CPO Runtime is responsible for helping the Owner articulate and develop their Product Vision.

It should:

- Reuse relevant information established during the Product Opportunity Assessment.
- Investigate existing Products and technologies where appropriate.
- Help the Owner explore ideas, capabilities and functionality.
- Challenge contradictions and unsupported assumptions.
- Identify meaningful relationships between different Product capabilities.
- Preserve the Owner's intended experience and design principles.
- Maintain accurate discovery coverage and information provenance.
- Avoid confusing proposed functionality with implementation commitments.

The Runtime should be supportive without being sycophantic. Its responsibility is to help develop a coherent and defensible Product Vision, not simply agree with everything the Owner proposes.

The Owner retains authority over the Product's direction and fundamental vision.

## The Press Release & FAQ

The PR/FAQ component provides a way to communicate and critically examine the Product proposition.

The hypothetical press release describes the Product as if it had launched. Canonical `press_release` is permitted and required only when applicability is `applicable` with Status `owner_confirmed_decision`; it is prohibited in every other case. Proposed, undetermined, null or negative applicability never permits one. The authored human-facing Product Vision remains a required companion for the full output set regardless of applicability.

The FAQ is a standard component and includes two perspectives:

- **External FAQ:** Conditional material addressing relevant questions from prospective Users, customers, beneficiaries and other external stakeholders.
- **Internal FAQ:** Standard material addressing questions the Owner, Organization and people developing, operating or supporting the Product might ask.

Both should address difficult questions honestly. Unknown answers, limitations and unresolved concerns must be acknowledged rather than concealed or invented.

## Related Documents

The Product Vision & PR/FAQ is the second of four standardized Product Definition deliverables.

Its primary relationships are:

- **CPO-01 — Product Opportunity Assessment:** Establishes why the Product opportunity may be worthwhile and provides the foundational audience, analogue and alternative information.
- **CPO-03 — MVP Scope & Non-Goals:** Determines what portion of the complete Product Vision will actually be delivered initially.
- **CPO-04 — Validation Plan & Decision Criteria:** Establishes how the Product's objectives and important assumptions will be evaluated.

Information and record identifiers established in this document should be reused by subsequent deliverables rather than independently recreated.

## Intended Outcome

The completed Product Vision should provide a comprehensive and coherent description of the Product the Owner wants to create.

It should be detailed enough to communicate the Product to someone unfamiliar with it, support informed product and engineering discussions, and provide a foundation for determining what should be built first.

The resulting document should reflect the Owner's chosen level of discovery and detail without sacrificing accuracy, clarity or important considerations.

**The ultimate objective is to capture the richest and most coherent Product Vision the Owner wishes to develop, while preserving the flexibility to move quickly and begin prototyping without unnecessary discovery overhead.**
