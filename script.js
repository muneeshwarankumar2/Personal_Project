const passwordInput = document.querySelector("#password");
const passwordToggle = document.querySelector(".password-toggle");
const loginForm = document.querySelector("#login-form");
const formMessage = document.querySelector("#form-message");

if (passwordInput instanceof HTMLInputElement
    && passwordToggle instanceof HTMLButtonElement
    && loginForm instanceof HTMLFormElement
    && formMessage instanceof HTMLElement) {
    passwordToggle.addEventListener("click", () => {
        const isPasswordHidden = passwordInput.type === "password";
        passwordInput.type = isPasswordHidden ? "text" : "password";
        passwordToggle.textContent = isPasswordHidden ? "Hide" : "Show";
        passwordToggle.setAttribute("aria-label", isPasswordHidden ? "Hide password" : "Show password");
        passwordToggle.setAttribute("aria-pressed", String(isPasswordHidden));
    });

    loginForm.addEventListener("submit", (event) => {
        event.preventDefault();
        formMessage.textContent = "Your details look good. Connect your hotel's sign-in service to continue.";
    });
}
