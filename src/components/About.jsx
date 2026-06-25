import React from "react";
import { useNavigate } from "react-router-dom";
import styles from'../styles/About.module.css'

const About = () => {
  const navigate = useNavigate();

  const stats = [
    { label: 'Products Sold', value: '50K+' },
    { label: 'Refurbished Grade', value: 'A++' },
    { label: 'E-Waste Saved', value: '12 Tons' },
    { label: 'Happy Customers', value: '99%' },
  ];

  return (
    <div className={styles.container}>
      
      {/* ================= HERO SECTION ================= */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.textSection}>
            <span className={styles.badge}>Premium Marketplace</span>
            <h1 className={styles.title}>Quality Tech.<br />Redefined for Value.</h1>
            <p className={styles.description}>
              Bridging the gap between premium performance diagnostics and everyday consumer affordability. Get top-tier hardware without the retail markup.
            </p>
          </div>
          <div className={styles.imageContainer}>
            <img 
              src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop" 
              alt="Premium Tech" 
              className={styles.heroImg} 
            />
          </div>
        </div>
      </section>

      {/* ================= MISSION & STATS SECTION ================= */}
      <section className={styles.missionSection}>
        <div className={styles.missionContent}>
          <div className={styles.missionLeft}>
            <div className={styles.missionHeader}>
              <img src="https://cdn-icons-png.flaticon.com/512/2942/2942544.png" alt="Eco Tech" className={styles.icon} />
              <div className={styles.accentLine} />
            </div>
            <h2 className={styles.sectionTitle}>Our Visionary Mission</h2>
            <p className={styles.bodyText}>
              At <strong>ReTech</strong>, we believe pristine enterprise and consumer technology shouldn’t require restrictive retail pricing structures or compromise our global environmental ecosystem.
            </p>
            <p className={styles.bodyText}>
              Whether you are shopping for standard out-of-the-box performance solutions or a certified pristine refurbished device, we offer a verified marketplace layout centered directly on diagnostic strictness and circular commerce.
            </p>
          </div>

          <div className={styles.missionRight}>
            <img 
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600&auto=format&fit=crop" 
              alt="Tech testing center" 
              className={styles.missionImg} 
            />
            <div className={styles.statsGrid}>
              {stats.map((stat, index) => (
                <div key={index} className={styles.statCard}>
                  <div className={styles.statValue}>{stat.value}</div>
                  <div className={styles.statLabel}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= DATA COMPARISON MATRIX ================= */}
      <section className={styles.matrixSection}>
        <div className={styles.matrixContainer}>
          <div className={styles.matrixHeader}>
            <img src="https://cdn-icons-png.flaticon.com/512/992/992701.png" alt="Metrics" className={styles.matrixIcon} />
            <h2 className={styles.sectionTitleCentered}>New vs. Certified Refurbished</h2>
            <p className={styles.matrixSub}>Uncompromising diagnostic standards. See exactly how our hardware inventory structures align.</p>
          </div>

          <div className={styles.tableWrapper}>
            <table className={styles.comparisonTable}>
              <thead>
                <tr>
                  <th>Core Metric</th>
                  <th>Brand New Retail</th>
                  <th className={styles.highlightHeader}>Certified Refurbished (ReTech)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={styles.rowTitle}>Hardware Condition</td>
                  <td>Factory Sealed Box Units</td>
                  <td className={styles.highlightCell}>Flawless Cosmetic / Pristine Grade A++</td>
                </tr>
                <tr>
                  <td className={styles.rowTitle}>Diagnostic Testing</td>
                  <td>Standard Factory Batch QA</td>
                  <td className={styles.highlightCell}>Rigorous 90-Point Systematic Validation</td>
                </tr>
                <tr>
                  <td className={styles.rowTitle}>Warranty Coverage</td>
                  <td>Standard Factory 1-Year Base</td>
                  <td className={styles.highlightCell}>Comprehensive 12-Month Guarantee</td>
                </tr>
                <tr>
                  <td className={styles.rowTitle}>Cost Advantages</td>
                  <td>Full Premium MSRP Rates</td>
                  <td className={`${styles.highlightCell} ${styles.priceText}`}>Up to 40% True Direct Savings</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ================= EXECUTIVE QUOTE SECTION ================= */}
      <section className={styles.quoteSection}>
        <div className={styles.quoteContainer}>
          <span className={styles.quoteMark}>“</span>
          <blockquote className={styles.blockquote}>
            "Our architectural goal is to eliminate hyper-inflated tech margins globally, rendering premium consumer workspace configurations accessible while maintaining true circular carbon sustainability."
          </blockquote>
          <div className={styles.authorMeta}>
            <img src="" alt="althaf" className={styles.authorAvatar} />
            <div>
              <cite className={styles.authorName}>althaf</cite>
              <span className={styles.authorTitle}>Founder & CEO, ReTech Corporate</span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CALL TO ACTION SECTION ================= */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaContainer}>
          <h2 className={styles.ctaTitle}>Upgrade Your Workspace Setup.</h2>
          <p className={styles.ctaSub}>Discover top tier configurations optimized perfectly to scale around your programmatic goals.</p>
          
          <img 
            src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=600&auto=format&fit=crop" 
            alt="Refurbished hardware ecosystem" 
            className={styles.ctaImg} 
          />
          
          <div className={styles.buttonGroup}>
            <button onClick={() => navigate('/shop-new')} className={styles.primaryBtn}>
              Shop Brand New
            </button>
            <button onClick={() => navigate('/shop-refurbished')} className={styles.secondaryBtn}>
              Browse Refurbished Inventory
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;