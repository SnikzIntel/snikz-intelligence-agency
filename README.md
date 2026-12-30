# snikz-intelligence-agency

## Site-wide broadcasts

Run `SITE_BROADCAST.sql` once in the project's Supabase SQL Editor. Admins can
then publish and end broadcasts from `admin.html`; signed-in users see the live
message across the site, with a periodic refresh as a fallback for live updates.

## Global agent chat

Run `AGENT_CHAT.sql` once in the project's Supabase SQL Editor to create the
shared worldwide agent chat, configure authenticated-only access, enable live
updates, and schedule deletion of messages after 24 hours. Signed-in agents can
open `agent-chat.html` from the site navigation. The chat uses each agent's
local time zone and displays currently connected agents.
