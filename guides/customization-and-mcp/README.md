# Instructions, prompts, skills, slash commands, and MCP

## Goal

Customize Copilot so repeated project work gets relevant, consistent context—and demonstrate that each customization improves the result without making instructions contradictory or granting unnecessary tool access.

## Practice sequence

1. **Start with repository instructions.** Add or improve `.github/copilot-instructions.md` with concise, durable facts: stack, commands, conventions, and important constraints. Avoid duplicating information that is obvious from the code.
2. **Test the instructions.** Ask Copilot to summarize the relevant rules, then give it a small task where those rules matter. Inspect the diff and build/test output. Revise unclear or conflicting guidance.
3. **Create a reusable prompt.** In an IDE that supports prompt files, create a task-specific prompt file (for example, a code-review checklist or test-writing routine). Include the goal, inputs, expected output, and constraints. Invoke it through that IDE's documented UI or slash-command syntax.
4. **Create an agent skill for repeatable expertise.** If your Copilot surface supports agent skills, create a focused skill directory with a `SKILL.md` and only the references or scripts it truly needs. Explain when it should be used, its steps, and how to validate the result. Keep it narrow rather than creating a catch-all skill.
5. **Try built-in slash commands.** In the supported chat input, type `/` and inspect the commands available in that environment. Try an appropriate command (such as an explain or test workflow where available). Distinguish built-in commands from custom prompt files; support and syntax are surface-specific.
6. **Add one MCP integration only if useful.** Choose a trusted server that solves a real workflow need. Read its documentation and configuration, understand what tools it exposes, configure the smallest necessary permissions, and test it with non-sensitive data. Do not blindly copy unknown server commands or provide secrets to a server.
7. **Document and review the customization.** Describe the purpose, location, invocation, permissions, and a test scenario in the repository. Ask a teammate to try it and report confusion or unexpected tool behavior.
8. **Keep it healthy.** Revisit instructions and integrations when commands or project conventions change. Remove stale rules, unused prompts, and MCP servers that no longer serve a clear purpose.

## Evidence of proficiency

Submit a PR or demo containing:

- One useful repository instruction update.
- One reusable prompt or skill and a before/after example of its use.
- A short description of a slash command you tried and where it is supported.
- If you configured MCP, its purpose, exposed capabilities, trust checks, and permission limits. Never publish tokens or private configuration.

## Official references

- [Adding repository custom instructions](https://docs.github.com/en/copilot/how-tos/configure-custom-instructions)
- [Prompt files for GitHub Copilot](https://docs.github.com/en/copilot/concepts/prompting-and-context/prompt-files)
- [About agent skills](https://docs.github.com/en/copilot/concepts/agents/about-agent-skills)
- [Extending Copilot Chat with MCP](https://docs.github.com/en/copilot/customizing-copilot/extending-copilot-chat-with-mcp)
