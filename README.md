# SmartCash - Seu Dashboard Financeiro Inteligente

Um dashboard financeiro pessoal leve, interativo e que funciona diretamente no navegador, desenvolvido como parte do desafio **Fase 2 - Projeto 3** promovido pela SOFTEX, NÚCLEO CAMPINAS e trendsIT.

O SmartCash permite registrar entradas e saídas, calculando o saldo automaticamente e salvando o histórico de transações de forma persistente utilizando recursos nativos do navegador.

## 🚀 Tecnologias Aplicadas

Este projeto foi construído como uma SPA (Single Page Application) focada em lógica pura e manipulação de DOM:

* **HTML5 & CSS3:** Estruturação semântica e estilização responsiva.
* **JavaScript Vanilla:** Lógica de negócio, manipulação de eventos e atualização do DOM em tempo real, sem uso de frameworks.
* **LocalStorage (Web Storage API):** Persistência de dados (JSON) para não perder as informações ao recarregar a página.

## ⚙️ Funcionalidades Implementadas

* **Gestão de Transações:** Formulário interativo para adição de receitas (entradas) e despesas (saídas).
* **Cálculo Dinâmico:** Atualização instantânea dos cards de resumo (Entradas, Saídas e Saldo Total) utilizando métodos de array de alta ordem (`.filter()` e `.reduce()`).
* **Persistência de Dados:** Salvamento automático das transações no navegador, recuperando o estado da aplicação entre sessões.
* **Exclusão de Registros:** Possibilidade de apagar itens do extrato (CRUD parcial) mantendo as referências com identificadores únicos (UUID).
* **Prevenção de Erros:** Validação básica para impedir a inserção de campos vazios ou transações inválidas.

## 👨‍💻 Autor e Créditos

**Lucas Satoshi Cipriano Oikawa**  
*Desenvolvedor Front-End Full Stack e Analista de Sistemas*

* 🌐 **Portfólio Web:** [lucas-satoshi.github.io](https://lucas-satoshi.github.io/)
* 💻 **GitHub:** [@lucas-satoshi](https://github.com/lucas-satoshi)
* 💼 **LinkedIn:** [in/lucas-oikawa](https://www.linkedin.com/in/lucas-oikawa/)
* 📚 **Currículo Lattes:** [Acessar Lattes](http://lattes.cnpq.br/8887073539480367)
* 📸 **Instagram:** [@lucas.satoshi](https://www.instagram.com/lucas.satoshi/)
* 💬 **WhatsApp:** [(18) 99734-6625](https://wa.me/5518997346625)

---
*Projeto desenvolvido para consolidação de lógica de programação, algoritmos e controle de estado em aplicações front-end.*