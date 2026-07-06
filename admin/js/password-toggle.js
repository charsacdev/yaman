/* Adds a show/hide eye toggle to every password input on the page */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll('input[type="password"]').forEach((input) => {
    const wrapper = document.createElement("div");
    wrapper.className = "password-field";
    input.parentNode.insertBefore(wrapper, input);
    wrapper.appendChild(input);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "password-toggle-btn";
    btn.textContent = "\u{1F441}️";
    btn.setAttribute("aria-label", "Show password");
    wrapper.appendChild(btn);

    btn.addEventListener("click", () => {
      const showing = input.type === "text";
      input.type = showing ? "password" : "text";
      btn.textContent = showing ? "\u{1F441}️" : "\u{1F648}";
      btn.setAttribute("aria-label", showing ? "Show password" : "Hide password");
    });
  });
});
