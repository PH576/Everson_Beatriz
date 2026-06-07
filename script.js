// DATA DO INÍCIO DO RELACIONAMENTO
const inicioNamoro = new Date("2026-04-13T00:00:00");

// CONTADOR
function atualizarContador() {

  const agora = new Date();

  const diferenca = agora - inicioNamoro;

  const dias = Math.floor(
    diferenca / (1000 * 60 * 60 * 24)
  );

  const horas = Math.floor(
    (diferenca / (1000 * 60 * 60)) % 24
  );

  const minutos = Math.floor(
    (diferenca / (1000 * 60)) % 60
  );

  const segundos = Math.floor(
    (diferenca / 1000) % 60
  );

  const tempo = document.getElementById("tempo");

  if (!tempo) return;

  // Caso a data ainda não tenha chegado
  if (diferenca < 0) {

    tempo.innerHTML =
      "Nossa história começa em breve ❤️";

    return;
  }

  tempo.innerHTML =
    `${dias} dias, ${horas}h, ${minutos}min e ${segundos}s ❤️`;

}

setInterval(atualizarContador, 1000);

atualizarContador();


// BOTÃO "NOSSA HISTÓRIA"
const btnHistoria = document.querySelector(".btn-primary");

if (btnHistoria) {

  btnHistoria.addEventListener("click", () => {

    document
      .querySelector("#historia")
      .scrollIntoView({
        behavior: "smooth"
      });

  });

}


// BOTÃO "VER FOTOS"
const btnFotos = document.querySelector(".btn-secondary");

if (btnFotos) {

  btnFotos.addEventListener("click", () => {

    document
      .querySelector("#galeria")
      .scrollIntoView({
        behavior: "smooth"
      });

  });

}


// ANIMAÇÃO AO ROLAR A PÁGINA

const elementos = document.querySelectorAll(
  ".evento, .card, .historia, .final"
);

const observer = new IntersectionObserver(
  (entries) => {

    entries.forEach((entry) => {

      if (entry.isIntersecting) {

        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";

      }

    });

  },
  {
    threshold: 0.15
  }
);

elementos.forEach((item) => {

  item.style.opacity = "0";
  item.style.transform = "translateY(40px)";
  item.style.transition = "all .8s ease";

  observer.observe(item);

});


// EFEITO DE APARECER O TÍTULO

window.addEventListener("load", () => {

  const titulo = document.querySelector(".hero-content h1");

  if (titulo) {

    titulo.style.opacity = "0";
    titulo.style.transform = "translateY(30px)";

    setTimeout(() => {

      titulo.style.transition = "all 1s ease";

      titulo.style.opacity = "1";
      titulo.style.transform = "translateY(0)";

    }, 300);

  }

});