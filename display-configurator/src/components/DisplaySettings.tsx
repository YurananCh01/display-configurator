import React,{useState} from "react";
import '../App.css'
import ModelSelectorProps from "./ModelSelectorProps";
import './DisplaySettings.css'

interface DisplaySettingsProps {
    config: { width: number; height: number; columns: number; rows: number };
    setConfig: (config: any) => void;
}

const DisplaySettings: React.FC<DisplaySettingsProps> = ({ config, setConfig }) => {
    
    const handleChange = (type: "width" | "height" | "columns" | "rows", value: number) => {
        setConfig({
            ...config,
            [type]: Math.max(1, value), // ไม่ให้ค่าต่ำกว่า 1
        });
    };

    return (
        <div className="display-settings">
            <h3>ตั้งค่าหน้าจอ</h3>

            <div className="setting-item">
                <label>Width:</label>
                <div className="number-input">
                    <button onClick={() => handleChange("width", config.width - 1)}>-</button>
                    <span>{config.width}</span>
                    <button onClick={() => handleChange("width", config.width + 1)}>+</button>
                </div>
            </div>

            <div className="setting-item">
                <label>Height:</label>
                <div className="number-input">
                    <button onClick={() => handleChange("height", config.height - 1)}>-</button>
                    <span>{config.height}</span>
                    <button onClick={() => handleChange("height", config.height + 1)}>+</button>
                </div>
            </div>

            <div className="setting-item">  
                <label>Columns:</label>
                <div className="number-input">
                    <button onClick={() => handleChange("columns", config.columns - 1)}>-</button>
                    <span>{config.columns}</span>
                    <button onClick={() => handleChange("columns", config.columns + 1)}>+</button>
                </div>
            </div>

            <div className="setting-item">
                <label>Rows:</label>
                <div className="number-input">
                    <button onClick={() => handleChange("rows", config.rows - 1)}>-</button>
                    <span>{config.rows}</span>
                    <button onClick={() => handleChange("rows", config.rows + 1)}>+</button>
                </div>
            </div>
        </div>
    );
};

export default DisplaySettings;
