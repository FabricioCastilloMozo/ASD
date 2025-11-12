# Migración: Firebase -> Django + MongoDB + React

Resumen:
- Backend: Django + DRF + JWT (pymongo para datos en MongoDB)
- Frontend: React (Vite)
- Base de datos: MongoDB

Ramas:
- La rama creada es `mongoDBadap`

Pasos para aplicar los cambios:
1. Crear rama (ya creada por el script):
   git checkout -b mongoDBadap

2. Borra el antiguo código de Firebase (ejemplo):
   git rm -r src/firebase
   Reemplaza / elimina archivos que importen firebase/firestore en el frontend (busca `firebase`).

3. Añade los archivos del directorio backend/ y frontend/ según este repo.

4. Commit:
   git add .
   git commit -m "Migración: reemplaza Firebase por Django+MongoDB (mongoDBadap)"
   git push origin mongoDBadap

5. Probar localmente:

Backend:
  cd backend
  python -m venv .venv
  source .venv/bin/activate   # Windows: .venv\Scripts\activate
  pip install -r requirements.txt
  cp .env.example .env        # editar variables si hace falta
  python manage.py migrate
  python manage.py createsuperuser  # opcional
  python manage.py runserver

Frontend:
  cd frontend
  npm install
  npm run dev

6. (Opcional) Migración de datos desde Firestore:
   - Rellena backend/scripts/firebase-sa.json con tu service account.
   - Ejecuta en el entorno del backend:
     python backend/scripts/migrate_firebase_to_mongo.py

Notas:
- Este cambio elimina Firebase de la aplicación. Asegúrate de no dejar credenciales de Firebase en el repo.
- Revisa todos los imports que reference `@/firebase` o `firebase/*` y sustitúyelos para consumir la nueva API.
