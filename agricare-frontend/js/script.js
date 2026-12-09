const API_BASE_URL = "http://127.0.0.1:8000/api";

function toggleRegisterSection() {
    const regForm = document.getElementById("register-form");
    const triggerBtn = document.getElementById("show-register-btn");
    if (!regForm) return;

    const isHidden = regForm.style.display === "none" || regForm.style.display === "";
    regForm.style.display = isHidden ? "block" : "none";
    if (triggerBtn) {
        triggerBtn.textContent = isHidden ? "Hide Registration Form" : "Register for a New Account";
    }
}

function getActiveUser() {
    return JSON.parse(localStorage.getItem("agricare_active_user") || "null");
}

function getUsersMap() {
    return JSON.parse(localStorage.getItem("agricare_users") || "{}");
}

function saveUsersMap(usersMap) {
    localStorage.setItem("agricare_users", JSON.stringify(usersMap));
}

document.addEventListener("DOMContentLoaded", () => {
    const activeUser = getActiveUser();

    // Update navbar auth link across pages
    const authNav = document.getElementById("auth-nav-link");
    if (authNav && activeUser && activeUser.loggedIn) {
        authNav.textContent = `${activeUser.name} (Sign Out)`;
        authNav.href = "#";
        authNav.onclick = (e) => {
            e.preventDefault();
            localStorage.removeItem("agricare_active_user");
            window.location.href = "index.html";
        };
    }

    // 1. Sign In existing member -> redirect to index.html
    const loginForm = document.getElementById("login-form");
    if (loginForm) {
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const identifier = document.getElementById("login-id").value.trim();
            const users = getUsersMap();

            const matchedUser = users[identifier] || {
                id: identifier,
                name: identifier,
                location: "",
                area: "",
                isNewUser: false,
                reports: []
            };

            const sessionUser = { ...matchedUser, loggedIn: true };
            localStorage.setItem("agricare_active_user", JSON.stringify(sessionUser));
            window.location.href = "index.html";
        });
    }

    // 2. Register new account -> redirect to index.html with clean data (no prior reports)
    const registerForm = document.getElementById("register-form");
    if (registerForm) {
        registerForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("reg-name").value.trim();
            const contact = document.getElementById("reg-phone").value.trim();
            const location = document.getElementById("reg-location").value.trim();
            const area = document.getElementById("reg-area").value.trim();

            const newUser = {
                id: contact,
                name: name,
                contact: contact,
                location: location,
                area: area,
                isNewUser: true,
                reports: []
            };

            const users = getUsersMap();
            users[contact] = newUser;
            saveUsersMap(users);

            localStorage.setItem("agricare_active_user", JSON.stringify({ ...newUser, loggedIn: true }));
            window.location.href = "index.html";
        });
    }

    // 3. Personalize index.html when signed in
    const homeHero = document.getElementById("home-hero");
    if (homeHero && activeUser && activeUser.loggedIn) {
        homeHero.classList.add("signed-in-hero");

        const heroTitle = document.getElementById("hero-title");
        const heroSubtitle = document.getElementById("hero-subtitle");
        const heroActions = document.getElementById("hero-actions");

        if (heroTitle) {
            heroTitle.textContent = `Welcome, ${activeUser.name}`;
        }

        const detailsParts = [];
        if (activeUser.location) detailsParts.push(activeUser.location);
        if (activeUser.area) detailsParts.push(`${activeUser.area} Acres`);

        if (heroSubtitle) {
            if (detailsParts.length > 0) {
                heroSubtitle.textContent = `${detailsParts.join(" · ")} — Choose a step below to check soil, crops, or pests.`;
            } else {
                heroSubtitle.textContent = "Your account is ready with no prior records yet. Start by checking your soil or crop.";
            }
        }

        if (heroActions) {
            heroActions.innerHTML = `<a href="soil.html" class="btn-primary">Start Soil Check</a>`;
        }
    }

    // 4. Auto-fill saved farm location & area on soil.html
    if (window.location.pathname.includes("soil.html") && activeUser && activeUser.loggedIn) {
        const locInput = document.getElementById("location");
        const areaInput = document.getElementById("area");
        if (locInput && !locInput.value && activeUser.location) locInput.value = activeUser.location;
        if (areaInput && !areaInput.value && activeUser.area) areaInput.value = activeUser.area;
    }

    // 5. Soil form -> save to localStorage and go to crop.html
    const soilForm = document.querySelector("form");
    if (soilForm && window.location.pathname.includes("soil.html")) {
        soilForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const soilData = {
                location: document.getElementById("location").value,
                area: document.getElementById("area").value,
                ph: document.getElementById("ph").value,
                ec: document.getElementById("ec").value || "Not entered",
                carbon: document.getElementById("carbon").value || "Not entered",
                nitrogen: document.getElementById("nitrogen").value || "Medium",
                phosphorus: document.getElementById("phosphorus").value || "Medium",
                potassium: document.getElementById("potassium").value || "Medium"
            };
            localStorage.setItem("agricare_soil", JSON.stringify(soilData));
            window.location.href = "crop.html";
        });
    }

    // 6. Crop form -> save to localStorage and go to pest.html
    const cropForm = document.getElementById("crop-form");
    if (cropForm) {
        cropForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const cropSelect = document.getElementById("crop-name");
            const seasonSelect = document.getElementById("season");
            const stageSelect = document.getElementById("growth-stage");

            const cropData = {
                crop: cropSelect.options[cropSelect.selectedIndex].text,
                cropValue: cropSelect.value,
                season: seasonSelect.options[seasonSelect.selectedIndex].text,
                stage: stageSelect.options[stageSelect.selectedIndex].text
            };
            localStorage.setItem("agricare_crop", JSON.stringify(cropData));
            window.location.href = "pest.html";
        });
    }

    // 7. Pest form -> create advisory and save to active user's reports
    const pestForm = document.getElementById("pest-form");
    if (pestForm) {
        pestForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const pestSelect = document.getElementById("pest-select");
            const pestValue = pestSelect.value;
            const pestText = pestSelect.options[pestSelect.selectedIndex].text;
            const desc = document.getElementById("symptom-desc").value;

            const soil = JSON.parse(localStorage.getItem("agricare_soil") || "null");
            const crop = JSON.parse(localStorage.getItem("agricare_crop") || "null");
            const isVerified = pestValue !== "other" && pestValue !== "";

            const newReport = {
                date: new Date().toLocaleDateString(),
                crop: crop ? crop.crop : "Not selected",
                season: crop ? crop.season : "Not selected",
                location: soil ? `${soil.location} (${soil.area} Acres)` : "Not entered",
                soilSummary: soil ? `pH ${soil.ph} | N: ${soil.nitrogen}, P: ${soil.phosphorus}, K: ${soil.potassium}` : "No soil values entered",
                pest: pestText,
                description: desc,
                verified: isVerified,
                guidance: isVerified
                    ? "IPM steps: Check field regularly and use crop-matched care. Only use verified pesticide directions on the label with basic safety gear."
                    : "Safe fallback: Use mild neem oil spray and field hygiene, and check with a local agriculture officer if unsure."
            };

            const currentUser = getActiveUser();
            if (currentUser && currentUser.loggedIn) {
                const updatedReports = [newReport, ...(currentUser.reports || [])];
                const updatedUser = { ...currentUser, isNewUser: false, reports: updatedReports };
                localStorage.setItem("agricare_active_user", JSON.stringify(updatedUser));

                const users = getUsersMap();
                if (updatedUser.id) {
                    users[updatedUser.id] = updatedUser;
                    saveUsersMap(users);
                }
            } else {
                const guestReports = JSON.parse(localStorage.getItem("agricare_guest_reports") || "[]");
                guestReports.unshift(newReport);
                localStorage.setItem("agricare_guest_reports", JSON.stringify(guestReports));
            }

            window.location.href = "reports.html";
        });
    }

    // 8. Render reports on reports.html (clean empty state for new users)
    const reportsContainer = document.getElementById("reports-list-container");
    if (reportsContainer) {
        const reports = (activeUser && activeUser.loggedIn)
            ? (activeUser.reports || [])
            : JSON.parse(localStorage.getItem("agricare_guest_reports") || "[]");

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
                return `
                    <div class="report-card">
                        <div class="report-header">
                            ${badge}
                            <span class="report-date">${r.date}</span>
                        </div>
                        <h4>${r.crop} &middot; ${r.season}</h4>
                        <p><strong>Farm:</strong> ${r.location}</p>
                        <p><strong>Soil:</strong> ${r.soilSummary}</p>
                        <p><strong>Symptom / Pest:</strong> ${r.pest}</p>
                        <p><strong>Advice:</strong> ${r.guidance}</p>
                    </div>
                `;
            }).join("");
        }
    }
});

function exportCSV() {
    const activeUser = getActiveUser();
    const reports = (activeUser && activeUser.loggedIn)
        ? (activeUser.reports || [])
        : JSON.parse(localStorage.getItem("agricare_guest_reports") || "[]");

    const rows = [
        ["Date", "Crop", "Season", "Farm", "Soil", "Symptom / Pest", "Advice"]
    ];

    reports.forEach((r) => {
        rows.push([r.date, r.crop, r.season, r.location, r.soilSummary, r.pest, r.guidance]);
    });

    const csvContent = "data:text/csv;charset=utf-8," + rows.map((e) => e.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "AgriCare_Reports.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}