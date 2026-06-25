import { Link } from "react-router-dom";
let Dashboardcon=()=>{
     const stats = [
    { label: "Total Sales", value: "$12,450", color: "#4e73df" },
    { label: "Active Users", value: "1,202", color: "#1cc88a" },
    { label: "Pending Orders", value: "15", color: "#f6c23e" },
    { label: "Total Products", value: "48", color: "#36b9cc" },
  ];
    return (
    <div style={styles.container}>
      

      {/* Main Content Area */}
      <main style={styles.main}>
        {/* Header */}
        <header style={styles.header}>
          <h1>Dashboard Overview</h1>
          <div style={styles.userProfile}>
            <span>Welcome,</span>
            <div style={styles.avatar}></div>
          </div>
        </header>

        {/* Stats Grid */}
        <div style={styles.statsGrid}>
          {stats.map((stat, index) => (
            <div key={index} style={{ ...styles.card, borderLeft: `5px solid ${stat.color}` }}>
              <p style={styles.cardLabel}>{stat.label}</p>
              <h2 style={styles.cardValue}>{stat.value}</h2>
            </div>
          ))}
        </div>

        {/* Content Section (Table Placeholder) */}
        <section style={styles.contentSection}>
          <h3>Recent Transactions</h3>
          <div style={styles.tablePlaceholder}>
            <p>Your recent activity and data charts would go here.</p>
          </div>
        </section>
      </main>
    </div>
  );
};

// Styles object for clean organization
const styles = {
  container: {
    display: 'flex',
    minHeight: '100vh',
    backgroundColor: '#f8f9fc',
    fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
  },
  sidebar: {
    width: '240px',
    backgroundColor: '#4e73df',
    color: 'white',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
  },
  logo: {
    fontSize: '1.5rem',
    marginBottom: '30px',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  nav: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  },
  navItem: {
    padding: '10px',
    cursor: 'pointer',
    borderRadius: '5px',
    transition: 'background 0.3s',
    '&:hover': { background: 'rgba(255,255,255,0.1)' },
  },
  main: {
    flex: 1,
    padding: '30px',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px',
  },
  userProfile: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  avatar: {
    width: '35px',
    height: '35px',
    backgroundColor: '#ccc',
    borderRadius: '50%',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px',
    marginBottom: '30px',
  },
  card: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '10px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
  },
  cardLabel: {
    fontSize: '0.8rem',
    textTransform: 'uppercase',
    color: '#858796',
    margin: 0,
  },
  cardValue: {
    fontSize: '1.5rem',
    margin: '5px 0 0 0',
    color: '#5a5c69',
  },
  contentSection: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '10px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    minHeight: '300px',
  },
  tablePlaceholder: {
    border: '2px dashed #e3e6f0',
    borderRadius: '10px',
    height: '200px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#b7b9cc',
  },
};
export default Dashboardcon