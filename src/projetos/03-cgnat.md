---
ordem: 5
titulo: Coletor e Consulta de Logs de CGNAT
resumo: Sistema que guarda os registros de tradução de endereços do CGNAT com cadeia de custódia e responde a ofícios judiciais. A partir de um IP público, uma porta e um instante, ele chega ao endereço privado e ao horário exatos para identificar o assinante.
papel: "Projeto individual: concepção, arquitetura, desenvolvimento, implantação e operação"
periodo: Setembro de 2026 – atual
stack:
  - "Node.js"
  - "React + Vite"
  - "PostgreSQL"
  - "Python"
  - "rsyslog"
  - "zstd"
  - "OpenSSL (carimbo do tempo RFC 3161)"
  - "nftables"
  - "systemd"
  - "Nginx"
  - "Zabbix"
area: Rastreabilidade e auditoria de dados
---

## Contexto

Com CGNAT, muitos assinantes compartilham o mesmo IP público. Pelo Marco Civil da Internet, o provedor precisa guardar os registros de conexão e, quando recebe um ofício, identificar quem usava um IP público e uma porta num instante. Sem os logs certos, essa resposta é impossível ou imprecisa.

## O problema

- **Dois modelos de CGNAT convivem.** Um aloca blocos de portas sob demanda (port-range no Huawei NE8000) e gera eventos de log. O outro é determinístico: a porta sai de uma fórmula fixa (static mapping no Huawei e netmap no MikroTik) e não gera log.
- **O log é prova.** Ele precisa ser íntegro e verificável por terceiros, anos depois.
- **O volume é alto.** O índice precisa ficar leve sem perder a prova.
- **Silêncio é ambíguo.** Um CGNAT sem eventos pode estar ocioso ou ter parado de enviar log.

## A solução

### Coleta

O CGNAT envia os eventos por syslog, e o rsyslog grava um arquivo por dia. A ingestão é incremental: lê pelo deslocamento em bytes e retoma de onde parou. Ela guarda cada linha bruta com arquivo e número de linha (a prova) e os intervalos de posse de cada bloco de portas.

### Consulta de ofício

Com IP público, porta e instante, o sistema devolve o IP privado e o instante no fuso de Brasília, prontos para localizar o assinante no SGP. Funciona para o modelo por blocos (pelo log) e para o determinístico (pela fórmula, com vigência por pool). Gera um relatório para impressão.

### Portas por IP

Mostra todos os blocos de portas de um IP público num período (126 blocos de 512 portas), com a prova de cada um.

### Fechamento do dia

- Uma rotina diária comprime o log (zstd), gera os hashes SHA-256 e torna os arquivos imutáveis.
- Acrescenta um elo numa cadeia de hashes somente-acréscimo, em que cada dia fica encadeado ao anterior.
- Obtém carimbos do tempo RFC 3161 de duas autoridades independentes.

### Pacote do dia

Download com o log, os hashes, a cadeia, os carimbos e um script Python (só biblioteca padrão). O script verifica a integridade e faz a consulta offline, inclusive num modo guiado para quem não usa linha de comando.

### Ofícios e capacidade

Módulo de ofícios com dados cifrados em repouso. Projeção de uso dos blocos de portas, com gráficos, para planejar a migração de mais assinantes ao CGNAT.

### Operação

Vários CGNATs por POP. Monitoramento pelo Zabbix (27 itens e 22 alertas, inclusive "log parado"), cópia externa diária e logs guardados por 3 anos num disco próprio.

## Decisões técnicas

### O arquivo lacrado é a prova; o banco é só índice

O índice pode ser reconstruído a partir dos arquivos com um comando, e o banco fica enxuto (só a janela recente indexada).

### Auditoria que nem o administrador apaga

Um gatilho no banco bloqueia alteração e exclusão dos registros de auditoria, inclusive para o superusuário. O dono do banco é um papel sem login.

### Duas autoridades de carimbo do tempo

Se uma sair do ar ou perder a confiança, a outra sustenta a prova.

### Não dupliquei o que já existia

O ERP já sabia dizer "quem usava o IP privado X no instante T". Em vez de copiar o accounting RADIUS, o coletor entrega exatamente esse par.

### Transformei o silêncio em sinal

Liguei o keepalive do log no CGNAT. Silêncio acima do limite vira alerta, e assim "sem tráfego" deixa de se confundir com "log parou".

### Acesso restrito

2FA com TOTP obrigatório para administradores, troca obrigatória da senha provisória, HTTPS e firewall liberado só para a gerência. O syslog é aceito só dos CGNATs.

## Resultados

- Em produção: resposta a ofícios em segundos, com prova verificável por terceiros sem acesso ao sistema.
- Cobertura dos dois modelos de CGNAT numa mesma consulta.
- Testes unitários e teste de ponta a ponta com um dia sintético de logs.
