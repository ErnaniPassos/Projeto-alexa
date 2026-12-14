# 🎙️ Alexa — Resumo de Notícias Diário

Skill personalizada para Amazon Alexa, desenvolvida para disponibilizar
um resumo diário de notícias por meio de comandos de voz, integrando
desenvolvimento backend, inteligência artificial e automação.

🚧 **Status: Em desenvolvimento — V1**

## 🎯 Objetivo

Facilitar o acompanhamento das principais notícias do dia, oferecendo
uma experiência acessível, personalizada e integrada à rotina do usuário.

O projeto nasce de uma necessidade real de consumir informações
relevantes sem depender constantemente de telas ou realizar buscas
em diferentes fontes.

## 💡 Como funciona

O usuário poderá solicitar seu resumo diário utilizando o comando:

> Alexa, abrir resumo de notícias.

A Alexa deverá narrar cinco notícias selecionadas e resumidas,
contemplando os seguintes assuntos:

- Inteligência artificial, agentes e automações.
- Desenvolvimento web e tecnologia.
- Negócios, vendas e marketing digital.
- Notícias locais, regionais e nacionais.

## 🏗️ Arquitetura planejada

```mermaid
flowchart TD
    A[Fontes de notícias] --> B[n8n]
    B --> C[Inteligência Artificial]
    C --> D[PostgreSQL]
    E[Amazon Alexa] -->|HTTPS| F[API Node.js]
    F -->|Consulta| D
    D -->|Resumo disponível| F
    F -->|Resposta SSML| E
```

A coleta e o processamento das notícias ocorrerão antecipadamente,
permitindo que a API disponibilize o último resumo armazenado
quando solicitado pelo usuário.

## 🛠️ Tecnologias

| Tecnologia              | Finalidade                    | Status       |
| ----------------------- | ----------------------------- | ------------ |
| Node.js 24 LTS          | Ambiente de execução          | Implementado |
| Express                 | Servidor HTTP                 | Implementado |
| Alexa Skills Kit SDK    | Integração com Alexa          | Implementado |
| Docker                  | Containerização               | Implementado |
| Docker Compose          | Gerenciamento dos serviços    | Implementado |
| pnpm                    | Gerenciamento de dependências | Implementado |
| ESLint                  | Qualidade de código           | Implementado |
| Prettier                | Padronização de código        | Implementado |
| Node Test Runner        | Testes automatizados          | Implementado |
| PostgreSQL              | Persistência dos resumos      | Planejado    |
| n8n                     | Automação da coleta           | Planejado    |
| Inteligência Artificial | Seleção e resumo das notícias | Planejado    |
| VPS Linux               | Hospedagem em produção        | Planejado    |

## 📂 Estrutura do projeto

| Diretório           | Responsabilidade                            |
| ------------------- | ------------------------------------------- |
| `api/`              | Backend da aplicação                        |
| `api/src/`          | Código-fonte                                |
| `api/src/handlers/` | Tratamento das solicitações da Alexa        |
| `api/tests/`        | Testes automatizados                        |
| `automacoes/`       | Fluxos de automação do n8n                  |
| `infraestrutura/`   | Configurações do Docker Compose             |
| `.vscode/`          | Padronização do ambiente de desenvolvimento |

## 🚀 Executando o projeto

### Pré-requisitos

- Node.js 24.24.0
- pnpm 10.33.0
- Git
- Docker e Docker Compose para execução em container
- Conta Amazon Developer com uma Skill personalizada

### 1. Clonar o repositório

```bash
git clone https://github.com/ErnaniPassos/Projeto-alexa.git
cd Projeto-alexa
```

### 2. Instalar as dependências

```bash
pnpm --dir api install --frozen-lockfile
```

### 3. Configurar as variáveis de ambiente

```bash
cp api/.env.example api/.env
```

Preencha o arquivo `api/.env` com as configurações do ambiente.

```env
NODE_ENV=development
PORT=3336
ALEXA_SKILL_ID=seu_skill_id
```

### 4. Executar em desenvolvimento

```bash
pnpm --dir api dev
```

A API estará disponível em:

http://localhost:3336/health

### 5. Executar com Docker

Encerre o servidor local antes de iniciar o container para
liberar a porta 3336.

```bash
docker compose -f infraestrutura/docker-compose.yml up -d --build
```

Consultar o estado dos serviços:

```bash
docker compose -f infraestrutura/docker-compose.yml ps
```

Consultar os logs:

```bash
docker logs projeto-alexa-api
```

Encerrar os serviços:

```bash
docker compose -f infraestrutura/docker-compose.yml down
```

## 🌐 Endpoints

| Método | Rota      | Descrição                           |
| ------ | --------- | ----------------------------------- |
| GET    | `/health` | Verifica a disponibilidade da API   |
| POST   | `/alexa`  | Recebe solicitações da Amazon Alexa |

### Exemplo de resposta do Health Check

```json
{
  "status": "ok",
  "service": "alexa-noticias-api",
  "environment": "development"
}
```

## 🧪 Testes e qualidade de código

O projeto utiliza testes automatizados com o módulo nativo
`node:test`, além de ESLint e Prettier para manter a qualidade
e a consistência do código.

| Comando                   | Finalidade                               |
| ------------------------- | ---------------------------------------- |
| `pnpm --dir api dev`      | Desenvolvimento local                    |
| `pnpm --dir api start`    | Inicialização da aplicação               |
| `pnpm --dir api lint`     | Análise estática                         |
| `pnpm --dir api lint:fix` | Correções automáticas                    |
| `pnpm --dir api format`   | Formatação do código                     |
| `pnpm --dir api test`     | Execução dos testes                      |
| `pnpm --dir api validate` | Validação de código, formatação e testes |

## 🔐 Segurança

- Variáveis de ambiente separadas do código-fonte.
- Arquivos sensíveis excluídos do versionamento.
- Validação do identificador da Skill.
- Validação da assinatura das solicitações da Alexa.
- Verificação do horário das requisições.
- Container executado com usuário sem privilégios administrativos.
- Porta do container publicada apenas no localhost.
- Comunicação externa via HTTPS prevista para produção.

## 📋 Roadmap — V1

### Configuração e desenvolvimento

- [x] Cadastro no Amazon Developer.
- [x] Criação da Skill personalizada.
- [x] Configuração do idioma português brasileiro.
- [x] Configuração do nome de invocação.
- [x] Desenvolvimento da API Node.js.
- [x] Integração com Alexa Skills Kit SDK.
- [x] Implementação da resposta de abertura.
- [x] Teste automatizado da abertura da Skill.
- [x] Padronização com ESLint e Prettier.
- [x] Containerização com Docker.
- [x] Validação local do container.
- [x] Versionamento no GitHub.

### Infraestrutura e integração

- [ ] Deploy em VPS Linux.
- [ ] Configuração do proxy reverso.
- [ ] Configuração do certificado SSL.
- [ ] Integração do endpoint HTTPS com a Amazon Alexa.
- [ ] Teste no simulador da Alexa.
- [ ] Teste em dispositivo Echo Dot.

### Inteligência artificial e automação

- [ ] Integração com PostgreSQL.
- [ ] Definição das fontes de notícias.
- [ ] Automação da coleta com n8n.
- [ ] Seleção das notícias com inteligência artificial.
- [ ] Geração dos resumos para narração.
- [ ] Controle de notícias duplicadas.
- [ ] Armazenamento do resumo diário.
- [ ] Agendamento das atualizações.
- [ ] Validação do fluxo completo.

## 👨‍💻 Autor

**Ernani Ferreira dos Passos**

Desenvolvedor de soluções digitais com foco em desenvolvimento
web, inteligência artificial e automação de processos.

- [GitHub](https://github.com/ErnaniPassos)
- [HP Soluções Digitais Inteligentes](https://hpsolucoesinteligentes.netlify.app)
