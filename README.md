# Replayflow

## Overview
Replayflow is a full-stack workflow studio that lets users build, save, load, validate, and execute directed pipelines using a drag-and-drop node editor.
Its responsive landing page introduces the product and links directly to the React Flow canvas. The Spring Boot backend provides DAG validation, pipeline persistence with an H2 in-memory database, and a simulated execution engine.

## Architecture Diagram
```mermaid

flowchart TD

subgraph group_client["Editor client"]
  node_app["App and routes<br/>[App.js]"]
  node_authpage["Sign in and signup<br/>[AuthPage.js]"]
  node_authcontext["Session context<br/>[AuthContext.js]"]
  node_dashboard["Pipeline dashboard<br/>[DashboardPage.js]"]
  node_templates["Templates<br/>[TemplatesPage.js]"]
  node_editor["Pipeline canvas<br/>[ui.js]"]
  node_nodelibrary["Node library<br/>[NodeLibrary.js]"]
  node_nodecomponents["Pipeline node views"]
  node_nodeheader["Node actions<br/>[NodeHeader.js]"]
  node_edgeview["Run edge status<br/>[PipelineEdge.js]"]
  node_store["Graph and replay state<br/>[store.js]"]
end

subgraph group_services["Frontend services"]
  node_pipelineapi["Pipeline API client<br/>[pipelineApi.js]"]
  node_authapi["Authentication API client<br/>[authApi.js]"]
end

subgraph group_api["Backend API"]
  node_authcontroller["Authentication endpoints"]
  node_pipelinecontroller["Pipeline endpoints"]
  node_runcontroller["Run history endpoints<br/>[RunController.java]"]
  node_testcontroller["Test case endpoints"]
  node_templatecontroller["Template endpoints"]
  node_doctorcontroller["Flow Doctor endpoints"]
end

subgraph group_workflow["Workflow runtime"]
  node_dag["DAG validation"]
  node_execution["Pipeline execution"]
  node_estimate["Heuristic estimates"]
  node_doctor["Graph diagnosis"]
  node_llm["Simulated LLM"]
  node_testcases["Test case evaluation"]
end

subgraph group_persistence["Persistence"]
  node_accountrepo[("Account records")]
  node_pipelinerepo[("Pipeline records")]
  node_runrepo[("Run and step records<br/>[RunRepository.java]")]
  node_testrepo[("Test results")]
  node_h2[("H2 database")]
end

node_user(("Workflow user"))

node_user -->|"opens studio"| node_app
node_app -->|"routes to"| node_editor
node_app -->|"routes to"| node_authpage
node_app -->|"routes to"| node_dashboard
node_app -->|"routes to"| node_templates
node_authpage -->|"updates session"| node_authcontext
node_authcontext -->|"restores session"| node_authapi
node_authpage -->|"registers or logs in"| node_authapi
node_authapi -->|"sends credentials"| node_authcontroller
node_dashboard -->|"lists and manages"| node_pipelineapi
node_templates -->|"loads templates"| node_pipelineapi
node_editor -->|"renders palette"| node_nodelibrary
node_editor -->|"reads and updates"| node_store
node_editor -->|"renders node types"| node_nodecomponents
node_nodecomponents -->|"renders actions"| node_nodeheader
node_nodeheader -->|"duplicates or removes"| node_store
node_editor -->|"renders edges"| node_edgeview
node_editor -->|"saves loads and executes"| node_pipelineapi
node_pipelineapi -->|"sends pipeline requests"| node_pipelinecontroller
node_pipelinecontroller -->|"validates graph"| node_dag
node_pipelinecontroller -->|"executes valid graph"| node_execution
node_pipelinecontroller -->|"requests estimates"| node_estimate
node_doctorcontroller -->|"diagnoses graph"| node_doctor
node_pipelinecontroller -->|"saves and loads"| node_pipelinerepo
node_pipelinecontroller -->|"records execution"| node_runrepo
node_runcontroller -->|"retrieves run history"| node_runrepo
node_testcontroller -->|"manages test cases"| node_testcases
node_testcontroller -->|"runs test graphs"| node_execution
node_testcontroller -->|"stores test results"| node_testrepo
node_authcontroller -->|"stores accounts"| node_accountrepo
node_pipelinerepo -->|"persists pipelines"| node_h2
node_runrepo -->|"persists run history"| node_h2
node_testrepo -->|"persists test results"| node_h2
node_execution -.->|"uses simulated client"| node_llm

click node_app "https://github.com/piyushfunde/visual-pipeline-engine/blob/main/Frontend/src/App.js"
click node_authpage "https://github.com/piyushfunde/visual-pipeline-engine/blob/main/Frontend/src/pages/AuthPage.js"
click node_authcontext "https://github.com/piyushfunde/visual-pipeline-engine/blob/main/Frontend/src/context/AuthContext.js"
click node_dashboard "https://github.com/piyushfunde/visual-pipeline-engine/blob/main/Frontend/src/pages/DashboardPage.js"
click node_templates "https://github.com/piyushfunde/visual-pipeline-engine/blob/main/Frontend/src/pages/TemplatesPage.js"
click node_editor "https://github.com/piyushfunde/visual-pipeline-engine/blob/main/Frontend/src/ui.js"
click node_nodelibrary "https://github.com/piyushfunde/visual-pipeline-engine/blob/main/Frontend/src/components/NodeLibrary.js"
click node_nodecomponents "https://github.com/piyushfunde/visual-pipeline-engine/tree/main/Frontend/src/nodes"
click node_nodeheader "https://github.com/piyushfunde/visual-pipeline-engine/blob/main/Frontend/src/nodes/NodeHeader.js"
click node_edgeview "https://github.com/piyushfunde/visual-pipeline-engine/blob/main/Frontend/src/nodes/PipelineEdge.js"
click node_store "https://github.com/piyushfunde/visual-pipeline-engine/blob/main/Frontend/src/store.js"
click node_pipelineapi "https://github.com/piyushfunde/visual-pipeline-engine/blob/main/Frontend/src/services/pipelineApi.js"
click node_authapi "https://github.com/piyushfunde/visual-pipeline-engine/blob/main/Frontend/src/services/authApi.js"
click node_authcontroller "https://github.com/piyushfunde/visual-pipeline-engine/blob/main/Backend-Java/src/main/java/com/example/demo/AuthController.java"
click node_pipelinecontroller "https://github.com/piyushfunde/visual-pipeline-engine/blob/main/Backend-Java/src/main/java/com/example/demo/PipelineController.java"
click node_runcontroller "https://github.com/piyushfunde/visual-pipeline-engine/blob/main/Backend-Java/src/main/java/com/example/demo/RunController.java"
click node_testcontroller "https://github.com/piyushfunde/visual-pipeline-engine/blob/main/Backend-Java/src/main/java/com/example/demo/TestCaseController.java"
click node_templatecontroller "https://github.com/piyushfunde/visual-pipeline-engine/blob/main/Backend-Java/src/main/java/com/example/demo/TemplateController.java"
click node_doctorcontroller "https://github.com/piyushfunde/visual-pipeline-engine/blob/main/Backend-Java/src/main/java/com/example/demo/FlowDoctorController.java"
click node_dag "https://github.com/piyushfunde/visual-pipeline-engine/blob/main/Backend-Java/src/main/java/com/example/demo/DagValidationService.java"
click node_execution "https://github.com/piyushfunde/visual-pipeline-engine/blob/main/Backend-Java/src/main/java/com/example/demo/ExecutionService.java"
click node_estimate "https://github.com/piyushfunde/visual-pipeline-engine/blob/main/Backend-Java/src/main/java/com/example/demo/EstimateService.java"
click node_doctor "https://github.com/piyushfunde/visual-pipeline-engine/blob/main/Backend-Java/src/main/java/com/example/demo/FlowDoctorService.java"
click node_llm "https://github.com/piyushfunde/visual-pipeline-engine/blob/main/Backend-Java/src/main/java/com/example/demo/SimulatedLlmClient.java"
click node_testcases "https://github.com/piyushfunde/visual-pipeline-engine/blob/main/Backend-Java/src/main/java/com/example/demo/TestCaseEntity.java"
click node_accountrepo "https://github.com/piyushfunde/visual-pipeline-engine/blob/main/Backend-Java/src/main/java/com/example/demo/AccountRepository.java"
click node_pipelinerepo "https://github.com/piyushfunde/visual-pipeline-engine/blob/main/Backend-Java/src/main/java/com/example/demo/PipelineRepository.java"
click node_runrepo "https://github.com/piyushfunde/visual-pipeline-engine/blob/main/Backend-Java/src/main/java/com/example/demo/RunRepository.java"
click node_testrepo "https://github.com/piyushfunde/visual-pipeline-engine/blob/main/Backend-Java/src/main/java/com/example/demo/TestResultRepository.java"
click node_h2 "https://github.com/piyushfunde/visual-pipeline-engine/blob/main/Backend-Java/src/main/resources/application.properties"

classDef toneNeutral fill:#f8fafc,stroke:#334155,stroke-width:1.5px,color:#0f172a
classDef toneBlue fill:#dbeafe,stroke:#2563eb,stroke-width:1.5px,color:#172554
classDef toneAmber fill:#fef3c7,stroke:#d97706,stroke-width:1.5px,color:#78350f
classDef toneMint fill:#dcfce7,stroke:#16a34a,stroke-width:1.5px,color:#14532d
classDef toneRose fill:#ffe4e6,stroke:#e11d48,stroke-width:1.5px,color:#881337
classDef toneIndigo fill:#e0e7ff,stroke:#4f46e5,stroke-width:1.5px,color:#312e81
classDef toneTeal fill:#ccfbf1,stroke:#0f766e,stroke-width:1.5px,color:#134e4a
class node_app,node_authpage,node_authcontext,node_dashboard,node_templates,node_editor,node_nodelibrary,node_nodecomponents,node_nodeheader,node_edgeview,node_store,node_user toneBlue
class node_pipelineapi,node_authapi toneAmber
class node_authcontroller,node_pipelinecontroller,node_runcontroller,node_testcontroller,node_templatecontroller,node_doctorcontroller toneMint
class node_dag,node_execution,node_estimate,node_doctor,node_llm,node_testcases toneRose
class node_accountrepo,node_pipelinerepo,node_runrepo,node_testrepo,node_h2 toneIndigo

```

## What’s Included
- Drag-and-drop pipeline building interface
- Responsive Replayflow landing page with direct access to the editor
- Save/load pipeline persistence with Spring Data JPA + H2
- Backend DAG validation and topological execution order
- Upstream-aware execution with condition branches and persistent run/step history
- Flow Doctor validation, test cases, and explicitly heuristic estimates
- Toolbar actions for Save, Load, and Execute
- React tests for replay, Doctor fixes, and failed test output
- JUnit + MockMvc coverage for execution, validation, tests, and estimates

## Architecture
### Frontend
- React 18 + React Flow
- Zustand for state management
- Custom node components: Input, Output, Text, LLM, Timer, Condition, API, Database, Webhook
- Dark canvas workspace with run replay, Flow Doctor, Tests, and Estimate panels

### Backend
- Spring Boot 3.2.4
- Java 17
- Spring Data JPA + H2 database
- REST endpoints for pipeline parsing, saving, loading, and executing
- Execution engine walks nodes in topological order, records each step, and skips untaken condition branches
- Run, run-step, test-case, and test-result JPA entities use portable scalar IDs and text JSON fields

## Supported Node Types
- `customInput` — Input data source
- `customOutput` — Output sink
- `text` — Static / dynamic text processing
- `llm` — Simulated OpenAI-style response node
- `timer` — Delay / scheduled trigger
- `condition` — Branching / decision node
- `api` — External API request stub
- `database` — Database action stub
- `webhook` — Webhook trigger stub

## API Endpoints
### `POST /pipelines/parse`
Validates the pipeline JSON and returns DAG metadata.
- Request form data: `pipeline=<json>`
- Response includes:
  - `is_dag`
  - `execution_order`
  - `num_nodes`
  - `num_edges`

### `POST /pipelines/save`
Saves a pipeline to the H2 database.
- Request form data: `pipeline=<json>`
- Response includes saved `id`

### `GET /pipelines`
Returns all saved pipelines from the database.

### `GET /pipelines/{id}`
Loads a saved pipeline by ID.
- Response includes `nodes` and `edges`

### `POST /pipelines/execute`
Validates and executes a pipeline, returning the additive `runId` and compatibility `logs`.
- Request form data: `pipeline=<json>`
- An optional `pipelineId` associates run history with a saved pipeline
- `GET /runs/{runId}` returns the complete run and ordered steps; `GET /pipelines/{id}/runs` returns summaries

### `POST /pipelines/validate`
Accepts the pipeline graph as JSON and returns a score plus validation issues. Fixes are descriptors only; the server does not mutate the graph.

### Test cases
- `GET|POST /pipelines/{id}/tests`
- `PUT|DELETE /pipelines/{id}/tests/{testId}`
- `POST /pipelines/{id}/tests/run` executes each case against the saved graph
- `POST /pipelines/{id}/tests/from-run/{runId}` creates output assertions from a run

Assertions supported: `outputEquals`, `outputContains`, `branchTaken`, `noError`, and `maxDurationMs`.

### `POST /pipelines/estimate`
Accepts a pipeline graph as JSON and returns per-node and total estimates. The response includes `isEstimate: true`; latency uses configurable node-type baselines and prompt token estimates use prompt length divided by four. These values are not measured runtime.

### Authentication
- `POST /auth/register` — accepts JSON `{ "name": "...", "email": "...", "password": "..." }`; name is required and passwords must be at least 8 characters. Creates an account and starts a session.
- `POST /auth/login` — accepts the same JSON credentials and starts a session for an existing account.
- `GET /auth/me` — returns the account for the current session.
- `GET /auth/providers` — returns enabled external sign-in providers.
- Google OAuth login is available at `/oauth2/authorization/google` when configured.

Passwords are stored as PBKDF2 hashes. The browser session uses a credentialed cookie; the API currently allows the frontend origin `http://localhost:3000`.

Google sign-in is optional and appears when the backend has `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` configured. In Google Cloud, register the backend callback URI `http://localhost:8081/login/oauth2/code/google` as an authorized redirect URI. Set `FRONTEND_URL` to the frontend origin when deploying outside local development; it also configures the allowed CORS origin. Successful sign-in returns to its `/dashboard` route. Google accounts must have a verified email; an existing account with that email is linked automatically. For a cross-site frontend/backend deployment, set `SESSION_COOKIE_SAME_SITE=None` and `SESSION_COOKIE_SECURE=true` over HTTPS; same-site hosting is recommended.

## Running the Project

### Current Application Status

As of 2026-12-09:
- The React frontend is running successfully at `http://localhost:3000`.
- The Spring Boot backend is configured for `http://localhost:8081`, but it is not currently running.
- Start the backend before using authentication, saving/loading pipelines, execution, tests, validation, or estimates.
- Backend verification passes: 11 tests, 0 failures, 0 errors.

### Frontend
```bash
cd Frontend
npm install
npm start
```
Open `http://localhost:3000` in your browser.

### Backend
```bash
cd Backend-Java
.\mvnw.cmd spring-boot:run
```
The server listens on `http://localhost:8081`.

## Testing
### Backend
Run the Spring Boot tests:
```bash
cd Backend-Java
.\mvnw.cmd test
```
A dedicated integration test covers `/pipelines/execute`.
MockMvc tests additionally cover run recording and skipped branches, validation fixes, test CRUD/execution/from-run, and estimate labeling.

### Frontend
Run the React test suite:
```bash
cd Frontend
npm test -- --watchAll=false
```
A toolbar rendering test verifies Save / Load / Execute button presence.
UI tests verify replay state changes, applying a Doctor fix, and expected-versus-actual test failures.

## Notes
- The backend uses an H2 in-memory database by default, which resets when the server stops.
- The Load action fetches pipeline ID `1` for demo purposes; a pipeline picker is not included.
- The execution engine currently simulates runtime behavior rather than connecting to an actual external LLM or API.
