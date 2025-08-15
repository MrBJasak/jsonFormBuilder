import { useState } from 'react';
import './App.css';
import { ConfigTab } from './components/ConfigTab/ConfigTab';
import { ResultTab } from './components/ResultTab/ResultTab';
import { Tab, Tabs } from './components/Tabs/Tabs';
import type { FormConfig } from './types/form.types';

function App() {
  const [formConfig, setFormConfig] = useState<FormConfig | null>(null);

  const handleConfigChange = (config: FormConfig | null) => {
    setFormConfig(config);
  };

  return (
    <div className="app">
      <main className="app-main">
        <Tabs>
          <Tab label="Config">
            <ConfigTab onConfigChange={handleConfigChange} />
          </Tab>
          <Tab label="Result">
            <ResultTab config={formConfig} />
          </Tab>
        </Tabs>
      </main>
    </div>
  );
}

export default App;
