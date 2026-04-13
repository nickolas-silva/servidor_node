import { createServer } from "node:http";
import { Router } from "./router.mjs";
import { customRequest } from "./custom-request.mjs";
import { customResponse } from "./custom-response.mjs";
import fs from 'node:fs/promises';

const router = new Router();

router.get("/", (req, res) => {
    res.end("Hello World!");
});

router.post("/produto", async (req, res) => {
    const {categoria, slug} = req.body;
    
    //POST produto
    //recebe os dados do produto no body da requisição e salva em um arquivo
    //exemplo do corpo da requisição:
    /*
        {
            "nome": "Produto 1",
            "slug": "produto-1"
            "categoria": "Categoria 1",
            "preco": 100
        }
    */
   // o arquivo gerado deve ser: /produtos/${categoria}/${slug}.json
   try {
        await fs.mkdir(`./produtos/${categoria}`, { recursive: true });
        await fs.writeFile(`./produtos/${categoria}/${slug}.json`, JSON.stringify(req.body, null, 2));
   } catch (error) {
        res.status(500).json({ message: "Erro ao salvar o produto" });
   }

   res.status(201).json({ message: "Produto criado com sucesso!" });
});

router.get("/produtos", async (req, res) => {
    //retorna uma lista com todos os dados de todos os produtos em /produtos
    try {
        const produtos = await fs.readdir("./produtos");
        const produtosData = [];

        for (const categoria of produtos) {
            const arquivos = await fs.readdir(`./produtos/${categoria}`);
            for (const arquivo of arquivos) {
                const data = await fs.readFile(`./produtos/${categoria}/${arquivo}`, "utf8");
                produtosData.push(JSON.parse(data));
            }
        }

        res.status(200).json(produtosData);
    } catch (error) {
        res.status(500).json({ message: "Erro ao buscar os produtos" });
    }
});

router.get("/produto", async (req, res) => {
    //GET /produto?categoria=valor&slug=valor
    //retorna os dados do produto que tem a categoria e slug passados por query params
    const categoria = req.query.get("categoria");
    const slug = req.query.get("slug");

    try {
        const data = await fs.readFile(`./produtos/${categoria}/${slug}.json`, "utf8");
        res.status(200).json(JSON.parse(data));
    } catch (error) {
        res.status(404).json({ message: "Produto não encontrado" });
    }
});

const server = createServer(async (request, response) => {
    
    const req = await customRequest(request);
    const res = await customResponse(response);

    const handler = router.find(req.method, req.pathname);

    if(handler) {
        handler(req, res);
    } else {
        res.status(404).end("Not Found");
    }
});

server.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});