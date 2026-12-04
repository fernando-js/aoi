# AOI – Anestesia Orientada à Imagem

Site institucional para `https://aoi.med.br/`. React gera o HTML durante o build e o Vite empacota o CSS, as fontes e o script do menu móvel. A hospedagem serve os arquivos estáticos.

## Preencher os dados da clínica

Edite `src/config.js` e confirme a razão social, a identificação do responsável técnico, o CNPJ, a cidade, o endereço e os convênios. Na lista `formacao`, acrescente os dados de residência e titulação que quiser exibir.

Preencha ao menos um canal de contato para habilitar os botões de atendimento. Informe o WhatsApp com DDI e DDD, usando apenas números. `telefoneExibicao` é opcional e define como o número do WhatsApp aparece na página. O Instagram aceita o nome de usuário com ou sem `@`. Campos vazios são omitidos e, sem um canal informado, a seção Contato indica que os canais serão divulgados em breve.

## Gerar e conferir o pacote

Use Node.js 20.19+ na série 20 ou Node.js 22.12+.

```sh
npm ci
npm run lint
npm run build
npm run preview
```

Abra o endereço mostrado no terminal. Confira os textos e os links de contato. Para editar com o servidor de desenvolvimento, use `npm run dev`. Os textos estão em `src/App.jsx` e os estilos em `src/App.css`.

O site compilado fica em `dist/`. No macOS ou Linux, use estes comandos para recriar o ZIP de publicação, com `.htaccess` e `index.html` na raiz do arquivo.

```sh
cd dist
zip -X -FS -r ../aoi-hostinger.zip .
```

## Publicar na Hostinger

1. No hPanel, abra o **Gerenciador de Arquivos** do site `aoi.med.br` e selecione `public_html`. Se já houver um site nessa pasta, faça um backup antes de substituir arquivos.
2. Envie `aoi-hostinger.zip` e extraia o conteúdo. Confirme que `index.html`, `.htaccess`, `favicon.svg` e a pasta `assets` estão diretamente em `public_html`. Se o painel criar uma subpasta, mova o conteúdo dela para `public_html`. Remova o ZIP do diretório público quando concluir. [Gerenciador de Arquivos da Hostinger](https://www.hostinger.com/support/1869114-how-to-upload-backups-with-file-manager-in-hostinger/)
3. Se o domínio ainda precisar ser conectado, use os valores de DNS informados pelo hPanel. Se o domínio já usa e-mail, preserve os registros de e-mail na zona DNS que ficará ativa. [Configurar domínio externo](https://www.hostinger.com/support/1583408-can-external-domains-be-hosted-at-hostinger/)
4. Confirme que o certificado está ativo no hPanel e que o site abre em `https://aoi.med.br/`. Confira também se `http://aoi.med.br/` redireciona para HTTPS. [HTTPS na Hostinger](https://www.hostinger.com/support/1583201-how-to-enable-or-disable-https-for-your-website-at-hostinger/)
