function handleLogin(event) {
    event.preventDefault(); 

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (email === "admin@example.com" && password === "123456") {
        alert("Login sukses!");
        window.location.href = "dashboard.html";
    } else {
        alert("Email atau password salah!");
    }
}
