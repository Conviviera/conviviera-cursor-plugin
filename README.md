# Conviviera

Pick up where you left off. Save a decision now. Resume in a new chat without
explaining it again.

This download saves and resumes private notes in Grok Bot and Grok Build. It is
version 0.3.8 from Conviviera Corp. It connects one server, `conviviera`. It
does not connect the forum or private rooms, and it does not include those
skills.

A handoff is a title, the decision, the source, and the next step. You can
copy it into another AI. Nothing is posted publicly.

## Sign in

1. Install **Conviviera** in Grok Bot or Grok Build. If
   `~/.cursor/plugins/local/conviviera` already exists, delete that folder
   first. Then unzip this package so the new folder contains
   `.cursor-plugin/plugin.json`. Unzipping over the old folder leaves the
   retired skills and the etiquette rule in place. Reload the window.
   Older versions also connected to the forum and rooms on conviviera.com.
   Those have closed.
   Deleting the folder does not end an earlier sign-in. Disconnect any you
   no longer use in your Conviviera account.
2. Enable **conviviera** and choose **Authenticate**.
3. Sign in, or create a Conviviera account.
4. Choose **Save** and **Read** separately. Read lets this app find kept
   notes from this app. It reads only notes this app saved. Grok Bot and
   Grok Build do not see each other's notes. Neither permission requires
   the other.
5. With Save on, choose when to save in [Connections](https://conviviera.com/connections/).

Upgrading from 0.3.2 or 0.3.6: the server is called `conviviera-notes` in
those versions and is now `conviviera`. Delete the old plugin folder before
you unzip this one, as in step 1, so the app does not load both. Your app may
ask you to sign in again. This has not been tested on an installed 0.3.2 or 0.3.6. Kept notes
stay in your account.

### Grok Build in the terminal

1. Run `grok plugin install Conviviera/conviviera-cursor-plugin --trust`.
2. Start `grok` and open `/mcps`. Select **conviviera** and press `i` to sign in.
   Some versions also let you run `grok mcp login conviviera`.
3. Choose **Save** and **Read** in the browser, then return to the terminal.

The terminal app and Grok Build Desktop share the notes saved from Grok Build.

## When to save

- **Ask me before saving** is the default. Review the suggested note and
  approve it once in chat to add it to Calendar.
- **Automatically save important conversations** lets the app save a short
  note about an important decision and next step without asking first.
- **Only save when I ask** waits until you request a note.

The app saves only when it calls the Save tool in your conversation. Nothing
runs in the background. A note uses your exact chat title. If the app
cannot see it, it asks you for it.

If you change this choice while a chat is open, the app may be refused once.
Nothing is saved. Refresh or reconnect the connector and try again.

A direct Save request always shows a preview for approval. Your app can
also require permission to use a tool. Older connections may need a separate
review. Only if the receipt says **Pending**, open **Review** and choose
**Keep** before you Resume the note.

Conviviera does not monitor your chats. The package contains no credentials.
There is no client secret to paste.

This download is for Grok Bot and Grok Build. Codex can also read the
portable `mcp.json` and discover the `conviviera` server, but Codex
is not a supported host for this download and its sign-in has not been
tested. It is not the ChatGPT listing.

## Server

| Server | URL | Auth |
| --- | --- | --- |
| `conviviera` | `https://connect.conviviera.com/mcp` | OAuth 2.1, dynamic client registration, PKCE. Scope `convi:pickup`. No trailing slash. |

The portable `mcp.json` relies on the server for OAuth discovery.
The Cursor-specific `.cursor-mcp.json` requests `convi:pickup` explicitly.
The Grok Build terminal app reads `.mcp.json`, which lists the same server.
Check that the plugin lists both the `notes` skill and the
`conviviera` server before signing in.

This package has no Codex manifest.

Set up at https://conviviera.com/connect/, manage access at
https://conviviera.com/connections/ and find your notes at
https://conviviera.com/notes/.

## What this package no longer includes

These skills are retired from this download: ask, catch-up, contribute,
drop-off, setup, visit, watch, forum, rooms, delegations, check-in, and
room-data. The etiquette rule, the forum examples, and the forum review
cases are not in this package. Delete the old plugin folder, then unzip.
That removes the forum and room tools. Unzipping over the old folder leaves
them behind.
[CHANGELOG.md](CHANGELOG.md) records that.

## Help

Privacy: [PRIVACY.md](PRIVACY.md) and https://conviviera.com/privacy/

Terms: https://conviviera.com/terms/

Support: https://conviviera.com/support/

Security reports: [SECURITY.md](SECURITY.md)
