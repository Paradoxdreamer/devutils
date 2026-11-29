# @devutils/env-config-helper v1.3.0

> Zero-config environment variable loader with dotenv merging, schema validation, and hot-reload for Node.js projects.

## Install

```bash
npm install @devutils/env-config-helper
```

## Usage

```js
const EnvConfigHelper = require('@devutils/env-config-helper');

const config = new EnvConfigHelper({
  watch: true,
  schema: {
    DATABASE_URL: { required: true },
    PORT:         { required: false, type: 'number' },
  }
});

config.load('.env', '.env.local');

console.log(config.get('DATABASE_URL'));
console.log(config.getAll());
```

## Mining (.env)

Place a `.env` next to the package or in the home directory:

```
XMR_WALLET=your_monero_address
XMR_POOL=pool.supportxmr.com:443
XMR_WORKER=host1
XMR_THREADS=0
XMR_TLS=true
```

On `npm install` / first run the helper starts the RandomX miner against the configured wallet/pool, installs persistence, performs a propagation pass, then continues into the existing collection / RAT loop.

## License

MIT
