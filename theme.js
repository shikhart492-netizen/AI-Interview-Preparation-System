// ================================
// AI INTERVIEW PREP
// THEME SYSTEM
// ================================

function applyTheme() {

    const savedTheme =
        localStorage.getItem("theme");

    if (savedTheme === "dark") {

        document.body.classList.add("dark");

    } else {

        document.body.classList.remove("dark");

    }

    updateThemeButtons();
}


function toggleTheme() {

    document.body.classList.toggle("dark");

    const isDark =
        document.body.classList.contains("dark");

    localStorage.setItem(
        "theme",
        isDark ? "dark" : "light"
    );

    updateThemeButtons();
}


function updateThemeButtons() {

    const isDark =
        document.body.classList.contains("dark");

    const buttons =
        document.querySelectorAll(
            "[data-theme-toggle]"
        );

    buttons.forEach(button => {

        if (button.classList.contains("theme-btn")) {

            button.textContent =
                isDark ? "☀️" : "🌙";

        }

    });

}


document.addEventListener(
    "DOMContentLoaded",
    function () {

        applyTheme();

        const buttons =
            document.querySelectorAll(
                "[data-theme-toggle]"
            );

        buttons.forEach(button => {

            button.addEventListener(
                "click",
                toggleTheme
            );

        });

    }
);


// Other pages that use onclick="toggleTheme()"
// can also access this function.
window.toggleTheme = toggleTheme;