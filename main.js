// =================================
// AI INTERVIEW PREP
// MAIN JAVASCRIPT
// =================================


// CURRENT YEAR
document.addEventListener(
    "DOMContentLoaded",
    function () {

        const year =
            document.querySelectorAll(
                "[data-year]"
            );

        year.forEach(element => {

            element.textContent =
                new Date().getFullYear();

        });

    }
);



// MOBILE MENU
function toggleSidebar() {

    const sidebar =
        document.getElementById("sidebar");

    if (!sidebar) return;

    sidebar.classList.toggle("active");

}



// CLOSE SIDEBAR WHEN LINK CLICKED
document.addEventListener(
    "DOMContentLoaded",
    function () {

        const links =
            document.querySelectorAll(
                ".sidebar a"
            );

        links.forEach(link => {

            link.addEventListener(
                "click",
                function () {

                    const sidebar =
                        document.getElementById(
                            "sidebar"
                        );

                    if (sidebar) {

                        sidebar.classList.remove(
                            "active"
                        );

                    }

                }
            );

        });

    }
);



// GET CURRENT USER
function getCurrentUser() {

    return localStorage.getItem(
        "currentUser"
    ) || "User";

}



// SAVE INTERVIEW
function saveInterview(
    role,
    score,
    answers
) {

    let history =
        JSON.parse(
            localStorage.getItem(
                "interviewHistory"
            )
        ) || [];


    const interview = {

        role: role,

        score: score,

        answers: answers,

        date:
            new Date().toLocaleString()

    };


    history.unshift(
        interview
    );


    localStorage.setItem(
        "interviewHistory",
        JSON.stringify(history)
    );

}



// GET INTERVIEW HISTORY
function getInterviewHistory() {

    return JSON.parse(
        localStorage.getItem(
            "interviewHistory"
        )
    ) || [];

}



// NUMBER FORMATTER
function formatPercent(number) {

    return Math.round(number) + "%";

}