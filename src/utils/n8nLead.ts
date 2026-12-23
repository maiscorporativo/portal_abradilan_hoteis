/**
 * Envio do lead para o fluxo do n8n "Portal Abradilan: Lead (WhatsApp + e-mail ao lead + rodízio vendedoras)".
 * O fluxo manda WhatsApp (BotConversa) e e-mail de agradecimento ao lead e avisa a vendedora
 * da vez pela fila de rodízio do sistema de remarketing.
 *
 * Chamado só depois que o Mautic confirma o envio. Falha aqui nunca trava o lead.
 */
export const N8N_LEADS_WEBHOOK = 'https://n8n.maiscorporativo.tur.br/webhook/c2a42a73-17ce-45cf-8d3d-c5590888b02b';

/** Lê os campos mauticform[...] de um form do Mautic (radios/checkboxes só quando marcados). */
export function lerCamposMautic(form: Element): Record<string, string> {
  const campos: Record<string, string> = {};
  form.querySelectorAll('input, select, textarea').forEach(el => {
    const input = el as HTMLInputElement;
    const m = input.name ? input.name.match(/mauticform\[(.*?)\]/) : null;
    if (!m || ['formId', 'return', 'formName', 'submit', 'messenger'].includes(m[1])) return;
    if ((input.type === 'radio' || input.type === 'checkbox') && !input.checked) return;
    campos[m[1]] = (input.value || '').trim();
  });
  return campos;
}

/**
 * UTMs da visita: as guardadas na sessão + as que estão no endereço atual.
 * O navegador interno do Instagram/Facebook às vezes perde a sessão; o endereço ainda tem as UTMs.
 */
export function lerUtms(): Record<string, string> {
  let utms: Record<string, string> = {};
  try { utms = JSON.parse(sessionStorage.getItem('emais_utms') || '{}'); } catch { /* sem sessão */ }
  try {
    new URLSearchParams(window.location.search).forEach((v, k) => { if (k.toLowerCase().startsWith('utm_') && !utms[k]) utms[k] = v; });
  } catch { /* endereço sem parâmetros */ }
  return utms;
}

const NAO_INFORMADO = 'Não informado';
const limpa = (v?: string) => (v && v !== NAO_INFORMADO ? v : '');

export function enviarLeadN8n(
  campos: Record<string, string>,
  extra: { origem_lead: string; hotel?: string },
) {
  const utms = lerUtms();

  const receber = campos.deseja_receber_mensagens;
  const payload = {
    origem_lead: extra.origem_lead,
    hotel: extra.hotel || '',
    nome: campos.nome || '',
    sobrenome: campos.ultimo_nome || '',
    email: campos.email || '',
    whatsapp: campos.whatsapp || '',
    deseja_receber_mensagens: receber === '1' || receber === 'Sim' ? 'Sim' : 'Não',
    empresa: campos.empresa || '',
    cargo: campos.cargo || '',
    participante: limpa(campos.pacote) === 'Outros' && campos.outros ? `Outros: ${campos.outros}` : limpa(campos.pacote),
    acomodacao: limpa(campos.tipo_quarto),
    cidade_origem: campos.cidade_origem || '',
    hotel_chegada: campos.hotel_chegada || '',
    hotel_saida: campos.hotel_saida1 || '',
    qtd_pessoas: campos.qtd_pessoas || '',
    transfer: campos.precisara_de_transfer || '',
    aereo: campos.precisa_de_aereo_ate_sao || '',
    utms: Object.entries(utms).map(([k, v]) => `${k}=${v}`).join(' | '),
    url_conversao: window.location.href,
  };

  // keepalive: o envio continua mesmo se a página redirecionar logo depois
  fetch(N8N_LEADS_WEBHOOK, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    keepalive: true,
  }).catch(err => console.error('Erro ao enviar para o n8n:', err));
}
