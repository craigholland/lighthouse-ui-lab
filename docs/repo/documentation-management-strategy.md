# Lighthouse Documentation Management Strategy

## Purpose

The Documentation Repository is a foundational Data Source providing the Backend and Runtimes with information necessary to operate Lighthouse and perform organizational work.

## Organizational Hierarchy

- A User may have multiple Organizations.
- An Organization may have multiple Products.
- Each Product is associated with a single Code Repository.
- An Organization may have Projects independent of any Product.
- A Product may have multiple Projects.

Each Organization maintains its own independent workspace.

## Documentation Scopes

| Scope           | Description                                                                                                            |
| --------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Lighthouse Core | System-owned documentation defining Lighthouse's foundational operating behavior. Not visible or editable by the User. |
| Lighthouse      | User-specific configuration, settings and operational documentation applicable across all of the User's Organizations. |
| Organization    | Documentation applicable to a particular Organization across its Products and Projects.                                |
| Product         | Documentation applicable to a specific Product.                                                                        |
| Project         | Documentation applicable to a particular Organization-level or Product-level initiative.                               |

## MVP Storage Locations

| Scope                      | Location                                                       |
| -------------------------- | -------------------------------------------------------------- |
| Lighthouse Core            | `/docs/core/` within the Lighthouse application repository     |
| Lighthouse (Windows)       | `%APPDATA%/Lighthouse/docs/`                                   |
| Lighthouse (Linux)         | `$HOME/.lighthouse/docs/`                                      |
| Organization               | `<ORGANIZATION_WORKSPACE>/docs/organization/`                  |
| Product                    | Top-level `/docs/` within the Product's GitHub Code Repository |
| Organization-level Project | Within the Organization's Documentation Repository             |
| Product-level Project      | Within the Product's Documentation Repository                  |

## Architectural Principles

- Documentation scope and physical storage location are independent.
- The Backend can access all five documentation scopes. Runtime access will be governed separately.
- For the MVP, Product documentation is co-located with its Code Repository.
- Future Documentation Repositories may reside in independent locations or external services, such as Google Docs or Atlassian Confluence.
- Documentation management must not be permanently dependent upon a particular storage provider.
