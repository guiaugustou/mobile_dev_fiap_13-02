type Produto = {
  id: number;
  nome: string;
  preco: number;
  categoria: string;
  emEstoque: boolean;
};

const produtos: Produto[] = [
  {
    id: 1,
    nome: "Moletom",
    preco: 300.0,
    categoria: "Roupas",
    emEstoque: true,
  },
  {
    id: 2,
    nome: "Calça",
    preco: 200.0,
    categoria: "Roupas",
    emEstoque: true,
  },
  {
    id: 3,
    nome: "Camiseta",
    preco: 150.0,
    categoria: "Roupas",
    emEstoque: false,
  },
];

function exibirProduto(produto: Produto): string {
  // Formata o preço no padrão brasileiro: R$ 5.999,00
  const precoFormatado = produto.preco.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
  // Define ícone e texto conforme disponibilidade
  const status = produto.emEstoque ? "✅ disponível" : "❌ indisponível";
  // Monta e retorna a string final
  return `[${produto.categoria}] ${produto.nome} - ${precoFormatado} ${status}`;
}

console.log("=== Catálogo de Produtos ===\n");
for (const produto of produtos) {
  console.log(exibirProduto(produto));
}

