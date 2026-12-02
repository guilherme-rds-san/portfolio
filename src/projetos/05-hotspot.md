---
ordem: 3
titulo: Hotspot Wi-Fi com Captação de Leads e LGPD
resumo: Hotspot com página de acesso própria para redes Wi-Fi UniFi, usado em eventos e locais públicos. Ele libera o acesso depois de um cadastro rápido, guarda os registros exigidos por lei e envia os contatos ao CRM.
papel: "Projeto individual: reescrita completa da versão anterior, com arquitetura, desenvolvimento, implantação e operação"
periodo: Outubro de 2026 (versão 2)
stack:
  - "TypeScript"
  - "Node.js (Express 5, Zod, Pino)"
  - "React + Vite (React Query, React Hook Form, React Aria)"
  - "PostgreSQL"
  - "Vitest"
  - "API do controller UniFi"
  - "Nginx"
  - "nftables"
area: Hotspot web em TypeScript
---

## Contexto

A primeira versão funcionava, mas tinha quatro problemas:

- rotas administrativas sem checagem de permissão;
- termo de uso que não informava a coleta de dados;
- datas de evento gravadas no fuso errado;
- contatos guardados numa planilha externa.

## O problema

- **Cumprir a LGPD** (transparência, consentimento, direitos do titular) e o **Marco Civil** (guarda dos registros de conexão), ao mesmo tempo.
- **Proteger o painel administrativo**, que convive com uma página de acesso aberta a qualquer visitante.
- **Contornar o atraso do controller.** O controller Wi-Fi demora a enxergar aparelhos recém-conectados.
- **Entregar os contatos ao CRM** sem duplicar nem perder nenhum.

## A solução

### Página de acesso

Cadastro com quatro campos, termos e política de privacidade em janela e liberação do aparelho no controller UniFi.

### Painel

- Locais e eventos (cada evento ligado a um local).
- Contatos por evento e local, com exportação.
- Sessões com nome do aparelho e IP.
- Textos legais versionados.
- Perfis de acesso (administrador, técnico, comercial, privacidade, leitura).

### CRM

Envio dos contatos por fila, com uma rotina a cada minuto. É idempotente: um contato por visitante e local.

### Registros de conexão

Histórico de IPs de cada conexão, coletado a cada minuto no controller, para identificar o usuário quando houver requisição legal.

## Decisões técnicas

### Dois planos separados

A página de acesso pública e o painel atendem em portas diferentes, e o painel só é acessível pelas redes de gerência. O Nginx sempre sobrescreve um cabeçalho que identifica o plano, e a aplicação confere esse cabeçalho e a lista de redes.

### Registros imutáveis no banco

Consentimentos, auditoria e conexões não aceitam alteração. O expurgo anonimiza, nunca apaga, e só roda por uma função privilegiada do banco.

### Textos legais publicados são imutáveis

Uma mudança vira uma nova versão.

### Contrato único da API

Os tipos e as validações (Zod) ficam num pacote compartilhado entre o servidor e o painel.

### Virada sem risco

A versão 2 foi instalada ao lado da versão 1, e a troca foi feita por um script com retorno em um comando.

### Correção guiada por dados

No primeiro evento, analisei as recusas: todas vinham do atraso do controller, que lista o aparelho novo até cerca de 1 minuto depois. Criei uma conferência mais longa, com uma tela de espera que tenta de novo sozinha, e as recusas zeraram.

### Painel sempre atualizado

Ele recarrega sozinho quando o servidor muda de versão.

### Testes

275 no servidor e 105 no painel, com PostgreSQL embarcado.

## Resultados

- Primeiro evento (6 dias): 197 liberações, 140 aparelhos, 136 visitantes e 133 contatos entregues ao CRM.
- Zero recusas depois da correção do atraso do controller. A tela de espera atendeu 37 aparelhos.
- Conformidade com LGPD e Marco Civil embutida no banco, e não só na tela.
