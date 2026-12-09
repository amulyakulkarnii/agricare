from rest_framework import serializers
from .models import (
    FarmerProfile,
    SoilReport,
    CropRecord,
    PestCatalog,
    AdvisoryRule,
    SavedAdvisory,
)


class FarmerProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = FarmerProfile
        fields = [
            'id',
            'full_name',
            'mobile_number',
            'email',
            'district',
            'village',
            'field_area_acres',
            'created_at',
        ]
        read_only_fields = ['id', 'created_at']


class SoilReportSerializer(serializers.ModelSerializer):
    class Meta:
        model = SoilReport
        fields = [
            'id',
            'farmer',
            'ph_value',
            'ec_value',
            'organic_carbon',
            'nitrogen_level',
            'phosphorus_level',
            'potassium_level',
            'report_file_path',
            'soil_status_summary',
            'created_at',
        ]
        read_only_fields = ['id', 'soil_status_summary', 'created_at']


class CropRecordSerializer(serializers.ModelSerializer):
    class Meta:
        model = CropRecord
        fields = ['id', 'crop_name', 'season', 'growth_stage']


class PestCatalogSerializer(serializers.ModelSerializer):
    class Meta:
        model = PestCatalog
        fields = [
            'id',
            'pest_or_symptom_name',
            'description',
            'symptom_image_path',
            'is_unclear_or_unlisted',
        ]


class AdvisoryRuleSerializer(serializers.ModelSerializer):
    class Meta:
        model = AdvisoryRule
        fields = [
            'id',
            'crop_name',
            'pest_or_symptom_name',
            'has_verified_pesticide',
            'ipm_and_preventive_measures',
            'organic_alternatives',
            'pesticide_label_directions',
            'safety_precautions',
            'expert_referral_note',
        ]


class SavedAdvisorySerializer(serializers.ModelSerializer):
    class Meta:
        model = SavedAdvisory
        fields = [
            'id',
            'farmer',
            'soil_report',
            'crop_name',
            'season',
            'growth_stage',
            'pest_or_symptom_name',
            'decision_path',
            'advisory_summary',
            'preventive_actions_taken',
            'created_at',
        ]
        read_only_fields = ['id', 'created_at']