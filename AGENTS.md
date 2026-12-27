# TabNewsIA

## Stack

- Next.js (App Router), React
- JavaScript (sem TypeScript)

## Comandos

- `npm run dev`: servidor de desenvolvimento
- `npm run build`: build de produção
- `npm run start`: serve o build de produção
- `npm run lint`: verifica o código com ESLint
- `npm run format`: formata os arquivos com Prettier
- `npm run format:check`: verifica a formatação sem alterar arquivos

## Pre-commit

O Husky roda o lint-staged a cada commit: ESLint e Prettier corrigem os arquivos
em stage, e o commit é bloqueado se sobrar algum erro ou aviso do ESLint. Os
hooks são instalados pelo `npm install`.

## Servidores locais

- Faça o bind em `127.0.0.1`, para não expor a pasta do projeto (incluindo `.git`)
  na rede.
