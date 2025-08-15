// this code for live date & time
setInterval(() => {
    document.getElementById("clock").textContent =
        new Date().toLocaleString();
}, 1000);