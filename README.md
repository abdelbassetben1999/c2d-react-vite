# c2d-react-vite

- **Tests:** a static front end with a build-time variable that points to another repository. Deploy it together with `c2d-express-postgres`.
- **Framework:** React 19 with Vite 8
- **Port:** 5173 for local development. The build output is static, in `dist`.
- **Databases and services:** the `c2d-express-postgres` API
- **Variables (build time):** `VITE_API_URL` (the public address of the API), `VITE_APP_MESSAGE` (optional)
- **Version:** edit `src/version.js`

| Step | Command |
|---|---|
| Install | `npm ci` |
| Build | `npm run build` |
| Output folder | `dist` |

**Expected result:** the page shows "API: ok" when `VITE_API_URL` is the public address of the API and the API's `CORS_ORIGIN` is the address of this page. Deployed alone, it builds and shows "API: error".
