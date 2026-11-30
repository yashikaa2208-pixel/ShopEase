import { LineChart, BarChart, Donut, HBars } from "./Charts";
import { monthlyRevenue, ordersByCategory, topProducts, weeklyOrders, money } from "./data";

function Graphs() {
  const totalOrders = ordersByCategory.reduce((s, c) => s + c.value, 0);
  const yearRevenue = monthlyRevenue.reduce((s, m) => s + m.value, 0);
  const best = monthlyRevenue.reduce((a, b) => (b.value > a.value ? b : a));

  return (
    <div className="sd-graphs">
      <div className="sd-kpis">
        <div className="sd-kpi"><small>Revenue (12 months)</small><strong>{money(yearRevenue)}</strong></div>
        <div className="sd-kpi"><small>Total orders</small><strong>{totalOrders}</strong></div>
        <div className="sd-kpi"><small>Best month</small><strong>{best.label} · {money(best.value)}</strong></div>
        <div className="sd-kpi"><small>Avg. order value</small><strong>{money(yearRevenue / totalOrders)}</strong></div>
      </div>

      <section className="sd-card-plain wide">
        <h3>Monthly Revenue</h3>
        <LineChart data={monthlyRevenue} showSales={false} />
      </section>

      <section className="sd-card-plain">
        <h3>Orders This Week</h3>
        <BarChart data={weeklyOrders} />
      </section>

      <section className="sd-card-plain">
        <h3>Sales by Category</h3>
        <div className="sd-cat">
          <Donut size={170} parts={ordersByCategory} center={<><strong>{totalOrders}</strong><small>Orders</small></>} />
          <ul className="sd-legend">
            {ordersByCategory.map((c) => (
              <li key={c.label}><i className="sd-bullet" style={{ background: c.color }} /><b>{c.value}</b><span>{c.label}</span></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sd-card-plain wide">
        <h3>Top Selling Products</h3>
        <HBars data={topProducts} />
      </section>
    </div>
  );
}

export default Graphs;
