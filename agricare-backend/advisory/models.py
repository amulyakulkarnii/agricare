from django.db import models


class FarmerProfile(models.Model):
    full_name = models.CharField(max_length=120)
    mobile_number = models.CharField(max_length=20, unique=True)
    email = models.CharField(max_length=150, unique=True)
    password_hash = models.TextField()
    district = models.CharField(max_length=100)
    village = models.CharField(max_length=100)
    field_area_acres = models.DecimalField(max_digits=6, decimal_places=2)
    created_at = models.DateTimeField(blank=True, null=True)

    class Meta:
        managed = False
        db_table = 'farmer_profiles'

    def __str__(self):
        return f"{self.full_name} ({self.district})"


class SoilReport(models.Model):
    farmer = models.ForeignKey(
        FarmerProfile,
        on_delete=models.CASCADE,
        db_column='farmer_id',
        blank=True,
        null=True,
    )
    ph_value = models.DecimalField(max_digits=4, decimal_places=2)
    ec_value = models.DecimalField(max_digits=6, decimal_places=3, blank=True, null=True)
    organic_carbon = models.DecimalField(max_digits=5, decimal_places=2, blank=True, null=True)
    nitrogen_level = models.CharField(max_length=30, blank=True, null=True)
    phosphorus_level = models.CharField(max_length=30, blank=True, null=True)
    potassium_level = models.CharField(max_length=30, blank=True, null=True)
    report_file_path = models.TextField(blank=True, null=True)
    soil_status_summary = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(blank=True, null=True)

    class Meta:
        managed = False
        db_table = 'soil_reports'

    def __str__(self):
        return f"Soil Report #{self.id} (pH {self.ph_value})"


class CropRecord(models.Model):
    crop_name = models.CharField(max_length=100)
    season = models.CharField(max_length=50)
    growth_stage = models.CharField(max_length=80)

    class Meta:
        managed = False
        db_table = 'crop_records'

    def __str__(self):
        return f"{self.crop_name} - {self.season} ({self.growth_stage})"


class PestCatalog(models.Model):
    pest_or_symptom_name = models.CharField(max_length=150)
    description = models.TextField(blank=True, null=True)
    symptom_image_path = models.TextField(blank=True, null=True)
    is_unclear_or_unlisted = models.BooleanField(default=False)

    class Meta:
        managed = False
        db_table = 'pest_catalog'

    def __str__(self):
        return self.pest_or_symptom_name


class AdvisoryRule(models.Model):
    crop_name = models.CharField(max_length=100)
    pest_or_symptom_name = models.CharField(max_length=150)
    has_verified_pesticide = models.BooleanField(default=False)
    ipm_and_preventive_measures = models.TextField()
    organic_alternatives = models.TextField()
    pesticide_label_directions = models.TextField(blank=True, null=True)
    safety_precautions = models.TextField(blank=True, null=True)
    expert_referral_note = models.TextField(blank=True, null=True)

    class Meta:
        managed = False
        db_table = 'advisory_rules'

    def __str__(self):
        path = "YES" if self.has_verified_pesticide else "NO"
        return f"{self.crop_name} | {self.pest_or_symptom_name} [{path}]"


class SavedAdvisory(models.Model):
    farmer = models.ForeignKey(
        FarmerProfile,
        on_delete=models.CASCADE,
        db_column='farmer_id',
        blank=True,
        null=True,
    )
    soil_report = models.ForeignKey(
        SoilReport,
        on_delete=models.SET_NULL,
        db_column='soil_report_id',
        blank=True,
        null=True,
    )
    crop_name = models.CharField(max_length=100)
    season = models.CharField(max_length=50, blank=True, null=True)
    growth_stage = models.CharField(max_length=80, blank=True, null=True)
    pest_or_symptom_name = models.CharField(max_length=150, blank=True, null=True)
    decision_path = models.CharField(max_length=10)
    advisory_summary = models.TextField()
    preventive_actions_taken = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(blank=True, null=True)

    class Meta:
        managed = False
        db_table = 'saved_advisories'

    def __str__(self):
        return f"{self.crop_name} - {self.decision_path} (#{self.id})"