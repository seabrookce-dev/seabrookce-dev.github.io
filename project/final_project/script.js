// ========================================
// 1. SIDEBAR NAVIGATION
// ========================================

const pages = document.querySelectorAll(".page-section");
const navButtons = document.querySelectorAll(".nav-btn");

function showPage() {
    const pageId = window.location.hash.substring(1);

    const selectedPage =
        document.getElementById(pageId) ||
        document.getElementById("home");

    const currentPage = selectedPage.classList.contains("page-section")
        ? selectedPage
        : document.getElementById("home");

    pages.forEach(page => {
        page.classList.toggle("active", page === currentPage);
    });

    navButtons.forEach(button => {
        const isActive =
            button.getAttribute("href") === "#" + currentPage.id;

        button.classList.toggle("active", isActive);

        if (isActive) {
            button.setAttribute("aria-current", "page");
        } else {
            button.removeAttribute("aria-current");
        }
    });

    window.scrollTo(0, 0);
}

window.addEventListener("hashchange", showPage);
showPage();

// ========================================
// 2. APPLICATION CALENDAR INFORMATION
// ========================================

// These dates are planning references.
// Update projected dates when the official
// 2028 application schedule is released.

const calendarData = [
    {
        year: 2027,
        month: 4,
        summary: "Prepare and submit your primary application.",
        events: {
            4: "Projected AMCAS opening in early May. Begin entering coursework, activities and application information.",
            27: "Projected opening of AMCAS submission in late May. Submit when your application is complete and accurate."
        }
    },
    {
        year: 2027,
        month: 5,
        summary: "Application verification and transmission.",
        events: {
            1: "Suggested reminder: check that your official transcripts have been received.",
            15: "Suggested reminder: check verification status and begin preparing secondary essays.",
            25: "Projected late-June transmission of verified applications to medical schools."
        }
    },
    {
        year: 2027,
        month: 6,
        summary: "Secondary application season.",
        events: {
            1: "Secondary applications may begin arriving. Check your email and application portals.",
            15: "Suggested reminder: organize secondary deadlines, fees and essays."
        }
    },
    {
        year: 2027,
        month: 7,
        summary: "Interview season may begin.",
        events: {
            2: "Projected Early Decision deadline near August 1. Confirm the official date and eligibility if participating.",
            15: "Suggested reminder: begin practicing traditional and MMI interview questions."
        }
    },
    {
        year: 2027,
        month: 8,
        summary: "Interviews and secondary applications.",
        events: {
            15: "Suggested reminder: monitor interview invitations and check for incomplete application materials."
        }
    },
    {
        year: 2027,
        month: 9,
        summary: "Regular MD admissions decisions may begin.",
        events: {
            1: "Standard AAMC Early Decision notification reference date. Verify the official schedule.",
            15: "Under standard AAMC protocols, regular MD acceptance offers generally begin no earlier than October 15. Confirm school-specific policies."
        }
    },
    {
        year: 2027,
        month: 10,
        summary: "Interviews and school-specific deadlines.",
        events: {
            15: "Suggested reminder: review remaining primary and secondary application deadlines."
        }
    },
    {
        year: 2027,
        month: 11,
        summary: "Continued interviews and admissions decisions.",
        events: {
            15: "Suggested reminder: review application status, interview invitations and admissions correspondence."
        }
    },
    {
        year: 2028,
        month: 0,
        summary: "Interviews may continue into the spring.",
        events: {
            15: "Suggested reminder: check financial aid requirements and outstanding application materials."
        }
    },
    {
        year: 2028,
        month: 1,
        summary: "Plan to Enroll may become available.",
        events: {
            19: "Typical reference date for the opening of Plan to Enroll through AAMC. The exact 2028 date may differ."
        }
    },
    {
        year: 2028,
        month: 2,
        summary: "Compare acceptances and financial aid.",
        events: {
            15: "Suggested reminder: compare tuition, financial aid, second-look events and medical school locations."
        }
    },
    {
        year: 2028,
        month: 3,
        summary: "Narrow your medical school acceptances.",
        events: {
            15: "Standard AAMC reference date: narrow acceptances to no more than three schools. Verify the applicable 2028 deadline.",
            30: "Standard AAMC reference date: narrow acceptances to one school. Commit to Enroll typically becomes available around this time. Verify official dates and individual school policies."
        }
    },
    {
        year: 2028,
        month: 4,
        summary: "Waitlist movement and enrollment planning.",
        events: {
            1: "Suggested reminder: check school-specific enrollment deadlines and waitlist status.",
            15: "Waitlist movement may continue throughout spring and summer. Be prepared to respond quickly to offers.",
            31: "Suggested reminder: confirm your Commit to Enroll deadline, housing, immunizations and final transcript requirements. There is no universal May 31 deadline."
        }
    }
];

// ========================================
// 3. CALENDARS AND HOVER POPUP
// ========================================

const calendarContainer = document.getElementById("calendars");

const calendarTooltip = document.createElement("div");
calendarTooltip.id = "calendar-tooltip";
calendarTooltip.setAttribute("role", "tooltip");
calendarTooltip.hidden = true;

Object.assign(calendarTooltip.style, {
    position: "fixed",
    zIndex: "1000",
    maxWidth: "340px",
    width: "calc(100vw - 24px)",
    padding: "14px",
    borderRadius: "10px",
    background: "#FFF6DD",
    color: "#2D3748",
    border: "1px solid #956300",
    boxShadow: "0 4px 16px #0002",
    fontSize: "0.9rem",
    pointerEvents: "none"
});

document.body.appendChild(calendarTooltip);

let tooltipDay = null;

function hideCalendarTooltip() {
    if (tooltipDay) {
        tooltipDay.removeAttribute("aria-describedby");
    }

    tooltipDay = null;
    calendarTooltip.hidden = true;
}

function showCalendarTooltip(dayBox, text) {
    hideCalendarTooltip();

    tooltipDay = dayBox;
    dayBox.setAttribute("aria-describedby", calendarTooltip.id);

    calendarTooltip.textContent = text;
    calendarTooltip.hidden = false;

    const rect = dayBox.getBoundingClientRect();
    const width = calendarTooltip.offsetWidth;
    const height = calendarTooltip.offsetHeight;

    calendarTooltip.style.left = Math.max(
        12,
        Math.min(rect.left, window.innerWidth - width - 12)
    ) + "px";

    const below = rect.bottom + 8;

    calendarTooltip.style.top = Math.max(
        12,
        below + height <= window.innerHeight - 12
            ? below
            : rect.top - height - 8
    ) + "px";
}

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        hideCalendarTooltip();
    }
});

document.addEventListener("pointerdown", event => {
    if (event.target !== tooltipDay) {
        hideCalendarTooltip();
    }
});

window.addEventListener("scroll", hideCalendarTooltip, true);
window.addEventListener("resize", hideCalendarTooltip);
window.addEventListener("hashchange", hideCalendarTooltip);

function localDateKey(date) {
    return (
        date.getFullYear() + "-" +
        String(date.getMonth() + 1).padStart(2, "0") + "-" +
        String(date.getDate()).padStart(2, "0")
    );
}

function refreshEventDates(now = new Date()) {
    const today = localDateKey(now);

    document.querySelectorAll(".day.event").forEach(dayBox => {
        const past = dayBox.dataset.eventDate < today;

        dayBox.classList.toggle("past-event", past);
        dayBox.style.backgroundColor = past ? "#203B55" : "";
        dayBox.style.color = past ? "#FFFFFF" : "";
    });
}

function createCalendar(data) {
    const monthCard = document.createElement("article");
    monthCard.className = "month";

    const date = new Date(data.year, data.month, 1);

    const monthName = date.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric"
    });

    const heading = document.createElement("h3");
    heading.textContent = monthName;

    const summary = document.createElement("p");
    summary.className = "month-summary";
    summary.textContent = data.summary;

    const daysGrid = document.createElement("div");
    daysGrid.className = "days";

    ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].forEach(day => {
        const label = document.createElement("div");
        label.className = "weekday";
        label.textContent = day;
        daysGrid.appendChild(label);
    });

    for (let i = 0; i < date.getDay(); i++) {
        daysGrid.appendChild(document.createElement("div"));
    }

    const numberOfDays = new Date(
        data.year,
        data.month + 1,
        0
    ).getDate();

    for (let day = 1; day <= numberOfDays; day++) {
        const important = Boolean(data.events[day]);

        const dayBox = document.createElement(
            important ? "button" : "div"
        );

        dayBox.className = "day";
        dayBox.textContent = day;

        if (important) {
            dayBox.classList.add("event");
            dayBox.type = "button";

            dayBox.dataset.eventDate = localDateKey(
                new Date(data.year, data.month, day)
            );

            const text =
                monthName + " • Day " + day +
                " — " + data.events[day];

            dayBox.setAttribute("aria-label", text);

            dayBox.addEventListener("mouseenter", () => {
                showCalendarTooltip(dayBox, text);
            });

            dayBox.addEventListener(
                "mouseleave",
                hideCalendarTooltip
            );

            dayBox.addEventListener("focus", () => {
                showCalendarTooltip(dayBox, text);
            });

            dayBox.addEventListener(
                "blur",
                hideCalendarTooltip
            );

            dayBox.addEventListener("click", () => {
                showCalendarTooltip(dayBox, text);
            });
        }

        daysGrid.appendChild(dayBox);
    }

    monthCard.append(heading, summary, daysGrid);
    calendarContainer.appendChild(monthCard);
}

calendarData.forEach(createCalendar);
refreshEventDates();

let midnightTimer;

function scheduleCalendarRefresh() {
    clearTimeout(midnightTimer);

    const now = new Date();
    const nextDay = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() + 1
    );

    midnightTimer = setTimeout(() => {
        hideCalendarTooltip();
        refreshEventDates();
        scheduleCalendarRefresh();
    }, nextDay - now + 100);
}

scheduleCalendarRefresh();

document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
        refreshEventDates();
        scheduleCalendarRefresh();
    }
});

// ========================================
// 4. APPLICATION CHECKLIST DATA
// ========================================

const taskGroups = [
    {
        id: "coursework",
        title: "Prerequisite Coursework",
        tasks: [
            "General Biology I with lab",
            "General Biology II with lab",
            "General Chemistry I with lab",
            "General Chemistry II with lab",
            "Organic Chemistry I with lab",
            "Organic Chemistry II with lab",
            "Physics I with lab",
            "Physics II with lab",
            "Biochemistry",
            "English or writing-intensive coursework",
            "Statistics",
            "Math requirement, if applicable",
            "Psychology or behavioral science",
            "Sociology or social science",
            "Verify AP and transfer credit policies",
            "Confirm requirements for each school"
        ]
    },
    {
        id: "academics",
        title: "Academic Preparation",
        tasks: [
            "Calculate cumulative GPA",
            "Calculate science GPA",
            "Research school-specific GPA averages",
            "Research school-specific MCAT averages",
            "Create MCAT study schedule",
            "Register for the MCAT",
            "Complete MCAT preparation",
            "Take the MCAT",
            "Receive MCAT score",
            "Determine whether a retake is necessary"
        ]
    },
    {
        id: "experiences",
        title: "Experiences & Activities",
        tasks: [
            "Document clinical experience",
            "Document physician shadowing",
            "Document nonclinical volunteering",
            "Document research experience, if applicable",
            "Document leadership experience",
            "Record dates and activity hours",
            "Identify meaningful experiences",
            "Collect activity supervisor contact information"
        ]
    },
    {
        id: "primary",
        title: "Primary Application",
        tasks: [
            "Review Fee Assistance eligibility",
            "Apply for Fee Assistance, if eligible",
            "Create a medical school list",
            "Request official transcripts",
            "Request letters of recommendation",
            "Draft personal statement",
            "Revise personal statement",
            "Write activities descriptions",
            "Complete coursework entry",
            "Review application for accuracy",
            "Submit primary application",
            "Confirm application verification"
        ]
    },
    {
        id: "secondary",
        title: "Secondary Applications",
        tasks: [
            "Research school missions",
            "Prepare common secondary essays",
            "Check PREview requirements",
            "Check Casper requirements",
            "Complete required additional assessments",
            "Record secondary deadlines",
            "Submit secondary applications",
            "Confirm applications are complete"
        ]
    },
    {
        id: "interviews",
        title: "Interview Preparation",
        tasks: [
            "Research common interview questions",
            "Practice explaining why medicine",
            "Practice ethical scenarios",
            "Practice MMI questions",
            "Complete a mock interview",
            "Prepare professional interview clothing",
            "Prepare interview questions for schools",
            "Track interview invitations"
        ]
    },
    {
        id: "acceptance",
        title: "Acceptances & Enrollment",
        tasks: [
            "Record admissions decisions",
            "Review acceptance letter requirements",
            "Review deposit and refund policies",
            "Compare financial aid offers",
            "Attend second-look events, if available",
            "Review Choose Your Medical School instructions",
            "Narrow acceptances according to applicable protocols",
            "Confirm school-specific enrollment deadline",
            "Complete final enrollment requirements"
        ]
    }
];

// ========================================
// 5. LOAD AND SAVE PROGRESS
// ========================================

const storageKey = "med-school-tracker-2027";

let savedProgress = {};
let storageReadFailed = false;

try {
    const parsed = JSON.parse(
        localStorage.getItem(storageKey) || "{}"
    );

    if (
        parsed &&
        typeof parsed === "object" &&
        !Array.isArray(parsed)
    ) {
        savedProgress = parsed;
    }
} catch (error) {
    storageReadFailed = true;
}

// Keep the original task IDs so previously saved checkmarks remain.
const customTasks = {};
const storedCustomTasks = savedProgress.__customTasks;

for (const group of taskGroups) {
    const entries = storedCustomTasks && storedCustomTasks[group.id];
    const ids = new Set();

    customTasks[group.id] = Array.isArray(entries)
        ? entries.filter(task => {
            if (
                !task ||
                typeof task.id !== "string" ||
                typeof task.text !== "string" ||
                !task.id.startsWith("custom-" + group.id + "-") ||
                !task.text.trim() ||
                ids.has(task.id)
            ) {
                return false;
            }

            ids.add(task.id);
            return true;
        })
        : [];
}

savedProgress.__customTasks = customTasks;

const profile = savedProgress.__profile;

savedProgress.__profile =
    profile &&
    typeof profile === "object" &&
    !Array.isArray(profile)
        ? profile
        : {};

const allCheckboxes = [];

function setSaveStatus(message) {
    document.querySelectorAll(".save-status").forEach(status => {
        status.textContent = message;
    });
}

function saveProgress(manual = false) {
    try {
        localStorage.setItem(
            storageKey,
            JSON.stringify(savedProgress)
        );

        setSaveStatus(
            manual
                ? "Progress saved. Return using this browser and device to continue."
                : "Progress saved automatically in this browser."
        );

        return true;
    } catch (error) {
        setSaveStatus(
            "Your browser could not save progress. Allow site storage before leaving this page."
        );

        return false;
    }
}

function createCheckbox(id, text, decisionGroup = null) {
    const label = document.createElement("label");
    label.className = "task";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.id = id;
    checkbox.checked = savedProgress[id] === true;

    if (decisionGroup) {
        checkbox.dataset.decisionGroup = decisionGroup;
    }

    const description = document.createElement("span");
    description.textContent = text;

    checkbox.addEventListener("change", () => {
        savedProgress[id] = checkbox.checked;

        // Only one current admissions decision per school.
        if (decisionGroup && checkbox.checked) {
            allCheckboxes.forEach(other => {
                if (
                    other !== checkbox &&
                    other.dataset.decisionGroup === decisionGroup
                ) {
                    other.checked = false;
                    savedProgress[other.id] = false;
                }
            });
        }

        saveProgress();
        updateProgress();
    });

    label.append(checkbox, description);
    allCheckboxes.push(checkbox);

    return label;
}

// ========================================
// 6. CHECKLISTS, CUSTOM TASKS AND SCORES
// ========================================

const taskContainer = document.getElementById("task-groups");

taskGroups.forEach(group => {
    const card = document.createElement("article");
    card.className = "card";

    const heading = document.createElement("h2");
    heading.textContent = group.title;
    card.appendChild(heading);

    group.tasks.forEach((task, index) => {
        card.appendChild(
            createCheckbox(group.id + "-" + index, task)
        );
    });

    const otherHeading = document.createElement("h3");
    otherHeading.textContent = "Other";

    const otherList = document.createElement("div");
    otherList.id = "other-list-" + group.id;

    customTasks[group.id].forEach(task => {
        otherList.appendChild(
            createCheckbox(task.id, task.text)
        );
    });

    const form = document.createElement("form");
    const inputLabel = document.createElement("label");
    const input = document.createElement("input");

    input.id = "other-" + group.id;
    input.type = "text";
    input.maxLength = 300;
    input.required = true;
    input.placeholder = "Add another task";

    Object.assign(input.style, {
        width: "100%",
        padding: "10px",
        margin: "8px 0",
        fontSize: "1rem"
    });

    inputLabel.htmlFor = input.id;
    inputLabel.textContent =
        "Add your own task for " + group.title;

    const add = document.createElement("button");
    add.type = "submit";
    add.className = "primary";
    add.textContent = "Add task";

    form.append(inputLabel, input, add);

    form.addEventListener("submit", event => {
        event.preventDefault();

        const text = input.value.trim();

        if (!text) {
            input.setCustomValidity(
                "Enter a task before adding it."
            );
            input.reportValidity();
            return;
        }

        const task = {
            id: "custom-" + group.id + "-" + crypto.randomUUID(),
            text
        };

        customTasks[group.id].push(task);

        otherList.appendChild(
            createCheckbox(task.id, task.text)
        );

        input.value = "";
        saveProgress();
        updateProgress();
        input.focus();
    });

    input.addEventListener("input", () => {
        input.setCustomValidity("");
    });

    card.append(otherHeading, otherList, form);
    taskContainer.appendChild(card);
});

const profileInputs = [
    document.getElementById("my-gpa"),
    document.getElementById("my-mcat")
];

profileInputs.forEach(input => {
    const storedValue = savedProgress.__profile[input.id];

    input.value =
        typeof storedValue === "string" ? storedValue : "";

    if (!input.checkValidity()) {
        input.value = "";
    }

    input.addEventListener("input", () => {
        if (input.checkValidity()) {
            savedProgress.__profile[input.id] = input.value;
            saveProgress();
        } else {
            setSaveStatus(
                "Check your GPA and MCAT values before saving."
            );
        }
    });
});

document.querySelectorAll(".save-progress").forEach(button => {
    button.addEventListener("click", () => {
        const invalid = profileInputs.find(input => {
            return !input.checkValidity();
        });

        if (invalid) {
            window.location.hash = "checklist";
            showPage();

            invalid.focus();
            invalid.reportValidity();

            setSaveStatus(
                "Check your GPA and MCAT values before saving."
            );

            return;
        }

        profileInputs.forEach(input => {
            savedProgress.__profile[input.id] = input.value;
        });

        saveProgress(true);
    });
});

if (storageReadFailed) {
    setSaveStatus(
        "Saved progress could not be read. Check that site storage is allowed in your browser."
    );
}

// ========================================
// 7. MEDICAL SCHOOL DIRECTORY
// ========================================

const schools = [
    {
        id: "usc-columbia",
        name: "University of South Carolina School of Medicine Columbia",
        city: "Columbia",
        state: "SC",
        type: "MD",
        url: "https://sc.edu/study/colleges_schools/medicine/"
    },
    {
        id: "usc-greenville",
        name: "University of South Carolina School of Medicine Greenville",
        city: "Greenville",
        state: "SC",
        type: "MD",
        url: "https://sc.edu/study/colleges_schools/medicine_greenville/"
    },
    {
        id: "musc",
        name: "Medical University of South Carolina",
        city: "Charleston",
        state: "SC",
        type: "MD",
        url: "https://medicine.musc.edu/"
    },
    {
        id: "vcom-carolinas",
        name: "Edward Via College of Osteopathic Medicine",
        city: "Spartanburg",
        state: "SC",
        type: "DO",
        url: "https://www.vcom.edu/"
    },
    {
        id: "uf",
        name: "University of Florida College of Medicine",
        city: "Gainesville",
        state: "FL",
        type: "MD",
        url: "https://admissions.med.ufl.edu/"
    },
    {
        id: "fsu",
        name: "Florida State University College of Medicine",
        city: "Tallahassee",
        state: "FL",
        type: "MD",
        url: "https://med.fsu.edu/"
    },
    {
        id: "usf",
        name: "USF Morsani College of Medicine",
        city: "Tampa",
        state: "FL",
        type: "MD",
        url: "https://health.usf.edu/medicine/"
    },
    {
        id: "ucf",
        name: "University of Central Florida College of Medicine",
        city: "Orlando",
        state: "FL",
        type: "MD",
        url: "https://med.ucf.edu/"
    },
    {
        id: "fau",
        name: "Florida Atlantic University Schmidt College of Medicine",
        city: "Boca Raton",
        state: "FL",
        type: "MD",
        url: "https://www.fau.edu/medicine/"
    },
    {
        id: "fiu",
        name: "Florida International University Herbert Wertheim College of Medicine",
        city: "Miami",
        state: "FL",
        type: "MD",
        url: "https://medicine.fiu.edu/"
    },
    {
        id: "miami",
        name: "University of Miami Miller School of Medicine",
        city: "Miami",
        state: "FL",
        type: "MD",
        url: "https://med.miami.edu/"
    },
    {
        id: "nova-md",
        name: "Nova Southeastern University Dr. Kiran C. Patel College of Allopathic Medicine",
        city: "Davie",
        state: "FL",
        type: "MD",
        url: "https://md.nova.edu/"
    },
    {
        id: "mayo-florida",
        name: "Mayo Clinic Alix School of Medicine — Florida Track",
        city: "Jacksonville",
        state: "FL",
        type: "MD",
        url: "https://college.mayo.edu/academics/mayo-clinic-alix-school-of-medicine/"
    },
    {
        id: "nova-do",
        name: "Nova Southeastern University College of Osteopathic Medicine",
        city: "Davie / Clearwater",
        state: "FL",
        type: "DO",
        url: "https://osteopathic.nova.edu/"
    },
    {
        id: "lecom",
        name: "Lake Erie College of Osteopathic Medicine",
        city: "Bradenton",
        state: "FL",
        type: "DO",
        url: "https://lecom.edu/"
    },
    {
        id: "ocm",
        name: "Orlando College of Osteopathic Medicine",
        city: "Winter Garden",
        state: "FL",
        type: "DO",
        url: "https://ocom.org/"
    }
];

// Each profile contains:
// GPA, MCAT, cohort/metric explanation, official source URL.

const schoolProfiles = {
    "usc-columbia": [
        "3.80 (mean cumulative)",
        "509 (mean)",
        "Class of 2030",
        "https://sc.edu/study/colleges_schools/medicine/education/md_program/admission_and_application/index.php"
    ],
    "usc-greenville": [
        "3.75 (mean)",
        "509 (mean)",
        "2023 annual report",
        "https://sc.edu/study/colleges_schools/medicine_greenville/docs/2023_annual_report.pdf"
    ],
    "musc": [
        "3.86 (mean)",
        "511.4 (mean)",
        "Fall 2026 entering class",
        "https://medicine.musc.edu/about/facts"
    ],
    "vcom-carolinas": [
        "3.72 (mean cumulative undergraduate)",
        "501.7 (mean)",
        "AACOM profile; cohort not specified for scores",
        "https://www.aacom.org/detail-pages/com/edward-via-college-of-osteopathic-medicine-carolinas"
    ],
    "uf": [
        "3.85 (mean science)",
        "516 (mean)",
        "Admissions FAQ; cohort not specified",
        "https://admissions.med.ufl.edu/faq/"
    ],
    "fsu": [
        "3.50 (usual minimum)",
        "500 (usual minimum)",
        "Admissions requirements; exceptions apply. Class averages not provided on the reviewed page.",
        "https://med.fsu.edu/mdAdmissions/admissionRequirements"
    ],
    "usf": [
        "3.98 (median overall)",
        "521 (median)",
        "Class of 2030",
        "https://www.usf.edu/health/news/2026/morsani-college-of-medicine-celebrates-record-breaking-incoming-class-of-2030.aspx"
    ],
    "ucf": [
        "3.94 (mean overall)",
        "514 (mean)",
        "Admissions page: prior enrolled class; year not specified",
        "https://med.ucf.edu/admissions/application-requirements/"
    ],
    "fau": [
        "3.85 (mean)",
        "515 (mean)",
        "Entering MD class profile; cohort not specified in table",
        "https://www.fau.edu/medicine/departments/md/admissions/"
    ],
    "fiu": [
        "3.86 (mean overall)",
        "510 (mean)",
        "Accepted applicants; FAQ does not specify cohort",
        "https://medicine.fiu.edu/academics/doctor-of-medicine/faqs/"
    ],
    "miami": [
        "3.85 (mean cumulative)",
        "516 (mean)",
        "Class of 2029",
        "https://med.miami.edu/medical-education/admissions/class-profile"
    ],
    "nova-md": [
        "3.85 (median overall)",
        "512 (median)",
        "2026 class profile",
        "https://md.nova.edu/admissions/md/admissions-requirements.html"
    ],
    "mayo-florida": [
        "3.97 (median cumulative)",
        "521 (median)",
        "2026 profile, all training locations; not Florida-only",
        "https://college.mayo.edu/academics/mayo-clinic-alix-school-of-medicine/md-program/how-to-apply/class-profile/"
    ],
    "nova-do": [
        "3.71 (mean cumulative undergraduate)",
        "504.5 (mean)",
        "AACOM profile; campuses combined, score cohort not specified",
        "https://www.aacom.org/detail-pages/com/nova-southeastern-university-dr.-kiran-c.-patel-college-of-osteopathic-medicine"
    ],
    "lecom": [
        "3.71 (mean cumulative undergraduate)",
        "505.2 (mean)",
        "AACOM Bradenton profile; score cohort not specified",
        "https://www.aacom.org/detail-pages/com/lake-erie-college-of-osteopathic-medicine-bradenton"
    ],
    "ocm": [
        "3.55 (mean overall)",
        "503 (mean)",
        "Inaugural entering class (2024)",
        "https://ocom.org/news-and-events/central-floridas-newest-medical-school-opens-up-welcomes-1st-class-of-97-students"
    ]
};

// ========================================
// 8. GENERATE SCHOOL CARDS
// ========================================

const schoolContainer = document.getElementById("schools");

const applicationStages = [
    ["applied", "Applied"],
    ["secondaries", "Submit secondaries"],
    ["interview", "Interview"],
    ["thank-you", "Thank you letter"]
];

schools.forEach(school => {
    const card = document.createElement("article");
    card.className = "school";
    card.dataset.state = school.state;
    card.dataset.type = school.type;

    const category = document.createElement("span");
    category.className = "eyebrow";
    category.textContent = school.state + " • " + school.type;

    const heading = document.createElement("h3");
    heading.textContent = school.name;

    const location = document.createElement("small");
    location.textContent = school.city + ", " + school.state;

    const [gpa, mcat, cohort, sourceUrl] =
        schoolProfiles[school.id];

    const stats = document.createElement("p");
    stats.className = "school-stats";

    const gpaText = document.createElement("span");
    gpaText.textContent = "GPA: " + gpa;

    const mcatText = document.createElement("span");
    mcatText.textContent = "MCAT: " + mcat;

    stats.append(
        gpaText,
        document.createElement("br"),
        mcatText
    );

    const source = document.createElement("a");
    source.textContent = cohort + " — profile source";
    source.href = sourceUrl;
    source.target = "_blank";
    source.rel = "noopener noreferrer";

    const sourceNote = document.createElement("p");
    sourceNote.className = "muted";

    sourceNote.append(
        source,
        document.createElement("br"),
        "Checked December 3, 2026."
    );

    card.append(
        category,
        heading,
        location,
        stats,
        sourceNote
    );

    applicationStages.forEach(([stage, text]) => {
        card.appendChild(
            createCheckbox(
                "application-" + school.id + "-" + stage,
                text
            )
        );
    });

    const decisionHeading = document.createElement("h4");
    decisionHeading.textContent = "Admissions decision";

    const hint = document.createElement("small");
    hint.textContent =
        "Select your current decision; selecting another replaces it.";

    card.append(decisionHeading, hint);

    ["Acceptance", "Rejection", "Waitlist"].forEach(text => {
        card.appendChild(
            createCheckbox(
                "decision-" + school.id + "-" + text.toLowerCase(),
                text,
                school.id
            )
        );
    });

    const website = document.createElement("a");
    website.href = school.url;
    website.target = "_blank";
    website.rel = "noopener noreferrer";
    website.textContent = "Official school website";

    card.appendChild(website);
    schoolContainer.appendChild(card);
});

// ========================================
// 9. FILTER SCHOOLS
// ========================================

const schoolFilter = document.getElementById("school-filter");

schoolFilter.addEventListener("change", () => {
    document.querySelectorAll(".school").forEach(card => {
        card.hidden =
            schoolFilter.value !== "all" &&
            card.dataset.state + "-" + card.dataset.type !==
                schoolFilter.value;
    });
});

// ========================================
// 10. UPDATE PROGRESS
// ========================================

function updateProgress() {
    // The alternative decisions count as one milestone per school.
    const decisions = new Map();

    let total = 0;
    let completed = 0;

    allCheckboxes.forEach(checkbox => {
        const group = checkbox.dataset.decisionGroup;

        if (group) {
            decisions.set(
                group,
                Boolean(decisions.get(group)) || checkbox.checked
            );
        } else {
            total++;

            if (checkbox.checked) {
                completed++;
            }
        }
    });

    decisions.forEach(checked => {
        total++;

        if (checked) {
            completed++;
        }
    });

    const percentage = total
        ? Math.round(completed / total * 100)
        : 0;

    const text =
        completed + " of " + total +
        " tasks complete • " + percentage + "%";

    document.getElementById("home-progress").textContent = text;
    document.getElementById("check-progress").textContent = text;
    document.getElementById("home-bar").value = percentage;
    document.getElementById("check-bar").value = percentage;
}

updateProgress();

// ========================================
// 11. OFFICIAL RESOURCE LINKS
// ========================================

const resourceGroups = [
    {
        title: "Applications & Planning",
        links: [
            [
                "AMCAS Application",
                "https://students-residents.aamc.org/applying-medical-school-amcas/apply-medical-school-amcas-program"
            ],
            [
                "AAMC Application Timeline",
                "https://students-residents.aamc.org/applying-medical-school/timeline-application-and-admission-medical-school"
            ],
            [
                "AACOMAS / DO Applications",
                "https://www.aacom.org/become-a-doctor/apply-to-medical-school"
            ],
            [
                "AAMC Premedical Coursework",
                "https://students-residents.aamc.org/medical-school-admission-requirements/required-premedical-coursework-and-competencies"
            ]
        ]
    },
    {
        title: "MCAT & Admissions Tests",
        links: [
            [
                "MCAT Registration",
                "https://students-residents.aamc.org/register-mcat-exam/register-mcat-exam"
            ],
            [
                "MCAT Preparation",
                "https://students-residents.aamc.org/prepare-mcat-exam/prepare-mcat-exam"
            ],
            [
                "AAMC PREview",
                "https://students-residents.aamc.org/aamc-preview/aamc-preview-professional-readiness-exam"
            ],
            [
                "Casper Assessment",
                "https://acuityinsights.app/"
            ]
        ]
    },
    {
        title: "Medical School Research",
        links: [
            [
                "Medical School Admission Requirements (MSAR)",
                "https://students-residents.aamc.org/medical-school-admission-requirements/medical-school-admission-requirements"
            ],
            [
                "Free MSAR Reports",
                "https://students-residents.aamc.org/medical-school-admission-requirements/medical-school-admission-requirements-reports-applicants-and-advisors"
            ],
            [
                "AAMC GPA and MCAT Statistics",
                "https://www.aamc.org/data-reports/students-residents/data/facts-applicants-and-matriculants"
            ],
            [
                "Accredited MD Programs",
                "https://lcme.org/directory/accredited-programs/"
            ],
            [
                "DO Medical School Directory",
                "https://www.aacom.org/become-a-doctor/prepare-for-medical-school/us-colleges-of-osteopathic-medicine"
            ]
        ]
    },
    {
        title: "Financial Assistance",
        links: [
            [
                "AAMC Fee Assistance Program",
                "https://students-residents.aamc.org/fee-assistance-program/fee-assistance-program"
            ],
            [
                "Federal Student Aid",
                "https://studentaid.gov/"
            ],
            [
                "AAMC Financial Information",
                "https://students-residents.aamc.org/financial-aid"
            ],
            [
                "AACOM Application Information",
                "https://www.aacom.org/become-a-doctor/apply-to-medical-school"
            ]
        ]
    },
    {
        title: "Interviews & Admissions",
        links: [
            [
                "AAMC Interview Resources",
                "https://students-residents.aamc.org/getting-medical-school/interview-resources-medical-school-applicants"
            ],
            [
                "AAMC Acceptance Protocols",
                "https://students-residents.aamc.org/applying-medical-school-amcas/application-and-acceptance-protocols-applicants"
            ],
            [
                "Choose Your Medical School Tool",
                "https://students-residents.aamc.org/applying-medical-school-amcas/amcas-choose-your-medical-school-tool"
            ]
        ]
    }
];

// ========================================
// 12. GENERATE RESOURCE GUIDE
// ========================================

const resourceContainer = document.getElementById("resource-links");

resourceGroups.forEach(group => {
    const card = document.createElement("article");
    card.className = "card resource-card";

    const heading = document.createElement("h2");
    heading.textContent = group.title;
    card.appendChild(heading);

    group.links.forEach(resource => {
        const link = document.createElement("a");

        link.textContent = resource[0] + " ↗";
        link.href = resource[1];
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        card.appendChild(link);
    });

    resourceContainer.appendChild(card);
});