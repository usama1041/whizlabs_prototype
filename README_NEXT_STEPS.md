Next steps (suggested):
- Flesh out frontend: add pages for Dashboard, Lab UI (use xterm.js), Practice Tests.
- Implement authentication (Auth0 / Firebase) in backend and frontend.
- Replace in-memory sessions with Postgres and enqueue real orchestration jobs (e.g., Celery/RQ).
- Implement Kubernetes client in orchestrator (python kubernetes client) and create namespaces & pods programmatically.
- Add monitoring: Prometheus / Grafana and logging (ELK).
