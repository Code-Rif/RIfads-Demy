const lessonId = "lesson-bcs-bangla";
const button = document.getElementById("btn-bcs-bangla");

button.addEventListener("click", function () {
    localStorage.setItem(lessonId, "completed");
    updateStatus();
});

function updateStatus() {
    const status = document.getElementById("status-" + lessonId);
    if (localStorage.getItem(lessonId) === "completed") {
        status.innerHTML = " ✅ Completed";
        status.style.color = "green";
    }
}

// Load saved progress on page load
updateStatus();
