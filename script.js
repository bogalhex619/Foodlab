// FoodLab | Dados e interatividade
// Edita os objetos e arrays da secção 1 para alterar os conteúdos.
// As restantes secções tratam da navegação, cálculos e eventos dos botões.

"use strict";
    // =============================================================
    // 1. DADOS — Aqui podes acrescentar ingredientes e receitas.
    // Os nutrientes são valores aproximados por 100 g de alimento.
    // kcal = energia; proteinas, hidratos e gorduras = gramas.
    // =============================================================
    const ingredientes = {
      ovo: { nome:"Ovo", emoji:"🥚", kcal:143, proteinas:12.6, hidratos:0.7, gorduras:9.5, nutrientes:"Proteínas, vitamina B12 e colina", funcao:"As proteínas ajudam a construir e reparar tecidos. A vitamina B12 contribui para o funcionamento normal do sistema nervoso.", elementos:["P", "Se"] },
      tomate: { nome:"Tomate", emoji:"🍅", kcal:18, proteinas:0.9, hidratos:3.9, gorduras:0.2, nutrientes:"Vitamina C e licopeno", funcao:"A vitamina C contribui para a proteção das células contra o stress oxidativo. O licopeno é um pigmento carotenoide.", elementos:["K"] },
      espinafres: { nome:"Espinafres", emoji:"🥬", kcal:23, proteinas:2.9, hidratos:3.6, gorduras:0.4, nutrientes:"Folato e vitamina K", funcao:"O folato participa na divisão celular. A vitamina K contribui para a coagulação normal do sangue.", elementos:["Fe", "Mg", "K"] },
      azeite: { nome:"Azeite", emoji:"🫒", kcal:884, proteinas:0, hidratos:0, gorduras:100, nutrientes:"Lípidos maioritariamente monoinsaturados e vitamina E", funcao:"Os lípidos fornecem energia e ajudam na absorção de vitaminas lipossolúveis.", elementos:[] },
      banana: { nome:"Banana", emoji:"🍌", kcal:89, proteinas:1.1, hidratos:22.8, gorduras:0.3, nutrientes:"Hidratos de carbono, fibra e vitamina B6", funcao:"Os hidratos de carbono fornecem energia; a fibra contribui para o funcionamento intestinal.", elementos:["K", "Mg"] },
      iogurte: { nome:"Iogurte natural", emoji:"🥛", kcal:61, proteinas:3.5, hidratos:4.7, gorduras:3.3, nutrientes:"Proteínas e cálcio", funcao:"O cálcio é importante para a manutenção de ossos e dentes.", elementos:["Ca", "P"] },
      aveia: { nome:"Flocos de aveia", emoji:"🌾", kcal:389, proteinas:16.9, hidratos:66.3, gorduras:6.9, nutrientes:"Hidratos de carbono complexos e fibra", funcao:"Fornecem energia. A fibra ajuda a manter uma função intestinal normal.", elementos:["Mg", "P", "Fe"] },
      morango: { nome:"Morangos", emoji:"🍓", kcal:32, proteinas:0.7, hidratos:7.7, gorduras:0.3, nutrientes:"Vitamina C e fibra", funcao:"A vitamina C contribui para a formação normal de colagénio.", elementos:["K"] }
    };

    const receitas = [
      { id:1, nome:"Omelete colorida", emoji:"🍳", categoria:"Refeição", descricao:"Uma omelete simples, cheia de cor.", doses:2, passos:["Lava e corta o tomate e os espinafres.", "Bate os ovos numa taça.", "Aquece o azeite numa frigideira e cozinha os vegetais.", "Junta os ovos e cozinha bem até ficarem firmes."], itens:[{id:"ovo",g:120},{id:"tomate",g:100},{id:"espinafres",g:50},{id:"azeite",g:10}] },
      { id:2, nome:"Taça energética", emoji:"🥣", categoria:"Pequeno-almoço", descricao:"Iogurte, banana, morangos e aveia.", doses:1, passos:["Coloca o iogurte numa taça.", "Corta a banana e os morangos.", "Adiciona a fruta e os flocos de aveia.", "Mistura e serve."], itens:[{id:"iogurte",g:150},{id:"banana",g:100},{id:"aveia",g:35},{id:"morango",g:80}] },
      { id:3, nome:"Salada fresca", emoji:"🥗", categoria:"Acompanhamento", descricao:"Uma combinação rápida de vegetais.", doses:2, passos:["Lava bem os vegetais.", "Corta o tomate e os espinafres.", "Coloca tudo numa taça.", "Tempera com azeite e mistura."], itens:[{id:"tomate",g:200},{id:"espinafres",g:100},{id:"azeite",g:15}] }
    ];

    const elementos = [
      { simbolo:"Ca", numero:20, nome:"Cálcio", funcao:"Contribui para a manutenção dos ossos e dentes.", fontes:"Iogurte, leite e queijo." },
      { simbolo:"Fe", numero:26, nome:"Ferro", funcao:"Participa no transporte de oxigénio no sangue.", fontes:"Leguminosas, carne e vegetais de folha verde." },
      { simbolo:"Mg", numero:12, nome:"Magnésio", funcao:"Contribui para o funcionamento muscular normal.", fontes:"Aveia, frutos oleaginosos e vegetais verdes." },
      { simbolo:"K", numero:19, nome:"Potássio", funcao:"Contribui para a função muscular e nervosa normal.", fontes:"Banana, batata e tomate." },
      { simbolo:"P", numero:15, nome:"Fósforo", funcao:"Integra os ossos, o ADN e o ATP, importante nas transferências de energia celular.", fontes:"Ovos, laticínios e cereais." },
      { simbolo:"Se", numero:34, nome:"Selénio", funcao:"Participa em sistemas antioxidantes do organismo.", fontes:"Ovos, peixe e alguns frutos oleaginosos." }
    ];

    const questoes = [
      { pergunta:"Qual é uma das principais funções das proteínas?", opcoes:["Construir e reparar tecidos", "Substituir a água", "Formar exclusivamente ossos"], correta:0 },
      { pergunta:"Qual é o símbolo químico do ferro?", opcoes:["Fr", "Fe", "F"], correta:1 },
      { pergunta:"Que ingrediente é fonte de cálcio?", opcoes:["Azeite", "Iogurte", "Tomate"], correta:1 },
      { pergunta:"Qual destes é um elemento químico?", opcoes:["Vitamina C", "Proteína", "Potássio"], correta:2 },
      { pergunta:"Que linguagem usamos para reagir ao clique num botão?", opcoes:["JavaScript", "HTML", "CSS"], correta:0 }
    ];

    // =============================================================
    // 2. NAVEGAÇÃO — O evento de clique mostra a secção escolhida.
    // =============================================================
    document.querySelectorAll(".aba").forEach(botao => {
      botao.addEventListener("click", () => {
        document.querySelectorAll(".aba").forEach(b => b.classList.remove("ativa"));
        document.querySelectorAll(".pagina").forEach(p => p.classList.remove("ativa"));
        botao.classList.add("ativa");
        document.getElementById(botao.dataset.pagina).classList.add("ativa");
      });
    });

    function arredondar(numero) { return numero.toFixed(1).replace(".", ","); }

    // =============================================================
    // 3. CÁLCULO — Cada valor por 100 g é multiplicado por g / 100.
    // =============================================================
    function calcularNutrientes(receita) {
      const totais = { kcal:0, proteinas:0, hidratos:0, gorduras:0 };
      receita.itens.forEach(item => {
        const alimento = ingredientes[item.id];
        Object.keys(totais).forEach(chave => {
          totais[chave] += alimento[chave] * item.g / 100;
        });
      });
      return totais;
    }

    // =============================================================
    // 4. RECEITAS — Usamos arrays, funções, templates e eventos.
    // =============================================================
    function mostrarReceitas() {
      const zona = document.getElementById("lista-receitas");
      zona.innerHTML = receitas.map(r => `
        <article class="cartao">
          <div class="ilustracao" role="img" aria-label="${r.nome}">${r.emoji}</div>
          <div class="conteudo">
            <span class="etiqueta">${r.categoria}</span>
            <h3>${r.nome}</h3><p>${r.descricao}</p>
            <button class="btn" data-receita="${r.id}">Explorar receita</button>
          </div>
        </article>`).join("");
      zona.querySelectorAll("[data-receita]").forEach(botao => {
        botao.addEventListener("click", () => mostrarDetalhe(Number(botao.dataset.receita)));
      });
    }

    function mostrarDetalhe(id) {
      const receita = receitas.find(r => r.id === id);
      const total = calcularNutrientes(receita);
      const porDose = chave => arredondar(total[chave] / receita.doses);
      const zona = document.getElementById("detalhe-receita");
      zona.hidden = false;
      zona.innerHTML = `<h2>${receita.emoji} ${receita.nome}</h2>
        <p><strong>Doses:</strong> ${receita.doses} · <strong>Ingredientes e quantidades:</strong></p>
        <ul>${receita.itens.map(i => `<li>${ingredientes[i.id].emoji} ${ingredientes[i.id].nome}: ${i.g} g</li>`).join("")}</ul>
        <h3>Modo de preparação</h3><ol>${receita.passos.map(p => `<li>${p}</li>`).join("")}</ol>
        <h3>Composição aproximada por dose</h3>
        <div class="indicadores">
          <div class="indicador"><strong>${porDose("kcal")}</strong>kcal</div>
          <div class="indicador"><strong>${porDose("proteinas")}</strong>g de proteínas</div>
          <div class="indicador"><strong>${porDose("hidratos")}</strong>g de hidratos</div>
          <div class="indicador"><strong>${porDose("gorduras")}</strong>g de gorduras</div>
        </div>
        <p class="nota">Valores aproximados, sem considerar alterações de massa durante a confeção. A salada é um acompanhamento, não uma refeição completa.</p>
        <button class="btn btn-sec" id="fechar-detalhe">Fechar receita</button>`;
      document.getElementById("fechar-detalhe").addEventListener("click", () => { zona.hidden = true; });
      zona.scrollIntoView({ behavior:"smooth", block:"nearest" });
    }

    // =============================================================
    // 5. LABORATÓRIO — Um mesmo modelo serve para vários alimentos.
    // =============================================================
    function mostrarIngredientes() {
      const lista = document.getElementById("lista-ingredientes");
      lista.innerHTML = Object.keys(ingredientes).map(id => `<button class="item-ingrediente" data-ingrediente="${id}">${ingredientes[id].emoji} ${ingredientes[id].nome}</button>`).join("");
      lista.querySelectorAll("[data-ingrediente]").forEach(b => b.addEventListener("click", () => selecionarIngrediente(b.dataset.ingrediente)));
      selecionarIngrediente("ovo");
    }

    function selecionarIngrediente(id) {
      const a = ingredientes[id];
      document.querySelectorAll("[data-ingrediente]").forEach(b => b.classList.toggle("selecionado",b.dataset.ingrediente===id));
      document.getElementById("ficha-ingrediente").innerHTML = `
        <h3>${a.emoji} ${a.nome}</h3><p><strong>Nutrientes:</strong> ${a.nutrientes}</p>
        <div class="info"><strong>Função no organismo:</strong><p>${a.funcao}</p></div>
        <p><strong>Elementos químicos relevantes:</strong> ${a.elementos.length ? a.elementos.join(", ") : "Sem destaques nesta ficha"}</p>
        <p class="nota">Por 100 g: ${arredondar(a.kcal)} kcal · ${arredondar(a.proteinas)} g proteína · ${arredondar(a.hidratos)} g hidratos · ${arredondar(a.gorduras)} g gordura.</p>`;
    }

    function mostrarElementos() {
      const lista = document.getElementById("lista-elementos");
      lista.innerHTML = elementos.map(e => `<button class="elemento" data-elemento="${e.simbolo}"><small>${e.numero}</small><strong>${e.simbolo}</strong><small>${e.nome}</small></button>`).join("");
      lista.querySelectorAll("[data-elemento]").forEach(b => b.addEventListener("click", () => selecionarElemento(b.dataset.elemento)));
      selecionarElemento("Ca");
    }

    function selecionarElemento(simbolo) {
      const e = elementos.find(item => item.simbolo === simbolo);
      document.querySelectorAll("[data-elemento]").forEach(b => b.classList.toggle("ativo", b.dataset.elemento===simbolo));
      document.getElementById("ficha-elemento").innerHTML = `<h3>${e.nome} (${e.simbolo})</h3><p><strong>Número atómico:</strong> ${e.numero}</p><p><strong>Função:</strong> ${e.funcao}</p><p><strong>Fontes alimentares:</strong> ${e.fontes}</p>`;
    }

    // =============================================================
    // 6. QUIZ — Arrays, ciclos, condições e interação com o DOM.
    // =============================================================
    const respostas = {};
    function mostrarQuiz() {
      document.getElementById("perguntas").innerHTML = questoes.map((q,i) => `
        <div class="pergunta"><strong>${i+1}. ${q.pergunta}</strong>
          <div class="opcoes">${q.opcoes.map((op,j) => `<button class="opcao" data-q="${i}" data-op="${j}">${op}</button>`).join("")}</div>
        </div>`).join("");
      document.querySelectorAll(".opcao").forEach(b => b.addEventListener("click", () => {
        const q = Number(b.dataset.q);
        respostas[q] = Number(b.dataset.op);
        document.querySelectorAll(`[data-q="${q}"]`).forEach(op => op.classList.remove("escolhida"));
        b.classList.add("escolhida");
        document.getElementById("resultado-quiz").textContent = "";
      }));
    }
    document.getElementById("corrigir-quiz").addEventListener("click", () => {
      if (Object.keys(respostas).length !== questoes.length) {
        document.getElementById("resultado-quiz").textContent = "Responde a todas as perguntas antes de corrigir.";
        return;
      }
      const pontos = questoes.filter((q,i) => respostas[i]===q.correta).length;
      document.getElementById("resultado-quiz").textContent = `Resultado: ${pontos} de ${questoes.length} respostas certas. ${pontos===questoes.length ? "Excelente trabalho! 🌟" : "Revê as fichas e tenta novamente!"}`;
    });
    document.getElementById("reiniciar-quiz").addEventListener("click", () => {
      Object.keys(respostas).forEach(k => delete respostas[k]);
      document.getElementById("resultado-quiz").textContent = "";
      mostrarQuiz();
    });

    // Iniciar o site.
    mostrarReceitas();
    mostrarIngredientes();
    mostrarElementos();
    mostrarQuiz();
