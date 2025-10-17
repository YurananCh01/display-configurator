import React from "react";
import '../App.css'

interface SpecificationsProps {
    selectedModel: string | null;
    config: { width: number; height: number; columns: number; rows: number };
}

const Specifications: React.FC<SpecificationsProps> = ({ selectedModel, config }) => {
    return (
        <div className="specifications">
            {selectedModel ? (
                <div>
                    <p><strong>โมเดล:</strong> {selectedModel}</p>
                    <p><strong>ขนาด:</strong> {config.width}m x {config.height}m</p>
                    <p><strong>จำนวนจอ:</strong> {config.columns} x {config.rows}</p>
                </div>
            ) : (
                <p>Please select a product model for
                    configuration...</p>
            )}
        </div>
    );
};

export default Specifications;
