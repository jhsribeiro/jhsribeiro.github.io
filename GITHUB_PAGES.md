# Publicação estática no GitHub Pages

O portfólio usa Next.js App Router, TypeScript e Tailwind CSS. Não requer servidor ou banco de dados. A prévia do Make usa Vite com o mesmo componente do site.

1. Execute `pnpm install`.
2. Para um repositório de projeto, execute `PAGES_BASE_PATH=/nome-do-repositorio pnpm build`. Para um domínio próprio ou repositório `usuario.github.io`, use `pnpm build`.
3. Publique o conteúdo de `out/` usando GitHub Actions com `actions/upload-pages-artifact` e `actions/deploy-pages`. Configure Pages para GitHub Actions nas configurações do repositório.
4. Caso publique por branch em vez de Actions, inclua um arquivo `.nojekyll` na raiz do conteúdo publicado.

O tema é salvo apenas no navegador, quando o armazenamento está disponível. Não há formulários, rastreamento nem persistência em backend. Os links de certificados levam à pasta fornecida, e os links do GitHub ao perfil (não foram fornecidas URLs de repositórios individuais).
