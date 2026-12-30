from django.contrib import admin
from .models import Message


@admin.register(Message)
class MessageAdmin(admin.ModelAdmin):
    list_display = ('nom', 'email', 'sujet', 'date', 'lu')
    list_filter = ('lu', 'date')
    search_fields = ('nom', 'email', 'message')