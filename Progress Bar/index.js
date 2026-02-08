const nextbtn = document.getElementById("next");

const prevbtn = document.getElementById("previous");
const progressBar = document.querySelector(".progress-bar-front");
const steps = document.querySelectorAll(".step");

let currentStep = 1;

nextbtn.addEventListener("click", () => {
  currentStep++;
  updateUI();
});

prevbtn.addEventListener("click", () => {
  currentStep--;
  updateUI();
});
function updateUI() {
  if (currentStep < 1) currentStep = 1;
  if (currentStep > steps.length) currentStep = steps.length;
  updateSteps();
  updateButtons();
  updateProgressBar();
}

function updateSteps() {
  steps.forEach((step, idx) => {
    if (idx < currentStep) {
      step.classList.add("checked");
      step.innerHTML = `
      <i class="fas fa-check"></i>
      <small>${
        idx === 0
          ? "Start"
          : idx === steps.length - 1
          ? "Final"
          : "Step " + idx
      }</small>
      `;
    } else {
        step.classList.remove("checked");
        step.innerHTML = `
      <i class="fas fa-times"></i>
      `;
    }
  });
}
function updateProgressBar(){
    const percent=((currentStep-1)/(steps.length-1)*100);
    progressBar.style.width=percent+"%";
}
function updateButtons(){
    prevbtn.disabled=currentStep===1;
    nextbtn.disabled=currentStep===steps.length;
}