const form = document.getElementById("quoteForm");

const steps = document.querySelectorAll(".form-step");

const nextButton = document.getElementById("nextButton");
const backButton = document.getElementById("backButton");
const submitButton = document.getElementById("submitButton");
const editButton = document.getElementById("editButton");

const progressFill = document.getElementById("progressFill");
const progressPercent = document.getElementById("progressPercent");
const stepLabel = document.getElementById("stepLabel");

const eventType = document.getElementById("eventType");
const eventPhoto = document.getElementById("eventPhoto");
const photoCaption = document.getElementById("photoCaption");

let currentStep = 1;

const totalSteps = 3;


// ==========================================
// 2. EVENT-SPECIFIC LOCAL IMAGES
// ==========================================

const eventImages = {

    "Wedding": [
        "images/wedding.jpg",
        "Wedding inspiration"
    ],

    "Birthday": [
        "images/birthday.jpg",
        "Birthday inspiration"
    ],

    "Office event": [
        "images/corporate.jpg",
        "Office event inspiration"
    ],

    "Engagement": [
        "images/engagement.jpg",
        "Engagement inspiration"
    ],

    "Other": [
        "images/celebration.jpg",
        "Celebration inspiration"
    ]

};


// ==========================================
// 3. CHANGE PHOTO WHEN EVENT TYPE CHANGES
// ==========================================

eventType.addEventListener("change", function() {

    const selectedEvent = eventType.value;

    if (eventImages[selectedEvent]) {

        eventPhoto.src = eventImages[selectedEvent][0];

        eventPhoto.alt = eventImages[selectedEvent][1];

        photoCaption.textContent = eventImages[selectedEvent][1];

    }

});


// ==========================================
// 4. DISPLAY ONE STEP AT A TIME
// ==========================================

function showStep(stepNumber) {

    currentStep = stepNumber;

    steps.forEach(function(step) {

        const stepValue = Number(step.dataset.step);

        step.classList.toggle("hidden", stepValue !== stepNumber);

    });


    // Update progress bar

    const percentage = Math.round(
        (stepNumber / totalSteps) * 100
    );

    progressFill.style.width = percentage + "%";

    progressPercent.textContent = percentage + "%";


    // Update step heading

    const labels = {

        1: "Step 1 of 3 - Event",

        2: "Step 2 of 3 - Details",

        3: "Step 3 of 3 - Contact",

        4: "Review your enquiry"

    };

    stepLabel.textContent = labels[stepNumber];


    // Button visibility

    backButton.disabled = stepNumber === 1 || stepNumber === 4;

    nextButton.hidden = stepNumber === 4;

    submitButton.hidden = stepNumber !== 4;


    // Show final summary

    if (stepNumber === 4) {

        createSummary();

    }

    clearErrors();

}


// ==========================================
// 5. CLEAR VALIDATION MESSAGES
// ==========================================

function clearErrors() {

    document.getElementById("eventError").textContent = "";

    document.getElementById("detailsError").textContent = "";

    document.getElementById("contactError").textContent = "";

}


// ==========================================
// 6. VALIDATE CURRENT STEP
// ==========================================

function validateStep() {

    clearErrors();


    // STEP 1: EVENT VALIDATION

    if (currentStep === 1) {

        if (eventType.value === "") {

            document.getElementById("eventError").textContent =
                "Please select an event type.";

            eventType.focus();

            return false;

        }

    }


    // STEP 2: EVENT DETAILS VALIDATION

    if (currentStep === 2) {

        const city = document.getElementById("city").value.trim();

        const date = document.getElementById("eventDate").value;

        const guests = Number(
            document.getElementById("guests").value
        );


        // Check required fields

        if (!city || !date || !document.getElementById("guests").value) {

            document.getElementById("detailsError").textContent =
                "Please fill all required details.";

            return false;

        }


        // Minimum 10 guests

        if (!Number.isInteger(guests) || guests < 10) {

            document.getElementById("detailsError").textContent =
                "Minimum 10 guests are required.";

            document.getElementById("guests").focus();

            return false;

        }


        // Check event date

        const today = new Date();

        const localToday = new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().slice(0, 10);


        if (date < localToday) {

            document.getElementById("detailsError").textContent =
                "Please select today or a future date.";

            return false;

        }

    }


    // STEP 3: CONTACT VALIDATION

    if (currentStep === 3) {

        const name = document.getElementById("fullName").value.trim();

        const phone = document.getElementById("phone").value.trim();


        // Check required fields

        if (!name || !phone) {

            document.getElementById("contactError").textContent =
                "Please enter your name and phone number.";

            return false;

        }


        // Phone number validation

        const digits = phone.replace(/\D/g, "");


        if (digits.length !== 10) {

            document.getElementById("contactError").textContent =
                "Enter a valid 10-digit phone number.";

            return false;

        }

    }


    return true;

}


// ==========================================
// 7. NEXT BUTTON
// ==========================================

nextButton.addEventListener("click", function() {

    if (validateStep()) {

        showStep(currentStep + 1);

    }

});


// ==========================================
// 8. BACK BUTTON
// ==========================================

backButton.addEventListener("click", function() {

    if (currentStep > 1 && currentStep <= totalSteps) {

        showStep(currentStep - 1);

    }

});


// ==========================================
// 9. GET INPUT VALUES
// ==========================================

function getValue(id) {

    return document.getElementById(id).value.trim();

}


// ==========================================
// 10. CREATE FINAL SUMMARY
// ==========================================

function createSummary() {

    const selectedEvent = getValue("eventType");


    const eventName = selectedEvent === "Other"

        ? "Other: " + (getValue("otherEvent") || "Not specified")

        : selectedEvent;


    const rawDate = getValue("eventDate");


    const formattedDate = rawDate

        ? new Date(rawDate + "T00:00:00").toLocaleDateString("en-IN")

        : "";


    const details = [

        ["Event Type", eventName],

        ["City", getValue("city")],

        ["Event Date", formattedDate],

        ["Guests", getValue("guests")],

        ["Name", getValue("fullName")],

        ["Phone", getValue("phone")],

        ["Message", getValue("message") || "Not provided"]

    ];


    const summary = document.getElementById("summaryList");

    summary.replaceChildren();


    details.forEach(function(item) {

        const heading = document.createElement("dt");

        const answer = document.createElement("dd");


        heading.className = "font-semibold text-gray-500";

        answer.className = "break-words";


        heading.textContent = item[0];

        answer.textContent = item[1];


        summary.appendChild(heading);

        summary.appendChild(answer);

    });

}


// ==========================================
// 11. EDIT BUTTON
// ==========================================

editButton.addEventListener("click", function() {

    document.getElementById("successMessage").textContent = "";

    submitButton.disabled = false;

    submitButton.textContent = "Submit Enquiry";

    showStep(1);

});


// ==========================================
// 12. SUBMIT BUTTON
// ==========================================

form.addEventListener("submit", function(event) {

    event.preventDefault();


    // Validate all three steps again

    const previousStep = currentStep;


    for (let step = 1; step <= totalSteps; step++) {

        currentStep = step;

        if (!validateStep()) {

            showStep(step);

            return;

        }

    }


    currentStep = previousStep;


    // Create final summary

    createSummary();


    // Display success message

    document.getElementById("successMessage").textContent =
        "Your enquiry has been reviewed successfully!";


    submitButton.disabled = true;

    submitButton.textContent = "Reviewed";

});

showStep(1);
