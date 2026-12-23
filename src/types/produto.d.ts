interface ProdutoAPI {
    id: string,
    foto: string | null,
    nome: string,
    categoriaID: string,
    preco: number
}

interface Produto extends Omit<ProdutoAPI, "categoriaID"> {
    categoria: Categoria
}

interface ProdutoCarrinho extends Produto {
    quantidade: number
}