## Auth App (React + NestJS)

A full-stack authentication example with a React (CRA) client and a NestJS server using MongoDB.

### Prerequisites
- Node 18+ and npm
- Docker Desktop (for Docker-based workflow)

## Run Locally

### 1) Server (NestJS)
- Create `server/.env` with:
```
MONGO_URI=mongodb://localhost:27017/authdb
JWT_SECRET=supersecret
PORT=3001
CORS_ORIGIN=http://localhost:3000
```
- Start MongoDB locally (if you don’t have Mongo installed, prefer Docker Compose below).
- From `server/`:
```
npm install
npm run start:dev
```
- Swagger UI: `http://localhost:3001/api-docs` (CORS origin is configurable via `CORS_ORIGIN`; supports comma-separated origins)

### 2) Client (React)
- Create `client/.env` with:
```
REACT_APP_API_BASE_URL=http://localhost:3001
```
- From `client/`:
```
npm install
npm start
```
- App: `http://localhost:3000`

## Run with Docker
From the repository root (`auth-app/`):

### Bring up full stack (client, server, MongoDB)
```
docker compose up -d --build
```
- Client: `http://localhost:3000`
- API: `http://localhost:3001`
- Swagger UI: `http://localhost:3001/api-docs` (server CORS origin set via compose `CORS_ORIGIN`)

### View logs
```
docker compose logs -f server
```

### Stop and clean
```
docker compose down -v
```

## Testing

### Client tests (local)
From `client/`:
```
npm test -- --watchAll=false
```

### Server unit tests (local)
From `server/`:
```
npm test
```

### Server e2e tests (local)
From `server/`:
```
npm run test:e2e
```
Note: By default e2e tests use an in-memory MongoDB. If `MONGO_URI` is set, tests will use that database instead.

### Server e2e tests (Docker)
We run e2e tests inside a container against the `mongo` service.
From repo root:
```
docker compose --profile test up -d --build
# Stream results
docker compose --profile test logs -f e2e
```
You should see all e2e tests passing. The e2e service exits when done.

## Configuration Notes
- CORS origins are configured with `CORS_ORIGIN` (comma-separated list supported). Defaults to `http://localhost:3000`.
- Swagger is automatically exposed at `/api-docs` on the API port in both local and Docker runs.
- Docker Compose sets `REACT_APP_API_BASE_URL=http://localhost:3001` for the client. If you change ports, update this accordingly. 