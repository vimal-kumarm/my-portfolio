from django.http import JsonResponse
from django.shortcuts import render

from .data import PORTFOLIO


def index(request):
    return render(request, "index.html")


def api(request):
    return JsonResponse(PORTFOLIO)
