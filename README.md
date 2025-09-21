# Tamagotchi.js 🐣

Um projeto simples e nostálgico, usando apenas tecnologias web front-end: HTML, CSS e JavaScript puro.

## Visão Geral da Fase 1

Nesta primeira fase, o foco foi estabelecer as mecânicas centrais do jogo. O pet nasce, suas necessidades se alteram com o tempo, ele reage a uma interação básica e pode chegar a um estado de "Game Over".

---

## ✨ Funcionalidades (Fase 1 - MVP)

- [x] **Sistema de Status:** O pet possui os atributos essenciais de Fome, Felicidade e Energia.
- [x] **Degradação Passiva:** Com o passar do tempo, a Fome aumenta enquanto a Felicidade e a Energia diminuem, criando a necessidade de cuidado constante.
- [x] **Interação Básica:** Funcionalidade implementada no botão "Alimentar", "Brincar" e "Dormir".
- [x] **Loop de Jogo Eficiente:** O loop principal é controlado por `requestAnimationFrame` e `DeltaTime`, garantindo que a lógica do tempo seja consistente e não dependa da taxa de quadros do monitor.
- [x] **Condição de Fim de Jogo:** O loop é interrompido quando a Fome atinge 100, encerrando o jogo.

---

## 🛠️ Tecnologias Utilizadas

* **HTML5:** Para a estrutura e semântica do conteúdo.
* **CSS3:** Para a estilização, layout e efeitos visuais como o zoom nos botões.
* **JavaScript (ES6+):** Para toda a lógica do jogo, manipulação do DOM e gerenciamento de estado, sem frameworks ou bibliotecas externas.

---

## 🚀 Como Executar o Projeto

Este projeto não requer nenhuma dependência ou processo de build. Basta seguir os passos:

1.  **Clone o repositório:**
    ```bash
    git clone [https://github.com/EveeOliveira/tamagotchi.git](https://github.com/EveeOliveira/tamagotchi.git)
    ```

2.  **Navegue até a pasta do projeto:**
    ```bash
    cd seu-repositorio
    ```

3.  **Abra o arquivo `index.html` no seu navegador de preferência.**

Pronto! O bichinho virtual já estará esperando por seus cuidados.

---

## 📁 Estrutura do Projeto

O projeto está organizado da seguinte forma para manter a clareza e a separação de responsabilidades:

```
/
├── 📂 src
│   ├── 📂 assets/
│   ├── 📂 classes/
│   │   └── Pet.js        # Classe que define o comportamento do Pet
│   ├── index.js          # Lógica principal do jogo (game loop)
│   └── style.css         # Folha de estilos principal
├── index.html            # Arquivo principal da aplicação (raiz)
└── README.md             # Este arquivo
```

---

## 🎯 Próximos Passos (Roadmap)

A jornada do Tamagotchi.js está apenas começando! Os próximos passos incluem:

- [ ] **Evolução do Pet:** Implementar um ciclo de vida onde o pet cresce e evolui com o tempo.
- [ ] **Mais Interações:** Adicionar as ações de Limpar e Curar.
- [ ] **Minigames:** Tornar a ação "Brincar" um minigame interativo.
- [ ] **Sons e Música:** Adicionar efeitos sonoros para as ações e uma música de fundo.
- [ ] **Persistência de Dados:** Salvar o estado do jogo no `localStorage` para que o progresso não seja perdido ao fechar a aba.
