# Skill Navigate MVP

## Quick Start
Follow these steps to get your local development environment up and running.

Make sure you have `uv` installed.

1. Clone the repo
2. Sync the repo : `uv sync`
3. Activate the venv
4. Add dependencies using `uv add [package-name]`

### Directory Structure
```
├── pyproject.toml          # Project configuration and metadata
├── uv.lock                 # Locked versions of dependencies
└── app/                    # Main application package
    ├── main.py             # Application entrypoint
    ├── api/                # API Routing layer
    │   └── v1/             # Version 1 API endpoints
    ├── core/               # Application configuration, security, and global settings
    ├── models/             # SQLAlchemy database models (Data Layer)
    ├── schemas/            # Pydantic data validation schemas (Presentation Layer)
    └── services/           # Business logic processing (e.g., resume parser)  
```
