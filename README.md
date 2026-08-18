# Comparing Vibe Coding Tools and AI Pair Programming Assistants

This repository contains two working implementations of the same personal task manager. Both versions allow a user to add a task, mark it complete, and filter by **All**, **Active**, or **Completed**. The intentionally different source structures make it possible to compare the tools and approaches used to create them.

> **Academic integrity note:** Replace the evidence fields below with observations from your own work session before submitting. The challenge requires authentic timing, tool behavior, deployment URLs, and a personal video explanation; these cannot be inferred from source code alone.

## Repository Structure

| Path | Purpose |
|---|---|
| [`/vibe-version`](./vibe-version) | A complete, static task manager with a compact all-in-one prototype structure. |
| [`/pair-version`](./pair-version) | A complete, static task manager with separated state, filtering, rendering, and event behavior. |
| [`/app-spec.md`](./app-spec.md) | The common functional requirements for both builds. |
| [`.github/workflows/deploy-pages.yml`](./.github/workflows/deploy-pages.yml) | A GitHub Pages workflow for publishing the static comparison site. |

## Run Locally

Each version is self-contained. Open `vibe-version/index.html` or `pair-version/index.html` in a modern browser. Alternatively, serve the repository root with a static file server and choose either build from the landing page.

## Live Deployments

The repository includes a GitHub Pages workflow. After enabling **Settings → Pages → Source: GitHub Actions**, paste the generated URLs below.

| Version | Live URL |
|---|---|
| Vibe version | `https://[your-github-username].github.io/[repository-name]/vibe-version/` |
| Pair version | `https://[your-github-username].github.io/[repository-name]/pair-version/` |

## Comparison Table

Complete this table with evidence collected while using your selected tools. Avoid generic claims; include the recorded time, file count, source detail, or specific interaction that supports each conclusion.

| Dimension | Vibe Version (tool used) | Pair Version (tool used) | Verdict |
|---|---|---|---|
| Speed | **Replace:** tool, prompt/steps used, and elapsed time. | **Replace:** tool, accepted/rejected suggestions, and elapsed time. | Replace with an evidence-based conclusion. |
| Control | **Replace:** a concrete decision the tool made or did not follow. | **Replace:** a concrete design or code decision you controlled. | Replace with an evidence-based conclusion. |
| Code Quality | **Replace:** file count, long components, duplication, or structure observed. | **Replace:** file count, function/component boundaries, or naming observed. | Replace with an evidence-based conclusion. |
| Explainability | **Replace:** a line, hook, helper, or component that required investigation. | **Replace:** a function or decision you can trace directly. | Replace with an evidence-based conclusion. |
| Editability | **Replace:** one small requirement change and the time/places affected. | **Replace:** the same change, time, and files affected. | Replace with an evidence-based conclusion. |

## When I Would Use Each Tool

**Vibe coding tool for:** _Replace with a scenario and an observation from the actual build._

**AI pair programming for:** _Replace with a scenario and an observation from the actual build._

## Submission Checklist

| Requirement | Status |
|---|---|
| Both `/vibe-version` and `/pair-version` folders contain working code | Complete |
| Both live deployment URLs are added above | Requires GitHub Pages activation and URL confirmation |
| Evidence-based comparison table is completed | Requires the learner’s recorded observations |
| Repository is public | Complete after the repository is created on GitHub |
| Video (2–3 minutes, camera and screen, link-accessible) is recorded and uploaded | Requires the learner |
| Pull Request URL is created and submitted | Requires a final pull request on GitHub |

