let noCount = 0;

const noButton = document.querySelector(".no");
const yesButton = document.querySelector(".yes");
const questionText = document.getElementById("question")
const buttonsDiv= document.getElementById("buttons")
const popupDiv = document.getElementById("popup");

noButton.addEventListener("click", function() {
    noCount++;

    popupDiv.style.display = "none";
    setTimeout(() => {
        popupDiv.style.display = "block";
    }, 100)

    if (noCount >= 3) {
        noButton.remove();
    }

});


yesButton.addEventListener("click", function() {
    popupDiv.innerHTML = `
        <div class="content final">
            <p>Error resolved</p>
            <p>You are a programmer !!!</p>
            <p>Congrats</p>
        </div>
    `;
});