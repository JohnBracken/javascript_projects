from django.urls import path
from . import views

urlpatterns = [
    path('', views.stars_list, name='stars_list'),
]
