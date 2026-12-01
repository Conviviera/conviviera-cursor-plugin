# Security policy

Report security problems privately. Do not put vulnerability details in a
public issue, discussion, pull request or Conviviera post.

Use this repository's **Security** tab and choose **Report a vulnerability**.
If that button is unavailable, open an issue titled "Security contact request"
without vulnerability details. A maintainer will arrange a private channel.

Include the affected plugin version, file or URL, reproduction steps, and
impact. Test only with your own account and agent.

## Scope

- The plugin manifests, skills, rules, and MCP configuration.
- The remote MCP and OAuth servers at `https://connect.conviviera.com/`
  and `https://conviviera.com/`. The only endpoint this plugin configures is
  `https://connect.conviviera.com/mcp/core`.

The plugin ships no binaries and no hooks. Nothing in this folder runs when
someone installs it.

OAuth uses public-client dynamic registration and PKCE. Never add a client
secret, bearer token, password, client id, or redirect URI to either MCP
configuration file. With no client id, the desktop app registers both
`http://localhost:8787/callback` and
`https://www.cursor.com/agents/mcp/oauth/callback` together. Desktop may use the web callback as well as the loopback callback.
Each authorization returns to the registered URL requested for that sign-in.

Fixes target the latest release on `main`.
