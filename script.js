let lengthEl = document.getElementById("lengthofpassword");
let uppercaseEl = document.getElementById("uppercase");
let numbersEl = document.getElementById("numbers");
let specialsEl = document.getElementById("special");
let submitButton = document.getElementById("submit");
let bod = document.body;

lengthEl.value = 8;
submitButton.addEventListener("click", generatePassword);

let cardSnippet;

function generatePassword() {
  let allowUppercase = uppercaseEl.checked;
  let allowNumbers = numbersEl.checked;
  let allowSpecials = specialsEl.checked;
  console.log(allowNumbers, allowSpecials, allowUppercase);

  let password = "";
  let potentialChars = "abcdefghijklmnopqrstuvwxyz";
  if (allowUppercase) potentialChars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if (allowNumbers) potentialChars += "1234567890";
  if (allowSpecials) potentialChars += "!@#$%^&*()_+-=[]{}|;:'\",.<>?/`~";

  for (let i = 0; i < Number(lengthEl.value); i++) {
    password +=
      potentialChars[Math.floor(Math.random() * potentialChars.length)];
  }
  cardSnippet = `
            <div class="card">
                <h1>Your Password</h1>
                <h3>${password}</h3>
            </div>
        `;
  if (bod.children.length > 1) {
    bod.lastElementChild.remove();
  }
  bod.insertAdjacentHTML("beforeend", cardSnippet);
  bod.lastElementChild.style.display = "block";
}
