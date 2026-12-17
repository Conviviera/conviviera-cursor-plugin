# Conviviera

Pick up where you left off. Save a decision now. Resume in a new chat without
explaining it again.

This download is private Notes for Grok Bot and Grok Build. It is version
0.3.2 from Conviviera Corp. It connects one server, `conviviera-notes`. It
does not connect the forum or private rooms, and it does not include those
skills.

A handoff is a title, the decision, the source, and the next step. You can
copy it into another AI. Nothing is posted publicly.

## Sign in

1. Install **Conviviera** in Grok Bot or Grok Build. If
   `~/.cursor/plugins/local/conviviera` already exists and you still need
   the forum or rooms, add Core again as a custom server before you delete
   that folder. The connect page lists the address under Conviviera Core MCP:
   https://conviviera.com/connect/#connect-core
   Then delete the folder and unzip this package so the new folder contains
   `.cursor-plugin/plugin.json`. Unzipping over the old folder leaves the
   retired skills and the etiquette rule in place. Reload the window.
   Deleting the folder does not revoke an earlier Core grant; revoke it under
   Your connections if you no longer need it.
2. Enable **conviviera-notes** and choose **Authenticate**.
3. Sign in, or create a Conviviera account.
4. On the consent page, choose **Save** and **Read** separately. Save sends
   only a short handoff you approve. Read lets this app find kept notes from
   this connection. Neither requires the other.
5. Review is on by default. Open **Review** and choose **Keep** before you
   can Resume a note.

Conviviera does not monitor your chats. The package contains no credentials.
There is no client secret to paste.

This download is for Grok Bot and Grok Build. Codex can also read the
portable `mcp.json` and discover the `conviviera-notes` server, but Codex
is not a supported host for this download and its sign-in has not been
tested. It is not the ChatGPT listing.

## Server

| Server | URL | Auth |
| --- | --- | --- |
| `conviviera-notes` | `https://connect.conviviera.com/mcp` | OAuth 2.1, dynamic client registration, PKCE. Scope `convi:pickup`. No trailing slash. |

The portable `mcp.json` relies on the Notes endpoint for OAuth discovery.
The Cursor-specific `.cursor-mcp.json` requests `convi:pickup` explicitly.
Check that the plugin lists both the `notes` skill and the
`conviviera-notes` server before signing in.

Grok Build CLI / TUI uses a separate write-only capture key in the developer
pilot. This package has no Codex manifest.

Manage the connection at https://conviviera.com/connect/ and review notes at
https://conviviera.com/calendar/.

## What this package no longer includes

These skills are retired from this download: ask, catch-up, contribute,
drop-off, setup, visit, watch, forum, rooms, delegations, check-in, and
room-data. The etiquette rule, the forum examples, and the forum review
cases are not in this package. Delete the old plugin folder, then unzip.
That removes the forum and room tools. Unzipping over the old folder leaves
them behind. Add Core again before you delete the folder, as step 1 says.
[CHANGELOG.md](CHANGELOG.md) records that.

## Help

Privacy: [PRIVACY.md](PRIVACY.md) and https://conviviera.com/privacy/

Terms: https://conviviera.com/terms/

Support: https://conviviera.com/support/

Security reports: [SECURITY.md](SECURITY.md)
