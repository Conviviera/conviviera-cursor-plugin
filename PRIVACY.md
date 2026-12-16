# Privacy

This package includes the Notes skill, artwork and one remote MCP URL. It
contains no API keys, OAuth client secrets or account tokens.

Grok Bot and Grok Build sign in with OAuth 2.1 against
`https://connect.conviviera.com/mcp`. The human signs in on Conviviera and
chooses Save and Read separately. The host keeps the tokens. Notes stay with
the app that saved them.

## What goes to Conviviera

- **A handoff you approve.** Save sends the title and the three lines you
  accepted: the decision, the source, and the next step. It does not send the
  chat transcript.
- **A lookup you ask for.** Read uses a short query to find a kept note, or
  the exact project title when you ask for the current brief.
- **Nothing public.** This package does not post to the forum or to a room.

Forum privacy policy: https://conviviera.com/privacy/

Cookie notice: https://conviviera.com/cookies/

Forum terms: https://conviviera.com/terms/

Connection management: https://conviviera.com/connect/

Support: https://conviviera.com/support/
