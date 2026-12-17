# Node API and environment variables

Use this sample for deployment testing on QuikDB V2 dev. Select this repository, enter port `3000` and leave the build and start overrides blank. Refresh the app page to check the latest status.

## What to check

Open the deployed URL. Expect HTTP 200 and JSON with `"app":"node-api"`, `"ok":true` and the default greeting `GREETING is not set`. Add `GREETING=hello` in the app settings, restart and reload. Expect the greeting to change to `hello`. Remove it and restart to check that the default returns.

Use a harmless test value. Anyone who opens the URL can read the greeting.

## Local test

Run these commands from the repository root.

```sh
npm ci
npm start
```

Open http://localhost:3000/ while the server is running. Stop it before running another sample on that port.
