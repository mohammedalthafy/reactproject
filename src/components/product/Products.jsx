import { useEffect, useState } from "react";
import Productcard from "./Productcard";
import axios from "axios";
import Sidebar from "../Sidebar";

const Products = () => {
  const [allData, setAllData] = useState([]); // Stores all 20 items
  const [displayData, setDisplayData] = useState([]); // Stores what is visible
  const [selectedTab, setSelectedTab] = useState("all");

  useEffect(() => {
    // 🔒 Explicitly passing configuration block to align with cookie security rules
    axios.get("http://localhost:3002/registration", { withCredentials: true })
      .then((res) => {
        setAllData(res.data);
        setDisplayData(res.data);
      })
      .catch((err) => {
        console.error("❌ Failed to fetch products:", err);
      });
  }, []);

  const handleFilter = (category) => {
    setSelectedTab(category);
    if (category === "all") {
      setDisplayData(allData);
    } else {
      const filtered = allData.filter(item => item.category === category);
      setDisplayData(filtered);
    }
  };

  return (
    <div style={{ padding: '20px', marginLeft: "230px" }}>
      {/* 1. The Category Buttons */}
      <div style={{ display: 'flex', gap: '40px', marginBottom: '20px' }}>
        <button style={{ borderRadius: "50px" }} onClick={() => handleFilter("all")}>
          All<img style={{ width: '50px', height: '50px', borderRadius: "100px" }} src="https://cdn-icons-png.flaticon.com/512/5110/5110785.png" alt="all"/>
        </button>
        <button style={{ borderRadius: "50px" }} onClick={() => handleFilter("mobile")}>
          <img src="https://cdn-icons-png.flaticon.com/512/644/644458.png" style={{ width: '50px', height: '50px', borderRadius: "100px" }} alt="mobiles"/>Mobiles
        </button>
        <button style={{ borderRadius: "50px" }} onClick={() => handleFilter("shoes")}>
          Shoes<img src="https://cdn-icons-png.flaticon.com/512/2741/2741231.png" style={{ width: '50px', height: '50px', borderRadius: "100px" }} alt="shoes"/>
        </button>
      </div>

      {/* 2. The Single Mapping Logic */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px' }}>
        {displayData.map((item) => (
          <Productcard key={item._id} id={item._id} img={item.img} name={item.name} price={item.price} />
        ))}
      </div>
      
      <Sidebar 
        allData={allData} 
        setDisplayData={setDisplayData} 
      />    
    </div>
  );
};

export default Products;