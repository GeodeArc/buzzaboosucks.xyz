let randInt = Math.floor(Math.random() * 6);

document.addEventListener("DOMContentLoaded", () => {
    let pasta = document.getElementById("pasta");

    pasta.src = `/pasta/image${randInt}.png`;
});