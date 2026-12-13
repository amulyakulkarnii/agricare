const API_BASE_URL = "http://127.0.0.1:8000/api";

const SEEDED_FARMERS_BY_MOBILE = {
    "9845011201": { name: "Ramesh Kumar", email: "ramesh.k@example.org", location: "Ramanagara / Bidadi", area: "3.5" },
    "9845011202": { name: "Savitha Gowda", email: "savitha.g@example.org", location: "Mandya / Maddur", area: "4.0" },
    "9845011203": { name: "Mahesh Patil", email: "mahesh.p@example.org", location: "Mysuru / Nanjangud", area: "2.5" },
    "9845011204": { name: "Kavitha Reddy", email: "kavitha.r@example.org", location: "Kolar / Mulbagal", area: "5.0" },
    "9845011205": { name: "Suresh Naik", email: "suresh.n@example.org", location: "Tumakuru / Gubbi", area: "6.0" },
    "9845011206": { name: "Lakshmi Devi", email: "lakshmi.d@example.org", location: "Hassan / Holenarasipura", area: "3.0" },
    "9845011207": { name: "Prakash Hegde", email: "prakash.h@example.org", location: "Shivamogga / Bhadravathi", area: "4.5" },
    "9845011208": { name: "Anita Kulkarni", email: "anita.k@example.org", location: "Dharwad / Hubballi", area: "7.0" },
    "9845011209": { name: "Deepak Shetty", email: "deepak.s@example.org", location: "Chikkaballapur / Sidlaghatta", area: "2.0" },
    "9845011210": { name: "Geetha Rao", email: "geetha.r@example.org", location: "Davanagere / Harihara", area: "5.5" }
};

const PEST_ADVISORY_RULES = {
    "stem-borer": {
        verified: true,
        pesticideName: "Chlorantraniliprole 18.5% SC (Foliar Spray) OR Cartap Hydrochloride 4G (Granules)",
        dosePerAcreText: "60 ml Chlorantraniliprole 18.5% SC in 200 L water per acre (or 10 kg Cartap Hydrochloride 4G per acre)",
        liquidMlPerAcre: 60,
        waterLitersPerAcre: 200,
        unitLabel: "ml",
        frequency: "Monitor using 3 pheromone traps/acre. Apply once action threshold is reached (3–5 male moths/trap/day or early deadhearts). If a second application is needed after 14–21 days, rotate to a different mode of action. Observe 47-day Pre-Harvest Interval (PHI).",
        ipmAndSafety: "Install pheromone traps, avoid excess nitrogen fertilizer, clip seedling leaf tips before transplanting, wear gloves/mask during spraying, and spray in calm morning or evening hours."
    },
    "aphids": {
        verified: true,
        pesticideName: "Imidacloprid 17.8% SL OR Thiamethoxam 25% WG",
        dosePerAcreText: "50 ml Imidacloprid 17.8% SL in 200 L water per acre (or 40 g Thiamethoxam 25% WG per acre)",
        liquidMlPerAcre: 50,
        waterLitersPerAcre: 200,
        unitLabel: "ml",
        frequency: "Install 4–5 yellow sticky traps/acre. Spray only if colonies cover >10% of tender shoots. Repeat after 12–15 days only if fresh infestation crosses threshold; alternate with neem oil (3 ml/L) to prevent resistance.",
        ipmAndSafety: "Use yellow sticky traps, conserve ladybird beetles and lacewings, avoid spraying during peak bee activity, and follow label PHI (typically 7–14 days depending on crop)."
    },
    "leaf-spot": {
        verified: true,
        pesticideName: "Mancozeb 75% WP OR Carbendazim 12% + Mancozeb 63% WP",
        dosePerAcreText: "400 g Mancozeb 75% WP in 200 L water per acre (or 300 g Carbendazim + Mancozeb per acre)",
        liquidMlPerAcre: 400,
        waterLitersPerAcre: 200,
        unitLabel: "g",
        frequency: "Apply at first appearance of brown spots on lower leaves. If humid/rainy weather continues, repeat once after 10–14 days (maximum 2 sprays per crop cycle). Observe 7–15 day PHI per label.",
        ipmAndSafety: "Remove and destroy severely infected lower leaves, avoid overhead irrigation in the evening, ensure proper plant spacing for airflow, and wear protective gear."
    },
    "fruit-borer": {
        verified: true,
        pesticideName: "Emamectin Benzoate 5% SG OR Spinosad 45% SC",
        dosePerAcreText: "80 g Emamectin Benzoate 5% SG in 200 L water per acre (or 75 ml Spinosad 45% SC per acre)",
        liquidMlPerAcre: 80,
        waterLitersPerAcre: 200,
        unitLabel: "g",
        frequency: "Set up 4 pheromone traps/acre at flowering. Spray when 1 larva/plant or 2–3 damaged fruits/plot are noticed. Repeat after 10–12 days only if new larval hatching occurs. Observe 3–5 day PHI before harvesting.",
        ipmAndSafety: "Handpick and destroy bored fruits, plant marigold as a trap crop (1 row per 16 crop rows), spray in late afternoon, and wear full PPE."
    },
    "powdery-mildew": {
        verified: true,
        pesticideName: "Wettable Sulphur 80% WP OR Hexaconazole 5% EC",
        dosePerAcreText: "500 g Wettable Sulphur 80% WP in 200 L water per acre (or 200 ml Hexaconazole 5% EC per acre)",
        liquidMlPerAcre: 500,
        waterLitersPerAcre: 200,
        unitLabel: "g",
        frequency: "Apply as soon as white powdery patches appear on upper leaf surfaces. Repeat once after 10–14 days if dry/cool conditions persist. Do not apply Sulphur when daytime temperature exceeds 35°C.",
        ipmAndSafety: "Prune dense lower foliage for sunlight and air circulation, avoid excess nitrogen, avoid Sulphur spray in high heat, and follow label safety directions."
    },
    "other": {
        verified: false,
        pesticideName: "No Chemical Pesticide Recommended (Safe Organic & IPM Fallback)",
        dosePerAcreText: "600 ml Azadirachtin 0.15% (Neem Oil 1500 ppm) mixed in 200 L water per acre (3 ml per liter of water)",
        liquidMlPerAcre: 600,
        waterLitersPerAcre: 200,
        unitLabel: "ml",
        frequency: "Apply 1 preventive neem oil spray in the evening. Re-check field after 7 days; if symptoms spread or remain unclear, consult your local Krishi Vigyan Kendra (KVK) or agriculture officer before using any chemical.",
        ipmAndSafety: "Isolate affected plants, maintain field sanitation, take a clear close-up leaf/stem photo, and consult a local agricultural extension officer for exact diagnosis."
    }
};

const WEATHER_SEASON_TIPS = {
    "heavy-rain": {
        label: "Heavy Rain / Flood or Waterlogging Risk",
        tips: "Clear field drainage channels and bund outlets immediately to prevent root suffocation/waterlogging; pause foliar sprays and top-dressing urea right before or during heavy rain so inputs do not wash away; watch for fungal leaf spots, blast, and root rot once standing water recedes."
    },
    "intense-sun": {
        label: "Intense Sun / Heat & Evaporation Stress",
        tips: "Irrigate during early morning or late evening to cut evaporation loss; apply organic mulch (crop residue/straw) around root zones to cool soil and conserve moisture; avoid spraying pesticides or Sulphur during hot midday sun (especially above 35°C) to prevent leaf burn."
    },
    "dry-spell": {
        label: "Dry / Moisture Deficit Spell",
        tips: "Prioritize critical crop stages (tillering, flowering, grain/fruit filling) with targeted irrigation or drip/furrow scheduling; conserve soil moisture with mulching and light weeding to stop weed water competition."
    },
    "humid-cloudy": {
        label: "High Humidity / Cloudy Conditions",
        tips: "Inspect lower leaves every 3–4 days for fungal spots, mildew, and sucking pests; maintain airflow/spacing, avoid late-evening overhead watering, and keep runoff away from ponds/waterways."
    },
    "normal": {
        label: "Balanced / Seasonal Growing Conditions",
        tips: "Follow scheduled moisture checks and field scouting; time fertilizer splits and IPM monitoring to crop growth stage and local weather forecasts."
    }
};

function buildWeatherAndSeasonAdvisory(seasonText, cropText, areaRaw, manualWeatherKey) {
    const parsedArea = parseFloat(areaRaw);
    const acres = (!isNaN(parsedArea) && parsedArea > 0) ? parsedArea : 1;
    const seasonLower = (seasonText || "").toLowerCase();
    const cropLower = (cropText || "").toLowerCase();

    let weatherKey = manualWeatherKey;
    if (!weatherKey || !WEATHER_SEASON_TIPS[weatherKey]) {
        if (seasonLower.includes("kharif") || seasonLower.includes("monsoon") || seasonLower.includes("rain")) {
            weatherKey = cropLower.includes("rice") || cropLower.includes("paddy") ? "heavy-rain" : "humid-cloudy";
        } else if (seasonLower.includes("summer") || seasonLower.includes("zaid")) {
            weatherKey = "intense-sun";
        } else if (seasonLower.includes("rabi") || seasonLower.includes("winter")) {
            weatherKey = "dry-spell";
        } else {
            weatherKey = "normal";
        }
    }

    const w = WEATHER_SEASON_TIPS[weatherKey];
    let seasonGuidance = "Keep soil moisture steady across critical growth stages and scout pests weekly.";
    if (seasonLower.includes("kharif")) {
        seasonGuidance = `Kharif (${acres} acre): Prioritize drainage channels, avoid excess nitrogen lodging, and monitor stem borers/leaf spots after rain bursts.`;
    } else if (seasonLower.includes("rabi")) {
        seasonGuidance = `Rabi (${acres} acre): Schedule timely light irrigations, watch for aphids/mildew in cool/dry spells, and protect young seedlings from cold/moisture swings.`;
    } else if (seasonLower.includes("summer") || seasonLower.includes("zaid")) {
        seasonGuidance = `Summer (${acres} acre): Use mulch, irrigate early morning/late evening to reduce evaporation, and avoid midday spraying.`;
    }

    return {
        weatherCondition: w.label,
        weatherTips: `${w.tips} | Season Tip: ${seasonGuidance}`
    };
}

function buildScaledAdvisory(pestValue, areaRaw, description, seasonText, cropText, manualWeatherKey) {
    const rule = PEST_ADVISORY_RULES[pestValue] || PEST_ADVISORY_RULES["other"];
    const parsedArea = parseFloat(areaRaw);
    const acres = (!isNaN(parsedArea) && parsedArea > 0) ? parsedArea : 1;

    const totalDose = Math.round(rule.liquidMlPerAcre * acres * 10) / 10;
    const totalWater = Math.round(rule.waterLitersPerAcre * acres);
    const tanksNeeded = Math.max(1, Math.round((totalWater / 15) * 10) / 10);

    const calculatedDosage = `${totalDose} ${rule.unitLabel} in ${totalWater} L water for ${acres} acre(s) (~${tanksNeeded} spray tanks of 15 L) — [1-Acre Standard: ${rule.dosePerAcreText}]`;
    const weatherInfo = buildWeatherAndSeasonAdvisory(seasonText, cropText, acres, manualWeatherKey);
    const noteSuffix = description ? ` | Farmer Symptom Note: "${description}"` : "";

    return {
        verified: rule.verified,
        pesticideName: rule.pesticideName,
        calculatedDosage,
        frequency: rule.frequency,
        ipmAndSafety: rule.ipmAndSafety,
        weatherCondition: weatherInfo.weatherCondition,
        weatherTips: weatherInfo.weatherTips,
        guidance: `Recommended Input: ${rule.pesticideName} | Quantity (${acres} Acre): ${calculatedDosage} | Schedule: ${rule.frequency} | Weather & Season (${weatherInfo.weatherCondition}): ${weatherInfo.weatherTips} | IPM & Safety: ${rule.ipmAndSafety}${noteSuffix}`
    };
}

function getUsersMap() {
    try {
        return JSON.parse(localStorage.getItem("agricare_users_map") || "{}");
    } catch (_) {
        return {};
    }
}

function saveUsersMap(map) {
    safeSetLocalStorage("agricare_users_map", map);
}

function getActiveUser() {
    try {
        return JSON.parse(localStorage.getItem("agricare_active_user") || "null");
    } catch (_) {
        return null;
    }
}

function safeSetLocalStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {
        const clone = Array.isArray(value)
            ? value.map((item) => {
                if (item && typeof item === "object") {
                    const copy = { ...item };
                    delete copy.uploadedFileDataUrl;
                    return copy;
                }
                return item;
            })
            : (value && typeof value === "object" ? { ...value } : value);

        if (clone && typeof clone === "object" && !Array.isArray(clone)) {
            delete clone.uploadedFileDataUrl;
            if (Array.isArray(clone.reports)) {
                clone.reports = clone.reports.map((r) => {
                    const rCopy = { ...r };
                    delete rCopy.uploadedFileDataUrl;
                    return rCopy;
                });
            }
        }

        try {
            localStorage.setItem(key, JSON.stringify(clone));
        } catch (_) {}
    }
}

function resolveFarmerByMobile(mobileOrEmail) {
    const key = (mobileOrEmail || "").trim();
    const usersMap = getUsersMap();

    if (usersMap[key] && usersMap[key].name) {
        return usersMap[key];
    }

    const seeded = SEEDED_FARMERS_BY_MOBILE[key];
    if (seeded) {
        return {
            id: key,
            contact: key,
            name: seeded.name,
            location: seeded.location,
            area: seeded.area,
            reports: []
        };
    }

    const matchedByEmail = Object.values(SEEDED_FARMERS_BY_MOBILE).find(
        (f) => f.email && f.email.toLowerCase() === key.toLowerCase()
    );
    if (matchedByEmail) {
        return {
            id: key,
            contact: key,
            name: matchedByEmail.name,
            location: matchedByEmail.location,
            area: matchedByEmail.area,
            reports: []
        };
    }

    return {
        id: key,
        contact: key,
        name: key,
        location: "",
        area: "",
        reports: []
    };
}

function switchAuthTab(tab) {
    const loginForm = document.getElementById("login-form");
    const registerForm = document.getElementById("register-form");
    const tabLogin = document.getElementById("tab-login");
    const tabRegister = document.getElementById("tab-register");

    if (!loginForm || !registerForm) return;

    if (tab === "login") {
        loginForm.style.display = "block";
        registerForm.style.display = "none";
        if (tabLogin) {
            tabLogin.style.background = "#2E7D32";
            tabLogin.style.color = "white";
        }
        if (tabRegister) {
            tabRegister.style.background = "transparent";
            tabRegister.style.color = "#163818";
        }
    } else {
        loginForm.style.display = "none";
        registerForm.style.display = "block";
        if (tabRegister) {
            tabRegister.style.background = "#2E7D32";
            tabRegister.style.color = "white";
        }
        if (tabLogin) {
            tabLogin.style.background = "transparent";
            tabLogin.style.color = "#163818";
        }
    }
}

function saveSoilSubmission(activeUser) {
    const fileInput = document.getElementById("soil-file");
    const chosenFileName = (fileInput && fileInput.files && fileInput.files[0]) ? fileInput.files[0].name : "";
    const uploadedFile = ((document.getElementById("soil-uploaded-file-name")?.value || "").trim()) || chosenFileName || "None";
    const uploadedFileType = document.getElementById("soil-uploaded-file-type")?.value
        || ((fileInput && fileInput.files && fileInput.files[0]) ? (fileInput.files[0].type || "") : "");
    const uploadedFileDataUrl = document.getElementById("soil-uploaded-file-data")?.value || "";
    const hasPhoto = Boolean(uploadedFile && uploadedFile !== "None") || Boolean(uploadedFileDataUrl);

    const phVal = (document.getElementById("ph")?.value || "").trim();
    const ecVal = (document.getElementById("ec")?.value || "").trim();
    const carbonVal = (document.getElementById("carbon")?.value || "").trim();
    const nVal = (document.getElementById("nitrogen")?.value || "").trim();
    const pVal = (document.getElementById("phosphorus")?.value || "").trim();
    const kVal = (document.getElementById("potassium")?.value || "").trim();

    const soilSummary = (phVal || nVal || pVal || kVal || carbonVal)
        ? `pH ${phVal || "—"} | N: ${nVal || "—"}, P: ${pVal || "—"}, K: ${kVal || "—"}`
        : (hasPhoto ? `Attached report (${uploadedFile})` : "No soil values entered");

    const soilData = {
        location: (document.getElementById("location")?.value || "").trim() || (activeUser?.location || "No. 18, 4th Cross Road, Indiranagar, Bengaluru, Karnataka 560038"),
        area: (document.getElementById("area")?.value || "").trim() || (activeUser?.area || "1"),
        ph: phVal || (hasPhoto ? "From uploaded report" : "Not entered"),
        ec: ecVal || (hasPhoto ? "From uploaded report" : "Not entered"),
        carbon: carbonVal || (hasPhoto ? "From uploaded report" : "Not entered"),
        nitrogen: nVal || (hasPhoto ? "From uploaded report" : "Not entered"),
        phosphorus: pVal || (hasPhoto ? "From uploaded report" : "Not entered"),
        potassium: kVal || (hasPhoto ? "From uploaded report" : "Not entered"),
        soilSummary,
        uploadedFile,
        uploadedFileType,
        uploadedFileDataUrl
    };

    safeSetLocalStorage("agricare_soil", soilData);
    window.location.href = "crop.html";
}

document.addEventListener("DOMContentLoaded", () => {
    const activeUser = getActiveUser();

    const authNav = document.getElementById("auth-nav-link");
    if (authNav && activeUser && activeUser.loggedIn) {
        authNav.textContent = `👤 ${activeUser.name} (Sign Out)`;
        authNav.href = "#";
        authNav.onclick = (e) => {
            e.preventDefault();
            localStorage.removeItem("agricare_active_user");
            window.location.href = "index.html";
        };
    }

    const loginForm = document.getElementById("login-form");
    if (loginForm) {
        loginForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            const mobileInput = document.getElementById("login-id");
            const identifier = mobileInput ? mobileInput.value.trim() : "";

            let profile = resolveFarmerByMobile(identifier);

            try {
                const res = await fetch(`${API_BASE_URL}/farmers/`);
                if (res.ok) {
                    const farmersList = await res.json();
                    const list = Array.isArray(farmersList) ? farmersList : (farmersList.results || []);
                    const apiMatch = list.find(
                        (item) =>
                            String(item.mobile_number || "").trim() === identifier ||
                            String(item.email || "").trim().toLowerCase() === identifier.toLowerCase()
                    );
                    if (apiMatch && apiMatch.full_name) {
                        const locParts = [apiMatch.district, apiMatch.village].filter(Boolean).join(" / ");
                        profile = {
                            ...profile,
                            id: apiMatch.mobile_number || identifier,
                            contact: apiMatch.mobile_number || identifier,
                            name: apiMatch.full_name,
                            location: locParts || profile.location || "",
                            area: apiMatch.field_area_acres != null ? String(apiMatch.field_area_acres) : (profile.area || "")
                        };
                    }
                }
            } catch (_) {}

            const sessionUser = { ...profile, loggedIn: true };
            const usersMap = getUsersMap();
            usersMap[identifier] = sessionUser;
            saveUsersMap(usersMap);
            safeSetLocalStorage("agricare_active_user", sessionUser);
            window.location.href = "index.html";
        });
    }

    const registerForm = document.getElementById("register-form");
    if (registerForm) {
        registerForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const contact = (document.getElementById("reg-phone")?.value || "").trim();
            const profile = {
                id: contact,
                name: (document.getElementById("reg-name")?.value || "").trim(),
                contact,
                location: (document.getElementById("reg-location")?.value || "").trim(),
                area: (document.getElementById("reg-area")?.value || "").trim(),
                reports: [],
                loggedIn: true
            };
            const usersMap = getUsersMap();
            usersMap[contact] = profile;
            saveUsersMap(usersMap);
            safeSetLocalStorage("agricare_active_user", profile);
            window.location.href = "index.html";
        });
    }

    const homeHero = document.getElementById("home-hero");
    if (homeHero && activeUser && activeUser.loggedIn) {
        homeHero.classList.add("signed-in-hero");

        const heroTitle = document.getElementById("hero-title");
        const heroSubtitle = document.getElementById("hero-subtitle");
        const heroActions = document.getElementById("hero-actions");

        if (heroTitle) {
            heroTitle.textContent = `Welcome, ${activeUser.name}`;
        }

        const details = [];
        if (activeUser.location) details.push(activeUser.location);
        if (activeUser.area) details.push(`${activeUser.area} Acres`);

        if (heroSubtitle) {
            heroSubtitle.textContent = details.length > 0
                ? `${details.join(" · ")} — Choose a step below to check soil, crops, or pests.`
                : "Your personal farm profile is active.";
        }

        if (heroActions) {
            heroActions.innerHTML = `<a href="soil.html" class="btn-primary">Start New Soil & Crop Check</a>`;
        }
    }

    const soilForm = document.getElementById("soil-form") || (window.location.pathname.includes("soil.html") ? document.querySelector("form") : null);
    if (soilForm) {
        if (activeUser && activeUser.loggedIn) {
            const locInput = document.getElementById("location");
            const areaInput = document.getElementById("area");
            if (locInput && !locInput.value && activeUser.location) locInput.value = activeUser.location;
            if (areaInput && !areaInput.value && activeUser.area) areaInput.value = activeUser.area;
        }

        const handleSoilSubmit = (e) => {
            if (e) {
                e.preventDefault();
                e.stopPropagation();
            }
            saveSoilSubmission(activeUser);
            return false;
        };

        soilForm.addEventListener("submit", handleSoilSubmit);
        soilForm.onsubmit = handleSoilSubmit;

        const soilSubmitBtn = document.getElementById("soil-submit-btn");
        if (soilSubmitBtn) {
            soilSubmitBtn.addEventListener("click", handleSoilSubmit);
        }
    }

    const cropForm = document.getElementById("crop-form");
    if (cropForm) {
        cropForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const cropSelect = document.getElementById("crop-name");
            const seasonSelect = document.getElementById("season");
            const stageSelect = document.getElementById("growth-stage");
            const weatherSelect = document.getElementById("weather-condition");

            const cropData = {
                crop: (cropSelect && cropSelect.selectedIndex > 0) ? cropSelect.options[cropSelect.selectedIndex].text : "Not selected",
                cropValue: cropSelect ? cropSelect.value : "",
                season: (seasonSelect && seasonSelect.selectedIndex > 0) ? seasonSelect.options[seasonSelect.selectedIndex].text : "Not selected",
                stage: (stageSelect && stageSelect.selectedIndex > 0) ? stageSelect.options[stageSelect.selectedIndex].text : "Not selected",
                weatherKey: weatherSelect ? weatherSelect.value : ""
            };
            safeSetLocalStorage("agricare_crop", cropData);
            window.location.href = "pest.html";
        });
    }

    const pestForm = document.getElementById("pest-form");
    if (pestForm) {
        pestForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const pestSelect = document.getElementById("pest-select");
            const pestValue = pestSelect ? pestSelect.value : "";
            const pestText = (pestSelect && pestSelect.selectedIndex > 0) ? pestSelect.options[pestSelect.selectedIndex].text : (pestValue || "Symptom");
            const desc = (document.getElementById("symptom-desc")?.value || "").trim();
            const manualWeather = (document.getElementById("weather-condition")?.value || "").trim();

            let soil = null;
            let crop = null;
            try {
                soil = JSON.parse(localStorage.getItem("agricare_soil") || "null");
                crop = JSON.parse(localStorage.getItem("agricare_crop") || "null");
            } catch (_) {}

            const pestFileName = (document.getElementById("pest-uploaded-file-name")?.value || "").trim();
            const pestFileType = document.getElementById("pest-uploaded-file-type")?.value || "";
            const pestFileData = document.getElementById("pest-uploaded-file-data")?.value || "";

            const hasPestUpload = Boolean(pestFileName && pestFileName !== "None");
            const uploadedFile = hasPestUpload
                ? pestFileName
                : ((soil && soil.uploadedFile && soil.uploadedFile !== "None") ? soil.uploadedFile : "None");
            const uploadedFileType = hasPestUpload
                ? pestFileType
                : ((soil && soil.uploadedFileType) || "");
            const uploadedFileDataUrl = hasPestUpload
                ? pestFileData
                : ((soil && soil.uploadedFileDataUrl) || "");

            const areaForCalc = (soil && soil.area) ? soil.area : (activeUser?.area || "1");
            const cropLabel = crop ? crop.crop : "Not selected";
            const seasonLabel = crop ? crop.season : "Not selected";
            const weatherKey = manualWeather || (crop && crop.weatherKey) || "";

            const detailedAdvisory = buildScaledAdvisory(pestValue, areaForCalc, desc, seasonLabel, cropLabel, weatherKey);

            const newReport = {
                date: new Date().toLocaleDateString("en-IN"),
                crop: cropLabel,
                season: seasonLabel,
                stage: crop ? crop.stage : "Not selected",
                location: soil ? `${soil.location} (${areaForCalc} Acres)` : `Default Farm (${areaForCalc} Acres)`,
                soilSummary: soil ? (soil.soilSummary || `pH ${soil.ph} | N: ${soil.nitrogen}, P: ${soil.phosphorus}, K: ${soil.potassium}`) : "No soil values entered",
                pest: pestText,
                description: desc,
                uploadedFile,
                uploadedFileType,
                uploadedFileDataUrl,
                verified: detailedAdvisory.verified,
                pesticideName: detailedAdvisory.pesticideName,
                calculatedDosage: detailedAdvisory.calculatedDosage,
                frequency: detailedAdvisory.frequency,
                weatherCondition: detailedAdvisory.weatherCondition,
                weatherTips: detailedAdvisory.weatherTips,
                ipmAndSafety: detailedAdvisory.ipmAndSafety,
                guidance: detailedAdvisory.guidance
            };

            safeSetLocalStorage("agricare_latest_advisory", newReport);

            const currentUser = getActiveUser();
            if (currentUser && currentUser.loggedIn) {
                const updatedReports = [newReport, ...(currentUser.reports || [])];
                const updatedUser = { ...currentUser, reports: updatedReports };
                safeSetLocalStorage("agricare_active_user", updatedUser);
                const usersMap = getUsersMap();
                if (currentUser.contact) {
                    usersMap[currentUser.contact] = updatedUser;
                    saveUsersMap(usersMap);
                }
            } else {
                let guestReports = [];
                try {
                    guestReports = JSON.parse(localStorage.getItem("agricare_guest_reports") || "[]");
                } catch (_) {}
                guestReports.unshift(newReport);
                safeSetLocalStorage("agricare_guest_reports", guestReports);
            }

            window.location.href = "reports.html";
        });
    }

    const reportsContainer = document.getElementById("reports-list-container");
    if (reportsContainer) {
        let guestReports = [];
        try {
            guestReports = JSON.parse(localStorage.getItem("agricare_guest_reports") || "[]");
        } catch (_) {}

        const reports = (activeUser && activeUser.loggedIn)
            ? (activeUser.reports || [])
            : guestReports;

        if (reports.length === 0) {
            reportsContainer.innerHTML = `
                <div class="report-card" style="border-left-color: #4CAF50;">
                    <h4>No Saved Reports Yet</h4>
                    <p>You do not have any saved soil, crop, or pest reports yet. Start a soil check to create your first report.</p>
                    <a href="soil.html" class="link-btn">Start Soil Test &rarr;</a>
                </div>
            `;
        } else {
            reportsContainer.innerHTML = reports.map((r) => {
                const badge = r.verified
                    ? `<span class="badge-verified">Verified Guidance</span>`
                    : `<span class="badge-organic">Safe Organic Fallback</span>`;
                const fileLine = (r.uploadedFile && r.uploadedFile !== "None")
                    ? `<p><strong>Uploaded Report / Photo:</strong> ${r.uploadedFile}</p>`
                    : "";
                const weatherLine = r.weatherTips
                    ? `<p><strong>Weather &amp; Season Tips (${r.weatherCondition || "Seasonal"}):</strong> ${r.weatherTips}</p>`
                    : "";
                const detailedBlocks = r.pesticideName
                    ? `
                        <p><strong>Recommended Pesticide / Input:</strong> ${r.pesticideName}</p>
                        <p><strong>Recommended Quantity (Scaled to Field Size):</strong> ${r.calculatedDosage}</p>
                        <p><strong>How Often &amp; When to Apply:</strong> ${r.frequency}</p>
                        ${weatherLine}
                        <p><strong>IPM &amp; Safety Precautions:</strong> ${r.ipmAndSafety}</p>
                    `
                    : `<p><strong>Advice:</strong> ${r.guidance}</p>`;

                return `
                    <div class="report-card">
                        <div class="report-header">
                            ${badge}
                            <span class="report-date">${r.date}</span>
                        </div>
                        <h4>${r.crop} &middot; ${r.season}${r.stage && r.stage !== "Not selected" ? ` (${r.stage})` : ""}</h4>
                        <p><strong>Farm:</strong> ${r.location}</p>
                        <p><strong>Soil:</strong> ${r.soilSummary}</p>
                        ${fileLine}
                        <p><strong>Symptom / Pest:</strong> ${r.pest}</p>
                        ${detailedBlocks}
                    </div>
                `;
            }).join("");
        }
    }
});

function exportCSV() {
    const activeUser = getActiveUser();
    let guestReports = [];
    try {
        guestReports = JSON.parse(localStorage.getItem("agricare_guest_reports") || "[]");
    } catch (_) {}

    const reports = (activeUser && activeUser.loggedIn)
        ? (activeUser.reports || [])
        : guestReports;

    const rows = [
        ["Date", "Crop", "Season", "Farm", "Soil", "Uploaded File", "Symptom / Pest", "Recommended Pesticide", "Quantity", "Application Frequency", "Weather & Season Tips", "IPM & Safety"]
    ];

    reports.forEach((r) => {
        rows.push([
            r.date || "",
            r.crop || "",
            r.season || "",
            r.location || "",
            r.soilSummary || "",
            r.uploadedFile || "None",
            r.pest || "",
            r.pesticideName || "",
            r.calculatedDosage || "",
            r.frequency || "",
            r.weatherTips || "",
            r.ipmAndSafety || r.guidance || ""
        ]);
    });

    const csvContent = "data:text/csv;charset=utf-8," + rows.map((e) => e.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "AgriCare_Advisory_Report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}