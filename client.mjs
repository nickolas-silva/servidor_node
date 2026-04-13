const responseGetProdutos = await fetch("http://localhost:3000/produtos", {
    method: 'GET',
    headers: {
        'Content-Type': 'application/json'
    }
});

console.log(responseGetProdutos.status);
console.log(await responseGetProdutos.text());



// const responseGetProduto = await fetch(
//     "http://localhost:3000/produto?categoria=esportes&slug=teste1", 
//     {
//         method: 'GET',
//         headers: {
//             'Content-Type': 'application/json'
//         }
//     }
// );

// const responsePostProduto = await fetch("http://localhost:3000/produto", {
//     method: 'POST',
//     headers: {
//         'Content-Type': 'application/json'
//     },
//     body: JSON.stringify({
//         "nome": "Teste1",
//         "slug": "teste1",
//         "categoria": "esportes",
//         "preco": 100
//     })
// });


// console.log(responsePostProduto.status);

// console.log(await responsePostProduto.text());
