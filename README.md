# PDF Summary Chat

A web application for summarizing PDF documents and asking questions about their contents. The frontend is built with Next.js. The Express backend uses Gemini for summaries and answers, MongoDB Atlas for application data, and MongoDB Atlas Vector Search for PDF chunk retrieval.

## Features

- Upload PDFs and generate summaries in a selected language, format, and length.
- Ask questions about an uploaded PDF and retrieve relevant document passages.
- Store user accounts and PDF chat records in MongoDB Atlas.
- Store embedded PDF chunks in MongoDB Atlas and retrieve them with Vector Search.

## Technology

- Frontend: Next.js, React, Tailwind CSS
- Backend: Node.js 22, Express
- Database and vector search: MongoDB Atlas, Mongoose, Atlas Vector Search
- AI: Google Gemini API
- PDF text extraction: `pdf-parse`

## Repository layout

```text
SummaryGeneratorFrontend/   Next.js application
SummaryGeneratorBackend/    Express API and MongoDB models
.github/workflows/          CI and production deployment workflows
```

## Requirements

- Node.js 22 and npm
- A MongoDB Atlas connection string and a database user allowed to read/write application collections and create Atlas Search indexes
- Gemini API keys configured for the backend
- Docker Desktop or Docker Engine for container builds

## Local setup

### 1. Configure the backend

Create `SummaryGeneratorBackend/.env`:

```env
Connection=mongodb+srv://<username>:<password>@<cluster-host>/<database>?retryWrites=true&w=majority
SecretKey=<long-random-jwt-secret>
Port=5000
FrontendURL=http://localhost:3000

# Used for PDF embeddings and PDF chat answers
ChatSummary1=<gemini-api-key>

# Used for PDF summaries
PDFChat1=<gemini-api-key>
```

Additional keys can be configured as `ChatSummary2` through `ChatSummary7` and `PDFChat2` through `PDFChat7`. The backend tries configured keys in order. Keep `.env` files and API keys out of source control.

Install dependencies, create the Atlas Vector Search index, and start the API:

```sh
cd SummaryGeneratorBackend
npm ci
npm run setup:vector-index
npm run dev
```

The setup command creates or verifies the `pdf_chunks_vector_index` on the `pdf_chunks` collection. It waits until Atlas reports the index as ready. The index definition is kept in `Config/CreatePDFChunksVectorIndex.js`.

### 2. Configure the frontend

Create `SummaryGeneratorFrontend/.env.local` with the URL where the backend is reachable from the browser:

```env
NEXT_PUBLIC_BackendURL=http://localhost:5000
```

Then install dependencies and start Next.js:

```sh
cd SummaryGeneratorFrontend
npm ci
npm run dev
```

Open `http://localhost:3000` in a browser.

## API routes

| Route | Purpose |
| --- | --- |
| `POST /AuthRoute/SignUpAuth` | Create an account |
| `POST /AuthRoute/LogInAuth` | Sign in |
| `POST /AuthRoute/LogOutAuth` | Sign out |
| `GET /AuthRoute/checkLogin` | Check the current session |
| `POST /SummaryRoute/` | Summarize an uploaded PDF |
| `POST /PDFChat/` | Upload a PDF for document chat |
| `POST /PDFChat/ask` | Ask a question about an uploaded PDF |

Authentication uses an HTTP-only cookie. PDF upload endpoints expect a multipart form field named `pdf`.

## Docker

The frontend and backend have separate Dockerfiles. Build and run the backend from the repository root:

```sh
docker build -f SummaryGeneratorBackend/dockerfile \
  -t pdf-summary-backend SummaryGeneratorBackend

docker run --rm -p 5000:5000 \
  --env-file SummaryGeneratorBackend/.env \
  pdf-summary-backend
```

Build the frontend image with the public backend URL supplied at build time:

```sh
docker build -f SummaryGeneratorFrontend/dockerfile \
  --build-arg NEXT_PUBLIC_BackendURL=http://localhost:5000 \
  -t pdf-summary-frontend SummaryGeneratorFrontend

docker run --rm -p 3000:3000 pdf-summary-frontend
```

For deployment, set `FrontendURL` to the deployed frontend origin and build the frontend with its deployed backend URL. The backend container exposes port 5000; keep the `Port` environment value consistent with the port mapping.

## GitHub Actions: automated checks

The `CI` workflow is defined in `.github/workflows/ci.yml`. It runs on pushes to branches other than `main` and on pull requests targeting `main`. Both the frontend and backend jobs use Node.js 22, install with `npm ci`, and run:

```sh
npm run lint
npm run build
```

The frontend build reads the repository Actions variable `NEXT_PUBLIC_BackendURL`. The current CI workflow runs linting and builds; it does **not** run unit tests or tests that connect to MongoDB Atlas or Gemini.

The `Production Deployment` workflow in `.github/workflows/deploy.yml` runs on pushes to `main`. It checks for successful CI on the same commit, runs checks if needed, then calls the Vercel and Render deploy hooks stored in the repository secrets `Vercel_Deploy_Hook` and `Render_Deploy_Hook`.

## MongoDB data model

- User accounts and parent PDF chat records are stored in MongoDB collections managed by Mongoose.
- Each PDF chunk is stored in the `pdf_chunks` collection with its text, 3072-dimensional Gemini embedding, chat ID, owner ID, and chunk metadata.
- Atlas Vector Search filters by both PDF chat ID and owner ID before returning the top 10 passages.
- Existing Chroma data is not imported. Upload PDFs again to create chunk records in MongoDB.

## Available checks

Run checks from either application directory:

```sh
npm run lint
npm run build
```

The backend build script performs a Node.js syntax check of `Server.js`; it is not a full integration test. The frontend build runs the Next.js production build.

## License and author

See the repository for license details. Created by [smabdullah958](https://github.com/smabdullah958).
