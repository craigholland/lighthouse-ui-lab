# Validation Plan and Decision Criteria — Publication Blueprint

## Reader, Question and Sources

Author `validation_criteria.publication.md` to answer: **What do we want to learn, what evidence would answer it, and what decisions might follow?** The primary source is canonical `validation_criteria.json`, supported by the specifically related CPO-01, CPO-02 and CPO-03 documents. Follow the [CPO-04 guide](guide.md#11-authoring-the-validation-publication) and [shared review](../guide.md#126-production-quality-and-reconciliation).

Help the actual readers understand the learning and decision context. They may be the Owner or other reviewers rather than the Product's Users. Do not presume commercial metrics, formal research, a public release or an investment decision. This companion is authored from canonical information, not a field dump from the [operational template](template.md).

Use the route below flexibly. Combine or omit sections that lack a basis while making unevaluated work visible. The full publication target never permits invented results or additional research-management structures.

## Learning Objectives and Why They Matter

Use `validation_objectives` to explain the principal question and relevant supporting questions. Connect them to the Owner's CPO-01 objectives, important assumptions, CPO-02 intended value and CPO-03 scope. Explain how an answer could influence a decision rather than presenting a list of metrics without purpose.

Preserve proposed versus Owner-confirmed objectives. A personal preference or practical experience can be a legitimate learning objective; do not replace it with assumed revenue or growth measures.

## Meaning of Success and Evaluation Approach

Explain what the Owner would consider satisfactory and how evidence will be obtained, using each criterion's `objective`, `evaluation_method` and `success_criteria`. Distinguish proposed success criteria from confirmed ones. Prefer concrete, understandable observations over arbitrary numeric thresholds.

Explain relevant context, timing, likely limitations and observations that could be misleading or insufficient, where established in the canonical method, findings or qualifications. If the needed meaning is missing, return to discovery and update the appropriate canonical field; do not invent a new expected-evidence field or an evaluation in publication prose.

## Individual Criteria and Relevant References

Use stable `VC-CRT-` IDs to connect the narrative to the canonical records. A simple table may relate criterion ID, objective, practical method and success criteria, with confirmation state visible. Add short explanations where a table would conceal consequential nuance.

Resolve `related_record_refs` against the specifically related documents. Use relevant `OPA-`, `PV-` and `MS-SCP-` records without reproducing their definitions as new assumptions or requirements. Explain warnings about uncovered high-importance CPO-01 assumptions requiring validation, along with their current disposition for review. No dedicated criterion per assumption is mandatory and a warning is not a schema rejection.

## Plan Completion, Evaluation Progress and Findings

Make three states clear: initial plan established, evaluation progress and evaluation round concluded. A completed plan requires the Owner-confirmed primary objective and success criteria for every planned criterion, together with the existing substantive plan requirements. It can precede all evaluation and need not return to `in_progress` when results are added. An evaluation round concludes only when the Owner's direction decision is explicitly confirmed.

Preserve the exact outcome vocabulary and its meaning:

- `satisfied`, `partially_satisfied`, `not_satisfied` and `inconclusive` are non-null evaluations, with Status `assessed` or `owner_confirmed_decision`.
- `inconclusive` means an evaluation occurred but evidence was insufficient; it does not substitute for unevaluated work.
- `null` with Status `unresolved` means no outcome has been established.

Non-null outcomes require substantive findings. Explain supporting observations, limitations, contradictory evidence and the scope of conclusions. A progress summary can help, provided it does not manufacture completion percentages or hide unknowns. Preserve the distinction between Runtime assessment and an Owner's evaluation verdict.

## Uncertainty and Historical Integrity

Explain material uncertainty rather than presenting the plan as proof of Product value. If success criteria changed when the first outcome was recorded or after an earlier outcome, preserve the review warning, original criteria, findings and historical context. Earlier refinements before any outcome do not automatically trigger that warning.

Upstream changes require the impact checks in the guide. Do not reinterpret an earlier outcome against revised Product definitions or silently improve a result by changing its success criteria. Legitimate criteria changes remain possible with explicit review; warnings do not automatically invalidate the document.

## Recommendation, Owner Decision and Next Steps

Separate `evaluation_summary`, `cpo_recommendation`, `recommendation_rationale` and `owner_decision`. A non-null recommendation requires nonblank summary and rationale; it can recommend `defer` because evidence is not yet available. An unresolved recommendation is legitimate when none has been established.

Explain the supported implications of `continue`, `expand`, `revise`, `discontinue` or `defer`, preserving a differing Owner decision and its rationale. The actual direction requires explicit Owner confirmation. Neither a criterion outcome nor the Runtime's recommendation is that decision. These directions do not automatically launch revisions, expansion or discontinuation.

## Source and Revision Context

Identify CPO-04 and all materially used upstream canonical documents by document ID and available revision/history evidence. Retain relevant evidence locators and the original evaluation context. Do not call schema version `0.2.0` or a stable ID an exact content revision. State limitations when exact revision evidence is unavailable; ordinary source notes suffice.

## Final Editorial Review

- Is each criterion connected to a meaningful learning objective, method and definition of success?
- Are confirmed criteria, actual findings, uncertainty and unevaluated work distinguishable?
- Can a reader separate plan completion from evaluation progress and the Owner's final direction?
- Are warnings, past evidence and differing judgments visible without implying automatic rejection?
- Are recommendations explained and next steps faithful to actual Owner authority?

Review fidelity and readability independently. Do not turn missing evidence into a confident narrative; revise canonical information first when Product meaning changes.
