---
ordem: 1
titulo: Plataforma de Gerência e Documentação de Rede Óptica
resumo: Sistema web que reúne num só lugar a documentação da rede de fibra de um provedor FTTH (cabos, caixas de emenda, fusões, splitters e DIOs), rastreia qualquer fibra até a porta da OLT e faz o backup automático da configuração dos equipamentos de rede.
papel: "Projeto individual: concepção, arquitetura, desenvolvimento full-stack, implantação e operação"
periodo: 2026 – atual
stack:
  - "Node.js (Express 5, Socket.IO)"
  - "React 19 + Vite"
  - "PostgreSQL"
  - "Leaflet"
  - "Google Maps"
  - "deck.gl"
  - "SSH"
  - "Telnet"
  - "SFTP"
  - "FTP"
  - "TFTP"
  - "SNMP"
  - "Nginx"
  - "PM2"
  - "Linux"
area: Sistema web full-stack
---

## Contexto

Num provedor de fibra, a documentação da rede externa é o que permite ao NOC responder rápido a perguntas como "que fibra livre chega até este prédio?" ou "de que porta da OLT vem este cliente?". Essa informação ficava em arquivos KMZ do Google Earth. O backup da configuração de roteadores, switches e OLTs era feito por um serviço de terceiros, fora do inventário da rede.

## O problema

- **O KMZ só mostra o traçado.** Ele não sabe o que acontece dentro de uma caixa de emenda: que fibra está fundida em qual, onde houve sangria, o que ainda está livre.
- **Sem esse registro, entender uma caixa dependia de ir a campo.** O traçado estava no mapa, mas o que havia dentro de cada caixa não estava.
- **O parque é multifabricante.** Huawei, Fiberhome e MikroTik convivem na mesma rede, e cada fabricante, às vezes cada versão de sistema, exige um procedimento próprio para exportar a configuração.

## A solução

Construí a plataforma em quatro frentes.

### Documentação da rede óptica

- Importação dos projetos em KMZ e edição direto no mapa, com camadas organizadas em pastas como no Google Earth, vista de satélite e limites de bairro do OpenStreetMap.
- Editor de caixa de emenda (CEO) por bandeja: fusões, acomodações, sangrias, splitters e derivações, respeitando a capacidade de cada bandeja.
- Documentação de CTOs e DIOs, ligando a rede externa às portas PON das OLTs.
- Acompanhamento de obra: situação de cada CTO e de cada ramal durante a construção da rede, com pendências e responsáveis.
- Áreas de atendimento desenhadas no mapa e exportadas de volta para KMZ.
- Relatório de quilometragem por tipo de cabo (6 a 144 FO). A reserva técnica de cabo entra no total sem alterar o traçado. O relatório é usado em projetos com mais de 500 cabos e cerca de 270 km de rede.

### Rastreio de fibra ponta a ponta

A partir de qualquer fibra, em qualquer caixa, o sistema chega ao DIO, à porta PON e à OLT de origem. Ele mostra cada salto do caminho (cabo, fibra, fusão, passagem ou splitter) e a caixa onde ele acontece.

### Backup automático de configuração

Trouxe o backup para dentro da plataforma, ao lado do inventário. Uma rotina diária entra em cada equipamento, gera o arquivo de configuração, coleta e guarda com histórico e retenção. Ao fim de cada rodada, ela manda um resumo no Telegram e, se for interrompida, avisa na hora. Cobre roteadores e switches Huawei (VRP5 e VRP8), OLTs Fiberhome (AN5516 e AN6000) e MikroTik.

### Inventário e monitoramento

Cadastro de POPs, racks e equipamentos, com identidade e inventário coletados por SNMP. Inclui um painel com gráficos do Zabbix e trilha de auditoria de todas as alterações.

## Decisões técnicas

### Modelei a rede como um grafo

- Fusões, passagens e saídas de splitter são as arestas de um grafo de continuidade da rede, e o rastreio é uma busca em largura até o DIO mais próximo.
- A parte delicada foi a sangria: depois que uma fibra é sangrada numa caixa, o trecho seguinte deixa de ser utilizável. Tratei a sangria como barreira na busca e, com isso, o sistema marca como "consumida" uma fibra que está várias caixas adiante, e não só na caixa seguinte.
- A reserva (fibra livre) é calculada na hora, a partir do que está fisicamente na caixa. Antes ela ficava numa tabela que ficava desatualizada.

### Garanti uma identidade estável num mundo de KMZ

Reimportar um KMZ recria as caixas com identificadores novos, e isso deixaria órfãos as demandas e o histórico ligados a elas.

- A caixa é reconhecida pelo identificador interno e, quando ele muda, por um nome normalizado e único dentro do projeto.
- A atualização de traçado mostra uma prévia no mapa e muda só posições e rotas, sem tocar em identificadores, situação e histórico.

### Tratei as particularidades de cada fabricante

Transformei cada variante num perfil de backup que se escolhe por equipamento.

- Os switches Huawei com VRP5 não aceitam comando pelo canal `exec` do SSH: é preciso abrir um shell interativo, enviar `save` e responder à confirmação.
- As versões mais novas só negociam chaves `rsa-sha2-256/512`.
- A OLT Fiberhome AN6000 usa outra sintaxe de envio, dentro do modo de configuração.

### Coloquei a segurança no desenho desde o cadastro

- Senhas dos equipamentos cifradas em repouso com AES-256-GCM.
- Autenticação JWT em todas as rotas, inclusive as de leitura.
- Distinção entre sessão inválida (401) e falta de permissão (403).
- Backend ouvindo só localmente, atrás de Nginx com HTTPS.
- Segredos de configuração que a API nunca devolve.

### Mantive o código sustentável

- O servidor começou como um único arquivo de 3.700 linhas. Reorganizei em rotas, serviços, rotinas agendadas e utilitários, e o arquivo principal ficou com cerca de 200 linhas, sem mudar o comportamento.
- Adotei migrações versionadas no banco.
- Escrevi testes de API com PostgreSQL embarcado e testes de tela automatizados com Playwright.

## Resultados

- Mais de 1.700 CTOs e 200 caixas de emenda documentadas.
- Ferramenta de uso diário da operação, com a rede óptica, o inventário e os backups no mesmo lugar.
- Qualquer fibra rastreada até a porta PON direto na tela, sem ir a campo.
- Backup diário de cerca de 20 equipamentos de rede sob controle próprio, com 100% de sucesso na rodada de validação.
- Relatório de quilometragem por tipo de cabo gerado na hora, em PDF ou CSV.
- Base para o aplicativo de campo dos técnicos e para a integração com o SGP, o ERP do provedor.
