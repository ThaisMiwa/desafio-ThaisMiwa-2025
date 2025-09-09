import { AbrigoAnimais } from "./abrigo-animais";

describe("Abrigo de Animais", () => {
  test("Deve rejeitar animal inválido", () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      "CAIXA,RATO",
      "RATO,BOLA",
      "Lulu"
    );
    expect(resultado.erro).toBe("Animal inválido");
    expect(resultado.lista).toBeFalsy();
  });

  test("Deve encontrar pessoa para um animal", () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      "RATO,BOLA",
      "RATO,NOVELO",
      "Rex,Fofo"
    );
    expect(resultado.lista[0]).toBe("Fofo - abrigo");
    expect(resultado.lista[1]).toBe("Rex - pessoa 1");
    expect(resultado.lista.length).toBe(2);
    expect(resultado.erro).toBeFalsy();
  });

  test("Deve encontrar pessoa para um animal intercalando brinquedos", () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      "BOLA,LASER",
      "BOLA,NOVELO,RATO,LASER",
      "Mimi,Fofo,Rex,Bola"
    );
    expect(resultado.lista[0]).toBe("Bola - abrigo");
    expect(resultado.lista[1]).toBe("Fofo - pessoa 2");
    expect(resultado.lista[2]).toBe("Mimi - abrigo");
    expect(resultado.lista[3]).toBe("Rex - abrigo");
    expect(resultado.lista.length).toBe(4);
    expect(resultado.erro).toBeFalsy();
  });

  test("Gatos não podem compartilhar os mesmos brinquedos", () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      "BOLA,RATO,LASER",
      "LASER,BOLA,RATO",
      "Mimi,Fofo"
    );

    expect(resultado.lista).toContain("Mimi - pessoa 1");
    expect(resultado.lista).toContain("Fofo - abrigo");
  });

  test("Loco sozinho com brinquedos deve ir para o abrigo (sem companhia)", () => {
    const resultado1 = new AbrigoAnimais().encontraPessoas(
      "SKATE,RATO",
      "SKATE,RATO",
      "Loco"
    );

    expect(resultado1.lista).toContain("Loco - abrigo");
  });

  test("Loco pode ser adotado se tiver brinquedos e companhia", () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      "RATO,BOLA,SKATE",
      "LASER",
      "Rex,Loco"
    );
    expect(resultado.lista).toContain("Rex - pessoa 1");
    expect(resultado.lista).toContain("Loco - pessoa 1");
  });

  test("Empate entre duas pessoas manda animal para o abrigo", () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      "RATO,BOLA",
      "RATO,BOLA",
      "Rex"
    );
    expect(resultado.lista).toContain("Rex - abrigo");
  });

  test("Brinquedo inválido deve retornar erro", () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      "RATO,BOLA,XADREZ",
      "RATO,BOLA",
      "Rex"
    );
    expect(resultado.erro).toBe("Brinquedo inválido");
  });

  test("Animal duplicado deve retornar erro", () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      "RATO,BOLA",
      "RATO,BOLA",
      "Rex,Rex"
    );
    expect(resultado.erro).toBe("Animal inválido");
  });

  test("Pessoa não pode adotar mais de 3 animais", () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      "RATO,BOLA,LASER,CAIXA,NOVELO",
      "BOLA,RATO,NOVELO,CAIXA",
      "Rex,Mimi,Fofo,Zero,Bola,Bebe"
    );
    const adotadosP1 = resultado.lista.filter((x) => x.includes("pessoa 1"));
    expect(adotadosP1.length).toBe(3);
  });

  test("Se duas pessoas puderem adotar Loco, ele vai pro abrigo", () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      "RATO,BOLA,SKATE",
      "RATO,BOLA,SKATE",
      "Rex,Loco"
    );
    expect(resultado.lista).toContain("Loco - abrigo");
  });

  test("Se ninguém puder adotar um animal, ele fica no abrigo", () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      "RATO",
      "LASER",
      "Bola"
    );
    expect(resultado.lista).toContain("Bola - abrigo");
  });

  test("Somente gatos reservam brinquedos (cães podem compartilhar)", () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      "LASER,RATO,BOLA",
      "BOLA,NOVELO,CAIXA",
      "Rex,Bebe"
    );
    expect(resultado.lista).toContain("Rex - pessoa 1");
    expect(resultado.lista).toContain("Bebe - pessoa 1");
  });

  test("Loco não pode ser adotado sem seus brinquedos, mesmo com companhia", () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      "BOLA,LASER",
      "CAIXA,NOVELO",
      "Rex,Loco"
    );

    expect(resultado.lista).toContain("Rex - abrigo");
    expect(resultado.lista).toContain("Loco - abrigo");
  });

  test("Loco não pode ser adotado sem companhia mesmo tendo seus brinquedos", () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      "SKATE,RATO",
      "RATO,SKATE",
      "Loco"
    );

    expect(resultado.lista).toContain("Loco - abrigo");
  });
});
