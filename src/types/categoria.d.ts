interface CategoriaAPI {
    id: string,
    destaque: boolean,
    nome: string,
    path: string
}

interface Categoria extends CategoriaAPI { }