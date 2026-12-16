const gitTips = [
  "Tip: Use `git status` before and after every command to see what changed.",
  "Tip: Use `git checkout -b <branch-name>` to create and switch to a new branch.",
  "Tip: Always run `git pull origin main` before starting new work.",
  "Tip: Keep commits small and write clear commit messages."
];

const tipBtn = document.getElementById("branch-info-btn");
const tipText = document.getElementById("git-tip");

if (tipBtn && tipText) {
  let index = 0;
  tipBtn.addEventListener("click", () => {
    tipText.textContent = gitTips[index % gitTips.length];
    tipText.classList.remove("hidden");
    index += 1;
  });
}
