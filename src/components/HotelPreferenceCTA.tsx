import { useState, useId, useEffect, useRef } from 'react';
import { ArrowRight, CheckCircle2, Lock } from 'lucide-react';
import { GLOBAL_MAUTIC_FORM } from './GlobalMauticForm';
import { lerCamposMautic, enviarLeadN8n } from '../utils/n8nLead';

const CRM_WEBHOOK = 'https://crm.maiscorporativo.tur.br/api/v1/webhook/464288c3-343a-442c-9541-0189a8bcdfe4';

/* Nome próprio para o form oculto deste CTA. O Mautic ecoa o formName enviado
   no POST, então usar um nome exclusivo isola o callback deste modal do
   formulário principal das LPs de pacote (que usa o mesmo form 31). */
const CTA_FORM_NAME = 'portalhotelpreferenciacta';
const CTA_IFRAME_ID = 'mautic_hidden_iframe_hotel_cta';
/* Versão embutida e simplificada usada na LP /orcamento */
const INLINE_FORM_NAME = 'portalorcamentohospedagemlp';
const INLINE_IFRAME_ID = 'mautic_hidden_iframe_orcamento';
/* Campos obrigatórios no form 31 do Mautic que a versão simplificada não pergunta */
const NAO_INFORMADO = 'Não informado';

/* ── floating label input ────────────────────────────────────── */
function FloatInput({
  id, label, type = 'text', autoComplete, value, onChange, required,
}: {
  id: string; label: string; type?: string;
  autoComplete?: string; value: string;
  onChange: (v: string) => void; required?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  const raised = focused || value.length > 0;

  return (
    <div style={{ position: 'relative' }}>
      <input
        id={id}
        type={type}
        autoComplete={autoComplete}
        required={required}
        value={value}
        onChange={e => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: '100%', boxSizing: 'border-box',
          background: '#002042',
          border: `1.5px solid ${focused ? '#F78A2D' : 'rgba(255,255,255,0.1)'}`,
          borderRadius: 12,
          color: '#fff',
          fontSize: 15,
          padding: '22px 18px 8px',
          outline: 'none',
          transition: 'border-color 0.2s, background 0.2s',
          fontFamily: 'inherit',
          letterSpacing: '0.01em',
        }}
      />
      <label
        htmlFor={id}
        style={{
          position: 'absolute',
          left: 18,
          top: raised ? 8 : '50%',
          transform: raised ? 'none' : 'translateY(-50%)',
          fontSize: raised ? 10 : 14,
          color: focused ? '#F78A2D' : 'rgba(255,255,255,0.38)',
          fontWeight: raised ? 700 : 400,
          letterSpacing: raised ? '0.08em' : '0.01em',
          textTransform: raised ? 'uppercase' : 'none',
          pointerEvents: 'none',
          transition: 'all 0.18s cubic-bezier(0.4,0,0.2,1)',
          userSelect: 'none',
        }}
      >
        {label}
      </label>
      {/* bottom accent line */}
      <span style={{
        position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)',
        height: 2, width: focused ? '92%' : 0,
        background: 'linear-gradient(90deg, #F78A2D, #E67A1F)',
        borderRadius: 2, transition: 'width 0.25s ease',
        pointerEvents: 'none',
      }} />
    </div>
  );
}

function PhoneInput({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const id = useId();
  const [focused, setFocused] = useState(false);

  const fmt = (v: string) => {
    const d = v.replace(/\D/g, '').slice(0, 11);
    if (d.length === 0) return '';
    if (d.length <= 2) return `(${d}`;
    if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
    if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
    return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
  };

  const raised = true;

  return (
    <div style={{ position: 'relative' }}>
      <div
        style={{
          display: 'flex', alignItems: 'center',
          width: '100%', boxSizing: 'border-box',
          background: '#002042',
          border: `1.5px solid ${focused ? '#F78A2D' : 'rgba(255,255,255,0.1)'}`,
          borderRadius: 12,
          padding: '22px 18px 8px',
          transition: 'border-color 0.2s, background 0.2s',
          cursor: 'text',
          overflow: 'hidden',
        }}
        onClick={() => document.getElementById(id)?.focus()}
      >
        <span style={{
          color: 'rgba(255,255,255,0.5)',
          fontSize: 15,
          fontWeight: 600,
          marginRight: 6,
          userSelect: 'none',
          flexShrink: 0,
          fontFamily: 'inherit',
        }}>+55</span>
        <input
          id={id}
          type="tel"
          autoComplete="tel"
          value={value}
          onChange={e => onChange(fmt(e.target.value))}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            flex: 1,
            minWidth: 0,
            background: 'transparent',
            border: 'none',
            outline: 'none',
            boxShadow: 'none',
            WebkitAppearance: 'none',
            color: '#fff',
            fontSize: 15,
            padding: 0,
            fontFamily: 'inherit',
            letterSpacing: '0.01em',
          }}
        />
      </div>
      <label
        htmlFor={id}
        style={{
          position: 'absolute',
          left: 18,
          top: raised ? 8 : '50%',
          transform: raised ? 'none' : 'translateY(-50%)',
          fontSize: raised ? 10 : 14,
          color: focused ? '#F78A2D' : 'rgba(255,255,255,0.38)',
          fontWeight: raised ? 700 : 400,
          letterSpacing: raised ? '0.08em' : '0.01em',
          textTransform: raised ? 'uppercase' : 'none',
          pointerEvents: 'none',
          transition: 'all 0.18s cubic-bezier(0.4,0,0.2,1)',
          userSelect: 'none',
        }}
      >
        Telefone / WhatsApp
      </label>
      <span style={{
        position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)',
        height: 2, width: focused ? '92%' : 0,
        background: 'linear-gradient(90deg, #F78A2D, #E67A1F)',
        borderRadius: 2, transition: 'width 0.25s ease',
        pointerEvents: 'none',
      }} />
    </div>
  );
}

/* ── Campos do formulário premium (LP /orcamento) ─────────────── */
const GOLD = '#F78A2D'; // laranja da paleta Mais Corporativo

function PField({
  label, type = 'text', autoComplete, value, onChange, required, min, prefix, format, alwaysRaised,
}: {
  label: string; type?: string; autoComplete?: string; value: string; onChange: (v: string) => void;
  required?: boolean; min?: string; prefix?: string; format?: (v: string) => string; alwaysRaised?: boolean;
}) {
  const id = useId();
  const [focused, setFocused] = useState(false);
  const raised = alwaysRaised || !!prefix || focused || value.length > 0;
  return (
    <div style={{ position: 'relative' }}>
      <div
        onClick={() => document.getElementById(id)?.focus()}
        style={{
          display: 'flex', alignItems: 'center', gap: 6,
          background: focused ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.035)',
          border: `1px solid ${focused ? GOLD : 'rgba(255,255,255,0.10)'}`,
          boxShadow: focused ? '0 0 0 4px rgba(247,138,45,0.10)' : 'none',
          borderRadius: 14, padding: '24px 16px 9px', minHeight: 60, boxSizing: 'border-box',
          transition: 'border-color .2s, box-shadow .2s, background .2s', cursor: 'text',
        }}
      >
        {prefix && <span style={{ color: 'rgba(255,255,255,0.55)', fontSize: 15, fontWeight: 600 }}>{prefix}</span>}
        <input
          id={id} type={type} autoComplete={autoComplete} required={required} min={min} value={value}
          onChange={e => onChange(format ? format(e.target.value) : e.target.value)}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
          style={{
            flex: 1, minWidth: 0, background: 'transparent', border: 'none', outline: 'none', padding: 0,
            color: '#fff', fontSize: 15, fontFamily: 'inherit', colorScheme: 'dark',
          }}
        />
      </div>
      <label htmlFor={id} style={{
        position: 'absolute', left: 17, top: raised ? 9 : '50%', transform: raised ? 'none' : 'translateY(-50%)',
        fontSize: raised ? 10 : 14, fontWeight: raised ? 700 : 400, letterSpacing: raised ? '0.12em' : '0.01em',
        textTransform: raised ? 'uppercase' : 'none', color: focused ? GOLD : 'rgba(255,255,255,0.45)',
        pointerEvents: 'none', transition: 'all .18s cubic-bezier(.4,0,.2,1)',
      }}>
        {label}{required && raised ? ' *' : ''}
      </label>
    </div>
  );
}

function PChoice({ label, value, onChange, options }: {
  label: string; value: string; onChange: (v: string) => void; options: { label: string; value: string }[];
}) {
  const name = useId();
  return (
    <fieldset style={{ border: 'none', margin: 0, padding: 0, minWidth: 0 }}>
      <legend style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.82)', marginBottom: 10, padding: 0 }}>{label}</legend>
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${options.length}, 1fr)`, gap: 8 }}>
        {options.map(o => {
          const on = value === o.value;
          return (
            <label key={o.value} style={{
              position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              minHeight: 46, padding: '0 10px', borderRadius: 12, cursor: 'pointer', fontSize: 14, fontWeight: 600, textAlign: 'center',
              border: `1px solid ${on ? GOLD : 'rgba(255,255,255,0.10)'}`,
              background: on ? 'rgba(247,138,45,0.12)' : 'rgba(255,255,255,0.03)',
              color: on ? '#fff' : 'rgba(255,255,255,0.6)', transition: 'all .18s',
            }}>
              {/* radio nativo invisível: mantém a validação "required" do navegador */}
              <input type="radio" name={name} value={o.value} checked={on} required onChange={() => onChange(o.value)}
                style={{ position: 'absolute', opacity: 0, width: 1, height: 1, bottom: 0, left: '50%' }} />
              <span style={{
                width: 16, height: 16, borderRadius: '50%', flexShrink: 0, boxSizing: 'border-box',
                border: `1.5px solid ${on ? GOLD : 'rgba(255,255,255,0.3)'}`,
                background: on ? `radial-gradient(circle, ${GOLD} 0 4px, transparent 4.5px)` : 'transparent',
              }} />
              {o.label}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

function PStep({ n, title }: { n: string; title: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 8 }}>
      <span style={{ fontFamily: '"Playfair Display", serif', fontStyle: 'italic', fontSize: 18, color: GOLD }}>{n}</span>
      <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.72)' }}>{title}</span>
      <span style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, rgba(247,138,45,0.35), transparent)' }} />
    </div>
  );
}

const fmtTelefone = (v: string) => {
  const d = v.replace(/\D/g, '').slice(0, 11);
  if (d.length === 0) return '';
  if (d.length <= 2) return `(${d}`;
  if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
};

/* ── Card "Não encontrou o hotel de sua preferência?" + modal com o
      formulário completo do Mautic + campo hotel desejado.
      Usado na home (ContactForm) e nas LPs de pacote (PackageLP).
      variant="inline": formulário direto na página, sem hotel desejado,
      sem "participará como" e sem acomodação (LP /orcamento). ── */
export default function HotelPreferenceCTA({ variant = 'cta' }: { variant?: 'cta' | 'inline' }) {
  const inline = variant === 'inline';
  const FORM_NAME = inline ? INLINE_FORM_NAME : CTA_FORM_NAME;
  const IFRAME_ID = inline ? INLINE_IFRAME_ID : CTA_IFRAME_ID;
  const uid = useId();
  const [hotelDesejado, setHotelDesejado] = useState('');
  const [nome, setNome] = useState('');
  const [sobrenome, setSobrenome] = useState('');
  const [cargo, setCargo] = useState('');
  const [empresa, setEmpresa] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [participanteComo, setParticipanteComo] = useState('');
  const [cidadeOrigem, setCidadeOrigem] = useState('');
  const [hotelChegada, setHotelChegada] = useState('');
  const [hotelSaida, setHotelSaida] = useState('');
  const [acomodacao, setAcomodacao] = useState('');
  const [receberWpp, setReceberWpp] = useState('1');
  const [outros, setOutros] = useState('');
  const [qtdPessoas, setQtdPessoas] = useState('');
  const [transfer, setTransfer] = useState('');
  const [aereo, setAereo] = useState('');

  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const mauticContainerRef = useRef<HTMLDivElement>(null);
  const pendingCrmRef = useRef<URLSearchParams | null>(null);
  const pendingN8nRef = useRef<Parameters<typeof enviarLeadN8n> | null>(null);

  // Trava o scroll do body enquanto o modal está aberto
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setStatus('idle');
    }
    return () => { document.body.style.overflow = ''; };
  }, [isModalOpen]);

  // --- Mautic Off-Screen Form Initialization ---
  useEffect(() => {
    if (mauticContainerRef.current) {
      // Renomeia o form (atributo, ids e input formName) para o nome exclusivo do CTA
      mauticContainerRef.current.innerHTML = GLOBAL_MAUTIC_FORM
        .replaceAll('portalpctshospedagemabradilanab2027lp1', FORM_NAME);

      const pForm = mauticContainerRef.current.querySelector('form');
      if (pForm) {
        // O <script> dentro do HTML injetado via innerHTML não executa,
        // então as globais que o SDK exige precisam ser definidas aqui
        (window as any).MauticDomain = 'https://mkt.maiscorporativo.tur.br';
        if (typeof (window as any).MauticLang === 'undefined') {
          (window as any).MauticLang = { submittingMessage: 'Por favor, aguarde...' };
        }

        // Dispara o webhook do CRM com o payload montado no submit (guardado por ref,
        // então mesmo se chamado 2x — callback + observer — envia apenas uma vez)
        const handleMauticSuccess = () => {
          if (pendingCrmRef.current) {
            fetch(CRM_WEBHOOK, {
              method: 'POST',
              headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
              body: pendingCrmRef.current.toString(),
            }).catch(err => console.error('Erro CRM:', err));
            pendingCrmRef.current = null;
          }
          // n8n: WhatsApp + e-mail de agradecimento ao lead e alerta para a vendedora da vez
          if (pendingN8nRef.current) {
            enviarLeadN8n(...pendingN8nRef.current);
            pendingN8nRef.current = null;
          }
          setStatus('success');
        };

        // Intercepta Mautic Success
        (window as any).MauticFormCallback = (window as any).MauticFormCallback || {};
        (window as any).MauticFormCallback[FORM_NAME] = {
          onResponse: function (response: any) {
            if (response.success) {
              handleMauticSuccess();
            } else {
              setStatus('error');
            }
          }
        };

        // Fallback: observa as mensagens que o SDK escreve no form oculto
        const observer = new MutationObserver(() => {
          const errorMsg = mauticContainerRef.current?.querySelector('.mauticform-error');
          const successMsg = mauticContainerRef.current?.querySelector('.mauticform-message');
          if (errorMsg && errorMsg.innerHTML.trim().length > 0) setStatus('error');
          if (successMsg && successMsg.innerHTML.trim().length > 0) handleMauticSuccess();
        });
        observer.observe(mauticContainerRef.current, { childList: true, subtree: true, characterData: true });

        // Substitui as opções padrão de tipo_quarto ("Opção 1") pelas acomodações reais
        const roomRadioGrp = pForm.querySelector('div[data-validate="tipo_quarto"]');
        if (roomRadioGrp) {
          roomRadioGrp.querySelectorAll('.mauticform-radiogrp-row').forEach(row => row.remove());
          const errorMsg = roomRadioGrp.querySelector('.mauticform-errormsg');
          ['Quarto Individual', 'Quarto Duplo'].forEach((name, index) => {
            const safeName = name.replace(/[^a-zA-Z0-9]/g, '');
            const inputId = `mauticform_radiogrp_radio_tipo_quarto_cta_${safeName}${index}`;
            const row = document.createElement('div');
            row.className = 'mauticform-radiogrp-row';
            row.innerHTML = `<input name="mauticform[tipo_quarto]" class="mauticform-radiogrp-radio" id="${inputId}" type="radio" value="${name}">
                             <label id="mauticform_radiogrp_label_tipo_quarto_cta_${safeName}${index}" for="${inputId}" class="mauticform-radiogrp-label">${name}</label>`;
            if (errorMsg) roomRadioGrp.insertBefore(row, errorMsg);
            else roomRadioGrp.appendChild(row);
          });
        }

        // Versão simplificada: cria a opção "Não informado" nos radios obrigatórios
        // que não são perguntados, para o Mautic aceitar o envio
        if (inline) {
          ['pacote', 'tipo_quarto'].forEach(field => {
            const grp = pForm.querySelector(`div[data-validate="${field}"]`);
            if (!grp) return;
            const radio = document.createElement('input');
            radio.type = 'radio';
            radio.name = `mauticform[${field}]`;
            radio.className = 'mauticform-radiogrp-radio';
            radio.value = NAO_INFORMADO;
            const row = document.createElement('div');
            row.className = 'mauticform-radiogrp-row';
            row.appendChild(radio);
            const errorMsg = grp.querySelector('.mauticform-errormsg');
            if (errorMsg) grp.insertBefore(row, errorMsg);
            else grp.appendChild(row);
          });
        }

        let iframe = document.getElementById(IFRAME_ID) as HTMLIFrameElement;
        if (!iframe) {
          iframe = document.createElement('iframe');
          iframe.id = IFRAME_ID;
          iframe.name = IFRAME_ID;
          iframe.style.display = 'none';
          document.body.appendChild(iframe);
        }
        pForm.setAttribute('target', IFRAME_ID);
      }

      if (!document.getElementById('mautic-sdk-script')) {
        const sc = document.createElement('script');
        sc.id = 'mautic-sdk-script';
        sc.src = 'https://mkt.maiscorporativo.tur.br/media/js/mautic-form.js';
        sc.onload = () => { if ((window as any).MauticSDK) (window as any).MauticSDK.onLoad(); };
        document.head.appendChild(sc);
      } else {
        if ((window as any).MauticSDK) (window as any).MauticSDK.onLoad();
      }
    }
  }, []);
  // ---------------------------------------------

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const utms = JSON.parse(sessionStorage.getItem('emais_utms') || '{}');
      const utmString = Object.entries(utms).map(([k, v]) => `${k}=${v}`).join(' | ');
      const origemBase = window.location.hostname;
      const origemFinal = utmString ? `${origemBase} | UTMs: ${utmString}` : origemBase;

      // Sincroniza dados com o form Mautic Off-Screen e Clica
      const mForm = mauticContainerRef.current?.querySelector('form');
      if (!mForm) {
        setStatus('error');
        return;
      }

      const setInput = (name: string, value: string) => {
        const input = mForm.querySelector(`input[name="mauticform[${name}]"]:not([type="radio"]):not([type="checkbox"]), select[name="mauticform[${name}]"], textarea[name="mauticform[${name}]"]`) as HTMLInputElement;
        if (input) input.value = value;
      };
      const setRadio = (name: string, value: string) => {
        mForm.querySelectorAll(`input[type="radio"][name="mauticform[${name}]"]`).forEach(r => {
          (r as HTMLInputElement).checked = (r as HTMLInputElement).value === value;
        });
      };

      setInput('nome', nome);
      setInput('ultimo_nome', sobrenome);
      setInput('cargo', cargo);
      setInput('empresa', empresa);
      setInput('email', email);
      // O +55 do PhoneInput é apenas visual; o Mautic valida exigindo o formato internacional
      setInput('whatsapp', telefone ? `+55 ${telefone}` : '');
      setRadio('pacote', inline ? NAO_INFORMADO : participanteComo);
      setInput('outros', !inline && participanteComo === 'Outros' ? outros : '');
      setInput('cidade_origem', cidadeOrigem);
      setInput('hotel_chegada', hotelChegada);
      setInput('hotel_saida1', hotelSaida);
      setInput('qtd_pessoas', qtdPessoas);
      setRadio('precisara_de_transfer', transfer);
      setRadio('precisa_de_aereo_ate_sao', aereo);
      setRadio('deseja_receber_mensagens', receberWpp);
      setRadio('tipo_quarto', inline ? NAO_INFORMADO : acomodacao);

      // Monta o payload do CRM espelhando o form Mautic (igual às LPs de pacote) + hotel_desejado.
      // O envio acontece no MauticFormCallback, após o Mautic confirmar sucesso.
      const crmData = new URLSearchParams();
      mForm.querySelectorAll('input, select, textarea').forEach(el => {
        const input = el as HTMLInputElement;
        const nameMatch = input.name ? input.name.match(/mauticform\[(.*?)\]/) : null;
        if (!nameMatch) return;
        const fieldName = nameMatch[1];
        if (['formId', 'return', 'formName'].includes(fieldName)) return;
        if (input.type === 'radio' || input.type === 'checkbox') {
          if (input.checked) crmData.append(fieldName, input.value);
        } else {
          crmData.append(fieldName, input.value || '');
        }
      });
      if (!inline) crmData.append('hotel_desejado', hotelDesejado);
      crmData.append('origem_lead', origemFinal);
      crmData.append('url_conversao', window.location.href);
      pendingCrmRef.current = crmData;
      pendingN8nRef.current = [lerCamposMautic(mForm), inline
        ? { origem_lead: 'Portal Abradilan · LP Orçamento' }
        : { origem_lead: 'Portal Abradilan · Não encontrou o hotel', hotel: hotelDesejado }];

      // Dispara o clique nativo do Mautic
      const btn = mForm.querySelector('button[type="submit"]') as HTMLButtonElement;
      if (btn) btn.click();
      else setStatus('error');
    } catch (err) {
      console.error('Falha ao acionar Mautic:', err);
      setStatus('error');
    }
  };

  /* ── Formulário premium da LP /orcamento ── */
  const hoje = new Date().toISOString().slice(0, 10);
  const SIM_NAO = [{ label: 'Sim', value: 'Sim' }, { label: 'Não', value: 'Não' }];
  const premiumForm = (
    <div id="formulario" className="lp-form-card" style={{
      position: 'relative', borderRadius: 28, padding: '44px 40px 36px',
      background: 'linear-gradient(180deg, rgba(10,22,42,0.78) 0%, rgba(4,12,26,0.86) 100%)',
      border: '1px solid rgba(255,255,255,0.12)',
      boxShadow: '0 50px 140px -30px rgba(0,0,0,0.85), inset 0 1px 0 rgba(255,255,255,0.10)',
      backdropFilter: 'blur(28px) saturate(140%)', WebkitBackdropFilter: 'blur(28px) saturate(140%)',
    }}>
      {/* filete dourado no topo */}
      <div style={{ position: 'absolute', top: 0, left: 40, right: 40, height: 1, background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)` }} />

      {status === 'success' ? (
        <div style={{ textAlign: 'center', padding: '48px 8px' }}>
          <div style={{ width: 76, height: 76, borderRadius: '50%', margin: '0 auto 24px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: `1px solid ${GOLD}`, background: 'rgba(247,138,45,0.08)' }}>
            <CheckCircle2 size={34} color={GOLD} />
          </div>
          <h3 style={{ fontFamily: '"Playfair Display", serif', fontSize: 30, fontWeight: 600, color: '#fff', margin: '0 0 12px' }}>
            Solicitação recebida
          </h3>
          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.65)', lineHeight: 1.7, margin: 0 }}>
            Obrigado! Um consultor da Mais Corporativo vai preparar a sua proposta
            e entrará em contato em breve{receberWpp === '1' ? ', também pelo WhatsApp' : ''}.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ textAlign: 'center', marginBottom: 10 }}>
            <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.28em', textTransform: 'uppercase', color: GOLD, margin: '0 0 12px' }}>
              Atendimento exclusivo
            </p>
            <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(26px, 3vw, 32px)', fontWeight: 600, color: '#fff', margin: '0 0 10px', lineHeight: 1.2 }}>
              Solicite seu orçamento <em style={{ color: GOLD }}>personalizado</em>
            </h2>
            <p className="lp-hide-mobile" style={{ fontSize: 14, color: 'rgba(255,255,255,0.55)', margin: 0, lineHeight: 1.6 }}>
              Conte como imagina a sua estadia. Um consultor dedicado retorna com a proposta ideal.
            </p>
          </div>

          <PStep n="01" title="Seus dados" />
          <div className="lp-row lp-pair">
            <PField label="Nome" autoComplete="given-name" value={nome} onChange={setNome} required />
            <PField label="Sobrenome" autoComplete="family-name" value={sobrenome} onChange={setSobrenome} required />
          </div>
          <div className="lp-row">
            <PField label="Cargo" autoComplete="organization-title" value={cargo} onChange={setCargo} required />
            <PField label="Empresa" autoComplete="organization" value={empresa} onChange={setEmpresa} required />
          </div>
          <div className="lp-row">
            <PField label="E-mail" type="email" autoComplete="email" value={email} onChange={setEmail} required />
            <PField label="WhatsApp" type="tel" autoComplete="tel-national" prefix="+55" format={fmtTelefone} value={telefone} onChange={setTelefone} required />
          </div>

          <PStep n="02" title="Sua estadia" />
          <div className="lp-row">
            <PField label="Check-in" type="date" min={hoje} alwaysRaised value={hotelChegada} onChange={setHotelChegada} required />
            <PField label="Check-out" type="date" min={hotelChegada || hoje} alwaysRaised value={hotelSaida} onChange={setHotelSaida} required />
          </div>
          <div className="lp-row">
            <PField label="Hóspedes" type="number" min="1" value={qtdPessoas} onChange={setQtdPessoas} required />
            <PField label="Cidade de origem" autoComplete="address-level2" value={cidadeOrigem} onChange={setCidadeOrigem} required />
          </div>

          <PStep n="03" title="Serviços adicionais" />
          <div className="lp-row">
            <PChoice label="Precisará de transfer?" value={transfer} onChange={setTransfer} options={SIM_NAO} />
            <PChoice label="Deseja passagem aérea?" value={aereo} onChange={setAereo} options={SIM_NAO} />
          </div>
          <PChoice label="Deseja receber orçamento pelo WhatsApp?" value={receberWpp} onChange={setReceberWpp}
            options={[{ label: 'Sim, pelo WhatsApp', value: '1' }, { label: 'Não, só por e-mail', value: '0' }]} />

          {status === 'error' && (
            <p style={{ margin: 0, fontSize: 13, color: '#fca5a5', background: 'rgba(248,113,113,0.08)', border: '1px solid rgba(248,113,113,0.25)', borderRadius: 12, padding: '12px 14px' }}>
              Não foi possível enviar agora. Confira os dados e tente novamente.
            </p>
          )}

          <button
            type="submit" disabled={status === 'sending'} className="lp-cta"
            style={{
              marginTop: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
              height: 62, border: 'none', borderRadius: 16, cursor: status === 'sending' ? 'wait' : 'pointer',
              background: 'linear-gradient(135deg, #F9A04A 0%, #F78A2D 45%, #E0701A 100%)',
              color: '#1a0f04', fontSize: 15, fontWeight: 800, letterSpacing: '0.06em', textTransform: 'uppercase',
              fontFamily: 'inherit', opacity: status === 'sending' ? 0.7 : 1,
              boxShadow: '0 18px 40px -12px rgba(247,138,45,0.65), inset 0 1px 0 rgba(255,255,255,0.35)',
            }}
          >
            {status === 'sending' ? 'Enviando…' : <>Quero meu orçamento <ArrowRight size={18} strokeWidth={2.5} /></>}
          </button>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '6px 18px', fontSize: 12, color: 'rgba(255,255,255,0.45)' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Lock size={12} /> Dados protegidos</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><CheckCircle2 size={12} /> Sem compromisso</span>
          </div>
        </form>
      )}
    </div>
  );

  const formContent = (
    <>
            <h3 style={{ fontSize: 24, fontWeight: 800, color: '#fff', margin: '0 0 10px', textAlign: 'center' }}>
              Nos conte sua <span style={{ color: '#F78A2D' }}>preferência</span>
            </h3>
            <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)', margin: '0 0 20px', textAlign: 'center' }}>
              Preencha os dados abaixo e entraremos em contato com a melhor opção para você.
            </p>
            {status === 'success' ? (
              /* ── success state ── */
              <div style={{ textAlign: 'center', padding: '32px 0' }}>
                <div style={{
                  width: 72, height: 72, borderRadius: '50%',
                  background: 'rgba(223,254,0,0.12)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 24px',
                }}>
                  <CheckCircle2 size={36} color="#F78A2D" />
                </div>
                <h3 style={{ fontSize: 22, fontWeight: 800, color: '#fff', margin: '0 0 10px', letterSpacing: '-0.02em' }}>
                  Formulário enviado com sucesso!
                </h3>
                <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)', margin: '0 0 28px', lineHeight: 1.6 }}>
                  Nossa equipe entrará em contato em breve para montar o pacote ideal para você.
                </p>
                <button
                  onClick={() => setIsModalOpen(false)}
                  style={{
                    display: 'inline-flex', padding: '12px 24px',
                    background: 'rgba(255,255,255,0.1)', color: '#fff',
                    borderRadius: 100, border: 'none', cursor: 'pointer',
                    fontWeight: 700, fontSize: 13, textTransform: 'uppercase'
                  }}
                >
                  Fechar janela
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>

                <div className="cf-row">
                  <FloatInput id={`${uid}-hotelDesejado`} label="Nome do hotel desejado" value={hotelDesejado} onChange={setHotelDesejado} required />
                </div>

                {/* row: nome + sobrenome */}
                <div className="cf-row" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(180px, 100%), 1fr))', gap: 14 }}>
                  <FloatInput id={`${uid}-nome`} label="Primeiro Nome" autoComplete="given-name" value={nome} onChange={setNome} required />
                  <FloatInput id={`${uid}-sobrenome`} label="Sobrenome" autoComplete="family-name" value={sobrenome} onChange={setSobrenome} required />
                </div>

                {/* row: cargo + empresa */}
                <div className="cf-row" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(180px, 100%), 1fr))', gap: 14 }}>
                  <FloatInput id={`${uid}-cargo`} label="Cargo" value={cargo} onChange={setCargo} required />
                  <FloatInput id={`${uid}-empresa`} label="Empresa" value={empresa} onChange={setEmpresa} required />
                </div>

                {/* row: email + telefone */}
                <div className="cf-row" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(180px, 100%), 1fr))', gap: 14, alignItems: 'start' }}>
                  <FloatInput id={`${uid}-email`} label="E-mail" type="email" autoComplete="email" value={email} onChange={setEmail} required />
                  <PhoneInput value={telefone} onChange={setTelefone} />
                </div>

                {/* Participante Como */}
                <div className="cf-row">
                  <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', fontWeight: 600, display: 'block', marginBottom: 8 }}>Participará no evento como *</span>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    {['Distribuidor Associado', 'Distribuidor Não Associado', 'Indústrias', 'Farmacistas', 'Visitantes', 'Outros'].map(opt => (
                      <label key={opt} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#eee', cursor: 'pointer' }}>
                        <input type="radio" name={`${uid}-participanteComo`} value={opt} checked={participanteComo === opt} onChange={(e) => setParticipanteComo(e.target.value)} required style={{ accentColor: '#F78A2D' }} />
                        {opt}
                      </label>
                    ))}
                  </div>
                </div>

                {/* Outros (condicional) */}
                {participanteComo === 'Outros' && (
                  <div className="cf-row">
                    <FloatInput id={`${uid}-outros`} label="Outros (especifique)" value={outros} onChange={setOutros} required />
                  </div>
                )}

                {/* Cidade de Origem */}
                <div className="cf-row">
                  <FloatInput id={`${uid}-cidade`} label="Cidade de origem" value={cidadeOrigem} onChange={setCidadeOrigem} required />
                </div>

                {/* row: Datas */}
                <div className="cf-row" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(180px, 100%), 1fr))', gap: 14 }}>
                  <div style={{ position: 'relative' }}>
                    <label style={{ position: 'absolute', top: -8, left: 12, background: 'rgba(0, 21, 44, 1)', padding: '0 4px', fontSize: 10, color: '#F78A2D', zIndex: 1 }}>Hotel Chegada *</label>
                    <input type="date" value={hotelChegada} onChange={(e) => setHotelChegada(e.target.value)} required style={{ width: '100%', padding: '16px 18px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, color: '#fff', fontSize: 14, fontFamily: 'inherit' }} />
                  </div>
                  <div style={{ position: 'relative' }}>
                    <label style={{ position: 'absolute', top: -8, left: 12, background: 'rgba(0, 21, 44, 1)', padding: '0 4px', fontSize: 10, color: '#F78A2D', zIndex: 1 }}>Hotel Saída *</label>
                    <input type="date" value={hotelSaida} onChange={(e) => setHotelSaida(e.target.value)} required style={{ width: '100%', padding: '16px 18px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, color: '#fff', fontSize: 14, fontFamily: 'inherit' }} />
                  </div>
                </div>

                {/* Acomodação Desejada */}
                <div className="cf-row">
                  <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', fontWeight: 600, display: 'block', marginBottom: 8 }}>Acomodação Desejada *</span>
                  <div style={{ display: 'flex', gap: 20 }}>
                    {['Quarto Individual', 'Quarto Duplo'].map(opt => (
                      <label key={opt} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#eee', cursor: 'pointer' }}>
                        <input type="radio" name={`${uid}-acomodacao`} value={opt} checked={acomodacao === opt} onChange={(e) => setAcomodacao(e.target.value)} required style={{ accentColor: '#F78A2D' }} />
                        {opt}
                      </label>
                    ))}
                  </div>
                </div>

                {/* Quantidade de Pessoas */}
                <div className="cf-row">
                  <FloatInput id={`${uid}-qtdPessoas`} label="Quantidade de Pessoas" type="number" value={qtdPessoas} onChange={setQtdPessoas} required />
                </div>

                {/* Precisará de Transfer */}
                <div className="cf-row">
                  <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', fontWeight: 600, display: 'block', marginBottom: 8 }}>Precisará de Transfer? *</span>
                  <div style={{ display: 'flex', gap: 20 }}>
                    {['Sim', 'Não'].map(opt => (
                      <label key={opt} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#eee', cursor: 'pointer' }}>
                        <input type="radio" name={`${uid}-transfer`} value={opt} checked={transfer === opt} onChange={(e) => setTransfer(e.target.value)} required style={{ accentColor: '#F78A2D' }} />
                        {opt}
                      </label>
                    ))}
                  </div>
                </div>

                {/* Interesse em passagem aérea */}
                <div className="cf-row">
                  <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', fontWeight: 600, display: 'block', marginBottom: 8 }}>Tem interesse em passagem aérea? *</span>
                  <div style={{ display: 'flex', gap: 20 }}>
                    {['Sim', 'Não'].map(opt => (
                      <label key={opt} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#eee', cursor: 'pointer' }}>
                        <input type="radio" name={`${uid}-aereo`} value={opt} checked={aereo === opt} onChange={(e) => setAereo(e.target.value)} required style={{ accentColor: '#F78A2D' }} />
                        {opt}
                      </label>
                    ))}
                  </div>
                </div>

                {/* Receber Wpp */}
                <div className="cf-row">
                  <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', fontWeight: 600, display: 'block', marginBottom: 8 }}>Deseja receber mensagens pelo WhatsApp? *</span>
                  <div style={{ display: 'flex', gap: 20 }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#eee', cursor: 'pointer' }}>
                      <input type="radio" name={`${uid}-receberWpp`} value="1" checked={receberWpp === '1'} onChange={(e) => setReceberWpp(e.target.value)} required style={{ accentColor: '#F78A2D' }} /> Sim
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#eee', cursor: 'pointer' }}>
                      <input type="radio" name={`${uid}-receberWpp`} value="0" checked={receberWpp === '0'} onChange={(e) => setReceberWpp(e.target.value)} required style={{ accentColor: '#F78A2D' }} /> Não
                    </label>
                  </div>
                </div>

                {/* divider */}
                <div style={{ height: 1, background: 'rgba(255,255,255,0.06)' }} />

                {/* error */}
                {status === 'error' && (
                  <p style={{
                    margin: 0, fontSize: 13, color: '#f87171',
                    background: 'rgba(248,113,113,0.08)',
                    border: '1px solid rgba(248,113,113,0.2)',
                    borderRadius: 10, padding: '10px 14px',
                  }}>
                    ⚠ Algo deu errado. Tente novamente ou nos contate diretamente.
                  </p>
                )}

                {/* submit */}
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                    padding: '16px 32px',
                    background: status === 'sending'
                      ? 'rgba(223,254,0,0.5)'
                      : 'linear-gradient(135deg, #F78A2D 0%, #E67A1F 100%)',
                    color: '#001124',
                    fontWeight: 800, fontSize: 14,
                    letterSpacing: '0.08em', textTransform: 'uppercase',
                    border: 'none', borderRadius: 100,
                    cursor: status === 'sending' ? 'wait' : 'pointer',
                    transition: 'opacity 0.2s, transform 0.15s',
                    boxShadow: '0 8px 32px rgba(223,254,0,0.35)',
                    fontFamily: 'inherit',
                  }}
                  onMouseEnter={e => { if (status !== 'sending') (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1.02)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1)'; }}
                >
                  {status === 'sending' ? 'Enviando…' : (
                    <>Enviar formulário <ArrowRight size={16} strokeWidth={2.5} /></>
                  )}
                </button>

                <p style={{ margin: 0, fontSize: 11, color: 'rgba(255,255,255,0.25)', textAlign: 'center' }}>
                  Seus dados são tratados com total segurança e privacidade.
                </p>
              </form>
            )}
    </>
  );

  return (
    <>
      <style>{`
        @media (max-width: 639px) {
          .cf-card { padding: 24px 16px !important; border-radius: 16px !important; }
          .cf-row { grid-template-columns: 1fr !important; }
        }
      `}</style>
      {/* Hidden Mautic Form */}
      <div style={{ position: 'absolute', top: -9999, left: -9999, opacity: 0, pointerEvents: 'none' }}>
        <div ref={mauticContainerRef} className="mautic-premium-form" />
      </div>

      {inline ? (
        premiumForm
      ) : (<>
      {/* ── Card CTA ── */}
      <div
        className="cf-card"
        style={{
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 24,
          padding: '40px 36px',
          backdropFilter: 'blur(12px)',
          boxShadow: '0 32px 64px rgba(0,17,36,0.35)',
          display: 'flex', flexDirection: 'column', gap: 20
        }}
      >
        <h3 style={{ fontSize: 24, fontWeight: 800, color: '#fff', margin: 0, textAlign: 'center' }}>
          Não encontrou o hotel de sua <span style={{ color: '#F78A2D' }}>preferência?</span>
        </h3>
        <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)', margin: 0, textAlign: 'center', lineHeight: 1.6 }}>
          Clique no botão abaixo, nos conte mais detalhes e nossa equipe entrará em contato para montar o pacote perfeito para você.
        </p>
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
            width: '100%', padding: '16px 32px', marginTop: 10,
            background: 'linear-gradient(135deg, #F78A2D 0%, #E67A1F 100%)',
            color: '#001124',
            fontWeight: 800, fontSize: 14,
            letterSpacing: '0.08em', textTransform: 'uppercase',
            border: 'none', borderRadius: 100,
            cursor: 'pointer',
            transition: 'transform 0.15s',
            boxShadow: '0 8px 32px rgba(223,254,0,0.35)',
            textDecoration: 'none'
          }}
        >
          Indicar hotel de preferência
        </button>
      </div>

      {/* ── Popup Modal Glassmorphism ── */}
      {isModalOpen && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 9999,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'rgba(0, 17, 36, 0.7)', backdropFilter: 'blur(16px)',
          padding: '24px'
        }}>
          <div style={{
            position: 'relative', width: '100%', maxWidth: '600px',
            background: 'rgba(0, 21, 44, 0.95)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: 24, padding: '40px 36px',
            boxShadow: '0 32px 64px rgba(0,0,0,0.5)',
            overflowY: 'auto', maxHeight: '90vh'
          }}>
            {/* Close button */}
            <button
              onClick={() => setIsModalOpen(false)}
              style={{
                position: 'absolute', top: 20, right: 20,
                background: 'rgba(255,255,255,0.1)', border: 'none',
                width: 32, height: 32, borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff', cursor: 'pointer', transition: 'background 0.2s', zIndex: 20
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.2)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.1)'; }}
            >
              ✕
            </button>

            {formContent}
          </div>
        </div>
      )}
      </>)}
    </>
  );
}
