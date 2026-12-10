// Conteúdo do portfólio (exceto os estudos de caso, que ficam em src/projetos/*.md).
// Textos entre colchetes, como '[preencher: ...]', aparecem marcados na página como
// pendência. Preencha ou apague antes de divulgar.

export const perfil = {
  nome: 'Guilherme Ribeiro dos Santos',
  nomeCurto: 'Guilherme Ribeiro',
  papel: 'Desenvolvedor full-stack e analista de redes',
  titulo: 'Desenvolvedor full-stack e analista de redes',
  chamada: 'Desenvolvo sites, sistemas web e a infraestrutura que os mantém no ar.',
  apresentacao:
    'Sou desenvolvedor full-stack e analista de redes. Desenvolvo aplicações web completas e cuido da infraestrutura em que elas rodam, com atendimento remoto em todo o Brasil.',
  descricao:
    'Guilherme Ribeiro dos Santos, desenvolvedor full-stack e analista de redes: aplicações web, infraestrutura e redes para empresas e provedores de internet, com atendimento remoto em todo o Brasil.',
  sobre: [
    'Comecei na infraestrutura de um provedor de internet por fibra óptica e passei a desenvolver os sistemas de que a equipe precisava. Hoje concebo, desenvolvo e mantenho em produção aplicações web completas: da modelagem do banco de dados à interface, passando pela segurança, pelos testes e pela implantação.',
    'Conhecer a infraestrutura por dentro muda a forma como desenvolvo. Penso desde o início em como o sistema será publicado, protegido, monitorado e mantido, e não só em como ele funciona na minha máquina.',
    'Levo essa mesma forma de trabalhar a projetos de desenvolvimento e de redes, de forma remota, para empresas e provedores de internet de qualquer cidade.',
  ],
  local: 'Morrinhos, GO, Brasil',
  disponibilidade: 'Atendimento remoto em todo o Brasil',
  contato: {
    // Deixe vazio ('') o que não quiser mostrar. Item vazio não aparece na página.
    // GitHub: perfil vazio (01/12/2026), só mostrar quando tiver projetos públicos.
    email: 'guilhermeribeirodossanto013@gmail.com',
    linkedin: 'https://www.linkedin.com/in/guilherme-ribeiro-santos221',
    github: '',
    whatsapp: '',
  },
};

// Diagrama do topo: as camadas em que atuo, da interface à rede.
export const camadas = [
  { nome: 'Interface', itens: 'React, Astro, htmx, HTML e CSS' },
  { nome: 'Aplicação', itens: 'Node.js, TypeScript, Python, Django' },
  { nome: 'Dados', itens: 'PostgreSQL, MySQL, MongoDB' },
  { nome: 'Infraestrutura', itens: 'Docker, Linux, Nginx, Proxmox, nuvem' },
  { nome: 'Rede', itens: 'Roteamento, CGNAT, fibra óptica' },
];

export const fatos = [
  { valor: '6', texto: 'sistemas e plataformas desenvolvidos e em operação' },
  { valor: 'Desde 2024', texto: 'em infraestrutura e desenvolvimento' },
  { valor: '3', texto: 'certificações oficiais MikroTik' },
];

// Habilidades, com desenvolvimento em primeiro lugar.
export const habilidades = [
  {
    titulo: 'Desenvolvimento',
    destaque: true,
    texto: 'Aplicações web completas, com testes, segurança e integração a outros sistemas.',
    grupos: [
      { nome: 'Linguagens', itens: ['JavaScript', 'TypeScript', 'Python', 'SQL', 'Bash'] },
      { nome: 'Front-end', itens: ['React', 'React Query', 'React Hook Form', 'Vite', 'Astro', 'htmx', 'Leaflet', 'Aplicativos web instaláveis (PWA)'] },
      { nome: 'Back-end', itens: ['Node.js', 'Express', 'Socket.IO', 'Django', 'APIs REST', 'Zod'] },
      { nome: 'Dados', itens: ['PostgreSQL', 'MySQL', 'MongoDB', 'Migrações versionadas', 'IndexedDB'] },
      { nome: 'Qualidade e segurança', itens: ['Playwright', 'Vitest', 'Testes de ponta a ponta', 'Autenticação em dois fatores', 'JWT e sessões', 'Criptografia AES-256', 'Proteção contra CSRF'] },
      { nome: 'Integrações', itens: ['APIs de ERP', 'Telegram Bot API', 'Zabbix API', 'GenieACS', 'UniFi', 'CRM', 'Geração de PDF, CSV e XLSX'] },
    ],
  },
  {
    titulo: 'Infraestrutura e DevOps',
    texto: 'Publicação, operação e monitoramento dos sistemas que desenvolvo.',
    grupos: [
      { nome: 'Servidores e nuvem', itens: ['Linux (Debian, Ubuntu)', 'Docker', 'Coolify', 'Oracle Cloud', 'Cloudflare', 'systemd'] },
      { nome: 'Web e segurança', itens: ['Nginx', "Let's Encrypt", 'nftables', 'iptables', 'UFW'] },
      { nome: 'Virtualização e backup', itens: ['Proxmox VE', 'Proxmox Backup Server', 'ZFS', 'Servidores Dell e HP'] },
      { nome: 'Observabilidade', itens: ['Zabbix', 'rsyslog', 'Alertas no Telegram'] },
    ],
  },
  {
    titulo: 'Redes',
    texto: 'Serviço que presto às empresas e base técnica que levo para cada sistema.',
    grupos: [
      { nome: 'Protocolos', itens: ['OSPF', 'BGP', 'MPLS', 'VRRP', 'VLAN', 'IPv6', 'CGNAT', 'PPPoE', 'SNMP', 'TR-069'] },
      { nome: 'Equipamentos', itens: ['MikroTik RouterOS', 'Huawei NE8000', 'Switches Huawei', 'OLTs Fiberhome', 'Ubiquiti UniFi'] },
      { nome: 'Conformidade', itens: ['LGPD', 'Marco Civil da Internet'] },
    ],
  },
];

export const experiencias = [
  {
    empresa: 'TOPNET Brasil',
    descricao: 'Provedor de internet por fibra óptica',
    cargos: [
      { cargo: 'Analista de Redes Júnior', periodo: 'Dez. 2025 – atual' },
      { cargo: 'Assistente de Redes', periodo: 'Mar. 2025 – dez. 2025' },
      { cargo: 'Estagiário de Redes', periodo: 'Jul. 2024 – mar. 2025' },
    ],
    itens: [
      'Concepção, desenvolvimento e operação de cinco sistemas internos em produção: plataforma de documentação da rede óptica, aplicativo de campo para técnicos, painel de gerência de equipamentos de clientes com API, sistema de guarda de registros para atendimento a ofícios judiciais e hotspot Wi-Fi com LGPD.',
      'Integrações com o ERP da empresa, com o sistema de monitoramento e com o Telegram para avisos à equipe.',
      'Operação e engenharia da rede: roteadores de borda e núcleo Huawei e MikroTik, OLTs, switches e CGNAT, em uma rede que atende quatro cidades.',
      'Administração do data center: cluster Proxmox, servidores Dell e HP, rotinas de backup e containers dos sistemas internos.',
      'Automação de configurações e de backups dos equipamentos de rede, e documentação técnica para a equipe.',
    ],
  },
  {
    empresa: 'TechGRB',
    descricao: 'Sites e sistemas para pequenos negócios',
    cargos: [{ cargo: 'Sócio-fundador', periodo: '2026 – atual' }],
    itens: [],
  },
  {
    empresa: 'Ponto Info',
    descricao: 'Assistência técnica em informática',
    cargos: [{ cargo: 'Técnico de Informática', periodo: 'Dez. 2023 – jun. 2024' }],
    itens: [
      'Suporte técnico, manutenção de computadores e reparo de celulares e tablets em nível de componente.',
    ],
  },
];

export const formacao = [
  { curso: 'Tecnologia em Sistemas para Internet', instituicao: 'Instituto Federal Goiano, Campus Morrinhos', periodo: '2024 – atual, conclusão prevista em jan. 2027' },
  { curso: 'Técnico em Informática integrado ao Ensino Médio', instituicao: 'Instituto Federal Goiano, Campus Morrinhos', periodo: 'Concluído em 2023' },
];

export const certificacoes = [
  { sigla: 'MTCINE', nome: 'MikroTik Certified Inter-Networking Engineer', data: 'Fev. 2025', codigo: '2502INE1088' },
  { sigla: 'MTCRE', nome: 'MikroTik Certified Routing Engineer', data: 'Nov. 2024', codigo: '2411RE2939' },
  { sigla: 'MTCNA', nome: 'MikroTik Certified Network Associate', data: 'Set. 2024', codigo: '2409NA5126' },
];
export const validacaoCertificados = 'https://mikrotik.com/certificates';

export const cursos = [
  { nome: 'MPLS em Huawei', emissor: 'Hexa Networks', carga: '24 h', data: 'Jul. 2026' },
  { nome: 'Treinamento MTCNA', emissor: 'Redes Brasil', carga: '48 h', data: 'Jun. 2025' },
  { nome: 'VLANs em MikroTik', emissor: 'Redes Brasil', carga: '3 h', data: 'Jun. 2025' },
];

export const idiomas = [
  { idioma: 'Português', nivel: 'nativo' },
  { idioma: 'Inglês', nivel: 'básico, com foco em leitura técnica' },
];
