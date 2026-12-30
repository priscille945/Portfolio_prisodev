import json
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_POST
from django.core.validators import validate_email
from django.core.exceptions import ValidationError
from .models import Message


@csrf_exempt
@require_POST
def envoyer_message(request):
    try:
        data = json.loads(request.body)
    except json.JSONDecodeError:
        return JsonResponse({'erreur': 'Données invalides.'}, status=400)

    nom = data.get('nom', '').strip()
    email = data.get('email', '').strip()
    sujet = data.get('sujet', '').strip()
    message = data.get('message', '').strip()

    if not nom or not email or not message:
        return JsonResponse({'erreur': 'Nom, e-mail et message sont obligatoires.'}, status=400)

    try:
        validate_email(email)
    except ValidationError:
        return JsonResponse({'erreur': 'Adresse e-mail invalide.'}, status=400)

    Message.objects.create(nom=nom, email=email, sujet=sujet, message=message)
    return JsonResponse({'succes': 'Message envoyé, merci !'}, status=201)