from rest_framework import serializers
from .models import Expense, Budget, Income

class ExpenseSerializer(serializers.ModelSerializer):
    class Meta:
        model = Expense
        fields = ['id', 'user', 'title', 'amount', 'type', 
                  'category', 'duration', 'date', 'description',
                  'created_at', 'updated_at']
        read_only_fields = ['user', 'created_at', 'updated_at']

class BudgetSerializer(serializers.ModelSerializer):
    spent = serializers.SerializerMethodField()
    remaining = serializers.SerializerMethodField()
    
    class Meta:
        model = Budget
        fields = ['id', 'user', 'category', 'amount', 'month', 
                  'spent', 'remaining', 'created_at', 'updated_at']
        read_only_fields = ['user', 'spent', 'remaining', 'created_at', 'updated_at']
    
    def get_spent(self, obj):
        return obj.spent_amount()
    
    def get_remaining(self, obj):
        return obj.remaining()

class IncomeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Income
        fields = ['id', 'user', 'source', 'amount', 'date', 
                  'description', 'created_at', 'updated_at']
        read_only_fields = ['user', 'created_at', 'updated_at']
