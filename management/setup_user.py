
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'management.settings')
django.setup()

from django.contrib.auth.models import User

if not User.objects.filter(pk=1).exists():
    User.objects.create_superuser('admin', 'admin@example.com', 'password123')
    print("Superuser 'admin' created with password 'password123' (ID 1)")
else:
    print("User with ID 1 already exists.")
