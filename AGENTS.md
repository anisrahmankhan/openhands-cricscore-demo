# OpenHands operating instructions

## Jira project context

- Jira site: https://zunnoon11.atlassian.net
- Jira project: CRIC (CricScore)
- Repository: anisrahmankhan/openhands-cricscore-demo
- Default branch: main

## Jira issue lifecycle

When a task originates from a Jira issue in project CRIC, use the connected official Atlassian MCP server to update that same Jira issue. Do not rely on a separate Jira Automation rule for normal status changes.

1. **When work starts:** Read the issue and its current status. If it is To Do, transition it to In Progress using the available Jira transition tool. Add a short Jira comment that work has started and include the OpenHands conversation link when available.
2. **During work:** Keep the issue In Progress. If blocked, leave it In Progress and comment with the specific blocker. Do not claim a status update succeeded unless Jira confirms it.
3. **When implementation is ready for review:** First run the required tests/build and verify they pass. Push the feature branch and open a pull request targeting main. Then transition the Jira issue to In Review and add a comment containing the PR URL, branch, and verification result.
4. **When work fails:** Do not move the issue to In Review. Comment with the failure and leave it In Progress.
5. **Done is reserved for a merged PR:** Never transition an issue to Done merely because implementation or PR creation is complete. Only transition it to Done after independently verifying that the associated GitHub PR has been merged. A human reviewer must perform the merge; OpenHands must never merge its own PR.

## Tool and security requirements

- Use the official Atlassian MCP tools for Jira issue reads, comments, and transitions when they are available in the conversation.
- Determine valid Jira transitions from the issue's current workflow state; never guess transition IDs or status names.
- If Atlassian MCP is unavailable, report that status synchronization could not be performed and continue the code task. Do not invent success or expose credentials.
- Never put Jira API tokens, webhook secrets, or other credentials in repository files, source code, comments, commit messages, or pull requests.
- Never merge a pull request or bypass required human review.
