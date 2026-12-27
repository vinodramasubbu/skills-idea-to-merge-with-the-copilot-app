# Copilot API and SDK integrations

## Goal

Explore programmatic Copilot integration by first identifying the supported product and authentication model, then building a small, safe prototype with observable behavior and tests. API offerings and SDK capabilities can change; use the current official documentation as the source of truth.

## Practice sequence

1. **Choose a concrete use case.** Write down who will use the integration, what it should do, and what data it needs. Prefer a local demo that answers a question or drafts a suggestion over an application that can take irreversible actions.
2. **Identify the right interface.** The Copilot REST API documents endpoints to monitor and manage Copilot features and policies; it is not interchangeable with an agent runtime. The GitHub Copilot SDK lets an application invoke Copilot's agent runtime programmatically. GitHub's general REST and GraphQL APIs serve other platform operations. Choose the interface that matches the use case.
3. **Try a read-only API call.** Select a read-only Copilot REST endpoint relevant to your account from the API reference. Use the documented authentication and API-version requirements, make one request with a least-privilege credential, and record the response shape without saving sensitive output.
4. **Check access and terms.** Verify plan eligibility, preview status, organization policy, supported languages/runtimes, and authentication requirements. If a feature is unavailable to your account, document that and use a permitted alternative rather than attempting to bypass access controls.
5. **Build the smallest SDK prototype.** Follow the SDK's official quickstart in a new branch or throwaway project. Pin the documented package version, store credentials in an environment variable or approved secret store, and never hard-code or commit a token.
6. **Add guardrails.** Minimize the data sent to the model, avoid sending confidential material, validate inputs and outputs, set reasonable timeouts, handle errors explicitly, and require user confirmation before any write action.
7. **Test and observe.** Add tests for expected output shape, invalid input, service errors, and permission failures. Log operational metadata without logging prompts or secrets that contain sensitive data. Compare the prototype with a simple non-AI baseline.
8. **Review before sharing.** Inspect dependencies and their licenses, review the security and privacy implications, and ask a teammate to reproduce the setup from a clean checkout using documented steps.
9. **Write down limitations.** Note latency, cost/usage constraints, model variability, data handling, and any preview or plan restrictions. Re-check these before shipping because product terms and APIs evolve.

## Evidence of proficiency

Publish a sanitized prototype or short technical note that includes:

- The use case and why this API/SDK was selected.
- Setup steps that do not reveal credentials.
- Tests for the main behavior and at least one failure case.
- Data minimization, permission, and user-confirmation decisions.
- Known limitations and how a reviewer can run the demo.

## Official references

- [GitHub Copilot SDK documentation](https://docs.github.com/en/copilot/how-tos/copilot-sdk)
- [GitHub Copilot SDK repository](https://github.com/github/copilot-sdk)
- [REST API endpoints for Copilot](https://docs.github.com/en/rest/copilot)
- [GitHub REST API documentation](https://docs.github.com/en/rest)
