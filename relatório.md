# Loja de crepes

Como primeiro commit, foi usado o bootstrap no login, na tela de compra e na principal. Usando sign-in, checkout e carousel nos arquivos: login, compra e principal respectivamente. Tomei liberdade ainda de adicionar alguns crepes na tela principal.

Foi criado então a branch integracao_com_REACT, portando o que foi codado para o react:
## integracao_com_REACT
Além de ter que entender o porquê do caminho da imagem não ter ido para fazer a função, tive que ver um pouco de props para fazer a função ser reutilizável para todas as comidas que virão.

Além de mudar as imagens para png, ter a cor de fundo igual a cor de fundo do touchable opacity, os produtos foram distribuídos no catálogo e a tela de compra de forma imutável.

Depois, modifiquei o arquivo para substitui o StyleSheet para o tailwindcss em todos os arquivos, exceto o styles.category, já que esse é usado por todo o catálogo.

Depois a branch acaba, e foi feito um merge com a main.

---
Após isso, construi uma base da tela do carrinho, na qual terá os eventos a serem adicionados.

Então foi feito uma branch carrinho, a fim de fazer os eventos funcioanarem:
## CarrinhoDeCompras

Um componente foi construído a parte visual e o contador, como uma função reutilizável.

Uma forma de filtrar o catálogo é um dos requisitos obrigatórios, portanto, aprendendo, então FlatList e useEffect para fazer isso. Além disso, inclui pus um pouco do código de meu professor.

Após isso, foi feito uma navegação pela tela de compra ser usável: Estou usando um router pela minha primeira vez.

Implementando o carrinho, foi encontrada algumas dificuldades, erros que nesse momento não tinha achado, mas os eventos estão errados.

Após um tempo foi consertado e melhorado a performance do código com contadores, botão de excluir

Então foi feito um merge com a main de novo.

---

Enquanto estava fazendo o power point foi identificado certos detalhes que passou despercebido.