from rest_framework import serializers

class UserSerializer(serializers.Serializer):
    uid = serializers.CharField(required=False, allow_blank=True)
    email = serializers.EmailField()
    displayName = serializers.CharField(required=False, allow_blank=True)
    photoURL = serializers.CharField(required=False, allow_blank=True)
    role = serializers.CharField(required=False, allow_blank=True)
    metadata = serializers.DictField(required=False)
