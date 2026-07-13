 // Heart icon toggle for product cards
document.addEventListener("DOMContentLoaded", function () {
    const hearts = document.querySelectorAll(".product-overlay .fa-heart");

    hearts.forEach(function (heart) {
        heart.addEventListener("click", function () {
            heart.classList.toggle("fa-regular");
            heart.classList.toggle("fa-solid");
            heart.classList.toggle("liked");
        });
    });
});