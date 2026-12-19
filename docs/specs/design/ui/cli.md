# Command-Line Interface

| Metadata | Value |
| --- | --- |
| Spec ID | CLI |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | What the command-line interface is for, and how far it reaches. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

Some players need no graphics at all, e.g. an LLM-based agent, a test script, or a human who wants to check a rule quickly. The Command-Line Interface (CLI) serves them: it is the engine API of the [Engine Contract](../foundation/engine-contract.md) made reachable from a terminal, with nothing between the two but reading commands and writing results.

Because it adds no presentation of its own, the CLI is headless: it shows what the engine API returns and nothing else. Everything a Player can do in the game can therefore be done through it, from the [Main menu](../foundation/campaign-lifecycle.md#glossary) to the end of a [Campaign](../foundation/core-concepts.md#campaign-and-session).

# Reach of the CLI

Every operation of the [engine API](../foundation/engine-contract.md#api-surfaces) is reachable through the CLI, those of [Developer API](../foundation/engine-contract.md#api-surfaces) only while [Dev mode](../foundation/engine-contract.md#principals-and-access) is enabled.

# Output forms

The CLI reports every result in one of two forms, because its callers read differently: readable output for a human, and structured output for a script or an LLM-based agent. Each is complete on its own and carries [exactly what the engine API returns](../foundation/player-api.md#information-boundary), so a caller never needs the other form to learn more.
