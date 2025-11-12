from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from django.conf import settings
from .mongo_client import get_db
from .serializers import UserSerializer
from rest_framework import status
from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from pymongo import ReturnDocument
from django.contrib.auth import authenticate
from rest_framework.decorators import authentication_classes, permission_classes

class MyTokenObtainPairSerializer(TokenObtainPairSerializer):
    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        token['email'] = user.email
        return token

class MyTokenObtainPairView(TokenObtainPairView):
    serializer_class = MyTokenObtainPairSerializer

@api_view(['POST'])
@permission_classes([AllowAny])
def create_test_user(request):
    data = request.data
    email = data.get('email')
    password = data.get('password')
    if not email or not password:
        return Response({'detail': 'email and password required'}, status=status.HTTP_400_BAD_REQUEST)
    from django.contrib.auth.models import User
    if User.objects.filter(username=email).exists():
        return Response({'detail': 'user exists'}, status=status.HTTP_400_BAD_REQUEST)
    u = User.objects.create_user(username=email, email=email, password=password)
    return Response({'detail': 'created', 'username': u.username})

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_user(request):
    uid = request.query_params.get('uid')
    db = get_db()
    if not uid:
        return Response({'detail': 'uid required'}, status=status.HTTP_400_BAD_REQUEST)
    user = db.users.find_one({'uid': uid})
    if not user:
        return Response(None, status=status.HTTP_200_OK)
    user['_id'] = str(user.get('_id'))
    return Response(user)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def upsert_user(request):
    serializer = UserSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    data = serializer.validated_data
    db = get_db()
    filter_q = {}
    if data.get('uid'):
        filter_q['uid'] = data['uid']
    else:
        filter_q['email'] = data['email']
    updated = db.users.find_one_and_update(
        filter_q,
        {'$set': data},
        upsert=True,
        return_document=ReturnDocument.AFTER
    )
    if updated:
        updated['_id'] = str(updated.get('_id'))
    return Response(updated)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def list_users(request):
    db = get_db()
    docs = list(db.users.find().limit(200))
    for d in docs:
        d['_id'] = str(d.get('_id'))
    return Response(docs)
