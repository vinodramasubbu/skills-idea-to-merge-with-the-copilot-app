# GitHub.com chat, coding agent, PR summaries, and code review

## Goal

Use Copilot on GitHub.com to understand work, delegate a bounded change, communicate it in a pull request, and review it critically. Practice this across multiple repositories over several weeks—not just in one demo repository.

## Before you start

- Choose three repositories you are allowed to use: a learning project, a project you maintain, and a project with a different language or structure. Use a fork or a non-production branch for experiments.
- Confirm your Copilot plan and organization policies allow the features you want to try.
- Pick small, reversible tasks. Never provide secrets or sensitive data in prompts.

## Practice sequence

1. **Ask repository questions.** Open a repository on GitHub.com and ask Copilot Chat to explain its purpose, identify where a named feature lives, and summarize how to run its tests. Verify the answer against the files and commands.
2. **Plan a change before delegating.** Choose a small issue. Ask Copilot to outline the likely files, edge cases, and tests without changing code. Improve the task description until it has a clear acceptance checklist.
3. **Delegate to the coding agent.** Assign that bounded task to Copilot coding agent from the repository or issue workflow. Review the proposed plan and permissions, then let it work on its branch. Ask it to report what it changed and what it could not verify.
4. **Inspect the pull request.** Read the diff yourself. Check correctness, tests, accessibility/security implications, and scope. Request a focused revision when needed; do not merge code solely because an agent says it is complete.
5. **Generate a PR summary.** Have Copilot draft or improve the pull request description. Make sure it explains the problem, implementation, tests, and any known limitations, and that it does not claim checks that were not run.
6. **Request Copilot code review.** Request a review on the PR. For every finding, inspect the cited code and decide whether it is valid. Apply useful suggestions, explain or resolve false positives, and rerun relevant tests.
7. **Repeat across projects over time.** Do this cycle at least once per repository each week for three weeks. Use tasks of increasing variety, such as a documentation correction, a small bug fix, and a modest feature. Record what worked and where repository context was missing.

## Evidence of proficiency

Keep links to three reviewed PRs from different repositories, along with a short note for each:

- What you asked Copilot to do and how you bounded the task.
- What you personally verified in the diff and test results.
- One useful review finding and how you handled it (or why you disagreed).
- One improvement you made to the task or instructions on the next attempt.

Remove private repository details from any portfolio notes you share.

## Official references

- [GitHub Copilot on GitHub.com](https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github)
- [About Copilot coding agent](https://docs.github.com/en/copilot/concepts/agents/coding-agent/about-coding-agent)
- [Using Copilot code review](https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/code-review)
