// Country flag for WhatsApp input
   const input = document.querySelector("#whatsapp")
   const iti = window.intlTelInput(input, {
    initialCountry: "auto",
    geoIpLookup: (callback) => {
        fetch("https://ipapi.co/json")
        .then((res) => res.json())
        .then((data) => callback(data.country_code))
        .catch(() => callback("us"));    
    },
    utilsScript: "https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/utils.js"
});

// Password Match Validation
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const matchMsg = document.getElementById("matchMsg");

confirmPassword.addEventListener("input", () => {
    if (password.value === confirmPassword.value){
        matchMsg.textContent = "Passwords match";
        matchMsg.className = "text-green-600 text-sm";
    }else {
        matchMsg.textContent = "Passwords do not match";
        matchMsg.className = "text-red-600 text-sm";
    }
});

// Send data to backend

document.getElementById("registerForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    if(password.value !== confirmPassword.value){
        alert("Password do not match");
        return;
    }

    const data = {
        name: document.getElementById("name").value,
        whatsapp: iti.getNumber(),
        password: password.value,
    };

    const res = await fetch("http://localhost:5000/api/students/register",{
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data), 
    })

    const result = await res.json();
    alert(result.message);
});