function addRecommendationProcess() {

    var recommendationBox = document.getElementById("newRecInput");
    var textValue = recommendationBox.value;

    if (textValue == "") {
        alert("Please type a message before submitting.");
        return;
    }

    alert("Thank you for submitting a recommendation!");


    var targetList = document.getElementById("recommendations-list");
    var newEntry = document.createElement("li");
    newEntry.innerHTML = "\"" + textValue + "\" - Guest";
    targetList.appendChild(newEntry);

    recommendationBox.value = "";
}
