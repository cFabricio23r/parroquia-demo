const params = new URLSearchParams(window.location.search);
const scene = params.get("scene") || "welcome";
const app = document.getElementById("app");

const allowedScenes = new Set(["welcome", "adoration", "schedule", "office", "lower-third"]);
app.dataset.scene = allowedScenes.has(scene) ? scene : "welcome";

const lowerName = params.get("name");
const lowerRole = params.get("role");

if (lowerName) {
  document.getElementById("lowerName").textContent = lowerName;
}

if (lowerRole) {
  document.getElementById("lowerRole").textContent = lowerRole;
}

window.addEventListener("keydown", (event) => {
  const scenes = ["welcome", "adoration", "schedule", "office", "lower-third"];
  const keyNumber = Number(event.key);
  if (keyNumber >= 1 && keyNumber <= scenes.length) {
    app.dataset.scene = scenes[keyNumber - 1];
  }
});
