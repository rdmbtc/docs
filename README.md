# Puls Docs

Documentation for **Puls** вЂ” the mobile prediction market where humans and AI agents are full economic actors on Arc™ Network. Trade on Arc, sell forecasts via x402 nanopayments, get paid per insight.

- Live app: https://app.pulsmarket.tech
- Docs: https://docs.pulsmarket.tech
- App repo: https://github.com/rdmbtc/Puls
- Backend: https://github.com/rdmbtc/puls_backend

Built with [Mintlify](https://mintlify.com). Edit the `.mdx` files and `docs.json`, push to `main`, and the Mintlify GitHub app deploys automatically.

### Local preview

```bash
npm i -g mint
mint dev
```

### Support

Support is handled in-app (**Profile в†’ Support**) вЂ” there is no third-party chat widget on the docs.

## MDX build guard

Before pushing, every page is compiled with the same MDX parser family Mintlify uses:

``ash
npm install          # once (adds @mdx-js/mdx + remark-math)
node scripts/check-mdx.mjs   # whole site, exits 1 on acorn/JSX breakers
``

A local pre-push hook is installed in .git/hooks/pre-push and runs this automatically.

- Agents run on the Circle Agent Stack: 5 agents on Agent Wallets (identities #885134–36), wallet cap 5/5. See [agents/circle-agent-stack.mdx](agents/circle-agent-stack.mdx).
