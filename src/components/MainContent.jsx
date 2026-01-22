import StatCard from "./StatCard";
import ProductPage from "./ProductPage";
import OrdersPage from "./OrdersPage";
// import WeatherApi from "./WeatherAPI";
function MainContent({activePage}) {

  if(activePage === "products"){
    return (
      <main>
        <ProductPage />
      </main>
    )
  }
  
  if(activePage === "orders"){
    return (
      <main>
        <OrdersPage />
      </main>
    )
  }

  return (
    <main className="main-content">
      <h2>admin Dashbored</h2>
      <div className="card-grid">
        <StatCard title="total Products" value={100} />
        <StatCard title="total Products" value={200} />
        <StatCard title="total Products" value={300} />
      </div>
    </main>
  );
}

export default MainContent;
