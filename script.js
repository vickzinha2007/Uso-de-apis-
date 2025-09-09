async function buscarLivro() {
  const termo = document.getElementById("bookInput").value;
  const url = `https://openlibrary.org/search.json?title=${encodeURIComponent(termo)}`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("Erro ao buscar livros");
    const data = await response.json();

    const livros = data.docs.slice(0, 10); // Mostra até 10 livros

    if (livros.length === 0) {
      document.getElementById("resultados").innerHTML = "<p>Nenhum livro encontrado.</p>";
      return;
    }

    let html = "";
    livros.forEach(livro => {
      // Usando cover_i para obter capa confiável
      const capa = livro.cover_i
        ? `https://covers.openlibrary.org/b/id/${livro.cover_i}-M.jpg`
        : "https://via.placeholder.com/150x220?text=Sem+Capa";

      html += `
        <div class="livro-card">
          <img src="${capa}" alt="Capa de ${livro.title}">
          <div class="info">
            <h3>${livro.title}</h3>
            <p><strong>Autor(es):</strong> ${livro.author_name ? livro.author_name.join(", ") : "Desconhecido"}</p>
            <p><strong>Ano:</strong> ${livro.first_publish_year || "N/A"}</p>
          </div>
        </div>
      `;
    });

    document.getElementById("resultados").innerHTML = html;

  } catch (error) {
    document.getElementById("resultados").innerHTML = `<p style="color:red;">${error.message}</p>`;
  }
}
