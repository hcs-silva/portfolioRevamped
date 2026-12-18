# Hernâni Silva

## Desenvolvimento

Usar Node.js 24. O projeto também funciona com Node.js 22.12 ou superior.

```sh
npm ci
npm run dev
```

Abrir o site em http://localhost:3000.

## Deploy

Configurar o alojamento como serviço Node.js. Usar `npm ci --include=dev && npm run build` na fase de build e `npm start` no arranque. O serviço lê `PORT` e usa `3000` por defeito.

Se o build e o arranque ocorrerem em ambientes separados, levar `dist/`, `server.ts`, `profile.ts`, `package.json` e `package-lock.json` para o ambiente de execução. Nesse ambiente, instalar as dependências com `npm ci --omit=dev` antes de executar `npm start`.
Sem MONGODB_URI o perfil é lido de profile.ts. Para persistência, definir MONGODB_URI com o nome da base de dados antes de iniciar o servidor. A primeira leitura de /api/profile cria os documentos main (PT) e en (EN) conforme o idioma na coleção profiles. Depois editar os respetivos documentos e manter profile.ts atualizado como alternativa local. Todos os campos são públicos. O PDF original em public inclui o telefone.
## Verificação

Com o servidor de produção ativo, executar `node verify.mjs --no-screenshots` para testar os dois idiomas e os downloads em três larguras. O script usa `http://localhost:3018` e `/usr/bin/chromium` por defeito. Definir `PORTFOLIO_URL` e `CHROMIUM_PATH` para usar outro endereço ou executável do Chromium. Omitir `--no-screenshots` para atualizar as capturas.
O site usa react-i18next com inglês por defeito. Editar languages.ts para a interface e profile.ts para os textos do perfil. Os dois PDFs estão em public.
# portfolioRevamped
