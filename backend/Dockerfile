FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir --timeout 300 --retries 5 \
    fastapi==0.115.0 \
    "uvicorn[standard]==0.30.6" \
    "sqlalchemy[asyncio]==2.0.35" \
    asyncpg==0.29.0 \
    alembic==1.13.3 \
    pydantic==2.9.2 \
    pydantic-settings==2.5.2 \
    "python-jose[cryptography]==3.3.0" \
    "passlib[bcrypt]==1.7.4" \
    python-multipart==0.0.12 \
    "httpx>=0.27.2" \
    redis==5.1.1 \
    python-dotenv==1.0.1
RUN pip install --no-cache-dir --timeout 300 --retries 5 pyfragment
COPY . .
EXPOSE 3001
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "3001"]
