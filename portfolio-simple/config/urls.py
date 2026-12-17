from django.urls import path

from portfolio import views

urlpatterns = [
    path("", views.index),
    path("api/portfolio/", views.api),
]
