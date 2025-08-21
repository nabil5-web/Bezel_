document.addEventListener("DOMContentLoaded", function () {
    const words = ["websites", "apps", "software", "solutions"];
    let currentWordIndex = 0;
    const wordElement = document.querySelector(".changing-word");

    function changeWord() {
        wordElement.classList.remove("fade-in");
        wordElement.classList.add("fade-out");

        setTimeout(() => {
            currentWordIndex = (currentWordIndex + 1) % words.length; 
            wordElement.textContent = words[currentWordIndex];

            wordElement.classList.remove("fade-out");
            wordElement.classList.add("fade-in");
        }, 500); 
    }

    setInterval(changeWord, 2000);

    wordElement.classList.add("fade-in");
});
import { Input, Ripple, initMDB } from "mdb-ui-kit";

initMDB({ Input, Ripple });