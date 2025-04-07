from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ExpenseListCreateView, ExpenseDetailView, BudgetViewSet, IncomeViewSet

router = DefaultRouter()
router.register(r'budgets', BudgetViewSet, basename='budget')
router.register(r'incomes', IncomeViewSet, basename='income')

urlpatterns = [
    path('', ExpenseListCreateView.as_view(), name='expense-list-create'),
    path('<int:id>/', ExpenseDetailView.as_view(), name='expense-detail'),
    path('', include(router.urls)),
]
