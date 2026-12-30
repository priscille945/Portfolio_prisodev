from django.urls import path
from . import views

urlpatterns = [
    path('contact/', views.envoyer_message, name='envoyer_message'),
]