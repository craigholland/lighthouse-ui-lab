# Organization workspace and Product documentation templates

This document records the current proposed Organization workspace structure and
reusable Product documentation template. The directory trees are architectural
proposals; they do not create workspaces or implement application functionality.
The [Documentation Repository working model](README.md) provides the broader
documentation context.

## Organization workspace template

Each Organization maintains its own independent workspace. The generic layout is:

```text
organization_template/
│
├── docs/
│
├── operations/
│   ├── pmo/
│   ├── devops/
│   └── ...
│
├── products/
│   ├── {PRODUCT_A}/
│   └── {PRODUCT_B}/
│
├── projects/
│   ├── {PROJECT_A}/
│   └── {PROJECT_B}/
│
└── product_docs_template/
```

`{PRODUCT}` is a generic Product placeholder; `{PRODUCT_A}` and `{PRODUCT_B}`
illustrate separate Products. The Project placeholders likewise represent
individual Projects.

| Directory                | Intended purpose                                                                                                                                             |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `docs/`                  | General Organization-level documentation and knowledge.                                                                                                      |
| `operations/`            | Documentation governing how the Organization operates. Additional operational categories may be introduced as necessary.                                     |
| `operations/pmo/`        | Project Management Office policies, procedures and Change Management guidance.                                                                               |
| `operations/devops/`     | DevOps policies, procedures and Code Repository management guidance.                                                                                         |
| `products/`              | A separate subdirectory for each Product belonging to the Organization. The exact contents of these Organization-level Product directories remain undecided. |
| `projects/`              | Organization-level Projects that are not associated with a particular Product.                                                                               |
| `product_docs_template/` | The reusable directory structure used to initialize a new Product's Documentation Repository. It is maintained at the Organization workspace level.          |

The presence of `products/{PRODUCT}/` does not change the MVP storage decision:
a Product's Documentation Repository is physically co-located with its Code
Repository, in the repository's top-level `/docs/` directory. Product-level
Projects are maintained within that Product Documentation Repository.
Organization-level and Product-level Projects are instances of the same
conceptual Project entity, with different parent relationships.

PMO and DevOps are custodial functions governing changes to their respective
repositories. They do not independently own the underlying content or have
unrestricted authority to modify it. Their authority derives from the Role
initiating or authorizing a change, subject to applicable governing policies.

## Product documentation template

The Organization maintains this proposed reusable structure:

```text
product_docs_template/
│
├── README.md
│
├── strategy/
│   ├── vision.md
│   ├── objectives.md
│   └── roadmap.md
│
├── requirements/
│   ├── functional/
│   └── non-functional/
│
├── architecture/
│   ├── overview.md
│   ├── components/
│   ├── integrations/
│   └── decisions/
│
├── design/
│   ├── ux/
│   ├── ui/
│   └── assets/
│
├── engineering/
│   ├── standards/
│   ├── conventions/
│   └── technical-guidance/
│
├── quality/
│   ├── test-strategy.md
│   └── quality-standards.md
│
├── security/
│   ├── security-overview.md
│   └── security-requirements.md
│
├── delivery/
│   ├── deployment/
│   ├── release-management/
│   └── reliability/
│
├── user-documentation/
│   ├── getting-started/
│   ├── user-guides/
│   └── reference/
│
└── projects/
    ├── README.md
    ├── {PROJECT_A}/
    └── {PROJECT_B}/
```

The top-level `README.md` is the entry point for the Product's documentation.

| Section               | Intended purpose                                                              |
| --------------------- | ----------------------------------------------------------------------------- |
| `strategy/`           | Product vision, objectives and direction.                                     |
| `requirements/`       | Functional and non-functional requirements.                                   |
| `architecture/`       | Technical architecture, components, integrations and architectural decisions. |
| `design/`             | User experience, interface design and supporting assets.                      |
| `engineering/`        | Engineering standards, conventions and technical guidance.                    |
| `quality/`            | Testing strategy and quality expectations.                                    |
| `security/`           | Product-specific security requirements and design.                            |
| `delivery/`           | Deployment, release management and reliability.                               |
| `user-documentation/` | Documentation intended for Product Users.                                     |
| `projects/`           | Documentation associated with individual Product-level Projects.              |

The template is a reusable starting point, not a mandatory checklist. Individual
Products may omit irrelevant sections or expand the structure according to their
needs.

## Relationship between the templates

1. An Organization has its own independent workspace.
2. That workspace contains `product_docs_template/`.
3. Each Product has an associated Code Repository.
4. For the MVP, the Code Repository contains the Product's Documentation
   Repository in its top-level `/docs/` directory.
5. When creating a new Product, the contents of the Organization's
   `product_docs_template/` can be copied into that Product's `/docs/` directory
   when appropriate.
6. Product-level Project documentation resides within the Product's
   `/docs/projects/` directory.

Organization-level Projects reside in the Organization workspace's `projects/`
area. The contents of `products/{PRODUCT}/` remain undecided; Product
documentation is not required to reside there.

## Change Management and repository custodianship

| Custodial function | Change Management responsibility                                |
| ------------------ | --------------------------------------------------------------- |
| PMO                | Administers Change Management for the Documentation Repository. |
| DevOps             | Administers Change Management for the Code Repository.          |

Neither function independently owns the content it governs. Authority to
initiate a change originates from the appropriate organizational Role, and
repository changes follow the applicable governing policies. Custodianship does
not confer unrestricted authority to modify content.

The PMO's own policies are subject to Change Management as well. This document
does not design the actual Change Management workflow or approval process.

## Open decisions and boundaries

These proposed templates do not finalize:

- Internal document classifications or metadata.
- Document authority and precedence.
- Detailed Change Management procedures.
- Repository access and authorization rules.
- Product directory contents within the Organization workspace.
- Any final policy on mandatory template folders.
- Backend interfaces or storage implementation.
- Future documentation provider migrations.

This is documentation-only. It creates no actual Organization or Product
workspace directories and populates no speculative template files. It implements
no PMO or DevOps functionality, database changes or repository connectors. It
introduces no dependencies and changes no application source, existing UI
experiments, screenshots or production Lighthouse files.

Additional architectural concepts or folder subdivisions require Craig's
approval. Craig retains review, acceptance and merge authority.
