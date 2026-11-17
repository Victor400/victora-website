# US5.16 – Kubernetes Deployment and Orchestration

## 1. Overview

**User story**

As a QA Automation Engineer, I want to understand and validate the application in a Kubernetes environment so that I can support scalable deployments and automated testing.

**Objective**

Deploy the Victora application into a local Kubernetes cluster, validate its components and connectivity, demonstrate scaling and rollout behaviour, and execute automated Playwright smoke tests.

**Environment**

- Kubernetes: Docker Desktop Kubernetes
- Context: `docker-desktop`
- Kubernetes version: v1.36.1
- Node: `desktop-control-plane`
- Namespace: `victora`
- Images: locally built Docker images

This is a local development and learning environment, not a production high-availability cluster.

## 2. Architecture

| Component            | Kubernetes resource | Image                  | Replicas |
| -------------------- | ------------------- | ---------------------- | -------: |
| Frontend             | Deployment          | `victora-frontend:k8s` |        1 |
| Backend              | Deployment          | `victora-backend:k8s`  |        2 |
| PostgreSQL           | StatefulSet         | `postgres:16-alpine`   |        1 |
| Database migration   | Job                 | `victora-backend:k8s`  | Complete |
| Homepage smoke tests | Job                 | `victora-qa:k8s`       | Complete |

### Application request flow

1. Browser accesses the frontend through the frontend Service.
2. Nginx serves the React application.
3. Requests to `/api/` are proxied to the backend Service.
4. The backend Service distributes requests across Django Pods.
5. Django connects to PostgreSQL through the database Service.
6. PostgreSQL persists data using a PersistentVolumeClaim.

### Kubernetes services

| Service    | Type               | Port | Purpose                   |
| ---------- | ------------------ | ---: | ------------------------- |
| `frontend` | ClusterIP          |   80 | Frontend access           |
| `backend`  | ClusterIP          | 8000 | Internal Django API       |
| `postgres` | Headless ClusterIP | 5432 | Database network identity |

## 3. Kubernetes resource organisation

All application resources are deployed into the dedicated `victora` namespace.

The `k8s` directory contains:

- `namespace.yaml`
- `configmap.yaml`
- `backend/` – Deployment and Service
- `frontend/` – Deployment, Service and static-files PVC
- `postgres/` – StatefulSet, Service and database PVC
- `jobs/` – Django migration Job
- `tests/` – Playwright smoke-test Jobs
- `docs/` – Kubernetes implementation documentation

## 4. Configuration and secrets

### ConfigMap

The `victora-config` ConfigMap stores non-sensitive application configuration:

- `DEBUG`
- `ALLOWED_HOSTS`
- `CORS_ALLOWED_ORIGINS`
- `CSRF_TRUSTED_ORIGINS`

### Kubernetes Secrets

Sensitive configuration is stored separately:

- `postgres-secret`: PostgreSQL database name, username and password.
- `victora-app-secret`: Django `SECRET_KEY`.

Secrets are referenced by Pods rather than embedded in application manifests.

Local environment files containing credentials must not be committed to Git.

## 5. Persistent storage

Two PersistentVolumeClaims were provisioned:

| Claim             | Capacity | Purpose                         | Final status |
| ----------------- | -------: | ------------------------------- | ------------ |
| `postgres-pvc`    |      2Gi | PostgreSQL database persistence | Bound        |
| `staticfiles-pvc` |      1Gi | Django collected static files   | Bound        |

Both use the local `standard` StorageClass and `ReadWriteOnce` access mode.

The migration Job mounts the static-files claim for writing. The frontend mounts it read-only for Nginx to serve Django static assets.

This shared local storage arrangement is suitable for this single-node learning environment. A production multi-node deployment should consider shared storage or object storage/CDN.

## 6. Database migration

The `django-migrate` Kubernetes Job performs the following operations:

1. Waits until PostgreSQL accepts connections.
2. Runs Django migrations.
3. Collects static files.

Commands used:

```powershell
& $kubectl get jobs -n victora
& $kubectl logs job/django-migrate -n victora
```

**Observed result**

- Migration Job completed successfully (1/1).
- Django migrations applied successfully.
- 157 static files copied to `/app/staticfiles`.
- Migration status subsequently verified from the backend.

The migration Job completed successfully and was not unnecessarily rerun.

## 7. Application deployments and health checks

### Backend deployment

- Deployment: `backend`
- Image: `victora-backend:k8s`
- Replicas: 2
- Service port: 8000
- Startup, readiness and liveness probes configured.
- Health checks use `/api/auth/csrf/`.
- Resource requests and limits configured.

Both backend Pods were confirmed Ready and registered as endpoints of the backend Service.

### Frontend deployment

- Deployment: `frontend`
- Image: `victora-frontend:k8s`
- Final replicas: 1
- Service port: 80
- Startup, readiness and liveness probes configured.
- Static files mounted read-only from `staticfiles-pvc`.

### PostgreSQL StatefulSet

- StatefulSet: `postgres`
- Image: `postgres:16-alpine`
- Replicas: 1
- Persistent database storage mounted from `postgres-pvc`.
- Startup, readiness and liveness checks use `pg_isready`.

PostgreSQL was confirmed Running and accepting database connections.

## 8. Application validation

The frontend was accessed using Kubernetes port forwarding:

```powershell
& $kubectl port-forward -n victora service/frontend 18080:80
```

The port-forward process must remain running while accessing the application.

**Application URL:** `http://localhost:18080`

The homepage loaded successfully.

### API validation

The Django API was tested through the frontend Nginx proxy:

```powershell
$response = Invoke-WebRequest `
    -Uri "http://localhost:18080/api/auth/csrf/" `
    -Method Get `
    -UseBasicParsing

$response.StatusCode
```

**Result:** HTTP 200.

This validated the frontend-to-backend routing path.

### Database migration validation

The following command was used:

```powershell
& $kubectl exec -n victora deployment/backend -- python manage.py showmigrations --plan
```

The migrations, including the leads application migrations, were shown as applied.

## 9. Automated Playwright smoke tests

A dedicated unauthenticated `smoke` project was configured in `playwright.config.ts`.

The test target is controlled through the `BASE_URL` environment variable.

### Local Kubernetes execution

```powershell
$env:BASE_URL = "http://localhost:18080"
npx playwright test --project=smoke --workers=1
```

### Kubernetes Job execution

The Kubernetes Job uses:

`BASE_URL=http://frontend`

This allows the same smoke tests to run against local port forwarding, Kubernetes Services and the existing Docker Compose environment without hard-coding different application URLs in the Playwright configuration.

### Smoke-test coverage

Four tests validate:

1. Homepage loads successfully.
2. Core homepage sections are visible.
3. Primary navigation links navigate to the correct sections.
4. Legal pages are accessible.

### Local test result

- Passed: 4
- Failed: 0

### First Kubernetes test execution

Job: `homepage-smoke-tests`

- Passed: 4
- Failed: 0
- Job status: Complete (1/1)

### Scaled Kubernetes test execution

Job: `homepage-smoke-tests-scaled`

- Passed: 4
- Failed: 0
- Job status: Complete (1/1)

Both Kubernetes smoke-test Jobs completed successfully.

The QA image was built locally as `victora-qa:k8s` and includes the Playwright browser environment.

## 10. Scaling and rollout exercises

### Backend scaling

The backend was deployed with two replicas.

Both Pods were confirmed Ready and registered as backend Service endpoints.

### Frontend scaling

The frontend was temporarily scaled from one replica to two:

```powershell
& $kubectl scale deployment frontend --replicas=2 -n victora
```

Both frontend Pods became Ready.

The frontend Service EndpointSlice was inspected to confirm both Pods were registered.

The scaled smoke-test Job was then executed, and all four tests passed.

The frontend was subsequently restored to one replica:

```powershell
& $kubectl scale deployment frontend --replicas=1 -n victora
& $kubectl rollout status deployment/frontend -n victora
```

The rollout completed successfully.

### Backend rolling restart

A rolling restart was performed:

```powershell
& $kubectl rollout restart deployment/backend -n victora
& $kubectl rollout status deployment/backend -n victora
```

The restart completed successfully and both backend replicas returned to Ready status.

**Important distinction:** This exercise demonstrated Kubernetes rolling restart and Pod replacement behaviour using the same container image. It was not a new application-code release.

### Rollout history

Backend:

- Revision 1: Initial deployment.
- Revision 2: Updated Pod template following the rolling restart.

Frontend:

- Revision 1: Initial deployment.

No change causes were recorded for these revisions.

Changing replica counts does not, by itself, create a new Deployment revision because the Pod template is unchanged.

## 11. Final cluster validation

Final cluster inspection was performed using:

```powershell
& $kubectl get deployments,statefulsets,pods,services,pvc,jobs -n victora -o wide
```

### Final deployment state

| Resource               | Expected state | Observed state |
| ---------------------- | -------------- | -------------- |
| Backend Deployment     | 2/2 Ready      | 2/2 Ready      |
| Frontend Deployment    | 1/1 Ready      | 1/1 Ready      |
| PostgreSQL StatefulSet | 1/1 Ready      | 1/1 Ready      |
| PostgreSQL PVC         | Bound          | Bound          |
| Static files PVC       | Bound          | Bound          |
| Django migration Job   | Complete       | Complete       |
| Initial smoke-test Job | Complete       | Complete       |
| Scaled smoke-test Job  | Complete       | Complete       |

All running application Pods had zero restarts in the final snapshot.

### Service endpoint validation

EndpointSlices confirmed:

- Frontend Service: one endpoint after restoring the frontend to one replica.
- Backend Service: two endpoints.
- PostgreSQL Service: database endpoint available.

EndpointSlices were used instead of the older Endpoints API.

## 12. Troubleshooting

### kubectl is not recognised

Docker Desktop's kubectl executable may not be available in the current PowerShell PATH.

Use:

```powershell
$kubectl = "$env:LOCALAPPDATA\Programs\DockerDesktop\resources\bin\kubectl.exe"
```

Then:

```powershell
& $kubectl get pods -n victora
```

### Docker credential helper not found

If Docker reports that `docker-credential-desktop` cannot be found, add Docker Desktop's resources directory to the current PowerShell PATH:

```powershell
$env:PATH = "$env:LOCALAPPDATA\Programs\DockerDesktop\resources\bin;$env:PATH"
```

### Port-forward cannot bind to port 8080

If Windows prevents binding to port 8080, use another available local port, such as 18080:

```powershell
& $kubectl port-forward -n victora service/frontend 18080:80
```

Keep the port-forward terminal running while testing.

### PVC remains Pending

The local StorageClass uses `WaitForFirstConsumer`. A claim can remain Pending until a Pod schedules and mounts it.

Inspect:

```powershell
& $kubectl get pvc -n victora
& $kubectl describe pvc postgres-pvc -n victora
```

### Inspect an unhealthy Pod

```powershell
& $kubectl get pods -n victora
& $kubectl describe pod <pod-name> -n victora
& $kubectl logs <pod-name> -n victora
```

Replace `<pod-name>` with the actual Pod name.

### Inspect application logs

```powershell
& $kubectl logs deployment/backend -n victora
& $kubectl logs deployment/frontend -n victora
```

### Inspect Service endpoints

EndpointSlices are preferred over the older Endpoints API:

```powershell
& $kubectl get endpointslices -n victora
```

### Smoke-test Job diagnostics

```powershell
& $kubectl get jobs -n victora
& $kubectl logs job/homepage-smoke-tests -n victora -c playwright-smoke-tests
```

Use the scaled Job name when inspecting the second run.

## 13. Operational considerations and limitations

- This is a single-node local Kubernetes environment.
- Local images use `IfNotPresent`; image availability depends on Docker Desktop.
- Kubernetes Secrets separate sensitive configuration from ConfigMaps but are not a complete production secrets-management solution.
- PostgreSQL runs with one replica. Database high availability and backup/restore procedures are outside this exercise.
- Local PersistentVolumeClaims are not a substitute for production-grade resilient storage.
- The frontend and backend deployments demonstrate replica management, but application-level performance and load testing have not been conducted as part of this story.
- A rolling restart was demonstrated; a new versioned application-image rollout and rollback exercise remain separate release-management exercises.
- The existing Docker Compose environment remains a separate development and testing workflow.

## 14. Acceptance criteria assessment

| Acceptance criterion              | Evidence                                          | Result     |
| --------------------------------- | ------------------------------------------------- | ---------- |
| Local Kubernetes environment      | Docker Desktop Kubernetes node Ready              | Passed     |
| Frontend and backend Deployments  | Both Deployments Ready                            | Passed     |
| Kubernetes Services               | Frontend, backend and PostgreSQL Services         | Passed     |
| ConfigMaps and Secrets            | Configuration and credentials separated           | Passed     |
| Health probes                     | Startup, readiness and liveness probes configured | Passed     |
| Replicas                          | Backend 2; frontend 1, with scaling exercise      | Passed     |
| Persistent storage                | Both PVCs Bound                                   | Passed     |
| Deploy application                | Frontend and API accessible                       | Passed     |
| Automated smoke tests             | Two Kubernetes Jobs, 4/4 tests each               | Passed     |
| Scaling and rollout               | Frontend scaling and backend rolling restart      | Passed     |
| Documentation and troubleshooting | This deployment record                            | Documented |

## 15. Conclusion

US5.16 established a working local Kubernetes deployment for the Victora application.

The frontend, backend and PostgreSQL components were deployed using Kubernetes resources. Configuration and secrets were separated, persistent storage was provisioned, database migrations completed, and application health was validated.

The application was accessed through Kubernetes Services, and the frontend-to-backend API route returned HTTP 200.

Playwright smoke tests passed locally and in two Kubernetes Job executions. Scaling and rolling restart behaviour were also demonstrated, and the cluster was returned to its intended final replica configuration.

**Final outcome:** The local Kubernetes deployment and automated smoke-test acceptance criteria were demonstrated successfully.
