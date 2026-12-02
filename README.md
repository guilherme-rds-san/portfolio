# Portfólio: Guilherme Ribeiro dos Santos

Site do meu portfólio e da TechGRB, publicado em **[techgrb.com](https://techgrb.com)**.

Site 100% estático (o único JavaScript destaca no menu e no índice a seção que está sendo lida), gerado com **Astro** e servido por **nginx** num container Docker.

## Tecnologias

- [Astro 7](https://astro.build): páginas e estudos de caso em Markdown (content collections com schema validado)
- CSS próprio, sem framework; fontes Instrument Serif, Instrument Sans e JetBrains Mono auto-hospedadas
- Imagens otimizadas no build (AVIF e WebP)
- Docker em dois estágios: build em `node:24-alpine`, publicação em `nginx:1.29-alpine` com `/healthz`
- Deploy contínuo no Coolify, atrás do Cloudflare

## Estrutura

| Caminho | Conteúdo |
|---|---|
| `src/conteudo/perfil.ts` | Perfil, serviços, habilidades, experiência, formação e contatos |
| `src/projetos/*.md` | Um estudo de caso por arquivo |
| `src/pages/` | Página inicial, página de cada projeto e 404 |
| `src/components/` | Cabeçalho, rodapé, diagrama de camadas e ícones |
| `Dockerfile`, `nginx.conf` | Imagem de produção |

## Rodar localmente

```bash
npm install
npm run dev      # servidor de desenvolvimento
npm run build    # gera o site estático em dist/
```

Com Docker:

```bash
docker build -t portfolio .
docker run --rm -p 8080:80 portfolio   # http://localhost:8080
```

## Licença

O código pode servir de referência. Os textos, a foto e os estudos de caso são meus e não podem ser reutilizados.
