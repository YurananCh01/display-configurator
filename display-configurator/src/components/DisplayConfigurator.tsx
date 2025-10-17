import React, { useState, useEffect } from "react";
import '../App.css'
import './DisplayConfigurator.css'
import ModelSelectorProps from "./ModelSelectorProps";
import DisplaySettings from "./DisplaySettings";
import Specifications from "./Specifications";

const DisplayConfigurator: React.FC = () => {

    const [config, setConfig] = useState({ width: 1, height: 1, columns: 1, rows: 1 });
    const [selectedModel, setSelectedModel] = useState<string | null>(null);

    return (
        <div className="config-container">
            <h2> Display Configurator</h2>
            <ModelSelectorProps selectedModel={selectedModel} setSelectedModel={setSelectedModel} />
            <div className="config-content">

                <DisplaySettings config={config} setConfig={setConfig} />

                <Specifications selectedModel={selectedModel} config={config} />
            </div>
        </div>
    );
};

export default DisplayConfigurator;