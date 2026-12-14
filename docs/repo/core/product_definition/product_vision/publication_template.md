# Product Vision — Publication Blueprint

## Reader, Question and Sources

Author `product_vision.publication.md` to answer: **What is the complete envisioned Product, how would someone experience it, and why would it matter?** Use canonical `product_vision.json` as the primary source, supported by the specifically related opportunity assessment and other canonical documents where relevant. Follow the [CPO-02 publication guidance](guide.md#18-authoring-the-product-vision-publication) and [shared review](../guide.md#126-production-quality-and-reconciliation).

This is the most expressive companion, but expression must preserve established Product meaning. Distinguish intended publication readers from Users and beneficiaries. Adapt terminology, depth and order to their needs, without assuming a pitch, investment solicitation or public release. The [operational template](template.md) serves a different purpose.

Use the route below flexibly. Combine, reorder or omit inapplicable sections while retaining important experience, limitations and decision states. These are editorial prompts, not new Product fields.

## Product at a Glance, Inspiration and Vision

Introduce the Product using `product_identity_and_positioning`, `product_vision` and `product_overview_and_concept`. Explain what it is, why it exists, its intended future state and the characteristics that make it recognizable. Preserve meaningful Owner terminology and the reasons behind distinctive choices.

Where inspiration helps explain the concept, use `positioning_and_differentiation.analogue_refs` and the referenced CPO-01 `OPA-ANA-` records. Explain selected characteristics, not wholesale imitation. Keep long-term aspirations distinct from established intended functionality and implementation commitments.

## Intended Audience and the Change in Their Experience

Connect `intended_audience_and_use_context`, `problem_solution_narrative` and `value_proposition_and_benefits`. Reuse the CPO-01 audience definitions instead of inventing a more marketable audience. Describe relevant circumstances, goals, current workarounds, the intended transformation and qualifications on value.

Communicate benefits as expected or evidenced according to their actual standing. Explain remaining limitations rather than suggesting that every need is solved.

## A Representative Experience

Build an understandable journey from established overview, workflows, use cases, behaviors and interaction patterns. Explain who acts, why, what the Product does, what feedback appears and what changes as a consequence. Show how features cooperate; feature names alone do not communicate experience.

Preserve relevant alternatives, failure cases, constraints, dependencies and tradeoffs. Do not invent interaction details to make a story flow. When important meaning is missing, revisit CPO-02 discovery before authoring the account. A journey diagram or clearly labeled conceptual illustration is useful if it clarifies relationships; it is not proof of implemented screens or technical feasibility.

## Capabilities, Functionality and Relationships

Use `capabilities_functionality_and_experience` and its stable IDs. Explain major capabilities, then the specific features and responses that make the representative experience possible. Keep capabilities, features, behaviors, workflows, use cases, interaction patterns and capability relationships distinct; they are connected descriptions, not a mandatory hierarchy.

Choose local depth according to significance and the Owner's pace. Include material consequences without reproducing every operational record. Use a relationship diagram where it improves understanding, labeling it as a conceptual account of the canonical model. Do not add architecture or dependencies that the sources do not establish.

## Principles, Differentiation and the Broader Vision

Use `product_principles_and_experience_philosophy` and `positioning_and_differentiation` to connect guiding principles to practical consequences. Explain compromises and supported differences from alternatives. Do not introduce unsupported uniqueness, adoption or performance claims.

Use `discovery_coverage_and_detail` to communicate what is explored, unresolved, intentionally deferred, explicitly excluded or determined unnecessary. Those states are not interchangeable. Explain how the broader vision extends beyond the current MVP using CPO-03 only when its selection is established, and label proposals separately from approved scope. Full-vision inclusion is not a delivery commitment.

## Questions, Conditional Press Release and Participation

Select useful questions from `press_release_and_faq`. Internal FAQ concerns serve the Owner and those developing or operating the Product; external questions serve prospective Users or other relevant outsiders. Keep difficult answers, limitations and unknowns honest. Do not publish an internal answer as an external promise without canonical support and appropriate audience context.

The hypothetical press release is permitted and required in canonical CPO-02 only when `press_release_applicability.value` is `applicable` and Status is `owner_confirmed_decision`; every other combination prohibits it. If used in this publication, identify it as hypothetical and preserve its canonical qualifications. Proposed, undetermined, absent or negative applicability never permits inventing one. This human-facing Product Vision remains required for the full output set regardless of press release applicability.

Include an invitation to participate only when the canonical intent, availability and audience support it. Otherwise end with the current vision and open attention. Do not fabricate testimonials, endorsements, availability, investment requests or a public launch.

## Source and Revision Context

Identify the primary CPO-02 document ID, available revision/history evidence and all other material canonical sources. Use actual available precision, not a schema version or stable document ID masquerading as an exact content revision. State revision limitations. Attribute evidence through the canonical records and preserve the scope of any research claims.

## Final Editorial Review

- Can a newcomer imagine the Product and explain why it matters?
- Are its distinctive language, interactions, relationships and consequences specific?
- Are future aspirations, full vision, MVP scope and implemented functionality distinguishable?
- Are Discovery Coverage, Owner decisions, difficult FAQs and material limitations preserved?
- Does the publication pass the guide's Product Vision Fidelity Review as well as source-traceability and readability review?

Correct unsupported promises at the canonical source before regenerating operational Markdown and revising this companion. Narrative polish cannot establish Product meaning.
