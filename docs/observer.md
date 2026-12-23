# The Observer
Four navigable worlds, selectable project artifacts, procedural shader shells, opt-in synthesized ambient audio and a static fallback. Enter world hides the document interface; Escape returns to the archive. Audio is off by default and stops when the tab is hidden. Mobile rendering has a reduced pixel and particle budget.

Verification: npm ci, npm test, npm run build. Browser QA must verify navigation, shader rendering, audio, reduced motion and WebGL fallback. Cloudflare deploys main through its existing integration.
