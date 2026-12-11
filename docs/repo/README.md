# Documentation Repository working model

This document records the established architectural model for Lighthouse's
Documentation Repository and the questions that remain open. It is the entry
point for ongoing architecture discussions in this UI Lab. It does not claim
that the described storage, access or provider capabilities are implemented.

[Organization workspace and Product documentation templates](organization-workspace-template.md)

The [UI Lab README](../../README.md) describes the current development baseline.

## Documents

- [Lighthouse Documentation Management Strategy](documentation-management-strategy.md)

## Purpose

The Documentation Repository is a foundational information source for Lighthouse.
It contains the information needed to define:

- How Lighthouse operates for an individual User.
- How an Organization operates within Lighthouse.
- The Products belonging to an Organization.
- The Projects associated with Organizations and Products.
- The operational knowledge Backend services and Runtimes need to interact with
  available Data Sources.

A Documentation Repository is a logical source of documentation. Its scope and
physical storage are separate concepts, as described below.

## Established decisions

### User, Organization, Product and Project

| Relationship | Working model |
| --- | --- |
| User → Organization | One User may have multiple Organizations. |
| Organization → Product | One Organization may have multiple Products. |
| Product → Code Repository | Each Product has one associated Code Repository for the MVP. |
| Product → Project | One Product may have multiple Projects. |
| Organization → Project | An Organization may have Projects with no associated Product. |

There is one conceptual **Project** entity with two possible scopes:

| Project scope | Direct parent | Documentation belongs within |
| --- | --- | --- |
| Organization-level | Organization | The corresponding Organization scope |
| Product-level | Product | The corresponding Product scope |

Each Project has one of these direct parents. These are two parent relationships
for the same conceptual entity, rather than two separate Project entity types.
The diagram shows the permitted relationships; it does not mean that a Project
has both direct parents at once.

```mermaid
flowchart TD
    U["User"] -->|"may have multiple"| O["Organization"]
    O -->|"may have multiple"| P["Product"]
    O -->|"Organization-level Projects"| J["Project"]
    P -->|"Product-level Projects"| J
    P -->|"MVP: one associated repository"| C["Code Repository"]
```

### Five documentation scopes

Scope identifies the entity to which information belongs. The following five
scopes define the model; their physical locations are MVP choices.

| Scope | Purpose and ownership | MVP documentation location |
| --- | --- | --- |
| **Lighthouse Core** | Application-owned foundational documentation. Not visible or editable by the User. Consumable by Backend services and potentially Runtimes. | `/docs/core` in the actual Lighthouse repository |
| **Lighthouse (User)** | Defines how Lighthouse operates for one User across all of that User's Organizations. Includes User-specific settings, preferences and operational configuration. | Windows: `%APPDATA%/Lighthouse/docs/`; Linux: `$HOME/.lighthouse/docs/` |
| **Organization** | Information relevant to one Organization across its Products and Projects. Each Organization has an independent workspace root. | `<organization-workspace>/docs/organization/` |
| **Product** | Information relevant to one Product. For the MVP, its Documentation Repository is co-located with its GitHub Code Repository. | Top-level `/docs/` in that Product's Code Repository |
| **Project** | Information relevant to one initiative, whether directly owned by an Organization or by a Product. | Within the corresponding parent scope; exact internal paths remain undecided |

The Lighthouse Core location refers to the actual Lighthouse application
repository. This document in the UI Lab records the architecture discussion.

### Logical scope and physical location

**Documentation Scope and Documentation Location are independent properties.**

- **Scope** identifies the entity to which information belongs.
- **Location** identifies the repository, filesystem location or external service
  where that information resides.

For example, Product documentation could move from GitHub to another provider
while retaining its Product scope. The MVP's GitHub arrangement is an
implementation choice, not a permanent architectural dependency. Future
Documentation Repository providers may include Google Docs, Atlassian Confluence
or other services. The provider abstraction itself remains an open question.

### Proposed MVP physical locations

This example shows only the agreed physical roots. It does not define an
internal folder taxonomy or choose Project subdirectory names. Each block is a
separate location; the User paths are operating-system alternatives.

```text
<actual-lighthouse-repository>/
└── docs/
    └── core/                         # Lighthouse Core scope

%APPDATA%/Lighthouse/docs/             # Lighthouse (User), Windows
$HOME/.lighthouse/docs/               # Lighthouse (User), Linux

<organization-workspace>/             # Independent root for one Organization
└── docs/
    └── organization/                # Organization scope
                                     # Organization-level Project docs belong here;
                                     # their internal placement is undecided.

<product-github-code-repository>/
└── docs/                             # Product scope
                                     # Product-level Project docs belong here;
                                     # their internal placement is undecided.
```

### Access

The Backend, and potentially participating Runtimes, may access all five
documentation scopes. This does not grant unrestricted access to every document.
Detailed authorization, visibility and inheritance rules remain undecided.
The hierarchy above describes ownership and parent relationships; it does not
establish context inheritance or document precedence.

### Recognized Data Sources

Lighthouse recognizes eight Data Source categories. The MVP column records the
initial support scope, not a claim that connectors or services already exist.

| Data Source | MVP scope |
| --- | --- |
| Documentation Repository | Initially included |
| Code Repository | Initially included |
| Conversations | Initially included |
| External Information Sources | Deferred |
| Work Management Systems | Deferred |
| Databases & Structured Data | Initially included |
| Transitional Data Artifacts | Initially included |
| Operational Telemetry | Deferred |

## Future discussions — not finalized decisions

| Open question | What remains to decide |
| --- | --- |
| Internal folder and document organization | How documentation is arranged within the agreed roots. |
| Document classification, authority and precedence | Document categories, authoritative sources and conflict resolution. |
| Document metadata | Which metadata exists and how it is represented. |
| Runtime-specific visibility and authorization | Which participating Runtimes can access which documents, and under what conditions. |
| Context inheritance across scopes | Whether and how context passes between the five documentation scopes. |
| Backend CRUD capabilities and provider interfaces | How services create, read, update and delete documentation, and which interfaces they use. |
| Documentation Repository provider abstraction | How filesystem, GitHub and potential future providers are represented. |
| Synchronization, caching and version management | How copies, updates and document versions are managed. |
| Product-level Project documentation | Its exact internal organization within the Product's documentation scope. |

Old Coots and Context Atlas were examined for conceptual inspiration only. Their
documentation structures and ontologies are not adopted by this working model.

## Boundaries of this foundation

This foundation adds one documentation entry point. It does not modify production
Lighthouse, application source, schemas, migrations, existing UI experiments or
screenshots. It introduces no dependencies, connectors or provider adapters,
Context Atlas implementation, authorization enforcement or inheritance behavior.
Internal documentation structures remain open for discussion. Craig retains
review and acceptance authority.
