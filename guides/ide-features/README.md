# Copilot features in your IDE

## Goal

Build the habit of choosing the right IDE interaction: ask about context in chat, make a focused change inline, accept or reject completions deliberately, and review next-edit suggestions rather than accepting them automatically.

## Practice sequence

1. **Set up the official extension.** Install or update GitHub Copilot and Copilot Chat for your supported IDE, sign in, and confirm your account or organization policy enables the features. Use the official setup guide for your IDE.
2. **Try panel chat.** Open a repository and ask the chat panel to explain a file or trace a feature. Add only relevant files to the context/working set. Check the answer against the source.
3. **Try inline chat.** Select a small function or place the cursor in a file and ask for one focused operation, such as adding input validation or explaining a block. Review the proposed diff before accepting it.
4. **Try inline suggestions.** Start a small function with a descriptive name and signature. Read the ghost-text suggestion, accept only useful portions using your IDE's documented keybinding, and continue editing normally when it is not useful.
5. **Try next-edit suggestions.** Make a change that naturally implies a nearby follow-up—for example, add a field to a type and inspect suggested edits to its call sites. Navigate or accept suggestions using the IDE's controls, then run tests and inspect all changed files.
6. **Compare the interaction styles.** Use the same small task once with panel chat and once with inline chat. Note which gave better context and required fewer corrections.
7. **Repeat in a second codebase.** Try a different language or framework so you learn to provide context rather than relying on one repository's conventions.

## Evidence of proficiency

Save a short before/after example or PR link that shows:

- The task and the IDE interaction you chose.
- Which suggestions you accepted, changed, or rejected—and why.
- The test or check you ran after editing.
- One example where you supplied extra context to improve the result.

Keybindings and exact feature names vary across IDEs. Use the command palette or the linked IDE-specific documentation instead of assuming a shortcut.

## Official references

- [Quickstart for using GitHub Copilot in your IDE](https://docs.github.com/en/copilot/get-started/quickstart-for-using-github-copilot-in-your-ide)
- [Asking GitHub Copilot questions in your IDE](https://docs.github.com/en/copilot/how-tos/chat-with-copilot/chat-in-ide)
- [GitHub Copilot code completion](https://docs.github.com/en/copilot/concepts/completions/code-completion)
