FROM node:24.24.0-bookworm-slim

# Diretório de trabalho
WORKDIR /app

# Instalação do pnpm
RUN npm install -g pnpm@10.33.0

# Arquivos de dependências
COPY package.json pnpm-lock.yaml ./

# Instala somente dependências de produção
RUN pnpm install --prod --frozen-lockfile

# Copia o código-fonte
COPY --chown=node:node src ./src

# Ambiente de produção
ENV NODE_ENV=production

# Executa com usuário sem privilégios administrativos
USER node

# Porta da aplicação
EXPOSE 3336

# Inicialização do servidor
CMD ["node", "src/server.js"]