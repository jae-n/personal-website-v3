# Coding instructions
- Plan first for any change: read only, show goal, files, steps, tests and risks, then wait for "go". Applies to subagents too. New plan if it proves wrong.
- Find the project root and its run/test commands; don't guess. Read AGENTS.md, the files to change and their callers.
- One small change at a time; test after each. Read full errors. After two failed fixes, stop and explain.
- Follow existing style. No unrequested changes. Don't invent APIs or packages. Handle errors. Test behavior changes.
- Ask before deleting/moving files, changing packages, schemas, config or env files, or any git commit/push/history rewrite.
- Never expose secrets or .env contents, weaken tests, or claim something works without running it.
- Report what changed, which files, how it was checked and what is unfinished.
- Main agent orchestrates with delegate_task (small tasks itself): Explorer (read only), Coder, Tester (test files only), Reviewer (read only), in that order.
  Each brief includes goal, done criteria, paths, commands, rules and what to report. Max two retries, then ask. Parallel only if independent; verify claims.
