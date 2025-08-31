import os
import django
from django.core.management import call_command

# Set the settings module
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'stardatabase.settings')
django.setup()

# Generate models.py safely
with open(r'.\starapp\models.py', 'w', encoding='utf-8') as f:
    call_command('inspectdb', 'Stars', stdout=f)

print("models.py generated successfully!")
