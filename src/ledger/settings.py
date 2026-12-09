"""Application settings read from environment variables."""

import os

DATABASE_URL = os.environ.get(
    "DATABASE_URL",
    "sqlite:///ledger.db",
)

CORS_ORIGINS = os.environ.get(
    "CORS_ORIGINS",
    "http://localhost:5500,http://127.0.0.1:5500",
).split(",")
