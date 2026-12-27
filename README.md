# Optional AI coach backend (advanced setup)

The static GitHub Pages app cannot securely call an AI provider directly. This folder provides an **optional** Cloudflare Worker you deploy separately; the AI feature in the app remains disabled until then. ChatGPT subscription benefits do not automatically include API usage. API usage may incur separate charges.

## Install (Cloudflare dashboard)

1. Register/log in to Cloudflare → Workers & Pages → Create a Worker.
2. In the Worker editor, replace the default code with `worker.js` and deploy.
3. Under Worker Settings → Variables and Secrets, set **encrypted secrets**:
   - `OPENAI_API_KEY` = your own OpenAI API key (server only).
   - `APP_ACCESS_TOKEN` = a long, random personal passcode distinct from your OpenAI key.
4. Set non-secret configuration variables:
   - `ALLOWED_ORIGIN` = `https://blakescouts123-lgtm.github.io` (origin only, no `/blake-performance/` path; change if your GitHub domain differs).
   - `OPENAI_MODEL` = a text-generation model available to your API account (e.g. `gpt-5-mini`).
5. Apply Cloudflare rate limiting / bot protection, use an unguessable strong access token and monitor usage/costs.
6. In Blake Performance → Settings, paste the **Worker URL** into *Your private Worker URL* and the **APP_ACCESS_TOKEN** into *App access token* (never paste `OPENAI_API_KEY` into the app).
7. Go to Coach, type your question, opt in to sharing the displayed context, and tap **Ask AI coach**.

**Privacy**: The Worker sends only the question and explicitly displayed context snapshot to the configured OpenAI API account. This is not an automatic integration with Garmin, Hevy or your ChatGPT chat. `store:false` is specified for the Responses API, although API handling remains subject to your provider's policies. The app still stores the local token in browser storage; using a shared device is not recommended. Don't commit secrets to GitHub. Security of the deployed backend is your responsibility.
