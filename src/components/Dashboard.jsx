import { Link, Outlet } from "react-router-dom";

function Dashboard() {
  return (
    <div style={styles.container}>
      {/* SIDEBAR - Always stays here */}
      <aside style={styles.sidebar}>
        <h2 style={styles.logo}>ShopAdmin</h2>
        <nav style={styles.nav}>
          <Link to="/dashboard" style={styles.link}>
            <div style={styles.navItem}>🏠 Overview</div>
          </Link>
          <Link to="settings" style={styles.link}>
            <div style={styles.navItem}>⚙️ Settings</div>
          </Link>
        </nav>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main style={styles.main}>
        <header style={styles.header}>
          <h1>Admin Panel</h1>
        </header>

        <section style={styles.contentSection}>
          {/* This is the empty space where content swaps! */}
          <Outlet /> 
        </section>
      </main>
    </div>
  );
}

const styles = {
  container: { display: 'flex', minHeight: '100vh' },
  sidebar: { width: '240px', left:"0px",backgroundColor: '#4e73df', color: 'white', padding: '20px' },
  main: { flex: 1, padding: '30px', backgroundColor: '#f8f9fc' },
  contentSection: { backgroundColor: 'white', padding: '20px', borderRadius: '10px' },
  link: { textDecoration: 'none', color: 'white' },
  navItem: { padding: '10px', cursor: 'pointer' }
};

export default Dashboard;