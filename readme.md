<!--START_SECTION:header-->
<div align="center">
  <img 
    alt="QR Code Generator" 
    src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=projeto-qrcode-ecommerce" 
    width="200px" 
    style="border-radius: 10px; margin: 20px 0;"
  />
  
  # 📱 Gerador de QR Code para E-commerce
  
  <p>
    Um kit robusto e escalável de utilidades Node.js para geração de QR codes e senhas seguras, construído com arquitetura em camadas para facilitar manutenção e expansão.
  </p>
</div>


<!--END_SECTION:header-->

## 📋 Índice

- [Sobre o Projeto](#-sobre-o-projeto)
- [Funcionalidades](#-funcionalidades)
- [Tecnologias](#-tecnologias)
- [Pré-requisitos](#-pré-requisitos)
- [Instalação](#-instalação)
- [Como Usar](#-como-usar)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Arquitetura](#-arquitetura)
- [Contribuindo](#-contribuindo)
- [Licença](#-licença)

---

## 💻 Sobre o Projeto

Este projeto é um **kit de utilidades escalável** desenvolvido para e-commerce, com foco em:

- ✅ **Geração de QR Codes** para produtos e transações
- 🔐 **Geração de Senhas Seguras** com validação de caracteres permitidos
- 📐 **Arquitetura em Camadas** para facilitar manutenção e expansão
- 🚀 **Escalabilidade** pronta para novas features

O projeto segue boas práticas de desenvolvimento Node.js com separação clara de responsabilidades, permitindo que novas funcionalidades sejam adicionadas facilmente sem impactar o código existente.

## ✨ Funcionalidades

- 📱 **Gerador de QR Code**: Converte dados em códigos QR com diversos formatos
- 🔑 **Gerador de Senhas**: Cria senhas seguras com caracteres permitidos configuráveis
- 🏗️ **Arquitetura Modular**: Estrutura em camadas (services, handlers, utilities)
- ⚙️ **Configuração Flexível**: Schemas de prompts reutilizáveis
- 📦 **Sem Dependências Externas de Banco**: Funciona com armazenamento em arquivos ou memória

## 🛠️ Tecnologias

<div align="center">

| Tecnologia | Descrição | Versão |
|-----------|-----------|---------|
| **Node.js** | Runtime JavaScript | 18.0+
| **JavaScript (ES6+)** | Linguagem de programação | Padrão |
| **QR Code Library** | Geração de QR codes | Conforme package.json |
| **NPM** | Gerenciador de pacotes | 9+

</div>

## 📚 Pré-requisitos

Antes de iniciar, você deve ter conhecimento básico em:

- ✅ **Lógica de Programação**: conceitos fundamentais
- ✅ **JavaScript Básico**: variáveis, funções, arrays, objetos
- ✅ **Node.js Básico**: entendimento de módulos e como executar scripts
- ✅ **NPM**: instalação e gerenciamento de dependências
- ✅ **Variáveis de Ambiente (.env)**: como configurar e usar

### Requisitos do Sistema

```bash
# Verificar versão do Node.js instalada
node --version  # Mínimo: v18.0.0

# Verificar versão do NPM
npm --version   # Mínimo: v9.0.0
```

## 🚀 Instalação

### 1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/projeto-qrcode.git
cd projeto-qrcode
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure as variáveis de ambiente (opcional)

Crie um arquivo `.env` na raiz do projeto:

```env
NODE_ENV=development
# Adicione outras configurações conforme necessário
```

## 💡 Como Usar

### Iniciar o Projeto

```bash
npm start
```

Isso executará o arquivo `src/index.js`, que é o ponto de entrada do projeto.

### Exemplos de Uso

#### Gerar um QR Code

```javascript
const qrCodeService = require('./src/services/qr-code/create');

const qrCode = qrCodeService('https://exemplo.com');
console.log(qrCode);
```

#### Gerar uma Senha Segura

```javascript
const passwordService = require('./src/services/password/create');

const password = passwordService(12);  // 12 caracteres
console.log(password);
```

## 📁 Estrutura do Projeto

```
projeto-qrcode/
├── src/
│   ├── index.js                          # Arquivo principal
│   ├── prompts-schema/
│   │   ├── prompt-schema-main.js         # Schema do menu principal
│   │   └── prompt-schema-qrcode.js       # Schema de prompts do QR Code
│   └── services/
│       ├── qr-code/
│       │   ├── create.js                 # Lógica de criação de QR Code
│       │   └── handle.js                 # Handler de requisições do QR Code
│       └── password/
│           ├── create.js                 # Lógica de criação de senha
│           ├── handle.js                 # Handler de requisições de senha
│           └── utils/
│               └── permitted-characters.js # Caracteres permitidos
├── docs/
│   └── arquitetura.tldr                  # Resumo da arquitetura
├── package.json                          # Dependências do projeto
├── README.md                             # Este arquivo
└── .gitignore                            # Arquivos ignorados no Git
```

## 🏗️ Arquitetura

O projeto segue uma **arquitetura em camadas**:

```
┌─────────────────────────────────────┐
│      Prompts & Interface (CLI)      │  ← Interação com usuário
├─────────────────────────────────────┤
│         Handlers / Controllers       │  ← Orquestração
├─────────────────────────────────────┤
│        Services (Business Logic)     │  ← Lógica de negócio
├─────────────────────────────────────┤
│      Utilities & Helpers             │  ← Funções auxiliares
└─────────────────────────────────────┘
```

### Componentes Principais

- **Prompts Schema**: Define as interações e entrada de dados do usuário
- **Handlers**: Coordenam fluxo entre interface e lógica de negócio
- **Services**: Implementam a lógica de negócio (QR Code, Senhas)
- **Utilities**: Funções reutilizáveis (validação, caracteres permitidos)

## 🎯 Objetivos de Aprendizado

Após concluir este projeto, você será capaz de:

- ✅ Criar projetos Node.js estruturados e escaláveis
- ✅ Gerenciar múltiplas dependências de forma eficiente
- ✅ Pensar em termos de arquitetura por camadas
- ✅ Trabalhar com prompts e entrada interativa de dados
- ✅ Implementar padrões de design em Node.js
- ✅ Organizar código em módulos reutilizáveis

## 🤝 Contribuindo

Contribuições são bem-vindas! Para contribuir:

1. **Fork** o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um **Pull Request**

### Diretrizes de Contribuição

- Mantenha o código limpo e bem documentado
- Siga o padrão de arquitetura em camadas
- Adicione testes para novas funcionalidades
- Atualize o README.md se necessário

## 📝 Licença

Este projeto está licenciado por **https://github.com/digitalinnovationone** - acesse os termos de licensa para mais detalhes.

---


## 🎓 Créditos

 <strong>Projeto desenvolvido como parte do programa de educação da **Digital Innovation One (DIO), na formação dev node.js, pelo professor felipe Aguiar** </strong>





<!--END_SECTION-->
