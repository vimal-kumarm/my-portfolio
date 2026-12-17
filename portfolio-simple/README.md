# Portfolio

Single-page developer portfolio built with **Django** (serves the page and a JSON API) and **React** (renders the page).

## Run locally

```bash
git clone https://github.com/vimal-kumarm/portfolio.git
cd portfolio
pip install -r requirements.txt
python manage.py runserver
```

Open http://127.0.0.1:8000

## Structure

```
config/                 settings and URLs
portfolio/
├── data.py             all content (edit this to update the site)
├── views.py            page and /api/portfolio/ endpoint
├── templates/          index.html
└── static/portfolio/   app.jsx, style.css, photo.jpg
```

## Deploy

Set these environment variables on your host:

| Variable | Value |
|---|---|
| `DJANGO_SECRET_KEY` | a long random string |
| `DJANGO_DEBUG` | `0` |
| `ALLOWED_HOSTS` | your domain, e.g. `example.com` |

## Tech

Python, Django, React 18, Bootstrap 5
