const app = document.getElementById("app");

const routes = {
  "/": () => renderLogin(),
  "/login": () => renderLogin(),
  "/signup": () => renderSignup(),
};

function renderLayout(content) {
  return `
    <main class="auth-page">
      <section class="auth-card">
        <div class="brand">
          <div class="brand-mark">α</div>
          <div class="brand-name">Alpha Marketplace</div>
        </div>
        ${content}
      </section>
    </main>
  `;
}

function inputField({ label, type = "text", placeholder = "", name, id, extraClass = "" }) {
  return `
    <div class="input-group">
      ${label ? `<label class="input-label" for="${id}">${label}</label>` : ""}
      <input
        class="input-field ${extraClass}"
        type="${type}"
        id="${id}"
        name="${name}"
        placeholder="${placeholder}"
      />
    </div>
  `;
}

function button({ label, type = "button", className = "primary-button" }) {
  return `<button type="${type}" class="${className}">${label}</button>`;
}

function toggleButton({ label, active }) {
  return `
    <button class="toggle-button ${active ? "active" : ""}" type="button">
      ${label}
    </button>
  `;
}

function renderSignup() {
  const content = `
    <div>
      <h1 class="auth-title">Sign Up</h1>
      <p class="auth-subtitle">First time on our platform? Sign up it’s quick and easy.</p>
    </div>
    <div class="toggle-group" data-toggle-group>
      ${toggleButton({ label: "User", active: true })}
      ${toggleButton({ label: "Vendor", active: false })}
    </div>
    <form class="form" data-auth-form>
      ${inputField({ label: "Name", id: "signup-name", name: "name", placeholder: "Name" })}
      ${inputField({ label: "Email", id: "signup-email", name: "email", placeholder: "Email", type: "email" })}
      ${inputField({ label: "Password", id: "signup-password", name: "password", placeholder: "Password", type: "password" })}
      ${inputField({ label: "Confirm Password", id: "signup-confirm", name: "confirm", placeholder: "Confirm password", type: "password" })}
      <label class="checkbox-row">
        <input type="checkbox" />
        I accept Terms and Condition
      </label>
      ${button({ label: "Sign Up", type: "submit" })}
    </form>
    <div class="form-footer">
      <span>I already have an account <a class="inline-link" href="/login" data-link>Log In</a></span>
    </div>
  `;

  app.innerHTML = renderLayout(content);
  bindAuthInteractions();
}

function renderLogin() {
  const content = `
    <div>
      <h1 class="auth-title">Log In</h1>
    </div>
    <form class="form" data-auth-form>
      ${inputField({ label: "Email", id: "login-email", name: "email", placeholder: "enter your email", type: "email" })}
      <div class="input-group">
        <label class="input-label" for="login-password">Password</label>
        <div class="password-wrapper">
          <input class="input-field" type="password" id="login-password" name="password" placeholder="Password" />
          <button class="password-toggle" type="button" aria-label="Toggle password visibility">
            <span>👁️</span>
            Show
          </button>
        </div>
      </div>
      <a class="helper-link" href="#" aria-disabled="true">Forgot password?</a>
      ${button({ label: "Submit", type: "submit" })}
    </form>
    <div class="form-footer">
      <span>New here? <a class="inline-link" href="/signup" data-link>Sign Up</a></span>
    </div>
  `;

  app.innerHTML = renderLayout(content);
  bindAuthInteractions();
}

function bindAuthInteractions() {
  const form = document.querySelector("[data-auth-form]");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      // TODO: Hook into backend authentication service when available.
    });
  }

  const toggleGroup = document.querySelector("[data-toggle-group]");
  if (toggleGroup) {
    toggleGroup.addEventListener("click", (event) => {
      const buttonElement = event.target.closest(".toggle-button");
      if (!buttonElement) return;
      toggleGroup.querySelectorAll(".toggle-button").forEach((btn) => btn.classList.remove("active"));
      buttonElement.classList.add("active");
    });
  }

  const passwordToggle = document.querySelector(".password-toggle");
  if (passwordToggle) {
    passwordToggle.addEventListener("click", () => {
      const passwordInput = document.getElementById("login-password");
      if (!passwordInput) return;
      const isPassword = passwordInput.type === "password";
      passwordInput.type = isPassword ? "text" : "password";
      passwordToggle.innerHTML = `<span>👁️</span> ${isPassword ? "Hide" : "Show"}`;
    });
  }
}

function navigateTo(url) {
  window.history.pushState({}, "", url);
  router();
}

function router() {
  const path = window.location.pathname;
  const route = routes[path] || routes["/login"];
  route();
}

window.addEventListener("popstate", router);

document.addEventListener("click", (event) => {
  const target = event.target.closest("[data-link]");
  if (target) {
    event.preventDefault();
    navigateTo(target.getAttribute("href"));
  }
});

router();
