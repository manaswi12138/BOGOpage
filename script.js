const boxes = document.querySelectorAll(".option-box");
const radios = document.querySelectorAll('input[name="unit"]');
const totalDisplay = document.getElementById("total-price");

radios.forEach((radio) => {
    radio.addEventListener("change", () => {

        boxes.forEach(box => box.classList.remove("active"));

        const selected = radio.closest(".option-box");
        selected.classList.add("active");

        totalDisplay.textContent = `$${radio.dataset.price}.00 USD`;
    });
});
