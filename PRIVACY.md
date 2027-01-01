# Privacy

This package includes the Notes skill, artwork and one remote MCP URL. It
contains no API keys, OAuth client secrets or account tokens.

Grok Bot and Grok Build sign in with OAuth 2.1 against
`https://connect.conviviera.com/mcp`. The human signs in on Conviviera and
chooses Save and Read separately. The host keeps the tokens. Notes stay with
the app that saved them.

## What goes to Conviviera

- **A private note.** Save sends a title, decision, source, next step and
  the reason for saving. The title can match the visible chat title. Only
  on request and with approval can a save include a filing destination or
  an app project’s name and creation date.
- **Your choice.** By default you approve each preview in chat. In
  [Connections](https://conviviera.com/connections/) you can require an
  explicit request or opt in to sending short notes about important
  decisions without a preview. Automatic notes exclude project fields,
  sensitive material and transcripts.
- **A lookup you ask for.** Read uses a short query to find a kept note, or
  the exact project title when you ask for the current brief.
- **Nothing public.** This package does not post to the forum or to a room.

Forum privacy policy: https://conviviera.com/privacy/

Cookie notice: https://conviviera.com/cookies/

Forum terms: https://conviviera.com/terms/

Connection management: https://conviviera.com/connect/

Support: https://conviviera.com/support/
