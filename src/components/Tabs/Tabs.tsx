import React from 'react';
import './Tabs.css';

interface TabsProps {
  children: React.ReactNode;
}

interface TabProps {
  label: string;
  children: React.ReactNode;
  isActive?: boolean;
  onClick?: () => void;
}

export const Tab = ({ children }:TabProps) => {
  return <div className="tab-content">{children}</div>;
};

export const Tabs = ({ children }:TabsProps) => {
  const [activeTab, setActiveTab] = React.useState(0);

  const tabs = React.Children.toArray(children) as React.ReactElement<TabProps>[];

  return (
    <div className="tabs-container">
      <div className="tab-headers">
        {tabs.map((tab, index) => (
          <button
            key={index}
            className={`tab-header ${index === activeTab ? 'active' : ''}`}
            onClick={() => setActiveTab(index)}
          >
            {tab.props.label}
          </button>
        ))}
      </div>
      <div className="tab-content-container">
        {tabs[activeTab]}
      </div>
    </div>
  );
};
