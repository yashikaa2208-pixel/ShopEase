import { useState } from "react";
import { LineChart, Donut } from "./Charts";
import Graphs from "./Graphs";
import {
  money, salesRanges, salesRangeText, earnings, orders, stats, countries, sellerMenu,
} from "./data";
import "./seller.css";

function OrdersTable({ rows }) {
  return (
    <div className="sd-table-wrap">
      <table className="sd-table">
        <thead>
          <tr><th>ID</th><th>Date</th><th>Products</th><th>Payment</th><th>Fulfillment</th><th>Total</th></tr>
        </thead>
        <tbody>
          {rows.map((o) => (
            <tr key={o.id}>
              <td className="sd-id">{o.id}</td>
              <td>{o.date}</td>
              <td>{o.product}</td>
              <td><span className={"sd-pill " + (o.payment === "Paid" ? "paid" : "unpaid")}>{o.payment}</span></td>
              <td><span className={"sd-dot " + o.status.replace(" ", "").toLowerCase()} />{o.status}</td>
              <td className="sd-total">{money(o.total)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Overview({ setPage }) {
  const [range, setRange] = useState("7D");
  const data = salesRanges[range];
  const totalIncome = earnings.parts.reduce((s, p) => s + p.value, 0);

  return (
    <div className="sd-grid">
      <div className="sd-col-main">
        <div className="sd-two">
          <section className="sd-card-plain sd-sales">
            <h3>Sales Reports</h3>
            <div className="sd-row-between">
              <span className="sd-muted">Showing for: <b>{salesRangeText[range]}</b></span>
              <div className="sd-ranges">
                {Object.keys(salesRanges).map((r) => (
                  <button key={r} className={r === range ? "on" : ""} onClick={() => setRange(r)}>{r}</button>
                ))}
              </div>
            </div>
            <LineChart data={data} />
            <div className="sd-row-between sd-muted">
              <span><i className="sd-bullet" style={{ background: "#f5b400" }} /> Items Earning Sales (₹)</span>
              <button className="sd-link" onClick={() => window.print()}>Export Report ⤓</button>
            </div>
          </section>

          <section className="sd-card-plain sd-earn">
            <h3>Earnings</h3>
            <Donut
              parts={earnings.parts.map((p) => ({ ...p, value: p.ring }))}
              center={<><strong>{money(earnings.balance)}</strong><small>Balance</small></>}
            />
            <ul className="sd-legend">
              {earnings.parts.map((p) => (
                <li key={p.label}>
                  <i className="sd-bullet" style={{ background: p.color }} />
                  <b>{money(p.value)}</b><span>{p.label}</span>
                </li>
              ))}
            </ul>
            <p className="sd-muted sd-small">Total processed: {money(totalIncome)}</p>
          </section>
        </div>

        <section className="sd-card-plain">
          <h3>Recent Orders</h3>
          <OrdersTable rows={orders.slice(0, 6)} />
          <button className="sd-link blue" onClick={() => setPage("orders")}>View Full Orders ›</button>
        </section>
      </div>

      <aside className="sd-col-side">
        <div className="sd-row-between">
          <h3>Statistics</h3>
          <span className="sd-muted">📅 Last 30 days ⌄</span>
        </div>
        {stats.map((s) => (
          <div className={"sd-stat " + s.tone} key={s.label}>
            <span className="sd-stat-icon">{s.icon}</span>
            <div>
              <small>{s.label}</small>
              <div><strong>{s.value}</strong> <em className={s.up ? "up" : "down"}>{s.up ? "↑" : "↓"} {s.change}</em></div>
            </div>
          </div>
        ))}

        <h3 className="sd-top">Top Countries</h3>
        <div className="sd-countries">
          {countries.map((c) => (
            <div key={c.name}>
              <small><i className="sd-bullet" style={{ background: c.color }} /> {c.name}</small>
              <b>{c.pct}%</b>
            </div>
          ))}
        </div>
        <div className="sd-map">
          <i style={{ left: "6%", top: "18%", width: 22, height: 22, background: "#f5b400" }} />
          <i style={{ left: "52%", top: "8%", width: 16, height: 16, background: "#f26b0f" }} />
          <i style={{ left: "70%", top: "22%", width: 18, height: 18, background: "#7cb518" }} />
          <i style={{ left: "38%", top: "48%", width: 12, height: 12, background: "#9a7f86" }} />
        </div>
        <p className="sd-muted sd-small">We only started collecting region data from January 2026</p>
      </aside>
    </div>
  );
}

function SellerDashboard({ user, page, setPage, onBackToStore, onLogout }) {
  const [collapsed, setCollapsed] = useState(false);
  const titles = { dashboard: ["Dashboard"], graphs: ["Analytics", "Graphs & trends"], orders: ["Orders", "All your orders"] };
  const [title, sub] = titles[page] || titles.dashboard;

  return (
    <div className="sd-page">
      <div className={"sd-shell" + (collapsed ? " collapsed" : "")}>
        <aside className="sd-side">
          <button className="sd-toggle" onClick={() => setCollapsed(!collapsed)} title="Collapse / expand sidebar">
            {collapsed ? "»" : "« Collapse"}
          </button>
          <div className="sd-hello">
            <span className="sd-avatar">{(user?.name || "S")[0].toUpperCase()}</span>
            <div className="sd-label"><small>Hello,</small><b>{user?.name || "Seller"}</b></div>
            <button className="sd-icon-btn sd-label" onClick={onLogout} title="Logout" aria-label="Logout">⎋</button>
          </div>
          <div className="sd-earning sd-label"><small>Earning</small><strong>{money(earnings.balance)}.55</strong></div>
          <nav className="sd-menu">
            {sellerMenu.map((m) => (
              <button key={m.id} className={page === m.id ? "on" : ""} onClick={() => setPage(m.id)}>
                <span className="sd-mi">{m.icon}</span><span className="sd-label">{m.label}</span>
                {m.id === "orders" && <span className="sd-badge">{orders.length}</span>}
              </button>
            ))}
          </nav>
          <div className="sd-brand"><b>shop<span>ease</span></b><small>© 2026 ShopEase Marketplace.<br />All Rights Reserved.</small></div>
        </aside>

        <main className="sd-main">
          <header className="sd-head">
            <div><h1>{title}</h1><small>{sub}</small></div>
            <button className="sd-link strong" onClick={onBackToStore}>VIEW YOUR STORE ➜</button>
          </header>

          {page === "dashboard" && <Overview setPage={setPage} />}
          {page === "graphs" && <Graphs />}
          {page === "orders" && (
            <section className="sd-card-plain"><h3>All Orders</h3><OrdersTable rows={orders} /></section>
          )}
        </main>
      </div>
    </div>
  );
}

export default SellerDashboard;