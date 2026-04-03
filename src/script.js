const formsInput = document.querySelector("form");
const firstName = document.querySelector("#firstName");
const firstNameLabel = document.querySelector(".firstNameLabel");
const lastName = document.querySelector("#lastName");
const lastNameLabel = document.querySelector(".lastNameLabel");

const userEmail = document.querySelector("#email");
const emailLabel = document.querySelector(".emailLabel");

const selectedQuery = document.querySelector('input[name="queryType"]:checked');
const userMessage = document.querySelector("#message");
const messageLabel = document.querySelector(".messageLabel");
const userConsent = document.querySelector("#consent");

const submitBtn = document.querySelector("#submitBtn");
const toast = document.getElementById("toast");
// console.log(formsInput);

formsInput.addEventListener("submit", function (e) {
  e.preventDefault();

  // console.log(`works I guess`);

  const validFirstName = firstName.value.trim();
  const validLastName = lastName.value.trim();
  const validUserEmail = userEmail.value.trim();
  const validUserMessage = userMessage.value.trim();

  // console.log(validUserMessage)

  let isValid = true;

  if (validFirstName == "") {
    console.log(`First name is required`);
    // console.log(firstNameLabel)
    firstNameLabel.style.color = "var(--Red)";
    isValid = false;
  } else {
    firstNameLabel.style.color = "";
  }
  if (validLastName == "") {
    console.log(`last name is required`);
    lastNameLabel.style.color = "var(--Red)";
    isValid = false;
  } else {
    lastNameLabel.style.color = "";
  }
  if (validUserEmail == "") {
    console.log(`enter valid useremail`);
    emailLabel.style.color = "var(--Red)";
    isValid = false;
  } else {
    emailLabel.style.color = "";
  }
  if (validUserMessage == "") {
    console.log(`message is required`);
    messageLabel.style.color = "var(--Red)";
    isValid = false;
  } else {
    messageLabel.style.color = "";
  }
  if (!userConsent.checked) {
    console.log("Consent is required");
    isValid = false;
  }

  if (isValid) {
    console.log(`submit confirm`);
    showToast();

    firstName.value = "";
    lastName.value = "";
    userEmail.value = "";
    userMessage.value = "";
  }
});

function showToast() {
  toast.classList.remove("hidden");

  setTimeout(() => {
    toast.classList.add("show");
  }, 10);
  
  setTimeout(() => {
    toast.classList.remove("show");

    setTimeout(() => {
      toast.classList.add("hidden");
    }, 400);
  }, 3000);
}
