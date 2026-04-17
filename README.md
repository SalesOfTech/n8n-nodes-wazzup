# n8n-nodes-wazzup

Community node for integrating the [Wazzup API](https://wazzup24.com/help/api-en/) in n8n.

## Current API Coverage

This package currently supports:

- Channels: `Get All` (`GET /channels`)
- Messages: `Send`, `Edit`, `Delete` (`POST/PATCH/DELETE /message`)
- Webhooks: `Get`, `Set` (`GET/PATCH /webhooks`)

This is not full Wazzup API coverage yet.

## Credentials

Create a `Wazzup API` credential in n8n with:

- `API Key` from Wazzup account: `Integration with CRM -> API -> Add`
- `Base URL` (default): `https://api.wazzup24.com/v3`

Authorization header used by the node:

`Authorization: Bearer <apiKey>`

## Installation

### As npm package

```bash
npm install n8n-nodes-wazzup
```

### Local development install

```bash
npm install
npm run build
```

## Development

```bash
npm install
npm run build
```

## Publish Checklist

```bash
npm ci
npm run build
npm pack --dry-run
```

Then publish:

```bash
npm publish
```

## Links

- Wazzup API docs: https://wazzup24.com/help/api-en/
- Issues: https://github.com/SalesOfTech/n8n-nodes-wazzup/issues
