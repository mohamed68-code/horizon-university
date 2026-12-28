/* =========================================================
   contact.js - loaded on contact.html only
   1. Form validation (point 9 of the evaluation sheet)
   2. Live character counter (event handling)
   3. Replacing the form with a confirmation (DOM update)
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("apply-form");
  if (!form) {
    return;
  }

  var successPanel = document.getElementById("form-success");
  var successName = document.getElementById("success-name");
  var resetButton = document.getElementById("reset-form");
  var messageBox = document.getElementById("message");
  var counter = document.getElementById("char-count");

  var emailPattern = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

  /* Show or clear the error text under one field */
  function setError(key, text) {
    var errorBox = document.getElementById("err-" + key);
    if (!errorBox) {
      return;
    }
    var field = errorBox.parentNode;
    errorBox.textContent = text || "";
    if (text) {
      field.classList.add("has-error");
    } else {
      field.classList.remove("has-error");
    }
  }

  function clearErrors() {
    ["fullname", "email", "password", "program", "level", "message"].forEach(function (key) {
      setError(key, "");
    });
  }

  /* Check every field and return the first invalid element */
  function validate() {
    clearErrors();
    var firstInvalid = null;

    var name = document.getElementById("fullname");
    if (name.value.trim().length < 3) {
      setError("fullname", "Please enter your full name (at least 3 characters).");
      firstInvalid = firstInvalid || name;
    }

    var email = document.getElementById("email");
    if (!emailPattern.test(email.value.trim())) {
      setError("email", "Please enter a valid email address, for example name@example.com.");
      firstInvalid = firstInvalid || email;
    }

    var password = document.getElementById("password");
    if (password.value.length < 8) {
      setError("password", "The password needs at least 8 characters.");
      firstInvalid = firstInvalid || password;
    }

    var program = document.getElementById("program");
    if (program.value === "") {
      setError("program", "Please choose a program.");
      firstInvalid = firstInvalid || program;
    }

    var level = form.querySelector('input[name="level"]:checked');
    if (!level) {
      setError("level", "Please choose a study level.");
      var firstRadio = form.querySelector('input[name="level"]');
      firstInvalid = firstInvalid || firstRadio;
    }

    if (messageBox.value.trim().length < 10) {
      setError("message", "Please write at least 10 characters so we can help.");
      firstInvalid = firstInvalid || messageBox;
    }

    return firstInvalid;
  }

  /* Live character counter */
  if (messageBox && counter) {
    counter.textContent = messageBox.value.length;
    messageBox.addEventListener("input", function () {
      counter.textContent = messageBox.value.length;
      if (messageBox.value.trim().length >= 10) {
        setError("message", "");
      }
    });
  }

  /* Clear an error as soon as the visitor fixes that field */
  form.addEventListener("input", function (event) {
    var field = event.target;
    if (field.id === "fullname" && field.value.trim().length >= 3) setError("fullname", "");
    if (field.id === "email" && emailPattern.test(field.value.trim())) setError("email", "");
    if (field.id === "password" && field.value.length >= 8) setError("password", "");
    if (field.id === "program" && field.value !== "") setError("program", "");
    if (field.name === "level") setError("level", "");
  });

  /* Submit: validate, then replace the form with a confirmation */
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var firstInvalid = validate();

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    var name = document.getElementById("fullname").value.trim();
    var program = document.getElementById("program");
    var programText = program.options[program.selectedIndex].text;
    var level = form.querySelector('input[name="level"]:checked').value;

    successName.textContent = name.split(" ")[0];
    var details = document.createElement("p");
    details.className = "success-details";
    details.textContent = "Program: " + programText + ". Study level: " + level + ".";

    var oldDetails = successPanel.querySelector(".success-details");
    if (oldDetails) {
      oldDetails.remove();
    }
    successPanel.insertBefore(details, successPanel.querySelector("p"));

    form.hidden = true;
    successPanel.hidden = false;
    successPanel.focus();
  });

  /* Start again */
  if (resetButton) {
    resetButton.addEventListener("click", function () {
      form.reset();
      clearErrors();
      if (counter) {
        counter.textContent = "0";
      }
      successPanel.hidden = true;
      form.hidden = false;
      document.getElementById("fullname").focus();
    });
  }
});
