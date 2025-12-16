import React from "react";

const Apps = () => {
  const apps = [
    {
      name: "Kite",
      description: "Trading platform",
      icon: "📈",
      link: "https://kite.zerodha.com",
    },
    {
      name: "Console",
      description: "Backoffice",
      icon: "⚙️",
      link: "https://console.zerodha.com",
    },
    {
      name: "Coin",
      description: "Mutual funds",
      icon: "💰",
      link: "https://coin.zerodha.com",
    },
    {
      name: "Varsity",
      description: "Learning platform",
      icon: "📚",
      link: "https://zerodha.com/varsity",
    },
    {
      name: "Smallcase",
      description: "Thematic investing",
      icon: "📊",
      link: "https://www.smallcase.com",
    },
    {
      name: "Sensibull",
      description: "Options trading",
      icon: "📉",
      link: "https://www.sensibull.com",
    },
  ];

  return (
    <>
      <h3 className="title">Apps</h3>
      <div className="apps-grid">
        {apps.map((app, index) => (
          <div key={index} className="app-card">
            <div className="app-icon">{app.icon}</div>
            <h4>{app.name}</h4>
            <p>{app.description}</p>
            <a href={app.link} target="_blank" rel="noopener noreferrer" className="app-link">
              Open
            </a>
          </div>
        ))}
      </div>
    </>
  );
};

export default Apps;
