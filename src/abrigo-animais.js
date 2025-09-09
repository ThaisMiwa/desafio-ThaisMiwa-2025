class AbrigoAnimais {
  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const animais = {
      Rex: { tipo: "cão", brinquedos: ["RATO", "BOLA"] },
      Mimi: { tipo: "gato", brinquedos: ["BOLA", "LASER"] },
      Fofo: { tipo: "gato", brinquedos: ["BOLA", "RATO", "LASER"] },
      Zero: { tipo: "gato", brinquedos: ["RATO", "BOLA"] },
      Bola: { tipo: "cão", brinquedos: ["CAIXA", "NOVELO"] },
      Bebe: { tipo: "cão", brinquedos: ["LASER", "RATO", "BOLA"] },
      Loco: { tipo: "jabuti", brinquedos: ["SKATE", "RATO"] },
    };

    const pessoa1 = brinquedosPessoa1.split(",");
    const pessoa2 = brinquedosPessoa2.split(",");
    const ordem = ordemAnimais.split(",");

    const nomesAnimais = Object.keys(animais);
    const brinquedosValidos = new Set(
      Object.values(animais).flatMap((a) => a.brinquedos)
    );

    const setAnimais = new Set();
    for (let nome of ordem) {
      if (!nomesAnimais.includes(nome) || setAnimais.has(nome)) {
        return { erro: "Animal inválido" };
      }
      setAnimais.add(nome);
    }

    function validaBrinquedos(lista) {
      const set = new Set();
      for (let b of lista) {
        if (!brinquedosValidos.has(b) || set.has(b)) return false;
        set.add(b);
      }
      return true;
    }
    if (!validaBrinquedos(pessoa1) || !validaBrinquedos(pessoa2)) {
      return { erro: "Brinquedo inválido" };
    }

    function contemSubsequencia(lista, subseq) {
      let i = 0;
      const usados = [];
      for (let idx = 0; idx < lista.length; idx++) {
        if (lista[idx] === subseq[i]) {
          usados.push(idx);
          i++;
          if (i === subseq.length) return { ok: true, usados };
        }
      }
      return { ok: false, usados: [] };
    }

    function contemTodos(lista, itens) {
      const set = new Set(lista);
      return itens.every((it) => set.has(it));
    }

    const resultado = [];
    const contaP1 = { adotados: 0 };
    const contaP2 = { adotados: 0 };

    const usadosP1 = new Set();
    const usadosP2 = new Set();

    for (let nome of ordem) {
      const { tipo, brinquedos } = animais[nome];

      let pode1 = false;
      let pode2 = false;
      let usados1 = [];
      let usados2 = [];

      if (tipo === "jabuti") {
        const has1 = contemTodos(pessoa1, brinquedos);
        const has2 = contemTodos(pessoa2, brinquedos);
        pode1 = has1 && contaP1.adotados > 0 && contaP1.adotados < 3;
        pode2 = has2 && contaP2.adotados > 0 && contaP2.adotados < 3;
      } else {
        const seq1 = contemSubsequencia(pessoa1, brinquedos);
        const seq2 = contemSubsequencia(pessoa2, brinquedos);

        if (seq1.ok && contaP1.adotados < 3) {
          if (tipo === "gato") {
            if (seq1.usados.every((idx) => !usadosP1.has(idx))) {
              pode1 = true;
              usados1 = seq1.usados;
            }
          } else {
            pode1 = true;
            usados1 = seq1.usados;
          }
        }
        if (seq2.ok && contaP2.adotados < 3) {
          if (tipo === "gato") {
            if (seq2.usados.every((idx) => !usadosP2.has(idx))) {
              pode2 = true;
              usados2 = seq2.usados;
            }
          } else {
            pode2 = true;
            usados2 = seq2.usados;
          }
        }
      }

      let destino = "abrigo";
      if (pode1 && !pode2) {
        destino = "pessoa 1";
        contaP1.adotados++;
        if (tipo === "gato") {
          usados1.forEach((idx) => usadosP1.add(idx));
        }
      } else if (!pode1 && pode2) {
        destino = "pessoa 2";
        contaP2.adotados++;
        if (tipo === "gato") {
          usados2.forEach((idx) => usadosP2.add(idx));
        }
      }

      resultado.push(`${nome} - ${destino}`);
    }

    return {
      lista: resultado.sort((a, b) => a.localeCompare(b)),
    };
  }
}

export { AbrigoAnimais as AbrigoAnimais };
