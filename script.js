const noteButton = document.getElementById("noteButton");
const hiddenNote = document.getElementById("hiddenNote");

noteButton.addEventListener("click", function () {

    if (hiddenNote.hidden) {
        hiddenNote.hidden = false;
        noteButton.textContent = "close this little note";
    } else {
        hiddenNote.hidden = true;
        noteButton.textContent = "open this little note";
    }

});