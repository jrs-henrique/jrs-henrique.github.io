// shows the 3 newest GitHub repositories, asks GitHub once a day
(async function () {
  const user = "jrs-henrique";
  const list = document.getElementById("project-list");
  const today = new Date().toDateString();

  let saved = null;
  try { saved = JSON.parse(localStorage.getItem("projects")); } catch (e) {}

  let projects = saved && saved.projects;
  if (!saved || saved.day !== today) {
    try {
      const res = await fetch("https://api.github.com/users/" + user + "/repos?sort=created&per_page=100");
      if (!res.ok) throw new Error(res.status);
      const repos = await res.json();
      projects = repos
        .filter(r => !r.fork && r.name !== user + ".github.io")
        .slice(0, 3)
        .map(r => ({
          name: r.name,
          description: r.description || r.language || "",
          url: r.homepage || (r.has_pages ? "https://" + user + ".github.io/" + r.name + "/" : r.html_url)
        }));
      try { localStorage.setItem("projects", JSON.stringify({ day: today, projects })); } catch (e) {}
    } catch (e) {}
  }
  if (!projects || !projects.length) return;

  list.replaceChildren(...projects.map(p => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    const img = document.createElement("img");
    const title = document.createElement("span");
    const text = document.createElement("small");

    a.href = p.url;
    a.target = "_blank";
    a.rel = "noopener";
    img.alt = "";
    img.onerror = () => {
      img.onerror = null;
      img.src = "https://opengraph.githubassets.com/1/" + user + "/" + p.name;
    };
    img.src = "https://raw.githubusercontent.com/" + user + "/" + p.name + "/HEAD/preview.png";
    title.textContent = p.name.replaceAll("-", " ");
    text.textContent = p.description;

    a.append(img, title, text);
    li.append(a);
    return li;
  }));
})();
