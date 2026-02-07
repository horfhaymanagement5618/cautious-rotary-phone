const form = document.getElementById("loveForm");
const error = document.getElementById("error");
const heartsContainer = document.querySelector(".hearts");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const loveName = document.getElementById("loveName").value.trim();
    const reason = document.getElementById("reason").value.trim();

    // 🛑 Validation — ab sirf text fields check
    if (name === "" || loveName === "" || reason === "") {
        error.style.display = "block";
        error.innerText = "Please fill the form first";
        return;
    }

    error.style.display = "none";

    // 💾 Save data to localStorage
    localStorage.setItem("name", name);
    localStorage.setItem("loveName", loveName);
    localStorage.setItem("reason", reason);

    // ❤️ Heart animation
    for (let i = 0; i < 12; i++) {
        createHeart();
    }

    // ⏳ Redirect after animation
    setTimeout(() => {
        window.location.href = "nextpage.html";
    }, 1800);
});

function createHeart() {
    const heart = document.createElement("span");
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "%";
    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 3000);
}
