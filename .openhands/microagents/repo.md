# Repository Instructions for OpenHands

These instructions apply to every Jira work item handled in this repository, regardless of issue type. Supported Jira issue types include Story, Task, Bug, Subtask, and Epic.

## Jira issue handling

- Read the complete Jira issue, including its description, acceptance criteria, comments, and linked parent/child issues where relevant.
- Treat the issue type as context, not as a restriction on whether work can be performed:
  - **Story:** implement the user-facing behavior and acceptance criteria.
  - **Task:** complete the requested engineering or maintenance work.
  - **Bug:** investigate the root cause, implement a focused fix, and add or update regression coverage where practical.
  - **Subtask:** keep the implementation within the subtask's scope and respect its parent issue.
  - **Epic:** do not attempt an unbounded implementation. Review the epic's scope and child issues; work only on concrete, actionable requirements explicitly requested in the ticket.
- If essential requirements are missing or contradictory, ask for clarification on the Jira issue before making risky assumptions.
- Do not silently expand scope or make unrelated changes.

## Mandatory Git workflow for every new Jira issue

1. Fetch the latest `main` from `origin` and create a **new, separate branch directly from `main`**. Never implement Jira work directly on `main` or reuse another issue's branch.
2. Use a descriptive branch name containing the Jira key:
   - Features/stories: `feature/CRIC-123-short-description`
   - Bugs: `fix/CRIC-123-short-description`
   - Tasks: `task/CRIC-123-short-description`
   - Maintenance: `chore/CRIC-123-short-description`
   Replace `CRIC-123` with the actual issue key and use a short kebab-case description.
3. Implement only the requested work on that branch.
4. Run the relevant tests and checks. For this Vite/TypeScript application, run `npm run build` at minimum when applicable. Run additional tests when available and relevant. Never claim a check passed unless it was actually run and passed.
5. Review the diff for accidental, unrelated, generated, or secret-containing changes.
6. Commit the implementation on the same issue branch. Use a clear commit message containing the Jira key, for example: `CRIC-123: Fix partnership layout`.
7. Push that branch to `origin`.
8. Create a GitHub pull request **from that branch into `main`**. Include the Jira key in the PR title and provide a concise summary, tests/checks run, and Jira issue link in the PR description.
9. Add a Jira comment with the branch name, PR URL, and verification result. Include the PR URL plainly so connected Jira automations can detect it and notify the review channel.
10. **Never merge the pull request.** Human review and merge are required.

## Follow-up feedback on an existing PR

- When asked to address feedback on an existing PR, continue on that PR's existing source branch and update that same PR.
- Do not create another branch or PR for routine review feedback unless the user explicitly requests a separate change.
- Re-run relevant checks, commit, and push the updates to the existing PR branch.
- Never merge the PR.

## Authentication and push failures

- Use the repository's configured GitHub integration and approved credentials. Never print, expose, or commit access tokens, passwords, or other secrets.
- If GitHub rejects authentication or a push fails, do not claim the branch or PR was updated. Report the exact blocker and the local commit/branch state, and ask for the required authorization to be repaired. Do not create a second PR as a workaround.

## Completion report

At the end of every Jira task, report:
- Jira issue key and type.
- Branch name created from `main`.
- Summary of implementation.
- Tests/build commands and actual results.
- Commit SHA.
- Pushed branch and pull request URL.
- Any remaining blockers or work not completed.
