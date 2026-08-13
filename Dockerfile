FROM python:3.12-slim AS builder

WORKDIR /app

# Install build dependencies
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    && rm -rf /var/lib/apt/lists/*

COPY requirements.txt .
RUN pip install --no-cache-dir --prefix=/install -r requirements.txt

COPY neurolink_v2/ neurolink_v2/

FROM python:3.12-slim

WORKDIR /app

# Install runtime dependencies
COPY --from=builder /install /usr/local

# Add BrainFlow shared libraries
RUN apt-get update && apt-get install -y --no-install-recommends \
    libblas3 liblapack3 libgfortran5 \
    && rm -rf /var/lib/apt/lists/*

COPY neurolink_v2/ neurolink_v2/
COPY alembic.ini .
COPY migrations/ migrations/

ENV LOG_LEVEL=INFO
ENV DB_URL=sqlite:///neurolink.db

EXPOSE 8000

CMD ["uvicorn", "neurolink_v2.main:app", "--host", "0.0.0.0", "--port", "8000"]
