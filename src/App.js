import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

export default function App() {
  const [data, setData] = useState([]);
  const [visibleData, setVisibleData] = useState([]);

  // API'den veri çek
  useEffect(() => {
    axios
      .get("http://localhost:5000/toplamyagis?tarih=2025-08-16")
      .then((res) => setData(res.data))
      .catch((err) => console.error(err));
  }, []);

  // Veriyi kaydırma efekti
  useEffect(() => {
    if (data && Object.keys(data).length > 0) {
      const entries = Object.entries(data);
      let index = 0;

      const interval = setInterval(() => {
        setVisibleData((prev) => {
          const next = [...prev, entries[index]];
          if (next.length > 20) next.shift(); // max 20 satır
          return next;
        });

        index = (index + 1) % entries.length;
      }, 800);

      return () => clearInterval(interval);
    }
  }, [data]);

  return (
    <div className="appContainer">
      {/* Üst bar: logo ve sağ üst yazı */}
      <div className="topBar">
        <img src="/maloch.jpg" alt="Logo" className="logo" />
        <div className="topRightText">
           <h1 className="topTitle">MOLOCH</h1>
           <h2 className="topTitle">Drought</h2>
             <p className="topDescription">
    This desert lizard, scientifically known as Moloch horridus, lives in arid regions of Australia, where annual rainfall is less than 250 mm. Capillary channels in its skin form a capillarity system that directs raindrops and dewdrops that contact its surface to its mouth. It also meets a significant portion of its water needs through metabolic water production. The Moloch is a prominent example of biological adaptation to extreme environmental conditions.
  </p>
        </div>
      </div>

      {/* Alt kayan veri */}
      <div className="matrixText">
        {visibleData.map(([key, value], idx) => (
          <p key={idx}>
            {key}: {JSON.stringify(value)}
          </p>
        ))}
      </div>
    </div>
  );
}
