from django.utils import timezone
from rest_framework import viewsets, status
from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import (
    FarmerProfile,
    SoilReport,
    CropRecord,
    PestCatalog,
    AdvisoryRule,
    SavedAdvisory,
)
from .serializers import (
    FarmerProfileSerializer,
    SoilReportSerializer,
    CropRecordSerializer,
    PestCatalogSerializer,
    AdvisoryRuleSerializer,
    SavedAdvisorySerializer,
)


def build_soil_status_summary(ph_value, organic_carbon=None, nitrogen=None, phosphorus=None, potassium=None):
    parts = []
    if ph_value is not None:
        ph = float(ph_value)
        if ph < 6.0:
            parts.append(f"pH {ph} (Acidic — consider agricultural lime if crop requires neutral pH)")
        elif ph > 7.5:
            parts.append(f"pH {ph} (Alkaline — consider organic matter / gypsum guidance)")
        else:
            parts.append(f"pH {ph} (Near-Neutral / Suitable range)")

    if organic_carbon is not None:
        oc = float(organic_carbon)
        oc_label = "Low" if oc < 0.50 else ("Medium" if oc <= 0.75 else "High")
        parts.append(f"Organic Carbon {oc}% ({oc_label})")

    npk = []
    if nitrogen:
        npk.append(f"N: {nitrogen}")
    if phosphorus:
        npk.append(f"P: {phosphorus}")
    if potassium:
        npk.append(f"K: {potassium}")
    if npk:
        parts.append("NPK: " + ", ".join(npk))

    return " | ".join(parts) if parts else "Soil parameters recorded."


class FarmerProfileViewSet(viewsets.ModelViewSet):
    queryset = FarmerProfile.objects.all().order_by('-id')
    serializer_class = FarmerProfileSerializer


class SoilReportViewSet(viewsets.ModelViewSet):
    queryset = SoilReport.objects.all().order_by('-id')
    serializer_class = SoilReportSerializer

    def perform_create(self, serializer):
        ph = serializer.validated_data.get('ph_value')
        oc = serializer.validated_data.get('organic_carbon')
        n = serializer.validated_data.get('nitrogen_level')
        p = serializer.validated_data.get('phosphorus_level')
        k = serializer.validated_data.get('potassium_level')
        summary = build_soil_status_summary(ph, oc, n, p, k)
        serializer.save(soil_status_summary=summary, created_at=timezone.now())


class CropRecordViewSet(viewsets.ModelViewSet):
    queryset = CropRecord.objects.all().order_by('id')
    serializer_class = CropRecordSerializer


class PestCatalogViewSet(viewsets.ModelViewSet):
    queryset = PestCatalog.objects.all().order_by('id')
    serializer_class = PestCatalogSerializer


class AdvisoryRuleViewSet(viewsets.ModelViewSet):
    queryset = AdvisoryRule.objects.all().order_by('id')
    serializer_class = AdvisoryRuleSerializer


class SavedAdvisoryViewSet(viewsets.ModelViewSet):
    queryset = SavedAdvisory.objects.all().order_by('-id')
    serializer_class = SavedAdvisorySerializer

    def get_queryset(self):
        qs = super().get_queryset()
        farmer_id = self.request.query_params.get('farmer_id')
        if farmer_id:
            qs = qs.filter(farmer_id=farmer_id)
        return qs


@api_view(['POST'])
def evaluate_advisory(request):
    """
    Evaluates crop + pest/symptom against reviewed advisory_rules.
    Decision branch:
      - YES: verified pesticide rule found -> IPM + label directions + safety precautions
      - NO: no verified pesticide rule (or unclear/unlisted) -> preventive, IPM, organic options + expert referral
    """
    crop_name = (request.data.get('crop_name') or '').strip()
    pest_name = (request.data.get('pest_or_symptom_name') or '').strip()
    season = (request.data.get('season') or '').strip()
    growth_stage = (request.data.get('growth_stage') or '').strip()
    farmer_id = request.data.get('farmer_id')
    soil_report_id = request.data.get('soil_report_id')
    preventive_actions = (request.data.get('preventive_actions_taken') or '').strip()
    save_record = request.data.get('save', True)

    if not crop_name or not pest_name:
        return Response(
            {"error": "Both 'crop_name' and 'pest_or_symptom_name' are required."},
            status=status.HTTP_400_BAD_REQUEST,
        )

    rule = AdvisoryRule.objects.filter(
        crop_name__iexact=crop_name,
        pest_or_symptom_name__iexact=pest_name,
    ).first()

    soil_report = None
    if soil_report_id:
        soil_report = SoilReport.objects.filter(id=soil_report_id).first()
    elif farmer_id:
        soil_report = SoilReport.objects.filter(farmer_id=farmer_id).order_by('-id').first()

    soil_note = soil_report.soil_status_summary if soil_report and soil_report.soil_status_summary else None

    if rule and rule.has_verified_pesticide:
        decision_path = 'YES'
        summary = (
            f"Verified guidance found for {crop_name} ({pest_name}). "
            f"Follow IPM measures first and adhere strictly to label directions and safety precautions."
        )
        response_payload = {
            "decision_path": decision_path,
            "verified_pesticide_available": True,
            "crop_name": crop_name,
            "season": season,
            "growth_stage": growth_stage,
            "pest_or_symptom_name": pest_name,
            "soil_status_summary": soil_note,
            "ipm_and_preventive_measures": rule.ipm_and_preventive_measures,
            "organic_alternatives": rule.organic_alternatives,
            "pesticide_label_directions": rule.pesticide_label_directions or "Follow approved product label instructions.",
            "safety_precautions": rule.safety_precautions or "Wear protective gear, avoid spraying during strong wind/pollinator hours, and observe pre-harvest intervals.",
            "expert_referral_note": rule.expert_referral_note,
            "advisory_summary": summary,
        }
    else:
        decision_path = 'NO'
        ipm_text = rule.ipm_and_preventive_measures if rule else (
            "Inspect affected plants early, remove heavily infested leaves/debris where safe, maintain field hygiene, and monitor pest thresholds."
        )
        organic_text = rule.organic_alternatives if rule else (
            "Use preventive botanical/organic practices (such as neem-based formulations or biocontrols) suited to local guidelines."
        )
        referral_text = (rule.expert_referral_note if rule and rule.expert_referral_note else (
            "No verified chemical pesticide match is registered for this crop and pest/symptom. "
            "Consult a local agricultural extension officer or Krishi Vigyan Kendra (KVK) before applying any chemical input."
        ))
        summary = (
            f"No verified chemical pesticide guidance matched for {crop_name} ({pest_name}). "
            f"Showing preventive, IPM, and organic options with local expert referral."
        )
        response_payload = {
            "decision_path": decision_path,
            "verified_pesticide_available": False,
            "crop_name": crop_name,
            "season": season,
            "growth_stage": growth_stage,
            "pest_or_symptom_name": pest_name,
            "soil_status_summary": soil_note,
            "ipm_and_preventive_measures": ipm_text,
            "organic_alternatives": organic_text,
            "pesticide_label_directions": None,
            "safety_precautions": "Avoid unverified or off-label chemical mixtures; follow safe handling and protective practices.",
            "expert_referral_note": referral_text,
            "advisory_summary": summary,
        }

    saved_id = None
    if save_record:
        farmer = FarmerProfile.objects.filter(id=farmer_id).first() if farmer_id else None
        saved = SavedAdvisory.objects.create(
            farmer=farmer,
            soil_report=soil_report,
            crop_name=crop_name,
            season=season or None,
            growth_stage=growth_stage or None,
            pest_or_symptom_name=pest_name,
            decision_path=decision_path,
            advisory_summary=summary,
            preventive_actions_taken=preventive_actions or None,
            created_at=timezone.now(),
        )
        saved_id = saved.id

    response_payload["saved_advisory_id"] = saved_id
    return Response(response_payload, status=status.HTTP_200_OK)