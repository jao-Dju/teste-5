let card = document.getElementById("card");

// exibir a mensagem caso seja selecionado o 'sim'//
document.querySelector("#yes").addEventListener("click", function() {
    let question = document.getElementById("question");
    let message = document.getElementById("answer");
   
    card.style.backgroundImage = "url(https://github.com/jao-Dju/projetostestes.git)";
    question.style.display = "none";
    message.style.display = "flex";
});

// pavimento do botao 'nao'//
document.querySelector("#no").addEventListener("mouseover", function() {
    let width = window.innerWidth - 30;
    let height = window.innerHeight - 30;

    this.style.position = "absolute";
    this.style.left = Math.random() * width + "px";
    this.style.top = Math.random() * height + "px";
});