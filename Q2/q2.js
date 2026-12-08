const endpointsPorRaca = [
  "https://dog.ceo/api/breeds/image/random", // 1. Thor (Vira-lata - aleatório)
  "https://dog.ceo/api/breed/retriever/golden/images/random", // 2. Mel (Caramelo - tom dourado)
  "https://dog.ceo/api/breed/beagle/images/random", // 3. Bidu (Beagle)
  "https://dog.ceo/api/breed/poodle/images/random", // 4. Pipoca (Poodle)
  "https://dog.ceo/api/breed/germanshepherd/images/random", // 5. Rex (Pastor-alemão)
  "https://dog.ceo/api/breeds/image/random" // 6. Paçoca (Vira-lata - aleatório)
];

async function carregarFotosCachorros() {
  const imagensCachorro = document.querySelectorAll(".foto-cachorro");

  if (imagensCachorro.length === 0) {
    return;
  }

  try {
    const respostas = await Promise.all(
      endpointsPorRaca.slice(0, imagensCachorro.length).map((url) =>
        fetch(url).then((res) => res.json())
      )
    );

    imagensCachorro.forEach((img, indice) => {
      const dado = respostas[indice];
      if (dado && dado.status === "success" && dado.message) {
        img.src = dado.message;
      }
    });
  } catch (erro) {
    console.error("Erro ao buscar fotos na Dog API:", erro);
  }
}

carregarFotosCachorros();