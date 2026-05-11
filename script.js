// WhatsApp da Sandra
const numero = "5511941511690";

// Instagram da Sandra
const instagram = "https://www.instagram.com/dan_customizados";

// Atualiza botão Instagram automaticamente
document.querySelector(".instagram").href = instagram;


// Produtos com suas imagens
const produtos = [

{
nome: "Chinelo Elegante Preto",
imagem: "./img/floral.jpeg"
},

{
nome: "Cesta Café da Manhã",
imagem: "./img/cafe.jpeg"
},

{
nome: "Chinelo Luxo Pedrarias",
imagem: "./img/luxo.jpeg"
},

{
nome: "Cesta Romântica Premium",
imagem: "./img/romantica.jpeg"
}

];


// Criar os cards automaticamente
const grid = document.querySelector(".grid");

produtos.forEach(produto => {

grid.innerHTML += `

<div class="card">

<img src="${produto.imagem}">

<h3>${produto.nome}</h3>

<button onclick="comprar('${produto.nome}')">
Quero esse
</button>

</div>

`;

});


// Função botão comprar
function comprar(nome){

const msg = `Olá Sandra! Tenho interesse em: ${nome}`;

const link = `https://wa.me/${numero}?text=${encodeURIComponent(msg)}`;

window.open(link, "_blank");

}


// Botão WhatsApp principal
document.getElementById("btnWhatsapp").href =
`https://wa.me/${numero}?text=Olá Sandra! Gostaria de mais informações.`;


// Botão WhatsApp flutuante
document.getElementById("whatsappFloat").onclick = () =>
window.open(`https://wa.me/${numero}`, "_blank");