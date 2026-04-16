/* ================================================================
PINK MASTER – script.js
Funcionalidades:

- Navbar scroll effect
- Scroll animations (fade-in)
- Agendamento via WhatsApp
- Validação de formulário
- Active nav link
  ================================================================ */

// ── NÚMERO DO WHATSAPP ─────────────────────────────────────────
// ⚠️ SUBSTITUA pelo número real com código do país (ex: 5511999999999)
const WHATSAPP_NUMBER = "5511999999999";

// ── DOM PRONTO ─────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
initNavbarScroll();
initScrollAnimations();
initActiveNavLink();
initFormMask();
setMinDate();
});

/* ================================================================

1. NAVBAR – efeito ao rolar
   ================================================================ */
   function initNavbarScroll() {
   const nav = document.getElementById("mainNav");
   if (!nav) return;

const toggleScrollClass = () => {
if (window.scrollY > 50) {
nav.classList.add("scrolled");
} else {
nav.classList.remove("scrolled");
}
};

window.addEventListener("scroll", toggleScrollClass, { passive: true });
toggleScrollClass(); // executa na carga
}

/* ================================================================
2. FADE-IN ao rolar (Intersection Observer)
================================================================ */
function initScrollAnimations() {
const elements = document.querySelectorAll(".fade-in");
if (!elements.length) return;

const observer = new IntersectionObserver(
(entries) => {
entries.forEach(entry => {
if (entry.isIntersecting) {
entry.target.classList.add("visible");
observer.unobserve(entry.target); // anima só uma vez
}
});
},
{ threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);

elements.forEach(el => observer.observe(el));
}

/* ================================================================
3. NAV LINK ATIVO ao rolar
================================================================ */
function initActiveNavLink() {
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".navbar .nav-link");
if (!sections.length || !navLinks.length) return;

const activate = () => {
let current = "";
sections.forEach(sec => {
const sectionTop = sec.offsetTop - 90;
if (window.scrollY >= sectionTop) current = sec.getAttribute("id");
});

navLinks.forEach(link => {
  link.classList.remove('active');
  if (link.getAttribute('href') === `#${current}`) {
    link.classList.add('active');
  }
});

};

window.addEventListener("scroll", activate, { passive: true });
activate();
}

/* ================================================================
4. MÁSCARA DE TELEFONE
================================================================ */
function initFormMask() {
const telInput = document.getElementById("telefone");
if (!telInput) return;

telInput.addEventListener("input", () => {
let v = telInput.value.replace(/\D/g, "").slice(0, 11);
if (v.length > 6) {
v = `(${v.slice(0,2)}) ${v.slice(2,7)}-${v.slice(7)}`;
} else if (v.length > 2) {
v = `(${v.slice(0,2)}) ${v.slice(2)}`;
} else if (v.length > 0) {
v = `(${v}`;
}
telInput.value = v;
});
}

/* ================================================================
5. DATA MÍNIMA = hoje
================================================================ */
function setMinDate() {
const dataInput = document.getElementById("data");
if (!dataInput) return;
const today = new Date().toISOString().split("T")[0];
dataInput.setAttribute("min", today);
}

/* ================================================================
6. AGENDAMENTO VIA WHATSAPP
================================================================ */
function agendarWhatsApp() {
// Captura campos
const nome     = document.getElementById("nome")?.value.trim()     || "";
const telefone = document.getElementById("telefone")?.value.trim() || "";
const servico  = document.getElementById("servico")?.value         || "";
const data     = document.getElementById("data")?.value            || "";
const horario  = document.getElementById("horario")?.value         || "";
const obs      = document.getElementById("obs")?.value.trim()      || "";

// Validação
const campos = [
{ valor: nome,     label: "Nome completo" },
{ valor: telefone, label: "Telefone" },
{ valor: servico,  label: "Serviço desejado" },
{ valor: data,     label: "Data" },
{ valor: horario,  label: "Horário" },
];

const vazio = campos.find(c => !c.valor);
if (vazio) {
showMsg("error", `⚠️ Por favor, preencha o campo: <strong>${vazio.label}</strong>`);
return;
}

// Formata data para exibição (DD/MM/AAAA)
const [ano, mes, dia] = data.split("-");
const dataFormatada = `${dia}/${mes}/${ano}`;

// Monta mensagem
const mensagem =
`Olá! Gostaria de agendar um atendimento na Pink Master 💄

📌 Nome: ${nome}
📞 Telefone: ${telefone}
💅 Serviço: ${servico}
📅 Data: ${dataFormatada}
⏰ Horário: ${horario}
📝 Observações: ${obs || "Nenhuma"}

Aguardo confirmação, obrigada!`;

// Codifica e redireciona
const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagem)}`;

showMsg("success", "✅ Redirecionando para o WhatsApp… 💗");

setTimeout(() => {
window.open(url, "_blank");
}, 800);
}

/* ================================================================
7. EXIBE MENSAGEM NO FORMULÁRIO
================================================================ */
function showMsg(tipo, texto) {
const msg = document.getElementById("formMsg");
if (!msg) return;

msg.innerHTML = texto;
msg.className = `form-msg ${tipo}`;
msg.classList.remove("d-none");

// Remove automaticamente após 5s
clearTimeout(msg._timeout);
msg._timeout = setTimeout(() => {
msg.classList.add("d-none");
}, 5000);

// Scroll suave até a mensagem
msg.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

/* ================================================================
8. FECHAR NAVBAR MOBILE ao clicar em link
================================================================ */
document.querySelectorAll(".navbar-collapse .nav-link, .navbar-collapse .btn-pink").forEach(link => {
link.addEventListener("click", () => {
const collapse = document.getElementById("navMenu");
if (collapse && collapse.classList.contains("show")) {
const bsCollapse = bootstrap.Collapse.getInstance(collapse);
if (bsCollapse) bsCollapse.hide();
}
});
});
