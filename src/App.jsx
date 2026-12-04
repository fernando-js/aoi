import React from 'react';
import { clinica, medico, contato } from './config.js';

const ano = new Date().getFullYear();
const preenchido = (valor) => Boolean(valor?.trim() && !valor.includes('['));
const numeroWhats = contato.whatsapp.trim();
const email = contato.email.trim();
const instagram = contato.instagram.trim().replace(/^@/, '');
const linkWhats = /^[1-9]\d{7,14}$/.test(numeroWhats)
  ? `https://wa.me/${numeroWhats}?text=${encodeURIComponent('Olá, gostaria de informações sobre a AOI – Anestesia Orientada à Imagem.')}`
  : '';
const linkEmail = /^[^\s@<>?#]+@[^\s@<>?#]+\.[^\s@<>?#]+$/.test(email) ? `mailto:${email}` : '';
const linkInstagram = /^[a-z\d._]{1,30}$/i.test(instagram) ? `https://www.instagram.com/${instagram}/` : '';
const temCanal = Boolean(linkWhats || linkEmail || linkInstagram);
const linkContato = linkWhats || (temCanal ? '#contato' : '');

const itensMenu = [
  ['#paradigma', 'O paradigma'],
  ['#metodo', 'Método VER'],
  ['#servicos', 'Serviços'],
  ['#pacientes', 'Pacientes'],
  ['#cirurgioes', 'Cirurgiões'],
  ['#sobre', 'Sobre'],
];

function LinksMenu() {
  return (
    <>
      {itensMenu.map(([href, titulo]) => <a key={href} href={href}>{titulo}</a>)}
      <a href="#contato" className="btn btn-sm">Contato</a>
    </>
  );
}

function Sonar({ className }) {
  // Ilustração abstrata: leque de ultrassom com arcos de eco.
  return (
    <svg className={className} viewBox="0 0 600 420" aria-hidden="true">
      <defs>
        <radialGradient id="fan" cx="50%" cy="0%" r="100%">
          <stop offset="0%" stopColor="#7fd6cf" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#7fd6cf" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d="M300 20 L60 400 A320 320 0 0 0 540 400 Z" fill="url(#fan)" />
      {[90, 150, 210, 270, 330].map((r, i) => (
        <path
          key={r}
          className="sonar-arc"
          style={{ animationDelay: `${i * 0.6}s` }}
          d={`M ${300 - r * 0.6} ${20 + r * 0.8} A ${r} ${r} 0 0 0 ${300 + r * 0.6} ${20 + r * 0.8}`}
          fill="none"
          stroke="#9fe3dc"
          strokeWidth="1.5"
        />
      ))}
      <ellipse cx="300" cy="250" rx="26" ry="18" fill="none" stroke="#f2c14e" strokeWidth="2" />
      <line x1="120" y1="120" x2="285" y2="243" stroke="#f2c14e" strokeWidth="2" strokeDasharray="6 6" />
      <rect x="276" y="6" width="48" height="18" rx="6" fill="#9fe3dc" />
    </svg>
  );
}

function Header() {
  return (
    <header className="topo">
      <div className="wrap topo-in">
        <a href="#inicio" className="marca" aria-label="AOI – início">
          <span className="marca-sigla">AOI</span>
          <span className="marca-nome">Anestesia Orientada à Imagem</span>
        </a>
        <nav className="nav nav-desktop" aria-label="Navegação principal">
          <LinksMenu />
        </nav>
        <details className="menu-movel">
          <summary className="menu-btn" aria-label="Menu principal">☰</summary>
          <nav className="nav nav-movel" aria-label="Navegação principal">
            <LinksMenu />
          </nav>
        </details>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="wrap hero-in">
        <div>
          <p className="eyebrow">Anestesia e analgesia guiadas por ultrassom</p>
          <h1>
            Ver para fazer.<br />
            Mostrar o que foi feito.<br />
            <em>Aprender com cada caso.</em>
          </h1>
          <p className="lead">
            A AOI – Anestesia Orientada à Imagem é uma forma de praticar anestesia em que o ultrassom orienta
            cada decisão relevante: o que se faz, como se faz e como se comprova o que foi feito.
          </p>
          <div className="acoes">
            {linkContato ? <a className="btn" href={linkContato}>Agendar avaliação</a> : null}
            <a className="btn btn-ghost" href="#paradigma">Conhecer o paradigma</a>
          </div>
        </div>
        <Sonar className="hero-sonar" />
      </div>
    </section>
  );
}

function Paradigma() {
  return (
    <section id="paradigma" className="secao">
      <div className="wrap">
        <p className="eyebrow">O paradigma</p>
        <h2>Da técnica guiada ao cuidado orientado à imagem</h2>
        <div className="duas-col">
          <div>
            <p className="def">
              <strong>Anestesia Orientada à Imagem (AOI)</strong> é o paradigma de prática anestésica em que a imagem
              obtida à beira do leito orienta o planejamento, a execução, a documentação e a avaliação de resultado
              dos procedimentos anestésicos.
            </p>
            <p>
              O ultrassom deixou de ser apenas uma ferramenta para posicionar a agulha. Na AOI ele organiza todo o
              cuidado, da avaliação antes da cirurgia ao acompanhamento depois dela, e cada caso deixa um registro
              que torna o próximo mais seguro.
            </p>
          </div>
          <div className="comparativo">
            <div className="comp-col">
              <h3>“Guiado por imagem”</h3>
              <p>Descreve uma <strong>técnica</strong>: usar o ultrassom para chegar ao alvo.</p>
            </div>
            <div className="comp-col comp-dest">
              <h3>“Orientado à imagem”</h3>
              <p>Descreve um <strong>modo de pensar</strong>: a imagem orienta decisões, gera evidência e alimenta a melhoria contínua.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Analogia() {
  const linhas = [
    ['Classe', 'Protocolo-padrão', 'Bloqueio supraclavicular: alvo, janela, volume e critérios de sucesso definidos.'],
    ['Objeto', 'Cada procedimento real', 'O bloqueio de um paciente, com suas imagens e seu resultado.'],
    ['Atributos', 'Dados do caso', 'Profundidade, volume, dispersão, dor em 24 h, necessidade de resgate.'],
    ['Métodos', 'Ações padronizadas', 'Escanear, identificar, planejar, executar, documentar, reavaliar.'],
    ['Herança', 'Protocolos derivados', '“Membro superior” dá origem às abordagens interescalênica, supraclavicular, infraclavicular e axilar.'],
    ['Encapsulamento', 'Caso completo e auditável', 'Imagem, dados e consentimento reunidos no mesmo registro.'],
    ['Polimorfismo', 'Mesmo método, alvos diferentes', '“Ver antes de agir” vale para o bloqueio, o estômago, o pulmão e a via aérea.'],
  ];
  return (
    <section className="secao secao-escura">
      <div className="wrap">
        <p className="eyebrow">Por que “orientada”</p>
        <h2>Inspirada na orientação a objetos</h2>
        <p className="lead lead-claro">
          A programação orientada a objetos organizou o software em modelos reutilizáveis que geram instâncias
          concretas. A AOI faz o mesmo com o cuidado anestésico: protocolos são os modelos; cada procedimento é uma
          instância documentada, que pode ser ensinada, auditada e melhorada.
        </p>
        <div className="grade-analogia">
          {linhas.map(([poo, aoi, ex]) => (
            <article key={poo} className="card-analogia">
              <p className="poo">{poo}</p>
              <h3>{aoi}</h3>
              <p>{ex}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Metodo() {
  const etapas = [
    {
      l: 'V',
      t: 'Visualizar antes de agir',
      d: 'Nenhuma decisão anestésica relevante é tomada às cegas quando o ultrassom pode mudar a conduta.',
      i: ['Identificação do alvo, dos vasos e das estruturas a proteger', 'Planejamento da trajetória da agulha', 'Avaliação pré-anestésica com ultrassom quando indicada'],
    },
    {
      l: 'E',
      t: 'Evidenciar',
      d: 'Todo procedimento deixa prova visual, arquivada no prontuário.',
      i: ['Imagem do alvo antes da punção', 'Agulha visível junto ao alvo', 'Dispersão do anestésico registrada'],
    },
    {
      l: 'R',
      t: 'Registrar e aprender',
      d: 'Cada caso vira dado, e os dados melhoram os protocolos.',
      i: ['Ficha padronizada por procedimento', 'Reavaliação de dor e satisfação em 24 h', 'Revisão periódica de indicadores'],
    },
  ];
  return (
    <section id="metodo" className="secao">
      <div className="wrap">
        <p className="eyebrow">Como a AOI acontece na prática</p>
        <h2>Método VER</h2>
        <div className="grade-ver">
          {etapas.map((e) => (
            <article key={e.l} className="card-ver">
              <span className="letra">{e.l}</span>
              <h3>{e.t}</h3>
              <p>{e.d}</p>
              <ul>{e.i.map((x) => <li key={x}>{x}</li>)}</ul>
            </article>
          ))}
        </div>
        <p className="ciclo">↻ O protocolo revisado orienta o próximo caso.</p>
      </div>
    </section>
  );
}

function Servicos() {
  const ativos = [
    ['Bloqueios de plexo braquial', 'Abordagens interescalênica, supraclavicular, infraclavicular e axilar, guiadas por ultrassom, para cirurgias de ombro, braço, cotovelo, antebraço e mão.'],
    ['Bloqueios de nervos periféricos', 'Anestesia e analgesia regional guiadas por ultrassom para cirurgias ortopédicas e outras indicações.'],
    ['Anestesia para cirurgia de membro superior', 'Planejamento conjunto com o cirurgião, com menor necessidade de anestesia geral quando indicado e analgesia pós-operatória.'],
    ['Avaliação pré-anestésica com ultrassom (POCUS)', 'Ultrassom gástrico, pulmonar, cardíaco focado e de via aérea à beira do leito, para apoiar decisões antes e durante a anestesia.'],
    ['Analgesia guiada por ultrassom', 'Bloqueios e procedimentos analgésicos guiados por imagem, para o controle da dor no período perioperatório.'],
    ['Procedimento documentado', 'Imagens do bloqueio registradas no prontuário, com relatório disponível ao cirurgião.'],
  ];
  return (
    <section id="servicos" className="secao secao-clara">
      <div className="wrap">
        <p className="eyebrow">Serviços</p>
        <h2>O que a AOI oferece</h2>
        <div className="grade-serv">
          {ativos.map(([t, d]) => (
            <article key={t} className="card-serv">
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pacientes() {
  const faq = [
    ['O que é um bloqueio de nervo?', 'É a aplicação de anestésico local ao redor dos nervos que levam a sensibilidade da região a ser operada. A região fica anestesiada, e em muitos casos o efeito ajuda também no controle da dor depois da cirurgia.'],
    ['Por que usar ultrassom?', 'O ultrassom permite ver os nervos, os vasos e a agulha em tempo real. Isso ajuda a aplicar o anestésico no local certo, com a quantidade adequada, e a proteger as estruturas ao redor.'],
    ['Vou ficar acordado durante a cirurgia?', 'Depende da cirurgia e da sua preferência. Muitas vezes o bloqueio é associado a uma sedação para que você fique confortável e tranquilo. Isso é combinado com você antes do procedimento.'],
    ['O bloqueio dói?', 'A pele é anestesiada antes, e o procedimento costuma ser bem tolerado. Você será acompanhado durante todo o tempo.'],
    ['Quanto tempo dura o efeito?', 'Varia conforme o tipo de bloqueio e o medicamento utilizado. Antes da cirurgia você recebe as orientações sobre o que esperar e como cuidar do membro anestesiado.'],
    ['Minhas imagens serão divulgadas?', 'As imagens fazem parte do seu prontuário. Uso em ensino ou conteúdo educativo só acontece com sua autorização por escrito, sem qualquer dado que identifique você.'],
  ];
  return (
    <section id="pacientes" className="secao">
      <div className="wrap duas-col">
        <div>
          <p className="eyebrow">Para pacientes</p>
          <h2>Dúvidas frequentes</h2>
          <p>
            Cada paciente recebe uma avaliação individual. Riscos, benefícios e alternativas são explicados antes do
            procedimento, e a decisão é sempre compartilhada.
          </p>
          {linkContato ? <a className="btn" href={linkContato}>Tirar uma dúvida</a> : null}
        </div>
        <div className="faq">
          {faq.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Cirurgioes() {
  const itens = [
    ['Planejamento conjunto', 'Escolha do bloqueio e do plano anestésico de acordo com a cirurgia e o paciente.'],
    ['Relatório com imagem', 'Registro visual do bloqueio disponível para o cirurgião e para o prontuário.'],
    ['Indicadores do serviço', 'Taxa de sucesso, necessidade de resgate analgésico e satisfação acompanhados de forma sistemática.'],
    ['Agilidade no centro cirúrgico', 'Aparelho portátil sem fio e protocolos padronizados, para encaixar o bloqueio no fluxo da sala.'],
  ];
  return (
    <section id="cirurgioes" className="secao secao-escura">
      <div className="wrap">
        <p className="eyebrow">Para cirurgiões, hospitais e convênios</p>
        <h2>Um parceiro que mostra o que faz</h2>
        <div className="grade-serv">
          {itens.map(([t, d]) => (
            <article key={t} className="card-serv card-escuro">
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
        {linkContato ? <a className="btn btn-claro" href={linkContato}>Propor uma parceria</a> : null}
      </div>
    </section>
  );
}

function Sobre() {
  return (
    <section id="sobre" className="secao">
      <div className="wrap duas-col">
        <div>
          <p className="eyebrow">Responsável técnico</p>
          <h2>{medico.nome}</h2>
          <p className="registro">{medico.crm} · {medico.rqe}</p>
          <p>
            Anestesiologista dedicado à anestesia regional guiada por ultrassom, com atuação em bloqueios de plexo
            braquial, avaliação pré-anestésica com ultrassom (POCUS) e analgesia guiada por imagem. Criador do paradigma AOI – Anestesia Orientada à Imagem e do Método VER.
          </p>
        </div>
        <ul className="formacao">
          {medico.formacao.filter(preenchido).map((f) => <li key={f}>{f}</li>)}
        </ul>
      </div>
    </section>
  );
}

function Contato() {
  return (
    <section id="contato" className="secao secao-clara">
      <div className="wrap duas-col">
        <div>
          <p className="eyebrow">Contato</p>
          <h2>Fale com a AOI</h2>
          <p>Atendimento particular e por convênios.</p>
          {preenchido(contato.convenios) ? <p className="pequeno">Convênios: {contato.convenios}</p> : null}
        </div>
        <div className="contato-box">
          {linkWhats ? (
            <a className="btn" href={linkWhats}>
              WhatsApp{preenchido(contato.telefoneExibicao) ? ` ${contato.telefoneExibicao}` : ''}
            </a>
          ) : null}
          {linkEmail ? <p><strong>E-mail:</strong> <a href={linkEmail}>{email}</a></p> : null}
          {linkInstagram ? <p><strong>Instagram:</strong> <a href={linkInstagram}>@{instagram}</a></p> : null}
          {preenchido(clinica.endereco) ? <p><strong>Endereço:</strong> {clinica.endereco}</p> : null}
          {temCanal ? null : <p>Os canais de contato serão informados em breve.</p>}
        </div>
      </div>
    </section>
  );
}

function Rodape() {
  return (
    <footer className="rodape">
      <div className="wrap">
        <p>
          <strong>{clinica.razaoSocial}</strong>
          {preenchido(clinica.cnpj) ? ` · CNPJ ${clinica.cnpj}` : ''}
          {preenchido(clinica.cidade) ? ` · ${clinica.cidade}` : ''}
        </p>
        <p>Responsável técnico: {medico.nome} · {medico.crm} · {medico.rqe}</p>
        <p className="pequeno">
          Conteúdo informativo. Não substitui consulta médica. Cada caso exige avaliação individual, e os resultados
          variam de paciente para paciente.
        </p>
        <p className="pequeno">© {ano} AOI – Anestesia Orientada à Imagem · Método VER</p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Paradigma />
        <Analogia />
        <Metodo />
        <Servicos />
        <Pacientes />
        <Cirurgioes />
        <Sobre />
        <Contato />
      </main>
      <Rodape />
      {linkWhats ? <a className="whats-flutuante" href={linkWhats} aria-label="Falar pelo WhatsApp">WhatsApp</a> : null}
    </>
  );
}
