---
ordem: 6
titulo: Plataforma de hospedagem de sites e sistemas para pequenos negócios
resumo: Plataforma para criar e hospedar sites e sistemas de pequenos negócios (oficinas, comércios, salões, prestadores de serviço) numa nuvem pública com custo mensal de infraestrutura zero, segura por padrão e com deploy automatizado.
papel: "Arquitetura da nuvem, segurança, desenvolvimento dos modelos de site e operação"
periodo: 2026 – atual, em construção
stack:
  - "Oracle Cloud (Always Free)"
  - "Ampere A1 (ARM)"
  - "Coolify"
  - "Docker"
  - "Cloudflare"
  - "MySQL HeatWave"
  - "Object Storage (API S3)"
  - "Astro"
  - "Django + htmx"
  - "Python"
  - "nginx"
  - "Bash"
area: Plataforma de hospedagem
proprio: false
---

## Contexto

Pequenos negócios precisam de presença na internet (um site com serviços, avaliações, mapa e WhatsApp) e, muitas vezes, de um sistema simples de gestão. As opções prontas costumam ter mensalidade alta para o porte deles ou entregam um site genérico. Montei esta plataforma para a TechGRB, empresa que fundei com um sócio, para entregar isso com qualidade de agência e custo de operação mínimo.

## O problema

- **Custo zero de verdade.** A nuvem escolhida tem um nível gratuito permanente, mas a conta precisa estar no modo pago para usar as máquinas ARM. Qualquer recurso fora do limite gratuito vira cobrança no cartão.
- **Muitos clientes numa máquina só.** Uma VM ARM (2 núcleos, 12 GB) precisa hospedar vários sites e sistemas isolados entre si.
- **Segurança sem equipe.** Tudo exposto na internet precisa estar protegido por padrão, sem depender de vigilância manual.
- **Entrega rápida.** Cada cliente novo precisa sair de um modelo pronto, só trocando conteúdo e identidade visual.

## A solução

### Infraestrutura

- VM ARM na Oracle Cloud com **Coolify** gerenciando os containers, os certificados e o deploy de cada cliente.
- Todo o tráfego web passa pelo **Cloudflare** (proxy, TLS Full strict). O firewall da nuvem só aceita HTTP/HTTPS vindo dos endereços do Cloudflare: acessar o servidor direto pelo IP não funciona.
- Banco **MySQL HeatWave** gerenciado, numa rede privada, aceitando conexões só do servidor de aplicação. Cada cliente tem o seu banco e o seu usuário, com limite de conexões.
- **Object Storage** como cópia durável das fotos enviadas pelos clientes.

### Modelos de projeto

- **Site estático** em Astro com 4 estilos por ramo (automotivo, comércio, saúde e beleza, serviços): cores, fontes, ilustrações próprias, fotos otimizadas para AVIF/WebP e cerca de 1 KB de JavaScript.
- **Site dinâmico** em Django + htmx, com o mesmo visual, formulário de contato com proteção contra spam e um painel simples para o dono do negócio editar textos, serviços, fotos, avaliações e horários sozinho.
- **Modo demonstração** nos dois: dados fictícios propositalmente inválidos, nenhum link de contato sai do site e a página não é indexada. O build e o banco recusam publicar enquanto houver dado de exemplo.

## Decisões técnicas

### Travei o custo em três camadas

- **Cotas** na conta que zeram qualquer tipo de máquina paga e limitam as gratuitas e o disco ao que o nível gratuito cobre.
- **Orçamento** com alerta no primeiro centavo gasto e na previsão de gasto.
- **Scripts com verificação** para cada recurso criado: conferem o limite gratuito antes, pedem confirmação e checam depois que nada pago foi criado.

### Desenhei o armazenamento de fotos em torno do limite gratuito

O Object Storage gratuito permite cerca de 50 mil requisições por mês, e o excedente é cobrado. Se o site servisse as fotos direto do bucket, cada visita contaria. A foto é gravada no bucket como cópia de segurança, mas o site serve sempre a cópia local, atrás do cache do Cloudflare. Se a cópia local se perder, ela é restaurada do bucket na primeira visita. As requisições ficam praticamente só nos envios.

### Escrevi a assinatura S3 sem dependências

Para não carregar um SDK inteiro só para gravar e ler arquivos, implementei a assinatura AWS Signature V4 na própria aplicação e validei o resultado contra a biblioteca oficial da AWS, byte a byte.

### Fiz os modelos leves para caber muitos clientes

- Site estático: imagem Docker de ~94 MB e ~15 MB de memória em uso.
- Site dinâmico: imagem de ~290 MB e ~100 MB de memória com dois processos.
- Todos com verificação de saúde (`/healthz`) e usuário sem privilégios dentro do container.

### Segurança por padrão no site dinâmico

CSRF, campo-armadilha e tempo mínimo de preenchimento no formulário, limite de mensagens por IP real (vindo do Cloudflare), login do painel com bloqueio após tentativas erradas, uploads revalidados e convertidos para WebP sem dados de localização, e o painel técnico separado do painel do cliente.

## Resultados

- Infraestrutura completa (servidor, banco, armazenamento, CDN e certificados) sem custo mensal.
- Servidor acessível só através do Cloudflare, com o firewall testado.
- Dois modelos prontos, testados com Docker e em celular, tablet e desktop, com acessibilidade (contraste AA, foco visível) revisada.
- Próximo passo: um sistema de mini-gestão (clientes, ordens de serviço, estoque e fiado) para os mesmos negócios.
