GAMEHUB — PROJETO ESCOLAR
=========================

O que este projeto faz
- Mostra uma página escolar inspirada em interfaces de jogos.
- Registra apelido fictício e horário em um banco compartilhado Supabase.
- Não pede nem armazena senha de Roblox ou senha fictícia.
- Tem painel administrativo separado em admin.html.

IMPORTANTE
Este pacote ainda NÃO está publicado e não está conectado a um banco.
Para que alunos de diferentes aparelhos compartilhem os registros, configure
Supabase e publique os arquivos em um serviço de hospedagem estática.

ETAPA 1 — Criar banco de dados
1. Com o professor/responsável, crie um projeto no Supabase.
2. Abra SQL Editor e execute o conteúdo de database.sql.
3. Antes de executar, troque professor@escola.com pelo e-mail autorizado.
4. Em Authentication > URL Configuration, configure a URL do site depois
   de publicar. Em Authentication > Providers, deixe Email habilitado.
5. Em Authentication > Users, confirme que o acesso do professor será feito
   pelo e-mail autorizado. Configure SMTP se o projeto exigir envio de e-mail.

ETAPA 2 — Conectar o site
1. No painel Supabase, abra Project Settings > API.
2. Copie Project URL e a chave anon/public (NUNCA service_role).
3. Cole os valores em config.js nos campos indicados.
4. Não compartilhe senha de administrador nem chaves secretas.

ETAPA 3 — Publicar
Publique os arquivos index.html, admin.html, styles.css, app.js e config.js
em um host de sites estáticos (por exemplo, Netlify ou Vercel).
Mantenha database.sql e este README fora da pasta pública, se possível.
Depois de publicar, teste com apelidos fictícios em dois aparelhos diferentes.

ENDEREÇOS
- Página dos alunos: https://SEU-SITE/
- Painel do professor: https://SEU-SITE/admin.html

PRIVACIDADE E LIMITAÇÕES
- Avise os alunos e o professor sobre o que será registrado.
- Use apenas apelidos inventados, sem nome completo, e-mail, telefone ou
  usuário Roblox.
- O painel mostra envios, não comprova que cada apelido corresponde a uma
  pessoa diferente.
- Não use este protótipo para coletar credenciais, senhas ou dados pessoais.
- Combine com o professor a retenção e exclusão dos registros após a avaliação.
