async function Times() {
    const resultado = await fetch ("./times.json");
    const dados = await resultado.json();

    const ranking = dados.times
    .map((time) => {
      return {
        ...time,
        total: calcularTotalTitulos(time.titulos),
      };
    })
    .sort((a, b) => {
      if (b.total !== a.total) {
        return b.total - a.total;
      }
      if (b.titulos.libertadores !== a.titulos.libertadores) {
        return b.titulos.libertadores - a.titulos.libertadores;
      }
      return b.titulos.brasileirao - a.titulos.brasileirao;
    });
  console.log(ranking);

  const tbody = document.getElementById("lista-times");
  tbody.innerHTML = "";

  ranking.forEach((time, indice) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${indice + 1}</td>
      <td>
        <img src="${time.emblema}" alt="Emblema do ${time.nome}" width="24" />
        <span>${time.nome}</span>
      </td>
      <td>${time.titulos.brasileirao}</td>
      <td>${time.titulos.copaDoBrasil}</td>
      <td>${time.titulos.libertadores}</td>
      <td><strong>${time.total}</strong></td>
    `;

    tbody.appendChild(tr);
  });
}

Times();

function calcularTotalTitulos(titulos) {
  return titulos.brasileirao + titulos.copaDoBrasil + titulos.libertadores;
}

