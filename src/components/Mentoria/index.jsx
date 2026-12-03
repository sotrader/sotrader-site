import React from 'react';
import './styles.scss';

const WHATSAPP_URL = 'https://wa.me/5551999903376?text=Ol%C3%A1!%20Quero%20me%20candidatar%20%C3%A0%20mentoria%20individual%20de%20exporta%C3%A7%C3%A3o.';

const entregas = [
  'Análise da sua empresa e do seu produto',
  'Simulação de exportação para o país-alvo',
  'Mapa de custos porta a porta e Incoterm ideal',
  'Revisão da proforma e dos documentos de embarque',
  'Cotações de frete e câmbio para a primeira operação',
];

const passos = [
  {
    title: '1. Diagnóstico',
    text: 'Entendemos sua empresa, seu produto, seu mercado-alvo e o que já está pronto: habilitação, certificado digital, despachante.',
  },
  {
    title: '2. Plano e simulação',
    text: 'Definimos o país, o preço, o Incoterm e a forma de pagamento, e simulamos a operação para testar viabilidade e competitividade.',
  },
  {
    title: '3. Acompanhamento',
    text: 'Reuniões online para destravar cada etapa, da proforma ao embarque, e tirar dúvidas antes que virem custo.',
  },
];

const etapas = [
  'Preparação para internacionalização e RADAR',
  'Prospecção, negociação, simulações e cotações',
  'Fechamento e emissão da proforma',
  'Produção e embalagem',
  'Documentos: fatura, packing, NF, certificado de origem e conhecimento de embarque',
  'Instruções para a coleta',
  'Coleta da mercadoria',
  'Liberação aduaneira: canais verde, laranja e vermelho',
  'Entrega dos documentos ao embarcador',
  'Embarque',
  'Follow-up',
  'Confirmação de embarque',
  'Averbação',
  'Fechamento do câmbio',
  'Agradecimento ao importador',
];

const incluidos = [
  { title: 'Planejamento e execução de reuniões', text: 'Para esclarecer dúvidas e dar suporte prático às atividades de exportação.' },
  { title: 'Simulação de exportação', text: 'Viabilidade e competitividade do seu produto no país-alvo.' },
  { title: '10 cotações de frete gratuitas', text: 'Para as suas primeiras exportações.' },
  { title: 'Câmbio sem taxa swift', text: 'Fechamento de câmbio sem cobrança da taxa swift.' },
];

// full = página /mentoria completa; sem full, só o bloco de destaque da home
function Mentoria({ full = false }) {
  return (
    <section id='mentoria' className='mentoria'>
      <div className='mentoria-hero'>
        <div className='mentoria-wrap'>
          <div>
            <div className='mentoria-brand'>Só Trader · Mentoria exclusiva</div>
            <h2 className='mentoria-hero-title'>Sua primeira exportação, com acompanhamento individual.</h2>
            <p>Uma mentoria online feita sob medida para o seu produto: do preparo da empresa no RADAR até o câmbio fechado, com quem conduz exportações no dia a dia.</p>
            <div className='mentoria-cta'>
              <a className='mentoria-btn' href={WHATSAPP_URL} target='_blank' rel='noreferrer'>Quero saber mais como funciona</a>
              <a className='mentoria-btn ghost' href={full ? '#como-funciona' : '/mentoria'}>Como funciona</a>
            </div>
          </div>
          <aside className='mentoria-docs' aria-label='O que a mentoria entrega'>
            <h3>Na mentoria, o foco é o seu produto</h3>
            <ul>
              {entregas.map(item => <li key={item}>{item}</li>)}
            </ul>
            <small>Atendimento online e individual</small>
          </aside>
        </div>
      </div>

      {full && (
        <>
          <div className='mentoria-block'>
            <div className='mentoria-wrap mentoria-who'>
              <div>
                <h2>Por que uma mentoria, e não um curso</h2>
                <p>Um curso ensina o processo. A mentoria aplica o processo ao <strong>seu</strong> produto, ao seu mercado-alvo e às decisões que travam a sua primeira venda: classificação fiscal, preço, Incoterm, forma de pagamento e transporte.</p>
                <p>Você não espera a turma andar. Cada conversa parte da sua realidade e termina com próximos passos claros.</p>
              </div>
              <div>
                <h2>Para quem é</h2>
                <p>Para empresas que produzem e querem vender direto ao importador, com isenção de IPI, sem incidência de ICMS e com aproveitamento dos créditos fiscais sobre os insumos.</p>
                <p className='mentoria-note'>O foco é a exportação direta. A exportação indireta, via tradings e comerciais exportadoras, pode ser discutida como alternativa para o seu caso.</p>
              </div>
            </div>
          </div>

          <div className='mentoria-block mentoria-steps' id='como-funciona'>
            <div className='mentoria-wrap'>
              <h2>Como funciona</h2>
              <p>Um caminho em três movimentos, adaptado ao ritmo da sua empresa.</p>
              <div className='mentoria-grid3'>
                {passos.map(passo => (
                  <div key={passo.title}>
                    <h3>{passo.title}</h3>
                    <p>{passo.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className='mentoria-block'>
            <div className='mentoria-wrap'>
              <h2>As 15 etapas que você percorre com apoio</h2>
              <p>A mentoria acompanha a ordem real de uma exportação.</p>
              <ol className='mentoria-route'>
                {etapas.map(etapa => <li key={etapa}>{etapa}</li>)}
              </ol>
            </div>
          </div>

          <div className='mentoria-block mentoria-bonus'>
            <div className='mentoria-wrap'>
              <h2>Incluído na mentoria</h2>
              <div className='mentoria-grid4'>
                {incluidos.map(item => (
                  <div key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className='mentoria-block mentoria-final'>
            <div className='mentoria-wrap'>
              <h2>Vamos conversar sobre o seu produto?</h2>
              <p>O atendimento é individual. Conte um pouco sobre a sua empresa e o mercado que você quer alcançar, e a equipe da Só Trader retorna com os próximos passos.</p>
              <div className='mentoria-cta'>
                <a className='mentoria-btn' href={WHATSAPP_URL} target='_blank' rel='noreferrer'>Quero saber mais como funciona</a>
              </div>
              <p className='mentoria-contact'>Diogo Só · +55 51 9 9990 3376 · <a href='mailto:suporte@sotrader.com.br'>suporte@sotrader.com.br</a></p>
            </div>
          </div>
        </>
      )}
    </section>
  );
}

export default Mentoria;
