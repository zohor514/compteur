FROM python:3.12-slim
WORKDIR /app

# les dépendances d'abord (pour profiter du cache Docker)
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# puis le code
COPY app.py .

# utilisateur non root
RUN useradd --create-home appuser
USER appuser

EXPOSE 5000
CMD ["gunicorn", "-b", "0.0.0.0:5000", "-w", "1", "--threads", "4", "app:app"]