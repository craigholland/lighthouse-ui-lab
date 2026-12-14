# Product Definition

## Purpose

Product Definition is the process of transforming an initial idea, concept or business opportunity into a comprehensive and well-defined Product proposition.

The objective is to help the Owner understand what they want to build, why they want to build it, who it serves, what makes it valuable, and how its success will be evaluated.

The process is guided by the CPO (Chief Product Officer) Role, which is responsible for investigating the opportunity, challenging assumptions, conducting research and helping the Owner develop a coherent Product vision.

The CPO Runtime acts as an informed and intellectually independent partner. Its responsibility is not simply to agree with the Owner or produce documents that make an initial idea sound appealing. It must investigate, question, challenge and provide objective recommendations.

The Owner retains decision authority over the Product and its direction.

## The Four Deliverables

Product Definition produces four standardized documents that collectively describe the proposed Product.

### 1. Product Opportunity Assessment

**Why should this Product exist?**

Establishes the problem or opportunity the Product intends to address, who experiences that problem, what alternatives already exist, and why pursuing the opportunity may be worthwhile.

It examines the Owner's objectives, intended audience, existing solutions, potential value, sustainability, resources and significant risks.

It concludes with an objective recommendation to Proceed, Reframe or Do Not Proceed. The recommendation does not override the Owner's decision authority.

### 2. Product Vision & PR/FAQ

**What are we proposing to build, and why will people care?**

Describes the intended Product, its value proposition, intended audience, primary capabilities and differentiation from existing alternatives.

It may include a hypothetical press release and associated Frequently Asked Questions to communicate the intended Product experience and address anticipated questions and objections.

### 3. MVP Scope & Non-Goals

**What are we actually building first?**

Establishes the Owner-approved subset of foundational features from the Product Vision that will constitute the initial MVP. It identifies which features are included, deferred or excluded from the initial release, explains why the selected features collectively represent a meaningful initial Product, and establishes the conditions for completing and approving the MVP scope.

It identifies what must be delivered to accomplish the MVP's objectives and prevents unnecessary expansion of the initial scope.

### 4. Validation Plan & Decision Criteria

**How will we determine whether it worked?**

Defines the hypotheses, measurements, evaluation methods and decision criteria used to determine whether the Product has achieved its intended objectives.

It establishes how important assumptions will be tested and the conditions under which the Owner or Organization should continue investing, expand, pivot or discontinue the initiative.

## How Product Definition Works

Product Definition does not require the Owner to arrive with a fully developed Product concept.

The process can begin with existing documentation, a loosely articulated idea or an entirely blank slate. These starting points are not mutually exclusive.

The CPO Runtime guides the Owner through an adaptive discovery process, gathering information, conducting independent research, identifying unanswered questions and challenging assumptions.

Existing Products and technologies may be used as inspiration or reference points. The Owner may wish to reproduce, modify, combine or selectively adopt individual characteristics of existing Products.

The Runtime should also independently investigate existing alternatives that the Owner may not know about.

The discovery process is collaborative, but the CPO Runtime is expected to exercise independent judgment rather than simply agree with the Owner.

## The Intended Outcome

The four deliverables should collectively provide a sufficiently comprehensive understanding of the proposed Product to:

- Explain the Product to someone unfamiliar with it.
- Establish its underlying objectives and rationale.
- Describe its intended audience and value proposition.
- Explain its capabilities, requirements and boundaries.
- Explain how it relates to and differs from existing alternatives.
- Identify significant assumptions, risks and unresolved questions.
- Support downstream product and engineering decisions.
- Withstand informed and critical scrutiny.
- Support an honest and persuasive explanation of the Product and its merits.

The resulting Product Definition should preserve the Owner's important intentions, distinctive characteristics and intended experiences with meaningful specificity and internal consistency. Its canonical JSON and operational Markdown support structured organizational and Runtime consumption. Separate human-facing publications can communicate that established information through narrative and design without becoming additional canonical Product Definition deliverables.

The Product Definition process does not determine whether the Owner is permitted to pursue the Product. It provides an informed assessment and recommendation; the Owner retains the final decision.

## Document Artifacts and Source of Truth

Each of the four deliverables has its own directory containing:

- `README.md` — Explains the purpose of the deliverable.
- `guide.md` — Provides the Runtime's specific instructions.
- `schema.json` — Defines its machine-readable structure and validation requirements.
- `template.md` — Defines its human-readable presentation.

Three representations serve different purposes.

### Canonical JSON

The four JSON documents remain the authoritative, machine-readable Product Definition and source of truth. They preserve structured information, stable record identifiers, Source and Status information, Owner decisions, relationships between Product elements, cross-document references and document revision information under the existing metadata and history conventions.

The shared `common.schema.json` defines reusable structures and conventions used by all four deliverable schemas.

### Operational Markdown

Each canonical JSON document has a corresponding Markdown representation generated from that data using its associated `template.md`. It makes structured Product information readable and accessible to Runtimes and organizational Roles.

The field-oriented presentation is deliberate. Operational Markdown is not required to be a polished, narrative-driven publication, and it must not be independently maintained as a competing source of truth.

### Published Human-Facing Documents

A separate downstream **Editorial & Publication** capability is intended to transform canonical Product Definition information into professionally written and designed publications for human audiences. It may reorganize, synthesize and narratively present information from multiple canonical documents, while remaining traceable to the exact source documents and revisions.

Published documents do not replace canonical JSON or operational Markdown and do not establish competing Product authority. Editorial changes cannot independently establish new Product facts or Owner decisions. Publications must distinguish existing functionality, planned functionality, future aspirations and unresolved ideas.

The **Master Product Vision** is the primary human-facing publication. Optional audience-specific derivatives may subsequently serve investors, contributors, collaborators, prospective Users or other relevant audiences. These derivatives are not mandatory. The detailed Editorial & Publication methodology will be established separately.

## The Owner and the CPO Runtime

The Owner provides the vision and makes the important decisions.

The CPO Runtime performs the investigative, analytical, research and conceptual work necessary to turn that vision into a coherent, researched and defensible Product proposition.

The Runtime is expected to be supportive without being sycophantic, candid without being needlessly adversarial, and intellectually independent without attempting to assume the Owner's authority.

**The ultimate objective is comprehensive Product Definition with minimal burden placed on the Owner.**
