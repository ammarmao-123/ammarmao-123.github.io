// Contact form: builds a pre-filled email and opens the visitor's mail app.
// No data is sent anywhere by this page.
(function () {
  var form = document.getElementById("contact-form");
  if (!form) return;

  var to = form.getAttribute("data-to");
  var status = document.getElementById("form-status");
  var fields = {
    name: form.elements.name,
    email: form.elements.email,
    subject: form.elements.subject,
    message: form.elements.message
  };

  // Allow links like /contact/?subject=Re:%20My%20post to pre-fill the subject.
  try {
    var preset = new URLSearchParams(window.location.search).get("subject");
    if (preset && !fields.subject.value) fields.subject.value = preset.slice(0, 150);
  } catch (e) { /* older browsers: ignore */ }

  function setError(input, msg) {
    var err = document.getElementById(input.id + "-error");
    if (msg) { input.setAttribute("aria-invalid", "true"); } else { input.removeAttribute("aria-invalid"); }
    if (err) err.textContent = msg || "";
    return !msg;
  }

  function validate() {
    var ok = true;
    ok = setError(fields.name, fields.name.value.trim() ? "" : "Please add your name.") && ok;
    var email = fields.email.value.trim();
    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    ok = setError(fields.email, emailOk ? "" : "Please add a valid email so I can reply.") && ok;
    ok = setError(fields.message, fields.message.value.trim().length >= 10 ? "" : "Please write a short message (at least 10 characters).") && ok;
    return ok;
  }

  function buildMailto() {
    var name = fields.name.value.trim();
    var email = fields.email.value.trim();
    var subject = fields.subject.value.trim() || ("Hello from " + name);
    var body = fields.message.value.trim() + "\n\n— " + name + "\n" + email;
    return "mailto:" + to +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);
  }

  Object.keys(fields).forEach(function (k) {
    fields[k].addEventListener("input", function () {
      if (fields[k].getAttribute("aria-invalid")) validate();
    });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!validate()) {
      status.textContent = "";
      var first = form.querySelector('[aria-invalid="true"]');
      if (first) first.focus();
      return;
    }
    var href = buildMailto();
    form.setAttribute("data-mailto", href);
    window.location.href = href;
    status.textContent = "Your email app should open with the message ready to send. If nothing happened, copy the address below and email me directly.";
  });

  // Copy-address button
  var copy = document.getElementById("copy-email");
  if (copy) {
    copy.addEventListener("click", function () {
      var done = function () { copy.textContent = "Copied!"; setTimeout(function () { copy.textContent = "Copy address"; }, 1800); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(to).then(done, function () { copy.textContent = to; });
      } else {
        copy.textContent = to;
      }
    });
  }
})();
