# Método Pudim · Histórias com IA

Oficina de animação em português. Uma história de 18 segundos mostra como dividir uma ideia em pedido, ação e revelação. Os três quadros abrem o filme diretamente na cena escolhida.

A oficina monta um roteiro e um prompt a partir de três campos. Funciona no navegador sem conta, API ou envio das ideias para um servidor. Os guias complementares têm links externos para a Hotmart.

## Publicação no GitHub Pages

O endereço principal da [oficina](https://metodopudim.com.br/) é `metodopudim.com.br`. A publicação usa a raiz da branch `main`. O arquivo `CNAME` contém o domínio principal, sem protocolo ou caminho.

Confira o campo **Custom domain** em [Settings → Pages](https://github.com/JiyuHenko/metodo-videos/settings/pages). O domínio raiz usa os quatro registros A indicados na [documentação do GitHub Pages](https://docs.github.com/pt/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). O CNAME de `www` aponta para `jiyuhenko.github.io`. Após a emissão do certificado, mantenha **Enforce HTTPS** ativo.

O site usa caminhos relativos e inclui `.nojekyll`. Acompanhe as publicações em [Actions](https://github.com/JiyuHenko/metodo-videos/actions) e consulte os [limites de uso](https://docs.github.com/pt/pages/getting-started-with-github-pages/github-pages-limits).

## Edição

- [index.html](index.html) contém os textos, links externos, valores dos guias e perguntas frequentes. Ao alterar o preço de um guia, atualize também o rótulo acessível do botão.
- [site.css](assets/site.css) define as cores e os estilos para celular e computador.
- [site.js](assets/site.js) controla o vídeo e a oficina. Edite a lista `ideas` para incluir mais personagens e surpresas.
- Os capítulos do [vídeo](assets/pudim.mp4) começam em 0, 6 e 11 segundos. Ao trocar o arquivo, confira os atributos `data-start`, os links dos capítulos, as legendas, as miniaturas e a descrição.
- Para testar a página, execute `python -m http.server 8000 --bind 127.0.0.1` na raiz e abra `http://127.0.0.1:8000/`.

Este repositório é público. Guarde PDFs completos, ZIPs, a skill, modelos 3D, projetos editáveis e credenciais fora dele.

A tipografia usa [Bricolage Grotesque](assets/OFL-BricolageGrotesque.txt) e [DM Sans](assets/OFL-DMSans.txt), ambas sob a SIL Open Font License.

