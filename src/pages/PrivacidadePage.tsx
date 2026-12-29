import { Fragment, useEffect, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ShieldCheck } from 'lucide-react';

/* Política de Privacidade (LGPD) da Mais Corporativo — texto oficial de 2023, revisado em dez/2026 para o
   que o portal coleta hoje; manter alinhado com views/PrivacidadeView.tsx do site principal.
   Formatação do conteúdo: "**trecho**" vira negrito; e-mails e URLs viram links. */

const EMAIL_DPO = 'dpo@maiscorporativo.tur.br';
const ATUALIZACAO = 'dezembro de 2026';

type Bloco = string | { lista: string[] };
type Secao = { id: string; titulo: string; blocos: Bloco[] };

const INTRO = [
  'Nós da MAIS CORPORATIVO valorizamos a proteção dos dados pessoais de todos os nossos consumidores finais e potenciais consumidores finais (“Clientes”, “Cliente” ou “Você”) e estamos comprometidas com a proteção e a segurança dos dados pessoais, tratando-os com confidencialidade e em observância ao seu direito à privacidade.',
  'Esta Política de Privacidade tem o objetivo de fornecer informações claras e precisas aos Clientes sobre a coleta, utilização, armazenamento e outros tipos de tratamento de seus dados pessoais realizados no contexto de nossas atividades como AGÊNCIA DE VIAGENS CORPORATIVAS e como ORGANIZADORES DE EVENTOS, ambos serviços prestados exclusivamente a pessoas jurídicas e como AGÊNCIA DE VIAGENS PESSOAIS, serviço prestado a pessoas físicas, além de informar como a privacidade do Cliente é protegida no curso de nosso relacionamento com cada usuário de nossos serviços.',
  'Esta Política também se aplica aos visitantes deste portal, em que oferecemos pacotes de hospedagem, transfer e passagens aéreas para participantes de eventos, incluindo quem preenche nossos formulários de interesse ou apenas navega pelas páginas.',
];

const POLITICA: Secao[] = [
  {
    id: 'aplicacao', titulo: 'A que se aplica esta Política de Privacidade',
    blocos: [
      'Nós da MAIS CORPORATIVO prestamos serviços para empresas e, indiretamente aos seus usuários de nossos serviços, além dos consumidores diretos do serviço de agência de viagens pessoais. Assim, a presente Política de Privacidade se aplicará a todos os indivíduos que tiveram seus dados pessoais compartilhados conosco, direta ou indiretamente, quando compartilhado pela empresa e/ou outros parceiros relacionados à essas atividades, conforme aplicável, para fins de intermediação de serviços de turismo ou organização de eventos.',
      'Esta Política de Privacidade não se aplica para as atividades de tratamento de dados conduzidas por outros prestadores de serviços envolvidos, como por exemplo cias aéreas, hotéis, locadoras de veículos, entre outros.',
    ],
  },
  {
    id: 'informacoes', titulo: 'Informações que tratamos',
    blocos: [
      'A MAIS CORPORATIVO poderá coletar e tratar os dados pessoais do Cliente para os fins descritos nessa Política de Privacidade. Os tipos de dados pessoais que trataremos ao longo da prestação de serviços podem englobar:',
      '**Informações cadastrais.** Para realizar a contratação de serviços, os Clientes (empresas ou pessoas físicas) deverão compartilhar conosco alguns dados cadastrais, tais como nome completo, número de um documento de identificação ou número do passaporte em caso de viagem internacional, telefone de contato, endereço de e-mail, data de nascimento, sexo, endereço (em caso de pessoa física), entre outros dados de identificação que se façam necessários.',
      '**Informações complementares.** Para dar andamento à contratação de alguns serviços, alguns dados complementares poderão ser solicitados para análise de crédito e posterior finalização da contratação.',
      '**Processamento de Pagamentos e Informações Bancárias.** Nós poderemos atuar em conjunto com empresas terceirizadas de gerenciamento de pagamentos online, financiamentos, entre outros para processar compras e aquisição de produtos e serviços. É importante que o Cliente tenha ciência de que tais empresas podem coletar e armazenar suas informações e dados, inclusive dados bancários e dados de cartão de crédito.',
      '**Informações sobre outras pessoas.** As empresas contratam serviços de viagens ou de eventos para seus colaboradores ou terceiros e as pessoas físicas podem contratar: serviços para seus acompanhantes. Nestes casos, a Empresa ou Pessoa Física que está realizando a compra, deverá fornecer as informações necessárias para que a MAIS CORPORATIVO possa fornecer os serviços a todos os usuários finais. Neste caso, é responsabilidade da empresa ou da pessoa física que está comprando os serviços informar aos usuários finais que compartilhará os dados pessoais com prestadores de serviço para este fim, sendo este tratamento sujeito a presente Política de Privacidade e as políticas dos demais prestadores envolvidos.',
      '**Informações de preferência.** Também podemos receber informações sobre as preferências pessoais dos viajantes (usuários), incluindo pedidos de refeições, seleção de assentos, informações sobre programa de passageiro frequente / hotel / aluguel de carros e opções de classe de companhias aéreas, bagagens, entre outros. Tudo previsto neste item será considerado como “Informações Pessoais”.',
      '**Documentação Comprobatória em caso de Reembolso ou Revisão de Multa.** No caso da ocorrência de algum evento que impeça que o Cliente usufrua dos serviços contratados, o Cliente poderá compartilhar informações e documentos comprobatórios de tal ocorrência com MAIS CORPORATIVO, que poderão revelar dados sensíveis próprios ou de terceiros. Tais documentos podem incluir, mas não se limitar a, atestado de saúde, certidão de óbito, certidão de nascimento, dentre outros, a depender do caso concreto.',
      '**Atendimento ao cliente.** Caso o Cliente (usuário do serviço) precise entrar em contato com o departamento de Atendimento ao Cliente, através de chamadas telefônicas, chat, whatsapp e/ou e-mail, declara ciente de que a MAIS CORPORATIVO poderá coletar as informações pessoais necessárias para preencher seu pedido e contatá-lo utilizando as informações de contato que houver fornecido.',
      '**Formulários do portal.** Quando você solicita um pacote, uma hospedagem ou um orçamento pelo portal, coletamos os dados que você informa no formulário, como dados de identificação e de contato, dados profissionais, as informações da sua solicitação e a sua autorização para receber mensagens pelo WhatsApp.',
      '**Dados de navegação.** Ao navegar pelo portal, podem ser coletadas automaticamente informações técnicas sobre o seu acesso e a sua visita, por meio de cookies e tecnologias semelhantes, conforme descrito na seção “Cookies e tecnologias de medição”.',
      'Os dados pessoais tratados pela MAIS CORPORATIVO poderão variar a depender do serviço ou pacote de serviços contratado pelo Cliente e de especificidades e preferências que o Cliente poderá reportar ou solicitar.',
      'Além dos dados pessoais mencionados acima, poderemos receber dos parceiros que são parte da prestação dos serviços (por exemplo, companhia aérea, hotel, locadora de veículo, etc.) informações sobre o status da viagem, estadia e detalhes de consumo na hospedagem para fins de processamento do pagamento. Nós poderemos tratar ainda os dados de crianças ou adolescentes para a prestação dos serviços. Nesses casos, a EMPRESA se compromete a tratar tais dados pessoais no melhor interesse da criança ou adolescente e exclusivamente para a prestação dos serviços. De acordo com a legislação atual, um dos pais ou responsável legal deverá consentir com o tratamento dos dados pessoais de tais titulares de dados.',
      'Caso não haja tal consentimento, a MAIS CORPORATIVO não poderá tratar os dados pessoais e, consequentemente, não será capaz de prestar o serviço a tais titulares de dados. Ou seja, a negativa do consentimento inviabiliza a prestação dos serviços por completo em relação a criança ou ao adolescente.',
    ],
  },
  {
    id: 'coleta', titulo: 'Como coletamos as informações',
    blocos: [
      'Nós prestamos serviços para as Empresas que, por sua vez, possuem o contato direto com os usuários dos serviços, ou seja, todos os dados pessoais tratados pela MAIS CORPORATIVO são coletados por meio das empresas, que é com quem o usuário possui a relação. Todavia, estes usuários poderão fornecer informações de suas preferências individuais.',
      'Também prestamos serviços diretamente a pessoas físicas, que devem fornecer suas informações para cadastro de sua primeira compra e confirmar e, eventualmente, complementar os dados a cada nova compra.',
      'Coletamos ainda os dados que você nos fornece diretamente pelos formulários deste portal e, de forma automática, dados de navegação por meio de cookies e tecnologias semelhantes.',
      'Além disso, os fornecedores acionados por nós para prestar os serviços para os Clientes, nos termos do contrato firmado com o Cliente, poderão compartilhar conosco dados sobre o andamento da viagem e seu consumo ao longo da prestação de serviços (quando aplicável, em caso de faturamento principalmente).',
      'Em todos os casos, nós nos comprometemos a manter todos os dados em confidencialidade absoluta, tratando somente os dados pessoais necessários para prestação dos serviços, cumprir com alguma obrigação legal ou, ainda, em outras hipóteses permitidas pela lei.',
      'As Empresas usam os sistemas licenciados pela MAIS CORPORATIVO para incluir os seus dados pessoais. Em tais sistemas, a MAIS CORPORATIVO estabelece quais são os dados obrigatórios mínimos que precisa receber para dar continuidade à prestação de serviços. Caso o Cliente não os compartilhe seus dados conosco, nós não poderemos seguir com a prestação dos serviços.',
    ],
  },
  {
    id: 'finalidade', titulo: 'Para qual finalidade tratamos as informações dos Clientes',
    blocos: [
      'Nós iremos tratar as suas informações e os seus dados pessoais para as seguintes finalidades:',
      { lista: [
        'Análise de crédito de acordo com as nossas políticas de crédito e consulta sobre a capacidade de pagamento do Cliente;',
        'Processamento das transações financeiras;',
        'Intermediação da relação do Cliente com os fornecedores necessários para a prestação dos serviços (por exemplo, hotéis, companhias aéreas, locadoras, parques, dentre outros, a depender do caso concreto) e realização de pagamento a tais fornecedores;',
        'Análise de pedidos de reembolso, revisão de multa e ocorrências de não comparecimento;',
        'Análise de ocorrências de fraude, chargeback e estorno no cartão de crédito;',
        'Disponibilização de acesso a relatórios de volume de compras e comportamento de compras dos usuários das empresas;',
        'Gestão das viagens corporativas de uma forma geral;',
        'Atendimento no pós-venda para auxiliar na compra de assentos, bagagem, alteração de datas, entre outros;',
        'Tratativas sobre dúvidas, reclamações ou sugestões enviadas nos canais de atendimento;',
        'Retorno às solicitações de pacotes, hospedagem e orçamentos enviadas pelo portal, inclusive por e-mail, telefone ou WhatsApp;',
        'Envio de comunicações sobre nossos serviços, eventos e ofertas, por e-mail ou, quando você autorizar, por WhatsApp;',
        'Análise de audiência do portal e mensuração de campanhas de marketing, para entender como o portal é usado e melhorá-lo;',
        'Controle da performance da MAIS CORPORATIVO e aprimoramento das iniciativas comerciais e promocionais.',
      ] },
    ],
  },
  {
    id: 'bases', titulo: 'Bases legais para o tratamento',
    blocos: [
      'A MAIS CORPORATIVO trata dados pessoais com fundamento nas hipóteses previstas na Lei nº 13.709/2018 (LGPD), especialmente:',
      { lista: [
        'Execução de contrato ou de procedimentos preliminares a ele, a pedido do titular, como a elaboração de orçamentos, reservas e a prestação dos serviços contratados;',
        'Cumprimento de obrigação legal ou regulatória, como obrigações fiscais e as exigidas por companhias aéreas e autoridades migratórias;',
        'Legítimo interesse, por exemplo para a análise de audiência do portal, a prevenção a fraudes e o envio de comunicações sobre serviços semelhantes aos já contratados ou solicitados, sempre respeitando seus direitos e expectativas;',
        'Consentimento, quando exigido, como para o recebimento de mensagens pelo WhatsApp e para cookies não essenciais;',
        'Exercício regular de direitos em processo judicial, administrativo ou arbitral;',
        'Proteção do crédito.',
      ] },
    ],
  },
  {
    id: 'compartilhamento', titulo: 'Com quem compartilhamos as informações dos Clientes',
    blocos: [
      'Como é sabido, a MAIS CORPORATIVO realiza a intermediação de serviços entre o Cliente e inúmeros fornecedores de diversos ramos com quem possuímos parcerias. Tais fornecedores podem ser companhias aéreas, locadoras de veículo, hotéis ao redor do mundo, parques de diversão, empresas que prestam serviços de recebimento e direcionamento do Cliente no local da viagem, dentre outros. Assim, nós poderemos compartilhar as informações pessoais dos Clientes com esses terceiros ou demais parceiros de negócio necessários para fins da prestação dos serviços. Referido compartilhamento ocorre com base nos seguintes critérios e para as finalidades descritas abaixo.',
      { lista: [
        'Bureaus de crédito para fins de análise de crédito no momento da contratação;',
        'Prestadores de serviço para fins de fornecimento de software e outros sistemas de tecnologia da informação que auxiliam na prestação dos serviços e gestão das viagens corporativas das Empresas;',
        'Fornecedores necessários para a prestação dos serviços, tais como hotéis, companhias aéreas e locadoras, a depender do serviço contratado. Há um compartilhamento intenso de dados com tais fornecedores que é essencial para viabilizar a prestação de serviços para o Cliente. Dados sensíveis podem ser compartilhados com tais fornecedores no caso de solicitação de reembolso ou revisão de multa e que esse compartilhamento é necessário para tal reembolso e revisão da multa;',
        'Fornecedores de serviços de valor agregado que o Cliente poderá adquirir (por exemplo, seguro-viagem).',
      ] },
      '**A MAIS CORPORATIVO não vende, não aluga e não cede dados pessoais de seus Clientes a terceiros para que eles os utilizem para fins próprios.** O compartilhamento ocorre somente quando necessário para a prestação dos serviços contratados, nas hipóteses descritas nesta seção, ou por obrigação legal.',
      'A MAIS CORPORATIVO não tem controle sobre as práticas de proteção de dados que esses fornecedores necessários para a prestação dos serviços e de valor agregado possuem. Assim, é recomendável que o Cliente verifique as respectivas políticas de privacidade para entender como tais fornecedores tratarão os seus dados pessoais.',
      'Além dos fornecedores acima, é possível que a MAIS CORPORATIVO utilize terceiros prestadores de serviço para ajudar a oferecer os seus próprios serviços. Neste caso, tais prestadores não terão qualquer poder de decisão sobre informações pessoais que eles processem em nosso nome de forma independente.',
      'Nós poderemos compartilhar os dados pessoais do Cliente com terceiros (incluindo órgãos governamentais) a fim de responder a investigações, medidas judiciais, processos judiciais ou investigar, impedir ou adotar medidas acerca de atividades ilegais, suspeita de fraude ou situações que envolvam ameaças em potencial à segurança física de qualquer pessoa ou se de outra maneira exigido pela legislação.',
      'Se a MAIS CORPORATIVO estiver envolvida em uma fusão, aquisição ou venda de todos ou de parte de seus ativos, os dados pessoais do Cliente poderão ser compartilhados para a empresa ou pessoa adquirente. Em circunstâncias nas quais a identidade do controlador dos dados pessoais se alterar como resultado de qualquer transação, o Cliente será notificado de quaisquer escolhas que possa ter acerca de seus dados pessoais.',
      'A MAIS CORPORATIVO poderá compartilhar certas informações não pessoais (dados que não identificam nossos Usuários individualmente) com terceiros prestadores de serviços, parceiros de confiança ou pesquisadores aprovados, no intuito de melhor compreender quais publicidades e serviços podem interessá-lo, para melhorar a qualidade e a efetividade geral dos nossos serviços ou serviço deles, ou para contribuir em pesquisas acadêmicas.',
    ],
  },
  {
    id: 'cookies', titulo: 'Cookies e tecnologias de medição',
    blocos: [
      'Cookies são pequenos arquivos gravados no seu navegador quando você visita um site. Este portal utiliza cookies e tecnologias semelhantes para:',
      '**Funcionamento do portal.** Guardar informações necessárias durante a sua visita.',
      '**Análise e mensuração.** Medir as visitas ao portal e os resultados das nossas campanhas de marketing. As ferramentas usadas para isso podem gravar cookies e são tratadas também de acordo com as políticas de privacidade dos respectivos fornecedores.',
      '**Conteúdo de terceiros.** Algumas páginas exibem conteúdos de outros serviços, como vídeos e imagens. Ao carregar esses conteúdos, o seu navegador se conecta diretamente a esses serviços, que podem gravar cookies próprios.',
      'Você pode bloquear ou apagar cookies a qualquer momento nas configurações do seu navegador. O bloqueio de cookies de análise não impede o uso do portal, mas alguns recursos e conteúdos de terceiros podem deixar de funcionar.',
    ],
  },
  {
    id: 'exterior', titulo: 'Transferências de informações para fora do Brasil',
    blocos: [
      'Nós poderemos transferir dados pessoais dos Clientes a prestadores de serviços localizados no exterior, incluindo prestadores de serviços em nuvem e as ferramentas de análise e de conteúdo citadas nesta Política. Caso o Cliente contrate serviços de viagem com destino fora do país, será necessário transferir seus dados pessoais para que os fornecedores possam prestar tais serviços. Quando os dados pessoais do Cliente forem transferidos para fora do Brasil, nós adotaremos medidas apropriadas para garantir a proteção adequada de seus dados pessoais em conformidade com os requisitos da legislação aplicável de proteção de dados.',
    ],
  },
  {
    id: 'retencao', titulo: 'Por quanto tempo retemos suas informações',
    blocos: [
      'A MAIS CORPORATIVO se esforça para garantir que os dados pessoais sejam mantidos tão atualizados quanto possível e que dados desnecessários ou excessivos sejam excluídos ou tornados anônimos sempre e assim que possível.',
      'De forma geral, os dados pessoais do Cliente serão retidos pelo tempo necessário para satisfazer a finalidade para a qual foram coletados. Este será, em regra, o período correspondente à celebração do contrato junto às Empresas. Além disso, a MAIS CORPORATIVO poderá reter os dados pessoais do Cliente pelo prazo correspondente à duração de qualquer período de prescrição legal aplicável após o término da relação com o Cliente.',
      'Assim, nós poderemos armazenar e manter as informações e dados pessoais do Cliente enquanto houver relação/vínculo com o Cliente (usuário), para cumprir com obrigações legais ou pelo tempo necessário a preservar os seus interesses.',
      'Os dados enviados pelos formulários do portal por quem ainda não contratou nossos serviços são mantidos pelo tempo necessário para dar retorno à solicitação e para o envio de comunicações comerciais, até que o titular peça a exclusão ou se descadastre.',
      'O término do tratamento dos dados pessoais do Cliente ocorrerá quando for verificado:',
      { lista: [
        'Que a finalidade pela qual os dados pessoais foram coletados foi alcançada ou que os dados pessoais coletados deixaram de ser necessários ou pertinentes ao alcance da finalidade específica desejada;',
        'Uma manifestação do Cliente nesse sentido, especialmente para hipóteses em que nós recebemos o consentimento do Cliente para determinado tratamento de dados pessoais, se houver; ou',
        'Determinação legal.',
      ] },
      'Nesses casos, ressalvadas as hipóteses estabelecidas pela legislação aplicável ou pela presente Política de Privacidade, os dados pessoais serão eliminados ou anonimizados pela MAIS CORPORATIVO de modo que os dados percam por completo a habilidade de identificar o titular dos dados originário.',
    ],
  },
  {
    id: 'direitos', titulo: 'Os direitos do Cliente como titular dos dados pessoais',
    blocos: [
      'O Cliente terá determinados direitos em relação aos seus dados pessoais. Tais direitos incluem, mas não se limitam a:',
      { lista: [
        '**Confirmação da existência de tratamento de dados pessoais.** Mediante requisição, a MAIS CORPORATIVO concederá ao Cliente a confirmação da existência de tratamento de dados pessoais, nos termos da legislação aplicável;',
        '**Acesso aos dados pessoais.** O Cliente poderá requisitar acesso aos seus dados pessoais coletados e que estejam armazenados por nós. Quando o tratamento for justificado no consentimento do Cliente ou na execução de contrato, o Cliente poderá solicitar ainda uma cópia eletrônica integral de seus dados pessoais em formato que permita a sua utilização subsequente;',
        '**Correção de dados incompletos, inexatos ou desatualizados.** Nós temos o interesse em manter os dados pessoais precisos e atualizados. O Cliente também tem a responsabilidade de garantir que as alterações nas circunstâncias pessoais sejam notificadas à MAIS CORPORATIVO, garantindo, assim, a qualidade dos dados pessoais. As empresas poderão contratar o serviço de integração de dados via API, de forma a gerar sincronização dos dados entre os sistemas, de forma automatizada;',
        '**Informações sobre uso compartilhado de dados.** As informações sobre o compartilhamento de dados pessoais encontram-se nesta Política de Privacidade. A MAIS CORPORATIVO coloca-se à disposição do Cliente para esclarecimentos complementares;',
        '**Eliminação dos dados pessoais.** O Cliente poderá solicitar a eliminação de dados pessoais que tenham sido coletados por nós a partir do seu consentimento, a qualquer momento, mediante manifestação gratuita e facilitada. A eliminação dos dados pessoais somente poderá ser completa para dados pessoais que não sejam necessários para que a MAIS CORPORATIVO possa cumprir com obrigações legais, contratuais, para proteção de seu legítimo interesse e nas demais hipóteses admitidas legalmente;',
        '**Revogação do consentimento.** O Cliente poderá revogar o consentimento que tenha dado, se houver, para tratamento dos seus dados pessoais para certas finalidades, a qualquer momento, mediante manifestação gratuita e facilitada. Importante informar que os tratamentos realizados anteriormente à revogação do consentimento são ratificados e que o pedido de revogação não implicará a eliminação dos dados pessoais anteriormente tratados e que sejam mantidos pela MAIS CORPORATIVO com base em outros fundamentos legais;',
        '**Portabilidade de dados.** O Cliente tem o direito de solicitar que seus dados pessoais sejam transferidos para outro prestador de serviço, o que deverá ser feito em um formato estruturado, comumente usado e legível por máquina, conforme tecnicamente viável;',
        '**Eliminação, oposição, anonimização ou bloqueio dos dados pessoais.** Nos casos em que o Cliente não concorde com o tratamento e entenda que a MAIS CORPORATIVO possa estar tratando alguns dados que não são necessários ou que de outra forma não atendam aos requisitos da legislação aplicável, o Cliente terá o direito de se opor ao tratamento ou solicitar a anonimização, eliminação ou bloqueio dos seus dados pessoais, a menos que a MAIS CORPORATIVO possa demonstrar motivos legítimos para o tratamento;',
        '**Revisão de decisão automatizada.** O Cliente tem o direito de solicitar a revisão de decisões que afetem seus interesses, incluídas as decisões destinadas a definir o seu perfil pessoal, profissional, de consumo e de crédito ou os aspectos de sua personalidade tomadas unicamente por um computador ou por outro processo automatizado. O Cliente poderá ainda solicitar informações sobre os critérios e procedimentos utilizados no contexto dessa decisão;',
        '**Reclamação à Autoridade.** O Cliente tem o direito de apresentar uma reclamação à Autoridade Nacional de Proteção de Dados – ANPD ou à outro órgão competente se considerar que o tratamento de seus dados pessoais infringe qualquer disposição da lei aplicável.',
      ] },
      `Para obter mais informações sobre os Direitos do Cliente ou para exercer qualquer um desses direitos, o Cliente poderá entrar em contato com a equipe de Proteção de Dados através do e-mail ${EMAIL_DPO}`,
    ],
  },
  {
    id: 'protecao', titulo: 'Proteção de informações e dados pessoais',
    blocos: [
      'A MAIS CORPORATIVO trata as informações e os dados pessoais dos Usuários com alto nível de proteção, confidencialidade e cuidado, utilizando medidas técnicas e organizacionais apropriadas para proteger os dados pessoais contra o tratamento desautorizado ou ilegal, contra perda acidental, destruição ou danos, atuando de maneira responsável e ética, respeitando os termos das leis e das regulamentações aplicáveis a privacidade de dados.',
    ],
  },
  {
    id: 'alteracoes', titulo: 'Alterações a esta Política de Privacidade',
    blocos: [
      'Essa Política de Privacidade é uma ferramenta dinâmica e poderá ser atualizada periodicamente para garantir que as informações fornecidas estejam de acordo com as leis de proteção de dados. Nesse sentido, a MAIS CORPORATIVO reserva-se o direito de alterar esta Política de Privacidade a qualquer momento, mediante publicação da versão atualizada no endereço do nosso Site. Em caso de alterações relevantes na Política de Privacidade, o Cliente poderá receber um aviso a esse respeito ou ser comunicado através dos canais oficiais de comunicação.',
      `Esta Política de Privacidade foi atualizada e revisada em ${ATUALIZACAO}.`,
    ],
  },
  {
    id: 'contato', titulo: 'Informações de contato',
    blocos: [
      'A MAIS CORPORATIVO, nome fantasia da ZRN VIAGENS E TURISMO LTDA, pessoa jurídica de direito privado, com CNPJ nº. 07.934.448/0001-21, sediada na Avenida Brasília, nº. 2098, Jardim Nova Yorque, Araçatuba/SP, CEP 16018-000, é controladora dos dados pessoais do Cliente na medida em que recebe os dados pessoais das empresas clientes (CNPJs) e dos próprios clientes (pessoas físicas) com quem mantem relações comerciais.',
      `Assuntos relacionados à essa Política de Privacidade de Cliente ou outros assuntos relativos à proteção de dados pessoais devem ser endereçados ao encarregado pelo tratamento de dados pessoais através do e-mail ${EMAIL_DPO}.`,
    ],
  },
];

const FAQ: { p: string; r: Bloco[] }[] = [
  { p: 'O que é a Lei Geral de Proteção de Dados?', r: [
    'Em agosto de 2018, foi sancionada a Lei nº 13.709/18 (Lei Geral de Proteção de Dados ou “LGPD”), que regulamenta a forma como as empresas e entes públicos podem utilizar dados pessoais, estabelecendo regras detalhadas para a coleta, uso, compartilhamento, armazenamento, descarte e qualquer outra atividade de tratamento desses dados.',
  ] },
  { p: 'A LGPD já está em vigor?', r: [
    'As disposições da LGPD já estão em vigor, inclusive aquelas disposições relacionadas aos direitos dos titulares dos dados, incluindo os artigos 52, 53 e 54, que tratam das sanções administrativas, como multas.',
  ] },
  { p: 'Quem a LGPD protege?', r: [
    'A LGPD protege direitos fundamentais de liberdade e privacidade das pessoas naturais, denominadas titulares dos dados, a quem se referem os dados pessoais que são objeto de coleta e tratamento por pessoa natural ou jurídica que exerce atividades com finalidade econômica.',
  ] },
  { p: 'Quais dados são protegidos pela LGPD?', r: [
    'Todos os dados relacionados a pessoas naturais que permitam a identificação do titular do dado, tanto em formato físico quanto digital.',
  ] },
  { p: 'O que são dados pessoais?', r: [
    'Dados pessoais são informações relacionadas a pessoa natural identificada ou identificável, como nome, telefone, endereço de e-mail, dados de cartão de crédito, histórico de viagem, perfis comportamentais, interesses, etc.',
  ] },
  { p: 'O que são “dados pessoais sensíveis”?', r: [
    'Dado pessoal sensível é qualquer informação pessoal que possa sujeitar o titular dos dados à discriminação. Neste sentido, a LGPD define como dado pessoal sensível os dados sobre origem racial ou étnica, convicção religiosa, opinião política, filiação a sindicato ou a organização de caráter religioso, filosófico ou político, dado referente à saúde ou à vida sexual, dado genético ou biométrico, desde que vinculados à uma pessoa natural.',
  ] },
  { p: 'O que é tratamento de dados pessoais?', r: [
    'Tratamento de dados pessoais é todo tipo de operação e utilização realizada com dados pessoais, tais como a coleta, produção, recepção, classificação, utilização, acesso, reprodução, transmissão, distribuição, processamento, arquivamento, armazenamento, eliminação, avaliação ou controle da informação, modificação, comunicação, transferência, difusão, extração, dentre outros.',
  ] },
  { p: 'O que muda com a LGPD?', r: [
    'A LGPD introduz um conjunto de direitos, deveres, garantias, vedações e sanções aplicáveis ao tratamento de dados pessoais, além de prever a criação da Autoridade Nacional de Proteção de Dados (“ANPD”), órgão da administração pública federal responsável por assegurar a proteção de dados pessoais e por implementar e fiscalizar o cumprimento da LGPD.',
    'Por isso, a MAIS CORPORATIVO preparou uma Política de Privacidade, disponível nesta página, que informa quais dados pessoais são tratados, para quais finalidades, com quem os dados pessoais são compartilhados, dentre outras informações relevantes sobre como o tratamento de dados.',
  ] },
  { p: 'Quais são os principais agentes no tratamento de dados pessoais de acordo com a LGPD?', r: [
    'Podemos apontar três agentes: o controlador, o operador e o encarregado (ou Data Protection Officer – DPO).',
    'O **controlador** é a pessoa natural ou jurídica de direito público ou privado, a quem competem as decisões referentes ao tratamento de dados pessoais. Por exemplo, uma empresa sempre será controladora dos dados pessoais de seus funcionários.',
    'O **operador** é a pessoa natural ou jurídica de direito público ou privado, que realiza o tratamento de dados pessoais em nome do controlador. Por exemplo, o fornecedor de serviços de tecnologia da informação, contratado por uma empresa para realizar armazenamento de dados, será operador, pois realiza o tratamento de dados em nome da empresa contratante, nos moldes por ela indicados.',
    'O **encarregado** (ou DPO) é a pessoa indicada pelo controlador para atuar como canal de comunicação entre o controlador, os titulares dos dados e a Autoridade Nacional de Proteção de Dados (ANPD).',
  ] },
  { p: 'Quais as informações que devem ser dadas aos titulares sobre o tratamento de seus dados?', r: [
    'O titular tem direito ao acesso facilitado aos seus dados pessoais tratados e às informações relacionadas ao tratamento de seus dados, que deverão ser disponibilizadas de forma clara, adequada e facilitada. Essas informações normalmente são incluídas em políticas de privacidade e costumam contemplar as seguintes informações:',
    { lista: [
      'Finalidade do tratamento;',
      'Forma e período do tratamento dos dados pessoais;',
      'Como os dados serão tratados e por quanto tempo;',
      'Indicação do Encarregado (ou DPO) e seus dados de contato;',
      'Existência de compartilhamento de dados pessoais com terceiros;',
      'Responsabilidades dos agentes que realizam tratamento; e',
      'Direitos do titular.',
    ] },
    'Para ter acesso às informações sobre como seus dados são tratados, consulte nossa Política de Privacidade, disponível nesta página.',
  ] },
  { p: 'Quais são os direitos dos titulares previstos na LGPD?', r: [
    'A LGPD estabelece uma série de direitos para os titulares de dados, dentre os quais destacam-se:',
    { lista: [
      'Confirmação da existência de tratamento;',
      'Acesso aos dados;',
      'Correção de dados incompletos, inexatos ou desatualizados;',
      'Revogação do consentimento, mediante manifestação expressa do titular, por procedimento gratuito e facilitado;',
      'Eliminação dos dados pessoais tratados com o consentimento do titular, exceto nas hipóteses previstas no art. 16 da LGPD.',
    ] },
  ] },
  { p: 'A MAIS CORPORATIVO pode tratar dados pessoais para fins de marketing?', r: [
    'Sim, desde que em conformidade com a LGPD. A MAIS CORPORATIVO pode tratar dados pessoais para fins de marketing, por exemplo, em atendimento aos seus interesses legítimos, sem solicitar autorização prévia do titular. Este, entretanto, poderá, a qualquer momento, optar por deixar de receber tais comunicações utilizando o mecanismo de descadastramento presente em cada comunicação.',
    `Mensagens pelo WhatsApp são enviadas apenas a quem autorizou esse contato. Para deixar de recebê-las, basta responder à própria mensagem pedindo o descadastramento ou escrever para o nosso Encarregado pelo e-mail ${EMAIL_DPO}.`,
  ] },
  { p: 'A MAIS CORPORATIVO pode compartilhar dados pessoais com outras empresas?', r: [
    'Sim, a MAIS CORPORATIVO poderá realizar o compartilhamento de dados pessoais com companhias aéreas, hotéis, seguradoras, bem como outros fornecedores, sempre que necessário para a execução dos serviços contratados pelo titular dos dados ou em outros casos previstos na LGPD.',
    'Para mais detalhes sobre como o compartilhamento de dados pessoais é realizado pela MAIS CORPORATIVO, consulte nossa Política de Privacidade, disponível nesta página.',
  ] },
  { p: 'Dúvidas', r: [
    `Em caso de quaisquer dúvidas ou esclarecimentos, envie um e-mail para o nosso Encarregado através do endereço eletrônico ${EMAIL_DPO}.`,
  ] },
];

/* "**negrito**", e-mail do DPO e URLs → elementos */
const TOKEN = /(\*\*[^*]+\*\*|https?:\/\/[^\s,]+[^\s,.]|[\w.-]+@maiscorporativo\.tur\.br)/g;
function texto(s: string): ReactNode {
  return s.split(TOKEN).map((parte, i) => {
    if (parte.startsWith('**')) return <strong key={i} className="font-semibold text-white">{parte.slice(2, -2)}</strong>;
    if (/^https?:\/\//.test(parte)) return <a key={i} href={parte} target="_blank" rel="noopener noreferrer" className="break-all text-[#F78A2D] underline-offset-4 hover:underline">{parte}</a>;
    if (/@maiscorporativo\.tur\.br$/.test(parte)) return <a key={i} href={`mailto:${parte}`} className="text-[#F78A2D] underline-offset-4 hover:underline">{parte}</a>;
    return <Fragment key={i}>{parte}</Fragment>;
  });
}

function Blocos({ blocos }: { blocos: Bloco[] }) {
  return (
    <>
      {blocos.map((b, i) => typeof b === 'string'
        ? <p key={i}>{texto(b)}</p>
        : (
          <ul key={i} className="space-y-2.5 pl-1">
            {b.lista.map((item, j) => (
              <li key={j} className="relative pl-6 before:absolute before:left-0 before:top-[0.72em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-[#F78A2D]">
                {texto(item)}
              </li>
            ))}
          </ul>
        ))}
    </>
  );
}

export default function PrivacidadePage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="min-h-screen bg-[#020814] font-sans text-white selection:bg-[#F78A2D] selection:text-[#020814]">
      <header className="border-b border-white/[0.08]">
        <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-4 px-5 py-5 sm:px-8">
          <Link to="/" aria-label="Voltar ao portal">
            <img src="/logo_mais_colorida.png" alt="Mais Corporativo" className="-ml-[14px] h-10 w-auto sm:h-12" />
          </Link>
          <Link to="/" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-white/70 transition hover:border-[#F78A2D] hover:text-white">
            <ArrowLeft size={14} /> Voltar ao portal
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-[1180px] px-5 pb-24 pt-12 sm:px-8 lg:pt-16">
        <div className="mb-12 max-w-3xl">
          <p className="mb-4 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#F78A2D]">
            <ShieldCheck size={16} strokeWidth={1.8} /> LGPD · Lei nº 13.709/18
          </p>
          <h1 className="text-[2.4rem] font-extralight uppercase leading-[1] tracking-[-0.02em] sm:text-[3.4rem]">
            Política de <span className="font-serif normal-case italic text-[#F78A2D] [font-family:'Playfair_Display',Georgia,serif]">Privacidade</span>
          </h1>
          <p className="mt-5 text-sm text-white/45">Atualizada e revisada em {ATUALIZACAO}.</p>
        </div>

        <div className="grid gap-12 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-16">
          {/* índice */}
          <nav aria-label="Índice" className="hidden lg:block">
            <div className="sticky top-8">
              <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.22em] text-white/40">Nesta página</p>
              <ol className="space-y-2.5 border-l border-white/10 text-[13px]">
                {POLITICA.map((s, i) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="-ml-px block border-l border-transparent pl-4 leading-snug text-white/55 transition hover:border-[#F78A2D] hover:text-white">
                      {i + 1}. {s.titulo}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#faq" className="-ml-px block border-l border-transparent pl-4 text-white/55 transition hover:border-[#F78A2D] hover:text-white">Perguntas frequentes</a>
                </li>
              </ol>
            </div>
          </nav>

          <main className="max-w-3xl space-y-14 text-[15.5px] font-light leading-[1.8] text-white/75 [&_p]:mb-4">
            <section className="space-y-4">
              {INTRO.map((p, i) => <p key={i}>{p}</p>)}
            </section>

            {POLITICA.map((s, i) => (
              <section key={s.id} id={s.id} className="scroll-mt-8">
                <h2 className="mb-5 flex items-baseline gap-3 text-xl font-semibold leading-snug text-white sm:text-2xl">
                  <span className="text-[#F78A2D] [font-family:'Playfair_Display',Georgia,serif] italic">{String(i + 1).padStart(2, '0')}</span>
                  {s.titulo}
                </h2>
                <div className="space-y-4"><Blocos blocos={s.blocos} /></div>
              </section>
            ))}

            <section id="faq" className="scroll-mt-8 border-t border-white/10 pt-14">
              <h2 className="mb-8 text-2xl font-semibold text-white sm:text-3xl">Perguntas frequentes</h2>
              <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.02]">
                {FAQ.map((f, i) => (
                  <details key={i} className="group px-5 py-1 sm:px-7">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-4 font-medium text-white marker:hidden [&::-webkit-details-marker]:hidden">
                      <span><span className="mr-2 text-[#F78A2D]">{i + 1}.</span>{f.p}</span>
                      <span className="mt-1 shrink-0 text-xl leading-none text-[#F78A2D] transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <div className="space-y-4 pb-5"><Blocos blocos={f.r} /></div>
                  </details>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-[#F78A2D]/25 bg-gradient-to-br from-[#F78A2D]/[0.08] to-transparent p-6 sm:p-8">
              <p className="!mb-2 text-lg font-semibold text-white">Encarregado de Proteção de Dados (DPO)</p>
              <p className="!mb-0">Para exercer seus direitos ou tirar dúvidas sobre o tratamento dos seus dados: {texto(EMAIL_DPO)}</p>
            </section>
          </main>
        </div>
      </div>

      <footer className="border-t border-white/[0.08] bg-[#01060F]">
        <div className="mx-auto max-w-[1180px] px-5 py-8 text-center text-xs leading-relaxed text-white/40 sm:px-8">
          © {new Date().getFullYear()} Mais Corporativo Viagens &amp; Eventos — ZRN Viagens e Turismo LTDA. EPP · CNPJ 07.934.448/0001-21<br />
          Avenida Brasília, 2098 — Jardim Nova Yorque, Araçatuba/SP — CEP 16018-000
        </div>
      </footer>
    </div>
  );
}
