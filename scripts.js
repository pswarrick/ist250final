function formSubmit() {
    let sendButton = document.getElementById("submit")

    if (yearlyTuition > yearlyRent) {
        console.log("Living outside is cheaper.");
    }
    else {
        console.log("Living inside is cheaper.");
    }
}