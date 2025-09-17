const searchBtn = document.getElementById("search-btn");
const usernameInput = document.getElementById("username");
const userCard = document.getElementById("user-card");
const loader = document.getElementById("loader");
const themeToggle = document.getElementById("theme-toggle");

async function fetchUser(username) {
  loader.classList.remove("hidden");
  userCard.innerHTML = "";

  try {
    const res = await fetch(`https://api.github.com/users/${username}`);
    if (!res.ok) throw new Error("User not found");

    const data = await res.json();
    displayUser(data);

    // Fetch repos
    const repoRes = await fetch(data.repos_url + "?sort=created&per_page=5");
    const repos = await repoRes.json();
    displayRepos(repos);
  } catch (error) {
    userCard.innerHTML = `<p style="color:red;">❌ ${error.message}</p>`;
  } finally {
    loader.classList.add("hidden");
  }
}

function displayUser(user) {
  userCard.innerHTML = `
    <img src="${user.avatar_url}" alt="${user.login}" />
    <div class="user-info">
      <h2>${user.name || "No Name"}</h2>
      <p>@${user.login}</p>
      <p>${user.bio || "No bio available"}</p>
    </div>
    <div class="stats">
      <p>👥 Followers: ${user.followers}</p>
      <p>🔄 Following: ${user.following}</p>
      <p>📦 Repos: ${user.public_repos}</p>
    </div>
    <a href="${user.html_url}" target="_blank">🔗 View Profile</a>
    <div class="repo-list"></div>
  `;
}

function displayRepos(repos) {
  if (!repos.length) return;
  const repoList = userCard.querySelector(".repo-list");
  repoList.innerHTML = `
    <h3>Latest Repos</h3>
    <ul>
      ${repos
        .map(
          (repo) =>
            `<li><a href="${repo.html_url}" target="_blank">${repo.name}</a></li>`
        )
        .join("")}
    </ul>
  `;
}

// Search button click
searchBtn.addEventListener("click", () => {
  const username = usernameInput.value.trim();
  if (username) fetchUser(username);
});

// Press Enter to search
usernameInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    const username = usernameInput.value.trim();
    if (username) fetchUser(username);
  }
});

// Dark/Light Mode Toggle
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeToggle.textContent = document.body.classList.contains("dark")
    ? "☀️ Light Mode"
    : "🌙 Dark Mode";
});
