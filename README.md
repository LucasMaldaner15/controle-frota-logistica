🚛 Console de Controle de Frota Logística

Sistema web desenvolvido para o monitoramento em tempo real de veículos e gerenciamento de cargas e entregas logísticas.

👨‍💻 Autores

Lucas de Siqueira Maldaner

Aldair José de Siqueira Junior

🔗 Acesso ao Projeto

Aplicação Online (GitHub Pages): https://lucasmaldaner15.github.io/controle-frota-logistica/

Repositório: https://github.com/lucasmaldaner15/controle-frota-logistica

📋 Funcionalidades

1. Controle de Veículos

Cadastro de Frota: Registro de novos veículos informando placa (com formatação automática em letras maiúsculas), modelo, motorista responsável e status operacional (Disponível, Em Trânsito ou Manutenção).

Visualização em Cards: Exibição dinâmica da frota cadastrada com destaque visual em alerta vermelho para veículos que estão em Manutenção.

2. Monitoramento de Entregas

Registro de Cargas: Associação de novas entregas a um veículo previamente cadastrado na frota, informando destino, valor da carga e prazo de entrega.

Formatação Automática: Exibição dos valores monetários no padrão brasileiro (R$) e datas formatadas (DD/MM/AAAA), vinculando automaticamente o veículo e o motorista responsáveis pela carga.

🛠️ Tecnologias Utilizadas

HTML5: Estruturação semântica da interface e formulários.

CSS3: Estilização responsiva com Grid Layout, Flexbox e indicadores visuais de status.

JavaScript (ES6+): Manipulação dinâmica do DOM, eventos de formulário, sincronização entre módulos e persistência de dados no navegador (localStorage).

📁 Estrutura de Arquivos

controle-frota-logistica/
├── index.html   # Estrutura principal da aplicação
├── style.css    # Estilos, layout responsivo e temas dos cards
├── script.js    # Lógica de cadastro, renderização e armazenamento
└── README.md    # Documentação do projeto


🚀 Como Executar Localmente

Clone este repositório ou faça o download dos arquivos.

Abra o arquivo index.html diretamente em qualquer navegador web moderno (Chrome, Edge, Firefox, etc.).
