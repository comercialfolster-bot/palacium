import React, { useState, useEffect } from "react";
const SENHA = 'palacium2025';

const C = {
  black: '#000000',
  graf: '#3E454D',
  light: '#E9E9E9',
  white: '#FFFFFF',
  off: '#F7F6F4',
  border: '#D8D8D6',
  green: '#27ae60',
  red: '#c0392b',
};

const TECIDOS = [
  {
    id: 'veludo',
    label: 'Veludo / Tela para Chalé',
    custo: 256,
    venda: 480,
    chale: true,
  },
  { id: 'linhao', label: 'Linhão Especial', custo: 135, venda: 399 },
  {
    id: 'linhao_forro',
    label: 'Linhão Especial + Forro Costurado',
    custo: 208,
    venda: 576,
  },
  {
    id: 'linho',
    label: 'Linho Flame / Poliéster 100%',
    custo: 110,
    venda: 281,
  },
  { id: 'forro', label: 'Forro Avulso', custo: 110, venda: 281 },
  {
    id: 'linho_forro',
    label: 'Linho Flame + Forro Junto',
    custo: 183,
    venda: 460,
  },
  { id: 'blackout100', label: 'Blackout 100%', custo: 60, venda: 240 },
  { id: 'blackout70', label: 'Blackout 70%', custo: 49, venda: 170 },
];

const MOT = [
  [1, 700, 670],
  [1.5, 750, 710],
  [2, 810, 760],
  [2.5, 900, 810],
  [3, 950, 860],
  [3.5, 1010, 910],
  [4, 1060, 960],
  [4.5, 1100, 1010],
  [5, 1200, 1060],
  [5.5, 1280, 1110],
  [6, 1300, 1160],
  [6.5, 1350, 1240],
  [7, 1400, 1290],
  [7.5, 1500, 1340],
  [8, 1550, 1400],
  [8.5, 1600, 1430],
  [9, 1650, 1490],
  [9.5, 1710, 1530],
  [10, 1800, 1580],
  [10.5, 1850, 1610],
  [11, 1900, 1690],
  [11.5, 1950, 1720],
  [12, 2050, 1790],
];

const motPreco = (l, pid) => {
  const r = MOT.find((x) => l <= x[0]) || MOT[MOT.length - 1];
  const c = pid === 'wave' ? r[1] : r[2];
  return { custo: c, venda: c * 2 };
};

const PREGAS = [
  { id: 'wave', label: 'Wave', fator: 2.6 },
  { id: 'macho', label: 'Macho', fator: 3.2 },
  { id: 'americana', label: 'Americana', fator: 3.2 },
  { id: 'franzida', label: 'Franzida', fator: 3.2 },
];

const FIXACOES = [
  { id: 'varao_parede', label: 'Varão — Parede / Forro PVC' },
  { id: 'varao_duplo', label: 'Varão Duplo — Parede (Dupla)' },
  { id: 'trilho2', label: 'Trilho Suíço 2 Calhas — Teto Simples' },
  { id: 'trilho3', label: 'Trilho Suíço 3 Calhas — Teto Dupla' },
  {
    id: 'motorizado',
    label: 'Trilho Motorizado Zigbee WiFi 7ª Geração',
    motorizado: true,
  },
];

function calcular({ largura, altura, prega, tecidos, fixacao, km }) {
  const f = prega.fator;
  let metros, mem;
  if (altura <= 2.75) {
    metros = largura;
    mem = `Cenário A — horizontal: ${largura.toFixed(2)} m faturados`;
  } else {
    const panos = Math.ceil((largura * f) / 3);
    const ac = altura + 0.5;
    metros = (panos * ac) / f;
    mem = `Cenário B — ${panos} pano(s) × ${ac.toFixed(2)} m = ${(
      panos * ac
    ).toFixed(2)} m ÷ ${f} = ${metros.toFixed(2)} m faturada`;
  }
  const tCalc = tecidos.map((t) => {
    const m = metros * (t.chale ? 3.2 : 1);
    return { label: t.label, custo: m * t.custo, venda: m * t.venda };
  });
  let cFerr = 0,
    vFerr = 0;
  if (fixacao.motorizado) {
    const p = motPreco(largura, prega.id);
    cFerr = p.custo;
    vFerr = p.venda;
  } else if (fixacao.id === 'varao_parede') {
    const s = Math.ceil(largura / 0.6);
    cFerr = largura * 15 + 8 + s * 10;
    vFerr = largura * 39 + 20 + s * 26;
  } else if (fixacao.id === 'varao_duplo') {
    const s = Math.ceil(largura / 0.6);
    cFerr = largura * 30 + 16 + s * 12;
    vFerr = largura * 78 + 40 + s * 32;
  } else if (fixacao.id === 'trilho2') {
    cFerr = largura * 11;
    vFerr = largura * 32;
  } else if (fixacao.id === 'trilho3') {
    cFerr = largura * 15;
    vFerr = largura * 62;
  }
  let cInst = 120,
    vInst = 150;
  if (largura >= 6) {
    cInst = 240;
    vInst = 300;
  } else if (largura > 3) {
    const ex = Math.ceil((largura - 3) / 1.5);
    cInst = Math.round(120 * (1 + ex * 0.2));
    vInst = Math.round(150 * (1 + ex * 0.2));
  }
  if (km > 0) {
    cInst += km * 1.5;
    vInst += km * 1.5;
  }
  const cT = tCalc.reduce((s, t) => s + t.custo, 0) + cFerr + cInst;
  const vT = tCalc.reduce((s, t) => s + t.venda, 0) + vFerr + vInst;
  return {
    metros,
    mem,
    tCalc,
    cFerr,
    vFerr,
    cInst,
    vInst,
    cTotal: cT,
    vTotal: vT,
    lucro: vT - cT,
    parcela: vT / 12,
    avista: vT * 0.9,
  };
}

const fmt = (v) =>
  'R$ ' +
  (v || 0).toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
const pv = (s) => parseFloat(String(s).replace(',', '.')) || 0;
const hoje = () => new Date().toLocaleDateString('pt-BR');

const IS = {
  width: '100%',
  background: '#FFFFFF',
  border: '1px solid #D8D8D6',
  padding: '11px 14px',
  color: '#000000',
  fontSize: 14,
  fontFamily: "'Cormorant Garamond','Georgia',serif",
  outline: 'none',
  boxSizing: 'border-box',
  borderRadius: 0,
};

export default function App() {
  const [auth, setAuth] = useState(false);
  const [senha, setSenha] = useState('');
  const [erroS, setErroS] = useState(false);

  // Navegação Principal
  const [telaAtiva, setTelaAtiva] = useState('novo_orcamento'); // 'novo_orcamento' | 'dashboard'
  const [vendedorAtual, setVendedorAtual] = useState('Vendedor Master'); // Simulação de login

  // Banco de Dados Simulado (Memória do Navegador)
  const [dbOrcamentos, setDbOrcamentos] = useState([]);

  // Campos do Formulário
  const [cliente, setCliente] = useState('');
  const [largura, setL] = useState('');
  const [altura, setA] = useState('');
  const [pregaId, setPrega] = useState('wave');
  const [fixId, setFix] = useState('varao_parede');
  const [dist, setDist] = useState('');
  const [t1Id, setT1] = useState('linhao');
  const [t2on, setT2on] = useState(false);
  const [t2Id, setT2] = useState('blackout100');
  const [t3on, setT3on] = useState(false);
  const [t3Id, setT3] = useState('blackout70');
  const [res, setRes] = useState(null);
  const [tab, setTab] = useState('proposta');

  const prega = PREGAS.find((p) => p.id === pregaId);
  const fixacao = FIXACOES.find((f) => f.id === fixId);
  const t1 = TECIDOS.find((t) => t.id === t1Id);
  const t2 = t2on ? TECIDOS.find((t) => t.id === t2Id) : null;
  const t3 = t3on ? TECIDOS.find((t) => t.id === t3Id) : null;

  // Carrega orçamentos salvos ao iniciar
  useEffect(() => {
    const salvos = localStorage.getItem('palacium_orcamentos');
    if (salvos) setDbOrcamentos(JSON.parse(salvos));
  }, []);

  // Salva no LocalStorage sempre que o BD Simulado mudar
  useEffect(() => {
    localStorage.setItem('palacium_orcamentos', JSON.stringify(dbOrcamentos));
  }, [dbOrcamentos]);

  function gerar() {
    const l = pv(largura),
      a = pv(altura),
      k = pv(dist);
    if (!l || !a || !cliente) {
      alert('Preencha o Nome do Cliente, Largura e Altura!');
      return;
    }
    setRes(
      calcular({
        largura: l,
        altura: a,
        prega,
        tecidos: [t1, t2, t3].filter(Boolean),
        fixacao,
        km: k,
      })
    );
    setTab('proposta');
  }

  function login() {
    if (senha === SENHA) {
      setAuth(true);
      setErroS(false);
    } else setErroS(true);
  }

  function salvarOrcamento() {
    if (!res || !cliente) return;
    const novoOrcamento = {
      id: Date.now(),
      data: hoje(),
      cliente: cliente,
      vendedor: vendedorAtual,
      vTotal: res.vTotal,
      cTotal: res.cTotal,
      lucro: res.lucro,
      status: 'Pendente', // Pendente | Vendido
    };
    setDbOrcamentos([novoOrcamento, ...dbOrcamentos]);
    alert('Orçamento salvo com sucesso!');
    setTelaAtiva('dashboard');
  }

  function marcarComoVendido(id) {
    const atualizados = dbOrcamentos.map((orc) =>
      orc.id === id ? { ...orc, status: 'Vendido' } : orc
    );
    setDbOrcamentos(atualizados);
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        background: C.off,
        fontFamily: "'Cormorant Garamond','Georgia',serif",
        color: C.black,
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&display=swap');
        * { box-sizing: border-box; }
        ::placeholder { color: #bbb; font-style: italic; }
        button { cursor: pointer; font-family: inherit; }
      `}</style>

      {/* HEADER PRINCIPAL */}
      <header
        style={{
          background: C.black,
          padding: '0 36px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: 68,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
          <div>
            <div
              style={{
                fontFamily: "'Cinzel',serif",
                fontSize: 20,
                letterSpacing: '0.4em',
                color: C.white,
                lineHeight: 1,
              }}
            >
              PALACIUM
            </div>
            <div
              style={{
                fontFamily: "'Cinzel',serif",
                fontSize: 7,
                letterSpacing: '0.7em',
                color: '#555',
                marginTop: 3,
              }}
            >
              A M B I E N T E S
            </div>
          </div>

          {/* Menu de Navegação */}
          <div style={{ display: 'flex', gap: 16 }}>
            <button
              onClick={() => setTelaAtiva('novo_orcamento')}
              style={{
                background: 'transparent',
                border: 'none',
                color: telaAtiva === 'novo_orcamento' ? C.white : '#666',
                fontSize: 10,
                letterSpacing: '0.15em',
                fontFamily: "'Cinzel',serif",
                borderBottom:
                  telaAtiva === 'novo_orcamento'
                    ? `1px solid ${C.white}`
                    : 'none',
                padding: '4px 0',
              }}
            >
              NOVO ORÇAMENTO
            </button>
            <button
              onClick={() => setTelaAtiva('dashboard')}
              style={{
                background: 'transparent',
                border: 'none',
                color: telaAtiva === 'dashboard' ? C.white : '#666',
                fontSize: 10,
                letterSpacing: '0.15em',
                fontFamily: "'Cinzel',serif",
                borderBottom:
                  telaAtiva === 'dashboard' ? `1px solid ${C.white}` : 'none',
                padding: '4px 0',
              }}
            >
              DASHBOARD
            </button>
          </div>
        </div>

        {!auth ? (
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <input
              type="password"
              placeholder="Senha gerencial"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && login()}
              style={{
                ...IS,
                width: 160,
                background: '#111',
                color: C.white,
                border: `1px solid ${erroS ? '#c0392b' : '#333'}`,
                fontSize: 13,
                padding: '8px 12px',
              }}
            />
            <button
              onClick={login}
              style={{
                background: 'transparent',
                border: '1px solid #444',
                color: C.white,
                padding: '8px 18px',
                fontSize: 11,
                letterSpacing: '0.12em',
              }}
            >
              ENTRAR
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
            <span
              style={{
                fontFamily: "'Cinzel',serif",
                fontSize: 9,
                letterSpacing: '0.2em',
                color: '#555',
              }}
            >
              MODO GERENCIAL
            </span>
            <div
              style={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                background: '#27ae60',
              }}
            />
            <button
              onClick={() => {
                setAuth(false);
                setSenha('');
              }}
              style={{
                background: 'transparent',
                border: '1px solid #333',
                color: '#666',
                padding: '5px 14px',
                fontSize: 10,
                letterSpacing: '0.1em',
              }}
            >
              SAIR
            </button>
          </div>
        )}
      </header>

      {/* TELA DE DASHBOARD */}
      {telaAtiva === 'dashboard' && (
        <div style={{ maxWidth: 1020, margin: '0 auto', padding: '32px 20px' }}>
          <div
            style={{
              background: C.white,
              border: `1px solid ${C.border}`,
              padding: '32px',
            }}
          >
            <div
              style={{
                fontFamily: "'Cinzel',serif",
                fontSize: 16,
                letterSpacing: '0.2em',
                color: C.black,
                marginBottom: 24,
              }}
            >
              DASHBOARD DE VENDAS
            </div>

            {/* Cards de Resumo */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr 1fr',
                gap: 16,
                marginBottom: 32,
              }}
            >
              <NBox
                label="TOTAL VENDIDO"
                val={fmt(
                  dbOrcamentos
                    .filter((o) => o.status === 'Vendido')
                    .reduce((acc, o) => acc + o.vTotal, 0)
                )}
                color={C.green}
              />
              <NBox
                label="ORÇAMENTOS PENDENTES"
                val={fmt(
                  dbOrcamentos
                    .filter((o) => o.status === 'Pendente')
                    .reduce((acc, o) => acc + o.vTotal, 0)
                )}
                color={C.black}
              />
              {auth ? (
                <NBox
                  label="LUCRO BRUTO (VENDIDOS)"
                  val={fmt(
                    dbOrcamentos
                      .filter((o) => o.status === 'Vendido')
                      .reduce((acc, o) => acc + o.lucro, 0)
                  )}
                  color={C.graf}
                />
              ) : (
                <div
                  style={{
                    border: `1px solid ${C.border}`,
                    padding: '14px 16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#bbb',
                    fontSize: 11,
                    letterSpacing: '0.1em',
                  }}
                >
                  🔒 DADO GERENCIAL
                </div>
              )}
            </div>

            {/* Lista de Orçamentos */}
            <div
              style={{
                fontFamily: "'Cinzel',serif",
                fontSize: 10,
                letterSpacing: '0.2em',
                color: '#888',
                marginBottom: 12,
              }}
            >
              HISTÓRICO DE ORÇAMENTOS
            </div>
            <div style={{ border: `1px solid ${C.border}` }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '100px 1.5fr 1fr 1fr 100px',
                  background: C.black,
                  padding: '10px 14px',
                  color: '#888',
                  fontSize: 8,
                  letterSpacing: '0.2em',
                  fontFamily: "'Cinzel',serif",
                }}
              >
                <div>DATA</div>
                <div>CLIENTE</div>
                <div>VENDEDOR</div>
                <div style={{ textAlign: 'right' }}>VALOR TOTAL</div>
                <div style={{ textAlign: 'center' }}>AÇÃO</div>
              </div>
              {dbOrcamentos.map((orc, i) => (
                <div
                  key={orc.id}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '100px 1.5fr 1fr 1fr 100px',
                    padding: '12px 14px',
                    borderBottom: `1px solid ${C.light}`,
                    background: i % 2 === 0 ? C.white : C.off,
                    alignItems: 'center',
                    fontSize: 13,
                  }}
                >
                  <div style={{ color: '#888' }}>{orc.data}</div>
                  <div style={{ fontWeight: 600 }}>{orc.cliente}</div>
                  <div style={{ color: '#666', fontSize: 11 }}>
                    {orc.vendedor}
                  </div>
                  <div style={{ textAlign: 'right', fontWeight: 600 }}>
                    {fmt(orc.vTotal)}
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    {orc.status === 'Vendido' ? (
                      <span
                        style={{
                          color: C.green,
                          fontSize: 10,
                          fontWeight: 'bold',
                          letterSpacing: '0.1em',
                        }}
                      >
                        VENDIDO ✓
                      </span>
                    ) : (
                      <button
                        onClick={() => marcarComoVendido(orc.id)}
                        style={{
                          background: C.black,
                          color: C.white,
                          border: 'none',
                          padding: '6px 10px',
                          fontSize: 9,
                          letterSpacing: '0.1em',
                          borderRadius: 2,
                        }}
                      >
                        DAR BAIXA
                      </button>
                    )}
                  </div>
                </div>
              ))}
              {dbOrcamentos.length === 0 && (
                <div
                  style={{
                    padding: '40px',
                    textAlign: 'center',
                    color: '#aaa',
                    fontSize: 12,
                  }}
                >
                  Nenhum orçamento registrado ainda.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TELA DE NOVO ORÇAMENTO (A Original) */}
      {telaAtiva === 'novo_orcamento' && (
        <div
          style={{
            maxWidth: 1020,
            margin: '0 auto',
            padding: '32px 20px',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 24,
            alignItems: 'start',
          }}
        >
          {/* FORMULÁRIO */}
          <div style={{ background: C.white, border: `1px solid ${C.border}` }}>
            <div style={{ background: C.black, padding: '16px 24px' }}>
              <div
                style={{
                  fontFamily: "'Cinzel',serif",
                  fontSize: 8,
                  letterSpacing: '0.5em',
                  color: '#555',
                }}
              >
                SISTEMA DE ORÇAMENTAÇÃO
              </div>
              <div
                style={{
                  fontFamily: "'Cinzel',serif",
                  fontSize: 15,
                  letterSpacing: '0.2em',
                  color: C.white,
                  marginTop: 4,
                }}
              >
                NOVA PROPOSTA
              </div>
            </div>
            <div style={{ padding: '24px' }}>
              <Lbl>DADOS DO CLIENTE</Lbl>
              <div style={{ marginBottom: 22, marginTop: 10 }}>
                <Fld label="Nome do Cliente">
                  <input
                    style={IS}
                    placeholder="Ex: Sra. Maria Paula"
                    value={cliente}
                    onChange={(e) => setCliente(e.target.value)}
                  />
                </Fld>
              </div>

              <Lbl>MEDIDAS</Lbl>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 10,
                  marginTop: 10,
                  marginBottom: 22,
                }}
              >
                <Fld label="Largura (m)">
                  <input
                    style={IS}
                    placeholder="3.20"
                    value={largura}
                    onChange={(e) => setL(e.target.value)}
                  />
                </Fld>
                <Fld label="Altura (m)">
                  <input
                    style={IS}
                    placeholder="2.60"
                    value={altura}
                    onChange={(e) => setA(e.target.value)}
                  />
                </Fld>
                <Fld label="Deslocamento (km)" style={{ gridColumn: '1/-1' }}>
                  <input
                    style={IS}
                    placeholder="0 = Grande Florianópolis"
                    value={dist}
                    onChange={(e) => setDist(e.target.value)}
                  />
                </Fld>
              </div>

              <Lbl>PREGA</Lbl>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 6,
                  marginTop: 10,
                  marginBottom: 22,
                }}
              >
                {PREGAS.map((p) => (
                  <Btn
                    key={p.id}
                    active={pregaId === p.id}
                    onClick={() => setPrega(p.id)}
                  >
                    {p.label}
                    <span style={{ opacity: 0.4, fontSize: 11, marginLeft: 5 }}>
                      ×{p.fator}
                    </span>
                  </Btn>
                ))}
              </div>

              <Lbl>1º PANO</Lbl>
              <TGrid tecidos={TECIDOS} sel={t1Id} onSel={setT1} />

              <div style={{ marginTop: 18 }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    marginBottom: t2on ? 10 : 0,
                  }}
                >
                  <Lbl style={{ margin: 0 }}>2º PANO</Lbl>
                  <Tog
                    active={t2on}
                    onClick={() => {
                      setT2on(!t2on);
                      if (t2on) setT3on(false);
                    }}
                  />
                </div>
                {t2on && <TGrid tecidos={TECIDOS} sel={t2Id} onSel={setT2} />}
              </div>

              {t2on && (
                <div style={{ marginTop: 18 }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      marginBottom: t3on ? 10 : 0,
                    }}
                  >
                    <Lbl style={{ margin: 0 }}>3º PANO</Lbl>
                    <Tog active={t3on} onClick={() => setT3on(!t3on)} />
                  </div>
                  {t3on && <TGrid tecidos={TECIDOS} sel={t3Id} onSel={setT3} />}
                </div>
              )}

              <div style={{ marginTop: 22 }}>
                <Lbl>FIXAÇÃO</Lbl>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 6,
                    marginTop: 10,
                  }}
                >
                  {FIXACOES.map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setFix(f.id)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        background: fixId === f.id ? C.black : C.white,
                        border: `1px solid ${
                          fixId === f.id ? C.black : C.border
                        }`,
                        color: fixId === f.id ? C.white : C.graf,
                        padding: '9px 12px',
                        fontSize: 12,
                        letterSpacing: '0.02em',
                        textAlign: 'left',
                        transition: 'all .12s',
                        gridColumn: f.motorizado ? '1/-1' : 'auto',
                      }}
                    >
                      <span>
                        {f.motorizado && (
                          <span style={{ marginRight: 6 }}>⚡</span>
                        )}
                        {f.label}
                      </span>
                      {f.motorizado && (
                        <span
                          style={{
                            fontSize: 9,
                            letterSpacing: '0.08em',
                            opacity: 0.55,
                            marginLeft: 8,
                          }}
                        >
                          WiFi · RF · Zigbee
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={gerar}
                style={{
                  marginTop: 24,
                  width: '100%',
                  background: C.black,
                  color: C.white,
                  border: 'none',
                  padding: '15px',
                  fontFamily: "'Cinzel',serif",
                  fontSize: 11,
                  letterSpacing: '0.4em',
                }}
              >
                CALCULAR ORÇAMENTO
              </button>
            </div>
          </div>

          {/* RESULTADO (Direita) */}
          <div>
            {!res ? (
              <div
                style={{
                  background: C.white,
                  border: `1px solid ${C.border}`,
                  padding: '72px 32px',
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    fontFamily: "'Cinzel',serif",
                    fontSize: 26,
                    letterSpacing: '0.35em',
                    color: C.light,
                    lineHeight: 1,
                  }}
                >
                  PALACIUM
                </div>
                <div
                  style={{
                    fontFamily: "'Cinzel',serif",
                    fontSize: 8,
                    letterSpacing: '0.65em',
                    color: C.border,
                    marginTop: 5,
                  }}
                >
                  A M B I E N T E S
                </div>
                <div
                  style={{
                    marginTop: 28,
                    fontSize: 13,
                    color: '#ccc',
                    letterSpacing: '0.04em',
                    lineHeight: 1.8,
                  }}
                >
                  Preencha o Nome do Cliente e as Medidas
                  <br />
                  para gerar a proposta
                </div>
              </div>
            ) : (
              <div
                style={{ background: C.white, border: `1px solid ${C.border}` }}
              >
                <div
                  style={{
                    display: 'flex',
                    borderBottom: `1px solid ${C.border}`,
                  }}
                >
                  <TabB
                    active={tab === 'proposta'}
                    onClick={() => setTab('proposta')}
                  >
                    PROPOSTA
                  </TabB>
                  {auth ? (
                    <TabB
                      active={tab === 'gerencial'}
                      onClick={() => setTab('gerencial')}
                    >
                      GERENCIAL
                    </TabB>
                  ) : (
                    <div
                      style={{
                        padding: '13px 16px',
                        color: C.border,
                        fontSize: 9,
                        letterSpacing: '0.12em',
                        display: 'flex',
                        alignItems: 'center',
                      }}
                    >
                      🔒 GERENCIAL
                    </div>
                  )}
                </div>
                <div style={{ padding: '32px' }}>
                  {tab === 'proposta' ? (
                    <Proposta
                      r={res}
                      prega={prega}
                      fixacao={fixacao}
                      cliente={cliente}
                      salvar={salvarOrcamento}
                    />
                  ) : (
                    <Gerencial r={res} fixacao={fixacao} />
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function Proposta({ r, prega, fixacao, cliente, salvar }) {
  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          paddingBottom: 24,
          borderBottom: `1px solid ${C.light}`,
          marginBottom: 28,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: "'Cinzel',serif",
              fontSize: 22,
              letterSpacing: '0.35em',
              color: C.black,
              lineHeight: 1,
            }}
          >
            PALACIUM
          </div>
          <div
            style={{
              fontFamily: "'Cinzel',serif",
              fontSize: 7,
              letterSpacing: '0.65em',
              color: '#ccc',
              marginTop: 3,
            }}
          >
            A M B I E N T E S
          </div>
          <div
            style={{
              fontSize: 12,
              color: C.graf,
              marginTop: 10,
              fontWeight: 'bold',
            }}
          >
            Cliente: {cliente}
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div
            style={{
              fontFamily: "'Cinzel',serif",
              fontSize: 7,
              letterSpacing: '0.35em',
              color: '#bbb',
            }}
          >
            PROPOSTA COMERCIAL
          </div>
          <div style={{ fontSize: 11, color: '#ccc', marginTop: 6 }}>
            {hoje()}
          </div>
        </div>
      </div>

      <div
        style={{ background: C.black, padding: '28px 32px', marginBottom: 16 }}
      >
        <div
          style={{
            fontFamily: "'Cinzel',serif",
            fontSize: 7,
            letterSpacing: '0.5em',
            color: '#555',
            marginBottom: 10,
          }}
        >
          INVESTIMENTO TOTAL
        </div>
        <div
          style={{
            fontFamily: "'Cinzel',serif",
            fontSize: 32,
            letterSpacing: '0.04em',
            color: C.white,
            lineHeight: 1,
          }}
        >
          {fmt(r.vTotal)}
        </div>
      </div>

      <button
        onClick={salvar}
        style={{
          width: '100%',
          background: C.graf,
          color: C.white,
          border: 'none',
          padding: '12px',
          fontSize: 11,
          letterSpacing: '0.2em',
          fontFamily: "'Cinzel',serif",
          marginBottom: 24,
        }}
      >
        SALVAR ORÇAMENTO NO SISTEMA
      </button>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          border: `1px solid ${C.border}`,
          marginBottom: 24,
        }}
      >
        <div
          style={{ padding: '16px 18px', borderRight: `1px solid ${C.border}` }}
        >
          <div
            style={{
              fontFamily: "'Cinzel',serif",
              fontSize: 7,
              letterSpacing: '0.35em',
              color: '#bbb',
              marginBottom: 7,
            }}
          >
            PARCELADO
          </div>
          <div style={{ fontSize: 17, color: C.black, fontWeight: 600 }}>
            12× {fmt(r.parcela)}
          </div>
        </div>
        <div style={{ padding: '16px 18px' }}>
          <div
            style={{
              fontFamily: "'Cinzel',serif",
              fontSize: 7,
              letterSpacing: '0.35em',
              color: '#bbb',
              marginBottom: 7,
            }}
          >
            À VISTA
          </div>
          <div style={{ fontSize: 17, color: C.black, fontWeight: 600 }}>
            {fmt(r.avista)}
          </div>
        </div>
      </div>
    </div>
  );
}

function Gerencial({ r, fixacao }) {
  const margem = ((r.lucro / r.vTotal) * 100).toFixed(1);
  return (
    <div>
      <div
        style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}
      >
        <NBox label="CUSTO TOTAL" val={fmt(r.cTotal)} color={C.red} />
        <NBox label="VENDA TOTAL" val={fmt(r.vTotal)} color={C.black} />
        <NBox
          label="LUCRO BRUTO"
          val={fmt(r.lucro)}
          color={C.green}
          sub={`${margem}% margem`}
        />
      </div>
    </div>
  );
}

function TGrid({ tecidos, sel, onSel }) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 5,
        marginTop: 10,
      }}
    >
      {tecidos.map((t) => (
        <button
          key={t.id}
          onClick={() => onSel(t.id)}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: sel === t.id ? C.black : C.white,
            border: `1px solid ${sel === t.id ? C.black : C.border}`,
            color: sel === t.id ? C.white : C.graf,
            padding: '8px 10px',
            fontSize: 12,
            textAlign: 'left',
          }}
        >
          <span>{t.label}</span>
        </button>
      ))}
    </div>
  );
}

function Lbl({ children, style }) {
  return (
    <div
      style={{
        fontFamily: "'Cinzel',serif",
        fontSize: 8,
        letterSpacing: '0.4em',
        color: '#aaa',
        ...style,
      }}
    >
      {children}
    </div>
  );
}
function Fld({ label, children, style }) {
  return (
    <div style={style}>
      <label
        style={{
          display: 'block',
          fontFamily: "'Cinzel',serif",
          fontSize: 7,
          letterSpacing: '0.25em',
          color: '#bbb',
          marginBottom: 6,
        }}
      >
        {label}
      </label>
      {children}
    </div>
  );
}
function Btn({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: active ? C.black : C.white,
        border: `1px solid ${active ? C.black : C.border}`,
        color: active ? C.white : C.graf,
        padding: '9px 12px',
        fontSize: 12,
        letterSpacing: '0.04em',
      }}
    >
      {children}
    </button>
  );
}
function Tog({ active, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: active ? C.black : 'transparent',
        border: `1px solid ${active ? C.black : C.border}`,
        color: active ? C.white : '#bbb',
        padding: '5px 14px',
        fontSize: 8,
        letterSpacing: '0.2em',
      }}
    >
      {active ? 'ATIVO ✓' : 'ATIVAR'}
    </button>
  );
}
function TabB({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: '13px 18px',
        background: 'transparent',
        color: active ? C.black : '#ccc',
        border: 'none',
        borderBottom: active ? `2px solid ${C.black}` : '2px solid transparent',
        fontSize: 8,
        letterSpacing: '0.25em',
        fontFamily: "'Cinzel',serif",
      }}
    >
      {children}
    </button>
  );
}
function NBox({ label, val, color, sub }) {
  return (
    <div style={{ border: `1px solid ${C.border}`, padding: '14px 16px' }}>
      <div
        style={{
          fontFamily: "'Cinzel',serif",
          fontSize: 7,
          letterSpacing: '0.3em',
          color: '#bbb',
          marginBottom: 7,
        }}
      >
        {label}
      </div>
      <div style={{ fontSize: 16, color, fontWeight: 600 }}>{val}</div>
      {sub && (
        <div style={{ fontSize: 10, color: '#bbb', marginTop: 4 }}>{sub}</div>
      )}
    </div>
  );
}
