import React from "react";
import type { Result } from "../types";

const ResultDisplay: React.FC<{ result: Result }> = ({ result }) => (
  <div className="text-5xl md:text-7xl lg:text-8xl font-extrabold italic leading-tight">
    <h1>
      <span className="text-purple-600">{result.years}</span> anos
    </h1>
    <h1>
      <span className="text-purple-600">{result.months}</span> meses
    </h1>
    <h1>
      <span className="text-purple-600">{result.days}</span> dias
    </h1>
  </div>
);

export default ResultDisplay;
