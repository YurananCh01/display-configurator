import React, { useState } from "react";
import "./DisplayConfigurator.css";

interface ModelSelectorProps {
    selectedModel: string | null;
    setSelectedModel: (model: string) => void;
}

const ModelSelector: React.FC<ModelSelectorProps> = ({ selectedModel, setSelectedModel }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);


    const models = [
        { id: 1, name: "MM015F", pitch: "1.56 mm", brightness: "600 nit", dimensions: "600 x 337.5 x 49.5 mm", refreshRate: "3,840 Hz" },
        { id: 2, name: "MMF 136” 2K", pitch: "1.56 mm", brightness: "500 nit", dimensions: "3,008.7 x 1,695.8 x 62.3 mm", refreshRate: "3,840 Hz" },
        { id: 3, name: "IW008C", pitch: "0.84 mm", brightness: "1,800 nit / 600 nit", dimensions: "806.4 x 453.6 x 75 mm", refreshRate: "3,840 Hz" },
        { id: 4, name: "IW012C", pitch: "1.26 mm", brightness: "1,800 nit / 1,000 nit", dimensions: "806.4 x 453.6 x 75 mm", refreshRate: "3,840 Hz" },
        { id: 5, name: "IW016C", pitch: "1.68 mm", brightness: "1,600 nit / 1,200 nit", dimensions: "806.4 x 453.6 x 75 mm", refreshRate: "3,840 Hz" },
    ];

    return (
        <div>

            <button className="select-model-button" onClick={() => setIsModalOpen(true)}>
                Select your model
            </button>

            {isModalOpen && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h2>Select a model for configuration</h2>

                        <table>
                            <thead>
                                <tr>
                                    <th>Model Name</th>
                                    <th>Pitch</th>
                                    <th>Brightness</th>
                                    <th>Dimensions</th>
                                    <th>Refresh Rate</th>
                                </tr> 
                            </thead>
                            <tbody>
                                {models.map((model) => (
                                    <tr key={model.id} 
                                        onClick={() => {
                                            setSelectedModel(model.name);
                                            setIsModalOpen(false); // ปิด Popup หลังเลือก
                                        }}
                                        className={selectedModel === model.name ? "selected-row" : ""}
                                    >
                                        <td>{model.name}</td>
                                        <td>{model.pitch}</td>
                                        <td>{model.brightness}</td>
                                        <td>{model.dimensions}</td>
                                        <td>{model.refreshRate}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        <button className="close-button" onClick={() => setIsModalOpen(false)}>Close</button>
                    </div>
                </div>
            )}

     
            {selectedModel && (
                <div className="selected-model">
                    <h3>Selected Model: {selectedModel}</h3>
                </div>
            )}
        </div>
    );
};

export default ModelSelector;
