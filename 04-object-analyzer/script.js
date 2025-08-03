// Starter data
const settings = {
  darkMode: true,
  notifications: false,
  autoSave: true,
  spellCheck: false,
  grammarCheck: true
};

// Start coding here...

// 1. List all enabled settings as `"darkMode: true"`.
const enabledEntries = Object.entries(settings).filter(([key, value]) => value);
const enabledList = enabledEntries.map(([key, value]) => `${key}: ${value}`);

// 2. Count how many settings are set to `true`.
const enabledCount = enabledEntries.length;

//3. Convert settings to an array using `Object.entries()` and filter based on values.

// 4. Rebuild the filtered settings object using `Object.fromEntries()`.
const filteredSettings = Object.fromEntries(enabledEntries);

const listEl = document.getElementById("enabledList");
enabledList.forEach(setting => {
  const li = document.createElement("li");
  li.textContent = setting;
  listEl.appendChild(li);
});

const countEl = document.getElementById("countEnabled");
countEl.textContent = enabledCount;

const objectEl = document.getElementById("filteredObject");
objectEl.textContent = JSON.stringify(filteredSettings, null, 2);
