// These practice messages use the pet and its actions as examples.
function logPetMessages() {
    console.info("PET INFO: Nori is ready for a checkup.");
    console.log("PET STATS: Current weight is " + pet_info.weight + " lb.");
    console.warn("PET WARNING: Too many treats increase Nori's weight.");
    console.error("PET ERROR: Practice message - the food bowl is empty.");

    console.table([
        {action: "Treat", weightChange: 1, happinessChange: 5},
        {action: "Play", weightChange: -1, happinessChange: 4},
        {action: "Exercise", weightChange: -2, happinessChange: -3}
    ]);

    console.group("PET GROUP: Current stats");
    console.log("Name:", pet_info.name);
    console.log("Weight:", pet_info.weight);
    console.log("Happiness:", pet_info.happiness);
    console.groupEnd();

    console.log("%cPET CUSTOM: Nori's checkup", "color: darkgreen; background: #e2eadc; padding: 4px; font-weight: bold;");
}

// This file is deliberately missing, so the server returns a real 404.
function causeMissingFile() {
    fetch("assets/missing-pet-food.json");
}

// This throws a real, uncaught TypeError instead of printing a fake error.
function causeTypeError() {
    var missingPet = null;
    missingPet.name = "Nori";
}

// A deliberately slow click handler for Chrome's performance diagnostics.
// Enable the Verbose level in the Console before clicking this button.
function causeSlowHandler() {
    var startTime = performance.now();
    while (performance.now() - startTime < 1000) {
        // Wait here to demonstrate why blocking the main thread is a problem.
    }
}

document.getElementById("log-messages").addEventListener("click", logPetMessages);
document.getElementById("cause-404").addEventListener("click", causeMissingFile);
document.getElementById("cause-type-error").addEventListener("click", causeTypeError);
document.getElementById("cause-violation").addEventListener("click", causeSlowHandler);

// Reset only the weight so the same calculation can be tested again.
document.getElementById("reset-weight").addEventListener("click", function () {
    pet_info.weight = 12;
    checkAndUpdatePetInfoInHtml();
    document.getElementById("weight-result").textContent = "Weight reset to 12 lb.";
});
