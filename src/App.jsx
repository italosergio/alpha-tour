import { useMemo, useState } from 'react'
import { empresa, experiencias } from './data/empresa.js'
import WhatsIcon from './components/WhatsIcon.jsx'

const wa = (msg) => `https://wa.me/${empresa.whats}?text=${encodeURIComponent(msg)}`
const cats = ['Todas', 'Lagoas', 'Rio', 'Aventura']

export default function App() {
  const [cat, setCat] = useState('Todas')
  const [light, setLight] = useState(null)
  const [form, setForm] = useState({ exp: 'Circuito das Lagoas', data: '', pessoas: '2', nome: '' })
  const lista = useMemo(() => cat === 'Todas' ? experiencias : experiencias.filter(e => e.cat === cat), [cat])
  const buscar = () => {
    const msg = `Olá, Alpha Tour! Quero consultar: ${form.exp}${form.data ? `, dia ${form.data.split('-').reverse().join('/')}` : ''}, para ${form.pessoas} pessoa(s).${form.nome ? ` Meu nome é ${form.nome}.` : ''} Pode me passar valores e horários?`
    window.open(wa(msg), '_blank')
  }
  return (
    <div>
      <header className="topo">
        <a className="marca" href="#inicio"><img src="/images/logo-alpha.webp" alt="Alpha Tour" /><span>ALPHA<em>TOUR</em></span></a>
        <nav><a href="#experiencias">Experiências</a><a href="#como">Como funciona</a><a href="#galeria">Galeria</a><a href="#contato">Contato</a></nav>
        <a className="btn btn-mini" href={wa('Olá, Alpha Tour! Quero informações sobre os passeios nos Lençóis Maranhenses.')} target="_blank" rel="noreferrer"><WhatsIcon size={17} /> Reservar</a>
      </header>

      <section className="hero" id="inicio">
        <img className="hero-img" src="/images/hero-lagoas-aereo.webp" alt="Lagoas e dunas dos Lençóis Maranhenses vistas de cima" fetchPriority="high" />
        <div className="hero-sombra" />
        <div className="hero-conteudo">
          <p className="kicker">BARREIRINHAS · LENÇÓIS MARANHENSES</p>
          <h1>Escolha seu passeio.<br />A gente cuida do caminho.</h1>
          <p className="hero-sub">Agência de turismo na Av. Rodoviária, em Barreirinhas. Consulte as experiências disponíveis e reserve direto no WhatsApp, sem intermediário.</p>
          <div className="busca" role="search">
            <label>Experiência
              <select value={form.exp} onChange={e => setForm({ ...form, exp: e.target.value })}>
                {experiencias.map(e => <option key={e.id}>{e.titulo}</option>)}
                <option>Montar meu roteiro</option>
              </select>
            </label>
            <label>Data<input type="date" value={form.data} onChange={e => setForm({ ...form, data: e.target.value })} /></label>
            <label>Pessoas
              <select value={form.pessoas} onChange={e => setForm({ ...form, pessoas: e.target.value })}>
                {[1,2,3,4,5,6,7,8].map(n => <option key={n}>{n}</option>)}<option>9+</option>
              </select>
            </label>
            <button className="btn btn-busca" onClick={buscar}>Consultar no WhatsApp</button>
          </div>
          <p className="hero-nota">{empresa.horario} · {empresa.whatsLabel}</p>
        </div>
      </section>

      <section className="secao" id="experiencias">
        <div className="cab"><p className="kicker azul">EXPERIÊNCIAS PARA CONSULTAR</p><h2>Para onde você quer ir?</h2>
        <p className="cab-sub">Valores, horários de saída e disponibilidade são confirmados na hora, pelo WhatsApp — direto com a agência.</p></div>
        <div className="chips">{cats.map(c => <button key={c} className={cat === c ? 'chip ativo' : 'chip'} onClick={() => setCat(c)}>{c}</button>)}</div>
        <div className="grade">
          {lista.map(e => (
            <article className="card" key={e.id}>
              <button className="card-foto" onClick={() => setLight(e)} aria-label={`Ampliar foto: ${e.titulo}`}><img src={e.img} alt={e.titulo} loading="lazy" /><span className="tag">{e.cat}</span></button>
              <div className="card-corpo"><h3>{e.titulo}</h3><p>{e.desc}</p>
                <div className="card-pe"><span className="consulta">Valor sob consulta</span>
                <a className="btn btn-card" href={wa(`Olá, Alpha Tour! Quero consultar o passeio: ${e.titulo}. Pode me passar valor, horário e disponibilidade?`)} target="_blank" rel="noreferrer">Consultar</a></div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="como" id="como">
        <div className="cab claro"><p className="kicker">COMO FUNCIONA</p><h2>Em três passos, você está nas dunas</h2></div>
        <div className="passos">
          <div className="passo"><b>01</b><h3>Escolha a experiência</h3><p>Veja as opções acima ou peça ajuda para montar o roteiro dos seus dias em Barreirinhas.</p></div>
          <div className="passo"><b>02</b><h3>Confirme no WhatsApp</h3><p>Data, número de pessoas e ponto de encontro combinados direto com a equipe da Alpha Tour.</p></div>
          <div className="passo"><b>03</b><h3>Aproveite os Lençóis</h3><p>Chegue no horário combinado e deixe o caminho por conta de quem conhece a região.</p></div>
        </div>
      </section>

      <section className="secao" id="galeria">
        <div className="cab"><p className="kicker azul">GALERIA</p><h2>O cenário dos seus próximos dias</h2></div>
        <div className="mosaico">
          {experiencias.map((e, i) => <button key={e.id} className={`mos mos-${i}`} onClick={() => setLight(e)} aria-label={e.titulo}><img src={e.img} alt={e.titulo} loading="lazy" /></button>)}
        </div>
      </section>

      <section className="contato" id="contato">
        <div className="contato-info">
          <img src="/images/logo-alpha.webp" alt="Alpha Tour" className="logo-grande" />
          <h2>Alpha Tour</h2>
          <p>{empresa.endereco}<br />{empresa.horario}<br />WhatsApp {empresa.whatsLabel}<br />TikTok {empresa.tiktok}</p>
          <a className="btn" href={wa('Olá, Alpha Tour! Vim pelo site e quero informações sobre os passeios.')} target="_blank" rel="noreferrer"><WhatsIcon size={18} /> Chamar no WhatsApp</a>
        </div>
        <form className="form" onSubmit={e => { e.preventDefault(); buscar() }}>
          <h3>Pedido rápido de consulta</h3>
          <label>Seu nome<input value={form.nome} onChange={e => setForm({ ...form, nome: e.target.value })} placeholder="Como podemos te chamar?" /></label>
          <label>Experiência<select value={form.exp} onChange={e => setForm({ ...form, exp: e.target.value })}>{experiencias.map(e => <option key={e.id}>{e.titulo}</option>)}<option>Montar meu roteiro</option></select></label>
          <div className="form-linha">
            <label>Data<input type="date" value={form.data} onChange={e => setForm({ ...form, data: e.target.value })} /></label>
            <label>Pessoas<select value={form.pessoas} onChange={e => setForm({ ...form, pessoas: e.target.value })}>{[1,2,3,4,5,6,7,8].map(n => <option key={n}>{n}</option>)}<option>9+</option></select></label>
          </div>
          <button className="btn btn-form" type="submit">Enviar pelo WhatsApp</button>
          <small>Sem compromisso: a consulta abre no seu WhatsApp, você confere antes de enviar.</small>
        </form>
      </section>

      <footer><span>Alpha Tour · Barreirinhas/MA · Lençóis Maranhenses</span><span>{empresa.whatsLabel}</span></footer>

      <a className="wa-flutua" href={wa('Olá, Alpha Tour! Quero informações sobre os passeios nos Lençóis Maranhenses.')} target="_blank" rel="noreferrer" aria-label="WhatsApp da Alpha Tour"><WhatsIcon size={28} /></a>

      {light && (
        <div className="lightbox" onClick={() => setLight(null)}>
          <figure onClick={e => e.stopPropagation()}><img src={light.img} alt={light.titulo} /><figcaption>{light.titulo}</figcaption>
          <a className="btn" href={wa(`Olá, Alpha Tour! Quero consultar o passeio: ${light.titulo}.`)} target="_blank" rel="noreferrer">Consultar este passeio</a></figure>
          <button className="fechar" aria-label="Fechar">×</button>
        </div>
      )}
    </div>
  )
}
