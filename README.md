# Método Pudim · Histórias com IA

Oficina de animação em português. Uma história de 18 segundos mostra como dividir uma ideia em pedido, ação e revelação. Os três quadros abrem o filme diretamente na cena escolhida.

A oficina monta um roteiro e um prompt a partir de três campos. Funciona no navegador sem conta, API ou envio das ideias para um servidor. Os guias complementares têm links externos para a Hotmart.

## Publicação no GitHub Pages

1. Abra [Settings → Pages](https://github.com/JiyuHenko/metodo-videos/settings/pages).
2. Em **Build and deployment**, selecione **Deploy from a branch**.
3. Selecione a branch **main**, a pasta **/ (root)** e clique em **Save**.
4. Acompanhe a publicação em [Actions](https://github.com/JiyuHenko/metodo-videos/actions). Quando terminar, abra [a oficina](https://jiyuhenko.github.io/metodo-videos/).

O site usa caminhos relativos e inclui `.nojekyll`. Não há domínio personalizado configurado. Consulte a [documentação do GitHub Pages](https://docs.github.com/pt/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) e os [limites de uso](https://docs.github.com/pt/pages/getting-started-with-github-pages/github-pages-limits).

## Edição

- [index.html](index.html) contém os textos, links externos, valores dos guias e perguntas frequentes. Ao alterar o preço de um guia, atualize também o rótulo acessível do botão.
- [site.css](assets/site.css) define as cores e os estilos para celular e computador.
- [site.js](assets/site.js) controla o vídeo e a oficina. Edite a lista `ideas` para incluir mais personagens e surpresas.
- Os capítulos do [vídeo](assets/pudim.mp4) começam em 0, 6 e 11 segundos. Ao trocar o arquivo, confira os atributos `data-start`, os links dos capítulos, as legendas, as miniaturas e a descrição.
- Para testar a página, execute `python -m http.server 8000 --bind 127.0.0.1` na raiz e abra `http://127.0.0.1:8000/`.

Este repositório é público. Guarde PDFs completos, ZIPs, a skill, modelos 3D, projetos editáveis e credenciais fora dele.

A tipografia usa [Bricolage Grotesque](assets/OFL-BricolageGrotesque.txt) e [DM Sans](assets/OFL-DMSans.txt), ambas sob a SIL Open Font License.

