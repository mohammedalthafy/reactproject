import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  // Existing Data Arrays
  const categories = [
    { name: "Grocery", icon: "🛒" },
    { name: "Mobiles", icon: "📱" },
    { name: "Fashion", icon: "👕" },
    { name: "Electronics", icon: "💻" },
    { name: "Home & Furniture", icon: "🛋️" },
    { name: "Appliances", icon: "📺" },
    { name: "Travel", icon: "✈️" },
    { name: "Beauty & Toys", icon: "🧸" }
  ];
  
  const navi = useNavigate();
  
  const bannerItems = [
    {
      id: 1,
      title: "iPhone 15 Pro",
      subtitle: "Titanium. So strong. So light. So Pro.",
      image: "https://phone-hub.in/cdn/shop/files/natuuu.png?v=1776263005"
    },
    {
      id: 2,
      title: "MacBook Air M3",
      subtitle: "Lean. Mean. M3 Machine.",
      image: "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/macbook-air-size-select-202601-13inch?wid=5120&hei=3280&fmt=webp&qlt=90&.v=YTFkSnBPS2tMZFdhaFNRRkx6VnJZZ0dOZysray9HQ25xUFBjc1l1SVBQRG5EMTJnc255akxtMmp5bU5mazhOU2llL1JtdmgzcGVIUDRDUVJnTDZxRi9IeW9zeVB5R1dmem9sYTN4ckVUbEpyanpSTU15V20vUHNpYk1hZWg4QjU&traceId=1"
    }
  ];

  const dealItems = [
    { id: "p1", name: "Wireless Headphones", price: 49, discount: "Min 40% Off", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&auto=format&fit=crop&q=60" },
    { id: "p2", name: "Smart Watch Series 9", price: 199, discount: "From $149", img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&auto=format&fit=crop&q=60" },
    { id: "p3", name: "Premium Running Shoes", price: 79, discount: "Up to 50% Off", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&auto=format&fit=crop&q=60" },
    { id: "p4", name: "4K Action Camera", price: 129, discount: "Special Offer", img: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=200&auto=format&fit=crop&q=60" },
    { id: "p5", name: "Ergonomic Gaming Mouse", price: 35, discount: "Flat 20% Off", img: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=200&auto=format&fit=crop&q=60" }
  ];

  const promoBanners = [
    {
      title: "Electronics Bonanza",
      tagline: "Laptops, Tablets & More",
      offer: "Up to 80% Off",
      bg: "linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)",
      color: "#0d47a1"
    },
    {
      title: "Fashion Clearance",
      tagline: "Top Brands Wardrobe Refresh",
      offer: "Flat 70% Off",
      bg: "linear-gradient(135deg, #fbe9e7 0%, #ffccbc 100%)",
      color: "#d84315"
    }
  ];

  const featuredBrands = [
    { name: "Nike", deal: "Min 30% Off", logo: "👟" },
    { name: "Samsung", deal: "No Cost EMI", logo: "📺" },
    { name: "Sony", deal: "Extra $50 Off", logo: "🎧" },
    { name: "Apple", deal: "Trade-in Deals", logo: "🍏" }
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev === bannerItems.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [bannerItems.length]);

  const styles = {
    homeContainer: {
      width: '100%',
      backgroundColor: '#f1f3f6', 
      minHeight: '100vh',
      paddingBottom: '40px',
      fontFamily: 'Segoe UI, Roboto, Helvetica, Arial, sans-serif'
    },
    categoryBar: {
      display: 'flex',
      justifyContent: 'center',
      gap: '40px',
      backgroundColor: '#ffffff',
      padding: '15px 10px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
      marginBottom: '15px',
      overflowX: 'auto'
    },
    categoryItem: { display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer', minWidth: '70px' },
    categoryIcon: { fontSize: '1.8rem', marginBottom: '5px' },
    categoryText: { fontSize: '0.85rem', fontWeight: '600', color: '#2d3748' },
    banner: {
      position: 'relative',
      width: '96%',
      margin: '0 auto 25px auto',
      height: '320px',
      backgroundColor: '#ffffff',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      boxShadow: '0 1px 5px rgba(0,0,0,0.1)',
      borderRadius: '4px'
    },
    imageContainer: { width: '50%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginLeft: 'auto' },
    image: { maxHeight: '90%', maxWidth: '90%', objectFit: 'contain' },
    textOverlay: { position: 'absolute', left: '6%', textAlign: 'left', zIndex: 2 },
    arrow: {
      position: 'absolute', top: '50%', transform: 'translateY(-50%)', backgroundColor: 'rgba(255,255,255,0.9)',
      border: '1px solid #e0e0e0', boxShadow: '0 2px 5px rgba(0,0,0,0.15)', fontSize: '1.5rem', cursor: 'pointer',
      height: '70px', width: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 3
    },
    dealsSection: { width: '96%', margin: '0 auto 25px auto', backgroundColor: '#ffffff', padding: '20px', boxShadow: '0 1px 5px rgba(0,0,0,0.1)', borderRadius: '4px' },
    dealsHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f0f0f0', paddingBottom: '15px', marginBottom: '15px' },
    viewAllBtn: { backgroundColor: '#007bff', color: '#fff', border: 'none', padding: '10px 20px', fontWeight: '600', fontSize: '0.9rem', borderRadius: '4px', cursor: 'pointer', boxShadow: '0 2px 8px rgba(0, 123, 255, 0.2)' },
    dealsGrid: { display: 'flex', gap: '20px', overflowX: 'auto', paddingBottom: '10px' },
    dealCard: { minWidth: '180px', border: '1px solid #e2e8f0', padding: '12px', textAlign: 'center', borderRadius: '6px', backgroundColor: '#ffffff' },
    dealImgContainer: { width: '100%', height: '130px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '10px' },
    dealImg: { maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' },
    dealTitle: { fontSize: '0.9rem', fontWeight: '600', color: '#0f172a', margin: '5px 0' },
    dealDiscount: { fontSize: '0.85rem', color: '#388e3c', fontWeight: '600', margin: '2px 0' },

    promoRow: {
      width: '96%',
      margin: '0 auto 25px auto',
      display: 'flex',
      gap: '20px',
      flexWrap: 'wrap'
    },
    promoCard: {
      flex: '1 1 calc(50% - 10px)',
      minWidth: '300px',
      padding: '25px',
      borderRadius: '6px',
      boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      cursor: 'pointer',
      transition: 'transform 0.2s'
    },
    brandsSection: {
      width: '96%',
      margin: '0 auto 25px auto',
      backgroundColor: '#ffffff',
      padding: '20px',
      borderRadius: '4px',
      boxShadow: '0 1px 5px rgba(0,0,0,0.1)'
    },
    brandsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '15px',
      marginTop: '15px'
    },
    brandCard: {
      backgroundColor: '#f8fafc', // Updated from muddy gray to crisp premium off-white
      border: '1px solid #e2e8f0',
      padding: '20px',
      borderRadius: '8px',
      textAlign: 'center',
      cursor: 'pointer',
      transition: 'all 0.2s ease'
    },
    infoSection: {
      width: '96%',
      margin: '40px auto 10px auto',
      backgroundColor: '#ffffff',
      padding: '30px',
      borderRadius: '4px',
      boxShadow: '0 1px 5px rgba(0,0,0,0.1)',
      borderTop: '4px solid #007bff'
    },
    infoGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '25px',
      marginTop: '20px'
    },
    infoFeature: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '15px'
    },
    infoFeatureIcon: {
      fontSize: '2rem',
      backgroundColor: '#f1f3f6',
      padding: '10px',
      borderRadius: '50%',
      lineHeight: '1'
    }
  };

  return (
    <div style={styles.homeContainer}>
      
      {/* CATEGORIES BAR */}
      <div style={styles.categoryBar}>
        {categories.map((cat, i) => (
          <div key={i} style={styles.categoryItem}>
            <span style={styles.categoryIcon}>{cat.icon}</span>
            <span style={styles.categoryText}>{cat.name}</span>
          </div>
        ))}
      </div>

      {/* PROMOTIONAL CAROUSEL */}
      <div style={styles.banner}>
        <button style={{ ...styles.arrow, left: 0, borderRadius: '0 4px 4px 0' }} onClick={() => setIndex(index === 0 ? bannerItems.length - 1 : index - 1)}>❮</button>
        <button style={{ ...styles.arrow, right: 0, borderRadius: '4px 0 0 4px' }} onClick={() => setIndex(index === bannerItems.length - 1 ? 0 : index + 1)}>❯</button>
        <div style={styles.textOverlay}>
          {/* 💎 FIX: High contrast text colors for readability */}
          <h1 style={{ fontSize: '2.5rem', margin: '0 0 10px 0', fontWeight: '700', color: '#0f172a' }}>{bannerItems[index].title}</h1>
          <p style={{ fontSize: '1.1rem', color: '#475569', marginBottom: '20px', fontWeight: '500' }}>{bannerItems[index].subtitle}</p>
          <button onClick={() => {
            navi('/Product')
          }} style={{ padding: '12px 28px', backgroundColor: '#fb641b', color: '#fff', border: 'none', fontWeight: '600', borderRadius: '6px', cursor: 'pointer', boxShadow: '0 4px 12px rgba(251, 100, 27, 0.25)' }}>
            SHOP NOW
          </button>
        </div>
        <div style={styles.imageContainer}>
          <img src={bannerItems[index].image} alt="Promotion Asset" style={styles.image} />
        </div>
      </div>

      {/* DEALS OF THE DAY */}
      <div style={styles.dealsSection}>
        <div style={styles.dealsHeader}>
          <div>
            {/* 💎 FIX: Sharp high-contrast header metrics */}
            <h2 style={{ fontSize: '1.4rem', margin: 0, fontWeight: '700', color: '#0f172a' }}>Deals of the Day</h2>
            <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: '500' }}>Top discounts updated hourly</span>
          </div>
          <button style={styles.viewAllBtn}>VIEW ALL</button>
        </div>
        <div style={styles.dealsGrid}>
          {dealItems.map((item) => (
            <div key={item.id} style={styles.dealCard}>
              <div style={styles.dealImgContainer}>
                <img src={item.img} alt={item.name} style={styles.dealImg} />
              </div>
              <p style={styles.dealTitle}>{item.name}</p>
              <p style={styles.dealDiscount}>{item.discount}</p>
            </div>
          ))}
        </div>
      </div>

      {/* TWO COLUMN LARGE PROMO BANNERS */}
      <div style={styles.promoRow}>
        {promoBanners.map((banner, idx) => (
          <div key={idx} style={{ ...styles.promoCard, background: banner.bg }}>
            <h4 style={{ margin: '0 0 5px 0', color: '#475569', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.8rem', fontWeight: 'bold' }}>{banner.tagline}</h4>
            <h2 style={{ margin: '0 0 10px 0', color: banner.color, fontSize: '1.8rem', fontWeight: '700' }}>{banner.title}</h2>
            <h3 style={{ margin: 0, color: '#0f172a', fontSize: '1.2rem', fontWeight: '600' }}>{banner.offer}</h3>
          </div>
        ))}
      </div>

      {/* BRAND SPOTLIGHT GRID */}
      <div style={styles.brandsSection}>
        {/* 💎 FIX: High contrast text colors for headings */}
        <h2 style={{ fontSize: '1.4rem', margin: 0, fontWeight: '700', color: '#0f172a' }}>Top Brands In Focus</h2>
        <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: '500' }}>Unmissable brand warranties & exchange values</span>
        
        <div style={styles.brandsGrid}>
          {featuredBrands.map((brand, idx) => (
            <div key={idx} style={styles.brandCard}>
              <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>{brand.logo}</div>
              <h3 style={{ fontSize: '1.1rem', margin: '0 0 5px 0', fontWeight: '700', color: '#0f172a' }}>{brand.name}</h3>
              <p style={{ fontSize: '0.9rem', color: '#16a34a', fontWeight: '600', margin: 0 }}>{brand.deal}</p>
            </div>
          ))}
        </div>
      </div>

      {/* SITE INFO SECTION */}
      <div style={styles.infoSection}>
        <h2 style={{ fontSize: '1.6rem', color: '#0f172a', margin: '0 0 10px 0', fontWeight: '700' }}>MegaMart — Your All-In-One Shopping Destination</h2>
        <p style={{ fontSize: '0.95rem', color: '#475569', lineHeight: '1.6', margin: '0 0 20px 0' }}>
          Welcome to MegaMart, the ultimate online marketplace designed to cater to your every daily and luxury lifestyle need. From restocking fresh daily groceries to upgrading your personal tech ecosystem, refreshing your wardrobe with modern apparel, or retrofitting your living room with trendy furniture—we bring millions of curated essentials directly to your screen. Enjoy competitive marketplace pricing, exclusive partner brand rollouts, and streamlined shipping infrastructure today.
        </p>
        
        <div style={styles.infoGrid}>
          <div style={styles.infoFeature}>
            <div style={styles.infoFeatureIcon}>🚚</div>
            <div>
              <h4 style={{ margin: '0 0 5px 0', fontWeight: '700', color: '#0f172a' }}>Super Fast Shipping</h4>
              <p style={{ margin: 0, fontSize: '0.85rem', color: '#475569' }}>Get lightning-fast deliveries straight to your doorstep across major cities.</p>
            </div>
          </div>
          <div style={styles.infoFeature}>
            <div style={styles.infoFeatureIcon}>🛡️</div>
            <div>
              <h4 style={{ margin: '0 0 5px 0', fontWeight: '700', color: '#0f172a' }}>100% Secure Payments</h4>
              <p style={{ margin: 0, fontSize: '0.85rem', color: '#475569' }}>Shop confidently utilizing completely encrypted credit cards, net banking, or COD options.</p>
            </div>
          </div>
          <div style={styles.infoFeature}>
            <div style={styles.infoFeatureIcon}>🔄</div>
            <div>
              <h4 style={{ margin: '0 0 5px 0', fontWeight: '700', color: '#0f172a' }}>Easy Replacements</h4>
              <p style={{ margin: 0, fontSize: '0.85rem', color: '#475569' }}>Not satisfied with your item? Return or request exchanges seamlessly within a 7-day window.</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Home;