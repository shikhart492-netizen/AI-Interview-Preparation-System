// =================================
// AI INTERVIEW PREP
// AUTHENTICATION SYSTEM
// =================================


// REGISTER
function registerUser(event) {

    event.preventDefault();

    const name =
        document.getElementById("name").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const password =
        document.getElementById("password").value;

    const confirmPassword =
        document.getElementById("confirmPassword").value;


    if (!name || !email || !password) {

        alert("Please fill all fields.");

        return;
    }


    if (password !== confirmPassword) {

        alert("Passwords do not match.");

        return;
    }


    const user = {

        name: name,
        email: email,
        password: password

    };


    localStorage.setItem(
        "registeredUser",
        JSON.stringify(user)
    );


    alert(
        "Registration successful! Please login."
    );


    window.location.href =
        "login.html";

}



// LOGIN
function loginUser(event) {

    event.preventDefault();


    const email =
        document.getElementById("email").value.trim();

    const password =
        document.getElementById("password").value;


    const user =
        JSON.parse(
            localStorage.getItem("registeredUser")
        );


    if (!user) {

        alert(
            "No registered account found. Please register first."
        );

        return;
    }


    if (
        email === user.email &&
        password === user.password
    ) {

        localStorage.setItem(
            "loggedIn",
            "true"
        );


        localStorage.setItem(
            "currentUser",
            user.name
        );


        alert(
            "Login successful!"
        );


        window.location.href =
            "dashboard.html";

    } else {

        alert(
            "Invalid email or password."
        );

    }

}



// LOGOUT
function logoutUser() {

    localStorage.removeItem(
        "loggedIn"
    );

    localStorage.removeItem(
        "currentUser"
    );


    window.location.href =
        "login.html";
}



// PROTECT PAGE
function protectPage() {

    const loggedIn =
        localStorage.getItem("loggedIn");

    if (loggedIn !== "true") {

        window.location.href =
            "login.html";

    }

}



// DISPLAY USER NAME
function displayUserName() {

    const name =
        localStorage.getItem("currentUser");


    const elements =
        document.querySelectorAll(
            "[data-user-name]"
        );


    elements.forEach(element => {

        element.textContent =
            name || "User";

    });

}



// PASSWORD SHOW/HIDE
function setupPasswordToggle() {

    const buttons =
        document.querySelectorAll(
            ".password-toggle"
        );


    buttons.forEach(button => {

        button.addEventListener(
            "click",
            function () {

                const targetId =
                    this.getAttribute(
                        "data-target"
                    );


                const input =
                    document.getElementById(
                        targetId
                    );


                if (
                    input.type === "password"
                ) {

                    input.type = "text";

                    this.textContent = "🙈";

                } else {

                    input.type = "password";

                    this.textContent = "👁️";

                }

            }
        );

    });

}



// PAGE LOAD
document.addEventListener(
    "DOMContentLoaded",
    function () {

        displayUserName();

        setupPasswordToggle();

    }
);