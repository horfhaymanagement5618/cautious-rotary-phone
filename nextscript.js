// LocalStorage se data le lo
const name = localStorage.getItem("name");
const loveName = localStorage.getItem("loveName");
const reason = localStorage.getItem("reason");

// Message show karo
document.getElementById("loveMessage").innerText =
    `Dear ${name}, ${loveName} loves you because: "${reason}" ❤️`;
