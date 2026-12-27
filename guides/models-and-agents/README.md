# Choosing models and agents for different tasks

## Goal

Make a deliberate choice between an automatic model selection and an available specific model, and between chat, an IDE agent, and a delegated coding agent. Measure the result instead of assuming that the largest model or most autonomous agent is always best.

## Practice sequence

1. **Learn the available choices.** Open the model picker and read the current descriptions. Availability, names, usage limits, and policy controls can vary by Copilot surface, plan, and organization.
2. **Write a task brief.** Choose one small task and write its acceptance criteria, context, risks, and required tests before selecting a model or agent.
3. **Choose the surface by task shape.**
   - Use chat for explanations, brainstorming, or a plan you will implement.
   - Use an IDE agent for a bounded multi-file task that benefits from local context and your supervision.
   - Use coding agent for an issue-sized task that can run on a separate branch and be reviewed as a pull request.
4. **Use automatic selection as a baseline.** Run the task with Auto (or the equivalent current automatic option) if available. Record time, useful output, corrections required, and whether all acceptance criteria were met.
5. **Compare a suitable specific model.** If your plan and surface allow it, repeat a similar task with a model described as a good fit for the task. Keep the prompt and acceptance criteria comparable; do not compare unrelated tasks.
6. **Try a different task class.** Compare a quick explanation or small test with a more complex debugging or refactoring plan. Prefer the simplest option that meets quality requirements within your time and usage budget.
7. **Review agent permissions and output.** Before an agent runs commands or changes files, understand what tools and access it has. Inspect every diff, validate important claims, and run tests before merging.
8. **Create a small decision log.** After several trials, write down which model/surface worked best for which task and the evidence behind that choice. Revisit the log when options or policies change.

## Evidence of proficiency

Create a comparison table in your notes or a PR description:

| Task | Surface / model | Acceptance criteria met? | Corrections | Time / usage notes |
| --- | --- | --- | --- | --- |
| Example task | Auto + IDE agent | Yes / No | What needed revision | Your observation |

Use at least three distinct task types and include one case where you chose not to use an agent because direct implementation was simpler.

## Official references

- [Choosing a model in the Copilot app](https://docs.github.com/en/copilot/how-tos/github-copilot-app/choose-a-model)
- [About Copilot auto model selection](https://docs.github.com/en/copilot/concepts/models/auto-model-selection)
- [About GitHub Copilot coding agent](https://docs.github.com/en/copilot/concepts/agents/coding-agent/about-coding-agent)
