from django.shortcuts import render

from .models import Stars

def stars_list(request):
    stars = Stars.objects.all()[:20]  # first 20 stars
    return render(request, 'starapp/stars_list.html', {'stars': stars})
