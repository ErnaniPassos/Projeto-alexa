FROM node:24.24.0-bookworm-slim

# Diretório de trabalho
WORKDIR /app

# Instalação do pnpm
RUN npm install -g pnpm@10.33.0

# Dependências do sistema para o Prisma
RUN apt-get update \
    && apt-get install -y --no-install-recommends openssl \
    && rm -rf /var/lib/apt/lists/*

# Arquivos de dependências
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

# Instalação das dependências
RUN pnpm install --frozen-lockfile

# Configuração do Prisma
COPY --chown=node:node prisma ./prisma
COPY --chown=node:node prisma7.config.ts ./

# Copia o código-fonte
COPY --chown=node:node src ./src

# Gera o Prisma Client
RUN DATABASE_URL="postgresql://localhost:5432/alexa_db" \
    pnpm exec prisma generate --config prisma7.config.ts

# Ambiente de produção
ENV NODE_ENV=production

# Executa com usuário sem privilégios administrativos
USER node

# Porta da aplicação
EXPOSE 3336

# Inicialização do servidor
CMD ["node", "src/server.js"]