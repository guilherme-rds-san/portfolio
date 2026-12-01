---
ordem: 4
titulo: Painel de Gerência de CPEs (TR-069) sobre GenieACS
resumo: Painel web e API sobre o GenieACS para operar cerca de 10 mil CPEs (ONUs e roteadores) de um provedor, com diagnóstico, configuração remota, alertas de queda e integração com o ERP.
papel: "Projeto individual: concepção, arquitetura, desenvolvimento full-stack, implantação e operação"
periodo: Fevereiro de 2025 – atual
stack:
  - "React"
  - "Node.js (Express, Socket.IO)"
  - "MongoDB"
  - "GenieACS (TR-069/CWMP, NBI)"
  - "Nginx"
  - "PM2"
  - "Chart.js"
  - "jsPDF"
  - "Puppeteer"
  - "UFW"
area: Painel web e API de integração
---

## Contexto

O GenieACS é um ACS open source robusto, mas a interface dele é técnica e genérica. O atendimento e o NOC precisavam de uma tela pensada para o dia a dia do provedor, com os dados do ERP ao lado dos dados da CPE.

## O problema

- **Parque grande e heterogêneo.** São cerca de 10 mil CPEs de fabricantes diferentes (FiberHome e Mercusys), cada um com parâmetros proprietários.
- **Aplicar uma configuração demorava cerca de 1 minuto** e não dava certeza de que a CPE tinha recebido.
- **Contexto do ERP.** Cada CPE precisava ser cruzada com o contrato e a OLT/Slot/PON do ERP.
- **Sistemas de terceiros** precisavam de acesso por API sem que o painel fosse exposto.

## A solução

- Busca de CPE por serial, login ou contrato. O detalhe mostra sinal óptico GPON, Wi-Fi, clientes conectados e rede mesh.
- Configuração remota com confirmação real: PPPoE, Wi-Fi (rede, canal, largura de banda), DHCP, mesh, acesso web, firmware, reinício e reset de fábrica. O painel espera a CPE reportar o novo valor.
- Alertas de queda de OLT/PON no Telegram, a partir do estado das CPEs.
- Integração com o SGP: OLT/Slot/PON e contrato de cerca de 9.300 CPEs.
- API para sistemas externos: consulta por contrato, serial, login ou IP de WAN, e provisionamento de linha VoIP (SIP).
- Teste de velocidade feito pela própria CPE (TR-143).

## Decisões técnicas

### Achei a causa real da lentidão

- A suspeita era rede ou firmware, mas a causa era o próprio ACS. Provisions pesadas e uma "tempestade" de falhas geravam contenção de I/O no MongoDB, e o ACS demorava dezenas de segundos para atender cada CPE.
- O GenieACS tem um limite fixo de 50 ms por script, medido em tempo de relógio, que estourava por pausas de coleta de lixo sob carga. Mais workers pioravam o quadro (mais preempção), então mantive um worker por núcleo.
- Aliviei as provisions: de 51 para 39 parâmetros declarados e de 12 para 1 leitura de downloads, com os parâmetros proprietários condicionados ao fabricante.
- Resultado: a aplicação caiu de ~63 s para ~4 s, e as falhas ativas de 9.383 para 18.

### Fiz a confirmação ser real

As tarefas vão para uma fila, um "acordar" curto chama a CPE e o painel confere o valor novo. Descobri que cerca de 32% das CPEs informam um endereço de conexão inalcançável. Para essas, a aplicação acontece no próximo contato periódico, e o painel deixa isso claro.

### API com dupla trava

- O IP precisa estar liberado no firewall, gerenciado pela própria aplicação: comandos sem shell, endereços validados e reconciliação idempotente na inicialização.
- O IP também precisa constar na chave de API, que tem escopos por endpoint.
- O Nginx expõe só as rotas da API e sobrescreve o IP de origem, para impedir falsificação.

### Troquei a integração com o ERP sem risco

Validei o gateway novo contra a integração antiga em modo sombra por 24 horas: 161 de 161 respostas idênticas e 798 de 798 chamadas sem erro. O gateway foi cerca de 3 vezes mais rápido (rajada de 15 s contra ~48 s; p95 de 0,5 s contra ~6 s).

### Limites por classe de risco

Login, webhook, configuração, ações destrutivas e firmware têm limites de requisição diferentes.

### Reorganizei o código

Módulos de cerca de 2.000 linhas viraram partes coesas: o cache foi separado em estado, índice de mesh, resumo, consulta e agendamento, e as rotas de dispositivos viraram sub-roteadores.

## Resultados

- Aplicação de configuração de ~63 s para ~4 s.
- Falhas ativas no ACS de 9.383 para 18.
- Cerca de 10 mil CPEs operadas pelo painel e cerca de 9.300 ligadas ao ERP.
- API em uso por outros sistemas da empresa, sem expor o painel.
