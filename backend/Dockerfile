FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .

RUN pip install --no-cache-dir -r requirements.txt

COPY . .

RUN python manage.py collectstatic --no-input

EXPOSE 8000

CMD python manage.py migrate --no-input && daphne -b 0.0.0.0 -p $PORT backend.asgi:application