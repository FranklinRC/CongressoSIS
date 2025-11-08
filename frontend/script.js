// script.js

document.getElementById("generate-btn").addEventListener("click", () => {
  const platform = document.getElementById("platform").value;
  const style = document.getElementById("style").value;
  const topic = document.getElementById("topic").value;

  if (!topic.trim()) {
    alert("Por favor, informe um tema para o post!");
    return;
  }

  // Geração simulada de post (mock de IA)
  const hashtags = ["#Inovacao", "#Tecnologia", "#IA", "#Futuro"];
  const shuffled = hashtags.sort(() => 0.5 - Math.random()).slice(0, 4);
  const content = `Explorando o tema "${topic}" — a ${style} mostra como a revolução da tecnologia está transformando tudo. ${shuffled.join(" ")}`;
  const subtitle = platform === "x"
    ? "Post formatado para X (Twitter)."
    : "Post formatado para Instagram.";

  // Exibir resultado
  document.getElementById("generated-post").classList.remove("hidden");
  document.getElementById("post-content").textContent = content;
  document.getElementById("post-subtitle").textContent = subtitle;
  document.getElementById("post-edit").value = content;
});

// Simulação de salvamento local (sem banco ainda)
document.getElementById("save-btn").addEventListener("click", () => {
  const text = document.getElementById("post-edit").value;
  const list = document.getElementById("posts-list");

  const postDiv = document.createElement("div");
  postDiv.classList.add("post-item");
  postDiv.textContent = text;
  list.appendChild(postDiv);

  document.getElementById("generated-post").classList.add("hidden");
  document.getElementById("topic").value = "";
  alert("Post salvo localmente!");
});
