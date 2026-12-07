// Fixed version: input.value is a string, so convert it before adding.
function addWeight() {
    var currentWeight = pet_info.weight;
    var amount = document.getElementById("weight-amount").value;
    var newWeight = currentWeight + Number(amount);
    pet_info.weight = newWeight;
    checkAndUpdatePetInfoInHtml();
    document.getElementById("weight-result").textContent =
        currentWeight + " + " + amount + " = " + newWeight + " lb";
    console.log("WEIGHT: New weight is " + newWeight + " lb.");
}

document.getElementById("add-weight").addEventListener("click", addWeight);
