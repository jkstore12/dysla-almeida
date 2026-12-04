(function () {
  const C = window.STUDIO_CONFIG;
  if (!C) return;
  document.documentElement.classList.add("js");

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  const brl = (n) =>
    Number(n).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  const waLink = (texto) =>
    `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(texto)}`;

  function preencheLinks() {
    const url = C.salonsoftUrl;
    ["cta-topo", "cta-hero-agendar", "cta-agenda-oficial"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.href = url;
    });
    const insta = $("#link-insta");
    if (insta) {
      insta.href = C.instagramUrl;
      insta.textContent = C.instagram;
    }
    const flutuante = $("#whats-flutuante");
    if (flutuante) flutuante.href = waLink("Oiiie! Vim pelo site e quero agendar / tirar uma dúvida.");
  }

  function credenciais() {
    const box = $("#lista-credenciais");
    if (!box) return;
    box.innerHTML = C.credenciais.map((t) => `<span class="pill">${t}</span>`).join("");
  }

  function cardServico(s, destaque) {
    const dur =
      s.duracaoMin >= 60 && s.duracaoMin % 60 === 0
        ? `${s.duracaoMin / 60}h`
        : s.duracaoMin > 60
        ? `${Math.floor(s.duracaoMin / 60)}h${String(s.duracaoMin % 60).padStart(2, "0")}`
        : `${s.duracaoMin} min`;
    return `<article class="card revelar">
      ${destaque ? `<p class="kicker">Em destaque</p>` : ""}
      <h3>${s.nome}</h3>
      <p>${s.resumo}</p>
      <p class="meta">
        <span class="preco">${brl(s.preco)}</span>
        <span>${dur}</span>
        <span class="fonte-preco">Preço da agenda online</span>
      </p>
    </article>`;
  }

  function servicos() {
    const dest = $("#lista-servicos");
    const destD = $("#cards-destaque");
    if (destD) {
      destD.innerHTML = C.servicos
        .filter((s) => C.servicosDestaque.includes(s.id))
        .map((s) => cardServico(s, true))
        .join("");
    }
    if (dest) {
      const dur = (s) =>
        s.duracaoMin >= 60 && s.duracaoMin % 60 === 0
          ? `${s.duracaoMin / 60}h`
          : s.duracaoMin > 60
          ? `${Math.floor(s.duracaoMin / 60)}h${String(s.duracaoMin % 60).padStart(2, "0")}`
          : `${s.duracaoMin} min`;
      dest.innerHTML = `<div class="tabela-wrap revelar"><table class="tabela-servicos">
        <thead><tr><th>Serviço</th><th>Duração</th><th>Preço</th></tr></thead>
        <tbody>${C.servicos.map((s) => `<tr><td>${s.nome}</td><td>${dur(s)}</td><td><strong>${brl(s.preco)}</strong></td></tr>`).join("")}</tbody>
      </table></div>
      <p class="nota-legenda" style="margin-top:1rem">Valores da agenda online (SalonSoft), consultados em 30/11/2026.</p>`;
    }
    const sel = $("#servico");
    if (sel) {
      sel.innerHTML =
        `<option value="">Escolha o serviço</option>` +
        C.servicos.map((s) => `<option value="${s.id}">${s.nome} — ${brl(s.preco)}</option>`).join("");
    }
  }

  function curso() {
    const ul = $("#lista-curso");
    if (ul) ul.innerHTML = C.curso.itens.map((i) => `<li>${i}</li>`).join("");
    const preco = $("#curso-preco");
    if (preco) preco.textContent = C.curso.precoTexto;
    const sinal = $("#curso-sinal");
    if (sinal)
      sinal.textContent = `${C.curso.sinalNota} Sugestão: ${brl(C.curso.sinal)}.`;
    const w = $("#cta-curso-whats");
    if (w)
      w.href = waLink(
        `Oiiie, Dysla! Quero me inscrever no ${C.curso.nome}. Pode me falar das próximas turmas e do investimento?`
      );
    const p = $("#cta-curso-pagar");
    if (p) {
      // Sem link real de pagamento, o botão fica escondido até a Dysla enviar o link.
      if (C.curso.linkPagamento && C.curso.linkPagamento.includes("SEU-LINK")) {
        p.hidden = true;
      } else {
        p.hidden = false;
        p.href = C.curso.linkPagamento;
      }
    }
  }

  function local() {
    const end = $("#texto-endereco");
    if (end) {
      end.innerHTML = `${C.endereco}<br>${C.cidadeUf}<br>${C.cep}<br>${C.pontoReferencia}`;
    }
    const ul = $("#lista-horarios");
    if (ul) ul.innerHTML = C.horarios.map((h) => `<li>${h.dia}: ${h.horas}</li>`).join("");
    const fonte = $("#fonte-horarios");
    if (fonte) fonte.textContent = C.horariosFonte || "";
  }

  function horariosDoDia(dateStr, duracaoMin) {
    if (!dateStr) return [];
    const [y, m, d] = dateStr.split("-").map(Number);
    const dt = new Date(y, m - 1, d);
    const dow = dt.getDay();
    if (dow === 0) return [];
    const slots = [];
    const manhaDe = 8 * 60;
    const manhaAte = 12 * 60;
    const tardeDe = 13 * 60 + 30;
    const tardeAte = 19 * 60 + 30;
    const passo = 30;
    const adiciona = (ini, fim) => {
      for (let t = ini; t + duracaoMin <= fim; t += passo) {
        const h = String(Math.floor(t / 60)).padStart(2, "0");
        const min = String(t % 60).padStart(2, "0");
        slots.push(`${h}:${min}`);
      }
    };
    adiciona(manhaDe, manhaAte);
    adiciona(tardeDe, tardeAte);
    return slots;
  }

  const estado = { etapa: 1, total: 4 };

  function desenhaPassos() {
    const el = $("#passos");
    if (!el) return;
    el.innerHTML = [1, 2, 3, 4]
      .map((n) => {
        const cls = n === estado.etapa ? "ativo" : n < estado.etapa ? "feito" : "";
        return `<span class="passo ${cls}">${n}</span>`;
      })
      .join("");
  }

  function mostraEtapa() {
    $$(".etapa").forEach((e) => {
      e.hidden = Number(e.dataset.etapa) !== estado.etapa;
    });
    $("#btn-voltar").hidden = estado.etapa === 1;
    $("#btn-seguir").textContent = estado.etapa === 4 ? "Ver sinal e WhatsApp" : "Continuar";
    desenhaPassos();
  }

  function servicoAtual() {
    return C.servicos.find((s) => s.id === $("#servico").value);
  }

  function valida() {
    const erro = $("#erro-form");
    erro.hidden = true;
    erro.textContent = "";
    const s = servicoAtual();
    if (estado.etapa >= 1 && !s) return "Escolha o serviço.";
    if (estado.etapa >= 2) {
      const data = $("#data").value;
      if (!data) return "Escolha a data.";
      const [y, m, d] = data.split("-").map(Number);
      if (new Date(y, m - 1, d).getDay() === 0) return "Aos domingos o estúdio está fechado.";
    }
    if (estado.etapa >= 3 && !$("#hora").value) return "Escolha o horário.";
    if (estado.etapa >= 4) {
      if (!$("#nome").value.trim()) return "Escreva o seu nome.";
      const fone = $("#fone").value.replace(/\D/g, "");
      if (fone.length < 10) return "Informe um WhatsApp válido.";
    }
    return "";
  }

  function preencheHoras() {
    const s = servicoAtual();
    const sel = $("#hora");
    const slots = horariosDoDia($("#data").value, s ? s.duracaoMin : 120);
    sel.innerHTML =
      `<option value="">${slots.length ? "Escolha o horário" : "Nenhum horário neste dia"}</option>` +
      slots.map((h) => `<option value="${h}">${h}</option>`).join("");
  }

  function montaResumo() {
    const s = servicoAtual();
    const nome = $("#nome").value.trim();
    const data = $("#data").value;
    const hora = $("#hora").value;
    const [y, m, d] = data.split("-");
    const dataBr = `${d}/${m}/${y}`;
    $("#resumo").innerHTML = `
      <dt>Serviço</dt><dd>${s.nome} — ${brl(s.preco)}</dd>
      <dt>Data e horário</dt><dd>${dataBr} às ${hora}</dd>
      <dt>Nome</dt><dd>${nome}</dd>
      <dt>Sinal para confirmar</dt><dd class="destaque">${brl(s.sinal)}</dd>
    `;
    // Sem link real de pagamento, o botão fica escondido até a Dysla enviar o link.
    // O visitante continua podendo reservar pelo WhatsApp e pagar o sinal pelo Pix.
    const btnPagar = $("#btn-pagar-sinal");
    if (s.linkPagamento && s.linkPagamento.includes("SEU-LINK")) {
      btnPagar.hidden = true;
    } else {
      btnPagar.hidden = false;
      btnPagar.href = s.linkPagamento;
      btnPagar.textContent = `Pagar sinal (${brl(s.sinal)})`;
    }
    // Sem chave Pix real, a caixa do Pix fica escondida até a Dysla enviar a chave.
    const pixBox = document.querySelector(".pix-caixa");
    if (C.pix.chave === "cole-aqui-sua-chave-pix") {
      if (pixBox) pixBox.hidden = true;
    } else {
      if (pixBox) pixBox.hidden = false;
      $("#pix-chave").textContent = C.pix.chave;
    }
    const msg = `Oiiie, Dysla Almeida! Quero reservar pelo site:

Serviço: ${s.nome} (${brl(s.preco)})
Data: ${dataBr}
Horário: ${hora}
Nome: ${nome}
WhatsApp: ${$("#fone").value}

Sinal para confirmar o horário: ${brl(s.sinal)}
Vou enviar o comprovante do pagamento do sinal.

Obrigada!`;
    $("#btn-whats").href = waLink(msg);
  }

  function ligarForm() {
    const data = $("#data");
    if (data) {
      const hoje = new Date();
      const iso = hoje.toISOString().slice(0, 10);
      data.min = iso;
    }
    $("#servico")?.addEventListener("change", () => {
      if ($("#data").value) preencheHoras();
    });
    $("#data")?.addEventListener("change", preencheHoras);
    $("#btn-seguir")?.addEventListener("click", () => {
      const msg = valida();
      if (msg) {
        const erro = $("#erro-form");
        erro.hidden = false;
        erro.textContent = msg;
        return;
      }
      if (estado.etapa < 4) {
        estado.etapa += 1;
        mostraEtapa();
        return;
      }
      montaResumo();
      $("#painel-sinal").hidden = false;
      $("#painel-sinal").scrollIntoView({ behavior: "smooth", block: "start" });
    });
    $("#btn-voltar")?.addEventListener("click", () => {
      if (estado.etapa > 1) {
        estado.etapa -= 1;
        $("#painel-sinal").hidden = true;
        mostraEtapa();
      }
    });
    $("#btn-copiar-pix")?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(C.pix.chave);
        $("#ok-copia").textContent = "Chave copiada.";
      } catch {
        $("#ok-copia").textContent = "Copie a chave manualmente.";
      }
    });
  }

  function menu() {
    const btn = $(".btn-menu");
    const nav = $("#menu");
    if (!btn || !nav) return;
    btn.addEventListener("click", () => {
      const aberto = nav.classList.toggle("aberto");
      btn.setAttribute("aria-expanded", String(aberto));
    });
    nav.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        nav.classList.remove("aberto");
        btn.setAttribute("aria-expanded", "false");
      })
    );
  }

  function revelar() {
    const obs = new IntersectionObserver(
      (ents) => ents.forEach((e) => e.isIntersecting && e.target.classList.add("visivel")),
      { threshold: 0.12 }
    );
    $$(".revelar").forEach((el) => obs.observe(el));
  }

  preencheLinks();
  credenciais();
  servicos();
  curso();
  local();
  ligarForm();
  mostraEtapa();
  menu();
  revelar();
})();
