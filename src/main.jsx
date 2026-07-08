import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Battery, Bolt, Factory, Gauge, PlugZap, Settings, Sun, Wifi, Zap } from 'lucide-react';
import './style.css';

const brands = ['GoodWe', 'Deye', 'Huawei', 'Senergy', 'Solis', 'Growatt', 'Sungrow', 'Victron'];

function rand(min, max) {
  return Math.round((min + Math.random() * (max - min)) * 10) / 10;
}

function App() {
  const [mode, setMode] = useState('AUTO');
  const [data, setData] = useState({
    pv: 82.4,
    load: 47.8,
    grid: -18.5,
    battery: 63,
    charge: 21.6,
    price: 6.4,
    frequency: 50.01,
    voltage: 398,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setData({
        pv: rand(40, 125),
        load: rand(25, 95),
        grid: rand(-35, 45),
        battery: rand(35, 95),
        charge: rand(-35, 35),
        price: rand(2.2, 8.8),
        frequency: rand(49.95, 50.05),
        voltage: rand(388, 410),
      });
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const status = useMemo(() => {
    if (data.grid < 0) return 'Продаж у мережу';
    if (data.charge > 0) return 'Заряд батареї';
    return 'Живлення споживача';
  }, [data]);

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="logo">
          <div className="logoMark">NSS</div>
          <div>
            <b>Energy EMS</b>
            <span>Stage 12+</span>
          </div>
        </div>

        <nav>
          <a className="active"><Gauge size={18}/> Dashboard</a>
          <a><Battery size={18}/> Battery Control</a>
          <a><Sun size={18}/> PV Inverters</a>
          <a><PlugZap size={18}/> Active Consumer</a>
          <a><Wifi size={18}/> Protocols</a>
          <a><Settings size={18}/> Settings</a>
        </nav>
      </aside>

      <main>
        <header>
          <div>
            <h1>NSS Energy EMS</h1>
            <p>Реальний час · батарея · інвертори · графіки продажу електроенергії</p>
          </div>
          <div className="headerBadge">
            <span className="dot"></span> ONLINE
          </div>
        </header>

        <section className="hero">
          <div>
            <h2>{status}</h2>
            <p>Автоматичне керування зарядом/розрядом по ціні, навантаженню та генерації.</p>
          </div>
          <div className="modeBox">
            <span>Режим</span>
            <select value={mode} onChange={(e) => setMode(e.target.value)}>
              <option>AUTO</option>
              <option>CHARGE</option>
              <option>DISCHARGE</option>
              <option>GRID ONLY</option>
              <option>OFFGRID</option>
            </select>
          </div>
        </section>

        <section className="cards">
          <Metric icon={<Sun/>} title="PV генерація" value={`${data.pv} кВт`} />
          <Metric icon={<Factory/>} title="Споживання" value={`${data.load} кВт`} />
          <Metric icon={<Zap/>} title="Мережа" value={`${data.grid} кВт`} />
          <Metric icon={<Battery/>} title="Батарея" value={`${data.battery}%`} />
        </section>

        <section className="grid">
          <div className="panel">
            <h3>Графік ціни / активний споживач</h3>
            <div className="priceChart">
              {[2.1,2.4,2.9,3.2,4.1,6.7,8.5,7.8,5.2,3.4,2.8,2.5].map((h, i) => (
                <div key={i} className="barWrap">
                  <div className={h > 6 ? 'bar high' : 'bar'} style={{height: `${h * 24}px`}}></div>
                  <small>{i + 1}</small>
                </div>
              ))}
            </div>
            <p className="hint">Коли ціна висока — EMS може продавати енергію з батареї або PV у мережу.</p>
          </div>

          <div className="panel">
            <h3>Стан мережі</h3>
            <div className="rows">
              <Row name="Частота" value={`${data.frequency} Hz`} />
              <Row name="Напруга AC" value={`${data.voltage} V`} />
              <Row name="Потужність батареї" value={`${data.charge} кВт`} />
              <Row name="Ціна зараз" value={`${data.price} грн/кВт·год`} />
            </div>
          </div>
        </section>

        <section className="panel">
          <h3>Підтримка інверторів і протоколів</h3>
          <div className="brands">
            {brands.map((b) => <span key={b}>{b}</span>)}
          </div>
          <p className="hint">База під Modbus TCP/RTU, MQTT, Wi‑Fi logger, Bluetooth gateway та API‑адаптери.</p>
        </section>
      </main>
    </div>
  );
}

function Metric({ icon, title, value }) {
  return <div className="card"><div className="cardIcon">{icon}</div><span>{title}</span><b>{value}</b></div>
}

function Row({ name, value }) {
  return <div className="row"><span>{name}</span><b>{value}</b></div>
}

createRoot(document.getElementById('root')).render(<App />);
