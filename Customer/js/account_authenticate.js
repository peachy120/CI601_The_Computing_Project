fetch("../Customer/php/account_sessionStatus.php", {
    credentials: "include"
})

    .then(response => response.json())
    .then(data => {
        const account = document.querySelector(".menu_option.hide_in_mobile.account");

        const loginLogoutButton = document.querySelector(".login_logout_button");

        const hideWhenLogin = document.querySelector(".hide_when_login");

        if (data.logged_in) {
            account.classList.add("display_loggedIn");

            loginLogoutButton.textContent = "Log out";
            loginLogoutButton.onclick = () => window.location.href = "../Customer/php/account_logout.php";

            hideWhenLogin.classList.remove("display");

        } else {
            account.classList.remove("display_loggedIn");

            loginLogoutButton.textContent = "Login";
            loginLogoutButton.onclick = () => window.location.href = "../Customer/account_login.html";

            hideWhenLogin.classList.add("display");

        }
    })