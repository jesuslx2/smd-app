# smd-app

Personal finance ledger for the command line: balances, spending and monthly reports from a CSV file.

## Run it

    uv run ledger balance
    uv run ledger spending

## Roadmap

- Monthly report of income and spending
- A database instead of a CSV file
- A web API and a dashboard

## Run with Docker Compose

Install and start Docker Desktop. Create the local configuration:

```bash
cp .env.example .env
```

Set `POSTGRES_PASSWORD` in `.env`, then start the services:

```bash
docker compose up --build -d
```

- Frontend: http://localhost:8080
- API documentation: http://localhost:8000/docs
- PostgreSQL: localhost:5433

Compose runs the FastAPI backend, PostgreSQL database, and Nginx frontend.
The API reads `DATABASE_URL` and `CORS_ORIGINS` from environment variables.

To import the sample transactions from the host, replace `<password>`
with the password from `.env`:

```bash
DATABASE_URL='postgresql+psycopg://ledger:<password>@127.0.0.1:5433/ledger' uv run ledger import
```

Check the services or stop them:

```bash
docker compose ps
docker compose down
```

Database data is stored in the `pgdata` named volume and survives
`docker compose down`. Running `docker compose down -v` deletes that data.

## Author

jesuslx2