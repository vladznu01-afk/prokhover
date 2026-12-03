# Stage 10 — From Prompt Engineering to AI Architecture

At this stage, prompt stops being “text” and becomes part of business logic.

## Stage topics

- When a prompt is already business logic
- Role separation: system / developer / user
- LLM orchestration in applications (e.g., Spring Boot + LLM)

## Prompt as business logic

If a prompt:
- affects critical decisions,
- triggers actions,
- routes workflow behavior,

then it is an application logic artifact and must be treated like code with versioning and review.

## Role separation in architecture

- `system`: global policy and safety.
- `developer`: engineering constraints of a workflow.
- `user`: end-user task and data.

These layers must not be merged into one unstructured text blob.

## LLM orchestration in an application

Typical production pipeline:
1. Input pre-processing and validation.
2. Retrieval/context preparation.
3. Model call with strict contract.
4. Post-validation and policy checks.
5. Integration into business process.

![Prompt evaluation loop](/it-assets/images/prompt/prompt-evaluation-loop.avif)

## Architecture boundary

The architecture boundary is crossed when prompt behavior affects product state. If the model only drafts text for a human, prompt failure may be a content-quality issue. If the prompt decides routing, triggers a tool, writes to a database, or filters user access, prompt failure becomes an application failure. That is why production AI systems need separation between prompt text, orchestration code, validation, permissions, and observability.

Prompt-as-code means the prompt is stored, reviewed, versioned, and tested like other behavior-defining artifacts. It does not mean all logic belongs inside the prompt. Durable rules should live in backend code when possible. The prompt should express model-facing instructions, while the application enforces contracts that cannot rely on model obedience alone.

| Concern | Belongs mainly in | Reason |
| --- | --- | --- |
| Safety policy | System prompt and backend checks | Model guidance plus enforcement |
| Permissions | Backend authorization | Cannot rely on generated text |
| Output shape | Prompt and schema validator | Generation plus verification |
| Rollout | Application configuration | Enables rollback and experiments |

## Architecture practices

- prompts-as-code,
- evaluation sets and regression checks,
- feature flags for rollout,
- observability (quality, cost, latency, safety).

## Final takeaway

Prompt engineering creates real value only when embedded in system architecture, not used as a one-off manual trick.

## Beginner explanation

At early stages, a prompt looks like text in a chat. In a production application, a prompt often becomes part of the system. If it decides routing, which tool to call, what answer to send to a customer, or what risk to assign to a ticket, it is business logic. That logic should not live as a random string without review and tests.

AI architecture separates responsibilities. Backend checks permissions, validates input, selects documents, calls the model, validates output, and logs the result. The prompt tells the model what to do inside one step. If everything is placed into the prompt, the system becomes fragile. If everything is hardcoded, the model loses flexibility. A balance is required.

A typical production workflow looks like this: input is validated, irrelevant data is removed, retrieval prepares context, the prompt calls the model with a contract, output validator checks the result, policy-check catches violations, and the application decides whether the answer can be used. Every step should be observable: latency, cost, quality, format errors, and safety events.

## Mini scenarios from real projects

- Team debates “model issue or architecture issue”: prompt already embeds business logic and impacts product outcomes.
- One universal agent is used for all tasks: without role separation, error rate and token cost increase.
- App integration behaves inconsistently: orchestration steps and dialog-state control are missing.

## Fast decision rules

- If a rule affects business outcomes, treat it as architecture, not just prompt text.
- Make system/developer/user role separation explicit and testable.
- Build orchestration as stages: plan -> execution -> validation -> logging.
