# erlc-sdk

A minimal SDK for running commands on an ER:LC private server.

## Install

```sh
npm install erlc-sdk
```

## Usage

```js
import { Client } from "erlc-sdk";

const client = await Client.create(process.env.ERLC_SERVER_KEY);

await client.command(":h Hello from erlc-sdk!");
```

## Notes

- This package is ESM only.
- Keep your server key private. Don't commit it or use it in browser code.
- This is an unofficial package, not affiliated with PRC or ER:LC.

## License

MIT