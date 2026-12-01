---
ordem: 2
titulo: Aplicativo de Campo para Técnicos de Rede Óptica
resumo: Aplicativo web para celular usado pelos técnicos próprios e terceirizados de um provedor de fibra. Pelo 4G, de qualquer lugar, o técnico consulta a documentação da rede, recebe e executa demandas de serviço e lança o que instalou, com fotos e localização, para o NOC validar. Ele expõe a documentação da rede na internet e, por isso, nasceu desenhado para ser seguro.
papel: "Projeto individual: concepção, arquitetura, desenvolvimento full-stack, implantação e operação"
periodo: Outubro de 2026 – atual
stack:
  - "Node.js (Express)"
  - "React (instalável na tela inicial)"
  - "PostgreSQL"
  - "Leaflet"
  - "Google Maps"
  - "IndexedDB"
  - "WebCrypto"
  - "Nginx"
  - "nftables"
  - "Telegram Bot API"
  - "API do SGP"
area: Aplicativo web para celular
---

## Contexto

A documentação da rede óptica vivia numa plataforma interna, acessível só de dentro da rede do provedor. Na rua, o técnico não tinha acesso a ela. As demandas de serviço, a conferência do que foi instalado e a pontuação dos técnicos dependiam de trabalho manual. A pontuação, por exemplo, era calculada à mão, ordem de serviço por ordem de serviço.

## O problema

- **Levar a documentação para a internet sem abrir a rede.** A documentação da rede é um ativo sensível, e expor a plataforma interna não era uma opção.
- **Técnicos com níveis de confiança diferentes.** Técnicos próprios e terceirizados precisam ver coisas diferentes. Um terceirizado não pode navegar pela rede inteira.
- **O campo não tem sinal garantido.** O aplicativo precisa funcionar ao lado de uma caixa no poste, com 4G fraco ou sem sinal.
- **O lançamento precisa ser confiável.** O NOC só pode validar uma instalação se souber que as fotos foram tiradas no local.

## A solução

### Para o técnico

- Documentação de CTOs, CEOs e DIOs no celular, com cada fibra organizada por cabo e tubo e com as cores do padrão do cabo.
- PDF da documentação gerado no próprio aparelho, para consultar sem sinal.
- Demandas de serviço com fluxo completo: assumir, iniciar no local (com check-in por GPS), preencher o checklist e as fotos e entregar.
- Lançamento de caixas instaladas, com rascunho salvo no aparelho e fila de envio quando o sinal volta.
- Aviso de rompimento de cabo com localização e previsão de normalização, que vira uma demanda urgente no NOC.
- Pedido de demanda, para o técnico solicitar um serviço que o NOC aprova ou recusa.

### Para o NOC

- Gestão de técnicos e empresas terceirizadas, com contas individuais e aparelhos aprovados.
- Modelos de demanda configuráveis: checklist, anexos (foto, quantidade ou escolha entre opções) e sub-modelos por motivo. Um tipo de serviço novo não exige código novo.
- Validação de campo: fotos, local de cada foto e distância até a caixa, num só painel.
- Pontuação dos serviços por catálogo editável, calculada a partir do que o técnico entregou e ajustável por validador e auditor.
- Avisos no Telegram: particular para o técnico, grupo do campo e grupo de cada empresa terceirizada.
- Integração com o SGP: técnicos e motivos de ordem de serviço sincronizados, e o texto do serviço prestado pronto para a ordem de serviço.

## Decisões técnicas

### Desenhei a menor superfície possível na internet

- O aplicativo roda como um processo separado da plataforma interna, sem root.
- Ele usa um papel de banco que só lê o que o campo precisa (com permissão por coluna) e só grava nas tabelas do campo.
- Uma regra de nftables impede o processo de abrir qualquer conexão além do banco local. Se ele fosse comprometido, não alcançaria nem a rede interna nem os dados que o campo não usa.

### Fiz as ações privilegiadas passarem por um intermediário

O processo público não ganhou permissão para aprovar nem alterar. Ele registra uma ação assinada, e a plataforma interna confere e executa. O aviso chega na hora por `LISTEN/NOTIFY` do PostgreSQL e, se um aviso se perder, uma varredura a cada 10 segundos pega a ação pendente.

### Calibrei a autenticação pelo perfil

- Administrador e técnico próprio: senha, código TOTP e aparelho aprovado.
- Terceirizado: senha e aparelho aprovado, sem exigir um aplicativo autenticador. Ele só vê as demandas dele e o lançamento.
- O aparelho aprovado é uma chave ECDSA gerada no próprio celular, com a parte privada não exportável.
- A conta trava depois de tentativas erradas, por conta e por IP.
- A sessão fica num cookie `__Host-` (httpOnly, Secure, SameSite=Strict), conferido no banco a cada requisição, e toda gravação exige um cabeçalho próprio contra CSRF.

### Coloquei proteção contra vazamento

Toda consulta fica auditada. Há limite diário de consultas e de PDFs por conta. O PDF sai com marca d'água de quem gerou. Os alertas de segurança vão para um canal separado do canal de operação.

### Fiz o aplicativo funcionar sem sinal

O rascunho do lançamento fica salvo no aparelho (IndexedDB). Os envios entram numa fila por conta e saem quando a conexão volta. O PDF da documentação dispensa conexão. Um aviso de nova versão evita que o técnico trabalhe com o aplicativo desatualizado.

### Garanti que a localização das fotos fosse confiável

O Android remove o GPS das fotos escolhidas na galeria. Passei a registrar a posição do aparelho no momento do envio de cada foto e a calcular a distância até o local da demanda. Essa informação aparece só para quem valida.

### Estudei a API antes de integrar

Antes de escrever a integração com o SGP, mapeei o comportamento real da API num contrato de teste: qual rota cria a ordem de serviço, o que trava e o que pode ser alterado depois do encerramento. Isso evitou ordens de serviço órfãs em produção.

### Aprendi com os testes

Os testes de tela usavam dados simulados que escondiam as permissões por coluna do banco, e dois erros passaram por isso. Criei um script que confere as consultas do aplicativo contra as permissões reais do papel de banco.

## Resultados

- Documentação da rede disponível em campo, de qualquer lugar, sem expor a plataforma interna.
- Uma única ferramenta para técnicos próprios e terceirizados, cada um com o acesso de que precisa.
- Pontuação dos técnicos calculada pelo sistema, a partir do que foi entregue.
