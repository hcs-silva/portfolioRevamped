# Hernâni Silva · Portfólio estático

Usa Node 24 para desenvolvimento e compilação. Executa `npm ci`, depois `npm run dev`. Para produção executa `npm run build`. Só a pasta dist é publicada. Não são necessárias credenciais nem base de dados.

Edita profile.ts para projetos e experiência, languages.ts para traduções e public para CVs e fotografia. A fotografia é a versão A tratada com IA. Os PDFs incluem o telefone. Os links de projeto só aparecem quando o campo url está preenchido.

## Netlify Forms

1. Abre o projeto na Netlify. Em Forms, ativa Enable form detection se estiver desativado. É preciso publicar novamente depois de ativar a deteção.
2. Para manter o endereço existente, usa o mesmo projeto. Em Deploys, arrasta a pasta descompactada que contém index.html e assets do pacote estático. Isto substitui o site publicado. Para testar em separado, cria um projeto de teste e ativa a deteção antes de repetir o deploy.
3. Como alternativa para publicação contínua, coloca o código fonte na raiz do repositório ligado. O netlify.toml define npm run build e dist. Confirma o ramo ligado antes de fazer push. Num projeto com Git ligado, o próximo deploy automático pode substituir uma publicação manual.
4. Confirma em Forms que aparece contact. O formulário HTML oculto em index.html permite que o serviço reconheça os campos antes de o React arrancar. Contact.tsx envia os dados codificados por POST para /. Mantém os nomes dos campos iguais nos dois ficheiros. bot-field deve ficar vazio e serve para filtrar spam.
5. Em Project configuration → Notifications → Emails and webhooks → Form submission notifications, escolhe Add notification → Email notification. Seleciona contact, indica o email de destino e guarda.
6. No domínio publicado, envia uma mensagem de teste com um email válido. Confirma em Forms → contact e na caixa de correio. Verifica também Spam. Se houver erro 404 ou 405, confirma a deteção e repete o deploy da pasta correta. Se a mensagem aparecer no painel mas faltar o email, revê a notificação.
7. Revê os limites do teu plano, o aviso de privacidade e a retenção dos dados. Elimina as mensagens de teste.

O Vite local não recebe mensagens. Para os testes simulados, usa Chromium em /usr/bin/chromium e executa `npm run preview -- --host 127.0.0.1 --port 3054` após compilar. Noutro terminal executa `npm run verify`.

[Documentação de configuração](https://docs.netlify.com/manage/forms/setup/) · [Notificações](https://docs.netlify.com/manage/forms/notifications/)
