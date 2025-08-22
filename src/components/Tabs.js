import React from "react";

export default function Tabs({ activeTab, setActiveTab }) {
  const tabs = ["published", "draft", "trashed"];

  return (
    <div className="tabs">
      {tabs.map((tab) => (
        <button
          key={tab}
          className={activeTab === tab ? "active" : ""}
          onClick={() => setActiveTab(tab)}
        >
          {tab.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
