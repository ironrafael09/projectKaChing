
// ==========================================
// SISTEMA DE GERENCIAMENTO DE SUPERMERCADO
// ==========================================

// 1. CATÁLOGO DE PRODUTOS

let codigos = [];

let nomes = [
  'Arroz branco 5kg',
  'Feijão carioca 1kg',
  'Macarrão espaguete 500g',
  'Açúcar refinado 1kg',
  'Sal refinado 1kg',
  'Óleo de soja 900ml',
  'Farinha de trigo 1kg',
  'Café torrado 500g',
  'Leite integral 1L',
  'Manteiga 200g',
  'Queijo mussarela 500g',
  'Presunto fatiado 200g',
  'Ovos (dúzia)',
  'Pão de forma 500g',
  'Biscoito cream cracker 400g',
  'Frango congelado 1kg',
  'Carne moída 500g',
  'Banana prata 1kg',
  'Maçã 1kg',
  'Tomate 1kg',
  'Cebola 1kg',
  'Batata 1kg',
  'Cenoura 1kg',
  'Alface (unidade)',
  'Molho de tomate 340g',
  'Atum em lata 170g',
  'Sardinha em lata 125g',
  'Iogurte natural 170g',
  'Margarina 500g',
  'Achocolatado em pó 400g',
  'Suco de uva integral 1L'
];

let precos = [
  27.90, 8.49, 4.99, 4.79, 2.99, 7.49, 5.49, 18.90,
  5.29, 12.90, 24.90, 9.90, 11.90, 8.90, 5.99, 14.90,
  19.90, 6.99, 9.99, 7.99, 5.99, 6.49, 4.99, 3.49,
  3.99, 8.99, 5.49, 3.29, 8.49, 9.49, 12.90
];

let categorias = [
  'Mercearia', 'Mercearia', 'Mercearia', 'Mercearia',
  'Mercearia', 'Mercearia', 'Mercearia', 'Mercearia',
  'Laticínios', 'Laticínios', 'Frios', 'Frios',
  'Padaria', 'Padaria', 'Padaria', 'Carnes',
  'Carnes', 'Hortifruti', 'Hortifruti', 'Hortifruti',
  'Hortifruti', 'Hortifruti', 'Hortifruti', 'Hortifruti',
  'Mercearia', 'Mercearia', 'Mercearia', 'Laticínios',
  'Laticínios', 'Mercearia', 'Bebidas'
];

let proximoCodigo = 1;

for (let i = 0; i < nomes.length; i++) {
  codigos.push(proximoCodigo);
  proximoCodigo++;
}

// ==========================================
// 2. ARRAYS DO CARRINHO
// ==========================================

let carrinhoCodigos = [];
let carrinhoNomes = [];
let carrinhoPrecos = [];
let carrinhoQtds = [];
let carrinhoCategorias = [];

// ==========================================
// 3. FUNÇÕES DE VALIDAÇÃO E CONSULTA
// ==========================================

function lerNumero(mensagem, minimo) {
  let valor = Number(prompt(mensagem));

  while (valor < minimo || valor > 999999) {
    alert('Digite um valor válido!');
    valor = Number(prompt(mensagem));
  }

  return valor;
}

// Buscar produto no catálogo

function buscarProduto(codigo) {
  for (let i = 0; i < codigos.length; i++) {
    if (codigos[i] === codigo) {
      return i;
    }
  }

  return -1;
}

// Buscar produto no carrinho

function buscarCarrinho(codigo) {
  for (let i = 0; i < carrinhoCodigos.length; i++) {
    if (carrinhoCodigos[i] === codigo) {
      return i;
    }
  }

  return -1;
}

// ==========================================
// 4. CADASTRO E CONSULTA DE PRODUTOS
// ==========================================

function cadastrarProduto(nome, preco, categoria) {
  if (nome === '' || preco <= 0 || categoria === '') {
    return false;
  }

  codigos.push(proximoCodigo);
  nomes.push(nome);
  precos.push(preco);
  categorias.push(categoria);

  proximoCodigo++;

  return true;
}

function consultarProduto(codigo) {
  let posicao = buscarProduto(codigo);

  if (posicao === -1) {
    return 'Produto não encontrado!';
  }

  return 'Código: ' + codigos[posicao] +
    ' | Produto: ' + nomes[posicao] +
    ' | Preço: R$ ' + precos[posicao].toFixed(2) +
    ' | Categoria: ' + categorias[posicao];
}

// ==========================================
// 5. ALTERAR E REMOVER PRODUTOS
// ==========================================

function alterarProduto(codigo, novoNome, novoPreco, novaCategoria) {
  let posicao = buscarProduto(codigo);

  if (posicao === -1 || novoNome === '' ||
      novoPreco <= 0 || novaCategoria === '') {
    return false;
  }

  nomes[posicao] = novoNome;
  precos[posicao] = novoPreco;
  categorias[posicao] = novaCategoria;

  let posicaoCarrinho = buscarCarrinho(codigo);

  if (posicaoCarrinho !== -1) {
    carrinhoNomes[posicaoCarrinho] = novoNome;
    carrinhoPrecos[posicaoCarrinho] = novoPreco;
    carrinhoCategorias[posicaoCarrinho] = novaCategoria;
  }

  return true;
}

function removerProduto(codigo) {
  let posicao = buscarProduto(codigo);

  if (posicao === -1) {
    return false;
  }

  codigos.splice(posicao, 1);
  nomes.splice(posicao, 1);
  precos.splice(posicao, 1);
  categorias.splice(posicao, 1);

  let posicaoCarrinho = buscarCarrinho(codigo);

  if (posicaoCarrinho !== -1) {
    removerCarrinho(codigo);
  }

  return true;
}

// ==========================================
// 6. OPERAÇÕES DO CARRINHO
// ==========================================

function adicionarCarrinho(codigo, quantidade) {
  let posicao = buscarProduto(codigo);

  if (posicao === -1 || quantidade <= 0 ||
      quantidade > 50 || quantidade % 1 !== 0) {
    return false;
  }

  let jaExiste = buscarCarrinho(codigo);

  if (jaExiste !== -1) {

    if (carrinhoQtds[jaExiste] + quantidade > 50) {
      return false;
    }

    carrinhoQtds[jaExiste] += quantidade;

  } else {

    carrinhoCodigos.push(codigo);
    carrinhoNomes.push(nomes[posicao]);
    carrinhoPrecos.push(precos[posicao]);
    carrinhoQtds.push(quantidade);
    carrinhoCategorias.push(categorias[posicao]);
  }

  return true;
}

function removerCarrinho(codigo) {
  let posicao = buscarCarrinho(codigo);

  if (posicao === -1) {
    return false;
  }

  carrinhoCodigos.splice(posicao, 1);
  carrinhoNomes.splice(posicao, 1);
  carrinhoPrecos.splice(posicao, 1);
  carrinhoQtds.splice(posicao, 1);
  carrinhoCategorias.splice(posicao, 1);

  return true;
}

// ==========================================
// 7. EXIBIR CATÁLOGO E CARRINHO
// ==========================================

function mostrarCatalogo(titulo) {
  let resultado = '\n=== ' + titulo + ' ===\n';

  for (let i = 0; i < nomes.length; i++) {
    resultado += codigos[i] + ' - ' +
      nomes[i] + ' - R$ ' +
      precos[i].toFixed(2) +
      ' - ' + categorias[i] + '\n';
  }

  return resultado;
}

function mostrarCarrinho(titulo) {
  let resultado = '\n=== ' + titulo + ' ===\n';

  if (carrinhoCodigos.length === 0) {
    return resultado + 'Carrinho vazio!';
  }

  for (let i = 0; i < carrinhoCodigos.length; i++) {
    let subtotal = calcularSubtotal(
      carrinhoPrecos[i],
      carrinhoQtds[i]
    );

    resultado += carrinhoNomes[i] +
      ' | Quantidade: ' + carrinhoQtds[i] +
      ' | Subtotal: R$ ' + subtotal.toFixed(2) + '\n';
  }

  return resultado;
}

// ==========================================
// 8. CÁLCULOS E DESCONTOS
// ==========================================

function calcularSubtotal(preco, quantidade) {
  return preco * quantidade;
}

function calcularTotal() {
  let total = 0;

  for (let i = 0; i < carrinhoCodigos.length; i++) {
    total += calcularSubtotal(
      carrinhoPrecos[i],
      carrinhoQtds[i]
    );
  }

  return total;
}

function calcularDesconto(total) {
  if (total >= 300) {
    return 0.15;
  } else if (total >= 200) {
    return 0.10;
  } else if (total >= 100) {
    return 0.05;
  } else {
    return 0;
  }
}

function calcularTotalFinal(total, desconto) {
  return total - (total * desconto);
}

// ==========================================
// 9. RELATÓRIO ESTATÍSTICO
// ==========================================

function gerarRelatorio(titulo) {
  let resultado = '\n=== ' + titulo + ' ===\n';

  if (carrinhoCodigos.length === 0) {
    return resultado + 'Não existem dados para o relatório.';
  }

  let total = 0;
  let unidades = 0;

  let maiorValor = calcularSubtotal(
    carrinhoPrecos[0],
    carrinhoQtds[0]
  );

  let menorValor = maiorValor;

  let produtoMaior = carrinhoNomes[0];
  let produtoMenor = carrinhoNomes[0];

  let categoriasRelatorio = [
    'Mercearia',
    'Laticínios',
    'Frios',
    'Padaria',
    'Carnes',
    'Hortifruti',
    'Bebidas'
  ];

  for (let i = 0; i < carrinhoCodigos.length; i++) {
    let subtotal = calcularSubtotal(
      carrinhoPrecos[i],
      carrinhoQtds[i]
    );

    total += subtotal;
    unidades += carrinhoQtds[i];

    if (subtotal > maiorValor) {
      maiorValor = subtotal;
      produtoMaior = carrinhoNomes[i];
    }

    if (subtotal < menorValor) {
      menorValor = subtotal;
      produtoMenor = carrinhoNomes[i];
    }
  }

  resultado += '\nCONTAGEM POR CATEGORIA:\n';

  for (let i = 0; i < categoriasRelatorio.length; i++) {
    let quantidadeCategoria = 0;

    for (let j = 0; j < carrinhoCodigos.length; j++) {
      if (carrinhoCategorias[j] === categoriasRelatorio[i]) {
        quantidadeCategoria += carrinhoQtds[j];
      }
    }

    resultado += categoriasRelatorio[i] +
      ': ' + quantidadeCategoria + ' unidades\n';
  }

  let media = total / unidades;

  resultado += '\nTotal de unidades: ' + unidades;
  resultado += '\nTotal da compra: R$ ' + total.toFixed(2);
  resultado += '\nMédia por unidade: R$ ' + media.toFixed(2);

  resultado += '\nMaior subtotal: ' + produtoMaior +
    ' - R$ ' + maiorValor.toFixed(2);

  resultado += '\nMenor subtotal: ' + produtoMenor +
    ' - R$ ' + menorValor.toFixed(2);

  return resultado;
}

// ==========================================
// 10. MENU PRINCIPAL
// ==========================================

let opcao = -1;

while (opcao !== 0) {

  opcao = lerNumero(
    '\n=== SUPERMERCADO ===\n' +
    '1 - Mostrar catálogo\n' +
    '2 - Cadastrar produto\n' +
    '3 - Consultar produto\n' +
    '4 - Alterar produto\n' +
    '5 - Remover produto do catálogo\n' +
    '6 - Adicionar ao carrinho\n' +
    '7 - Remover do carrinho\n' +
    '8 - Mostrar carrinho\n' +
    '9 - Finalizar compra\n' +
    '10 - Gerar relatório\n' +
    '0 - Sair\n\n' +
    'Escolha uma opção:',
    0
  );

  switch (opcao) {

    case 1:
      console.log(mostrarCatalogo('CATÁLOGO'));
      break;

    case 2: {
      let nome = prompt('Nome do produto:');

      if (nome === '') {
        console.log('Nome inválido!');
        break;
      }

      let preco = lerNumero('Preço do produto:', 0.01);

      let categoria = prompt('Categoria do produto:');

      if (categoria === '') {
        console.log('Categoria inválida!');
        break;
      }

      if (cadastrarProduto(nome, preco, categoria)) {
        console.log('Produto cadastrado com sucesso!');
      }

      break;
    }

    case 3: {
      let codigo = lerNumero('Código do produto:', 1);

      console.log(consultarProduto(codigo));

      break;
    }

    case 4: {
      let codigo = lerNumero(
        'Código do produto que deseja alterar:',
        1
      );

      let nome = prompt('Novo nome:');

      if (nome === '') {
        console.log('Nome inválido!');
        break;
      }

      let preco = lerNumero('Novo preço:', 0.01);

      let categoria = prompt('Nova categoria:');

      if (categoria === '') {
        console.log('Categoria inválida!');
        break;
      }

      if (alterarProduto(codigo, nome, preco, categoria)) {
        console.log('Produto alterado!');
      } else {
        console.log('Produto não encontrado ou dados inválidos!');
      }

      break;
    }

    case 5: {
      let codigo = lerNumero(
        'Código do produto para remover:',
        1
      );

      if (removerProduto(codigo)) {
        console.log('Produto removido!');
      } else {
        console.log('Produto não encontrado!');
      }

      break;
    }

    case 6: {
      let codigo = lerNumero('Código do produto:', 1);

      let quantidade = lerNumero(
        'Quantidade desejada:',
        1
      );

      if (adicionarCarrinho(codigo, quantidade)) {
        console.log('Produto adicionado ao carrinho!');
      } else {
        console.log('Produto inválido ou quantidade não permitida!');
      }

      break;
    }

    case 7: {
      let codigo = lerNumero(
        'Código do produto para remover:',
        1
      );

      if (removerCarrinho(codigo)) {
        console.log('Produto removido do carrinho!');
      } else {
        console.log('Produto não encontrado no carrinho!');
      }

      break;
    }

    case 8:
      console.log(mostrarCarrinho('SEU CARRINHO'));
      break;

    case 9: {

      if (carrinhoCodigos.length === 0) {
        console.log('Não é possível finalizar uma compra vazia!');
        break;
      }

      let total = calcularTotal();
      let desconto = calcularDesconto(total);
      let totalFinal = calcularTotalFinal(total, desconto);

      console.log('\n=== FINALIZAÇÃO DA COMPRA ===');
      console.log(mostrarCarrinho('ITENS DA COMPRA'));

      console.log('Subtotal: R$ ' + total.toFixed(2));

      console.log('Desconto: ' + (desconto * 100) + '%');

      console.log('Valor descontado: R$ ' +
        (total * desconto).toFixed(2));

      console.log('TOTAL A PAGAR: R$ ' +
        totalFinal.toFixed(2));

      let confirmacao = prompt('Confirmar compra? (S/N)');

      if (confirmacao === 'S' || confirmacao === 's') {

        console.log('Compra finalizada com sucesso!');

        carrinhoCodigos = [];
        carrinhoNomes = [];
        carrinhoPrecos = [];
        carrinhoQtds = [];
        carrinhoCategorias = [];

      } else {
        console.log('Compra cancelada.');
      }

      break;
    }

    case 10:
      console.log(gerarRelatorio('RELATÓRIO DE COMPRAS'));
      break;

    case 0:
      console.log('Sistema encerrado. Obrigado!');
      break;

    default:
      console.log('Opção inválida! Escolha uma opção do menu.');
  }
}
