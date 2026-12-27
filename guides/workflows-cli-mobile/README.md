# Agentic workflows, CLI, and mobile

## Goal

Explore Copilot beyond desktop chat: automate a well-bounded repository task, use the CLI for local work, and understand how mobile fits into your workflow. Keep human review and least privilege in the loop.

## Practice sequence

1. **Try the Copilot CLI.** Follow the current official installation guide for your operating system and sign in. Start with help/documentation and a read-only task such as explaining a repository or proposing tests. Then try a small change in a disposable branch; inspect diffs and commands before approving them.
2. **Use the CLI in a repeatable task.** Run a task with a clear definition of done, ask for a concise summary of files changed and checks run, and verify those checks yourself. Record when terminal context was more useful than the IDE or web interface.
3. **Design a low-risk agentic workflow.** Pick a repeated task such as labeling issues, summarizing CI failures, or proposing documentation updates. Define its trigger, inputs, output, read/write permissions, and human approval points before writing any workflow.
4. **Build and review the workflow from current docs.** If using GitHub Agentic Workflows, install the documented `gh aw` extension, create the Markdown workflow and compile it as described by the official guide. Review both source and generated workflow files, trigger it manually on a test repository, inspect logs, and verify the outputs before enabling broader triggers.
5. **Limit automation permissions.** Prefer read-only access by default. Declare only the safe outputs needed, use test data first, and require review before external side effects such as creating or changing issues, comments, or pull requests.
6. **Try mobile as a companion surface.** Install the official GitHub mobile app, sign in, and find Copilot features currently available to your account. Use mobile for a small repository question or to check work while away from your computer; do not assume every desktop or CLI feature is present on mobile.
7. **Repeat and improve.** Run the workflow on several test cases, capture false positives and failures, and refine its instructions or permissions. Keep an owner and a review date for any automation that can write to a repository.

## Evidence of proficiency

Keep a demo repository or sanitized write-up with:

- A CLI task, the exact validation you ran, and the reviewed diff.
- A workflow diagram or README describing trigger, allowed inputs/outputs, and human gates.
- One test run log and a note on how you handled a failure or false positive.
- A brief mobile walkthrough describing what you could and could not do in your current app/account.

Never put access tokens in a committed workflow or terminal transcript. Use repository secrets and approved organization policies where authentication is required.

## Official references

- [GitHub Copilot CLI](https://docs.github.com/en/copilot/concepts/agents/about-copilot-cli)
- [About GitHub Agentic Workflows](https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/about-github-agentic-workflows)
- [Creating GitHub Agentic Workflows](https://docs.github.com/en/copilot/how-tos/github-agentic-workflows/creating-github-agentic-workflows)
- [GitHub Mobile](https://docs.github.com/en/get-started/using-github/github-mobile)
