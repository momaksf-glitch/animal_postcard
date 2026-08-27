const page = document.querySelector("#page");
const swipeArea = document.querySelector("#swipeArea");
const backButton = document.querySelector("#backButton");

let startY = 0;
let isDragging = false;

const minimumSwipe = 60;


function openPostcard() {
    page.classList.add("open");
}


function closePostcard() {
    page.classList.remove("open");
}


/* Mouse */

swipeArea.addEventListener("mousedown", function(event) {
    startY = event.clientY;
    isDragging = true;
});

swipeArea.addEventListener("mousemove", function(event) {

    if (!isDragging) {
        return;
    }

    const distance = event.clientY - startY;

    if (distance < -minimumSwipe) {
        openPostcard();
        isDragging = false;
    }
});

swipeArea.addEventListener("mouseup", function() {
    isDragging = false;
});

swipeArea.addEventListener("mouseleave", function() {
    isDragging = false;
});


/* Phone */

swipeArea.addEventListener("touchstart", function(event) {

    startY = event.touches[0].clientY;
    isDragging = true;

}, { passive: true });


swipeArea.addEventListener("touchmove", function(event) {

    if (!isDragging) {
        return;
    }

    const currentY = event.touches[0].clientY;
    const distance = currentY - startY;

    if (distance < -minimumSwipe) {
        openPostcard();
        isDragging = false;
    }

}, { passive: true });


swipeArea.addEventListener("touchend", function() {

    isDragging = false;
    startY = 0;

});


/* Back button */

backButton.addEventListener("click", function() {
    closePostcard();
});
