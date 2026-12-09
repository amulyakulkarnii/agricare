from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    FarmerProfileViewSet,
    SoilReportViewSet,
    CropRecordViewSet,
    PestCatalogViewSet,
    AdvisoryRuleViewSet,
    SavedAdvisoryViewSet,
    evaluate_advisory,
)

router = DefaultRouter()
router.register(r'farmers', FarmerProfileViewSet)
router.register(r'soil-reports', SoilReportViewSet)
router.register(r'crops', CropRecordViewSet)
router.register(r'pests', PestCatalogViewSet)
router.register(r'rules', AdvisoryRuleViewSet)
router.register(r'advisories', SavedAdvisoryViewSet)

urlpatterns = [
    path('advisory/evaluate/', evaluate_advisory, name='evaluate-advisory'),
    path('', include(router.urls)),
]