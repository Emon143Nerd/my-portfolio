"use client";

import { useState } from "react";

const cars = [
  { name: "Hatchback", l: 3.9, w: 1.7 },
  { name: "Sedan", l: 4.6, w: 1.8 },
  { name: "Large SUV", l: 4.95, w: 1.98 },
];

export default function FitCheck() {
  const [c, setC] = useState(1);
  const [gw, setGw] = useState(2.8);
  const [gl, setGl] = useState(5.2);
  const car = cars[c];
  const side = (gw - car.w) / 2, end = gl - car.l;
  const fits = side >= 0.1 && end >= 0.15;
  const cm = Math.round(side * 100);
  const verdict = !fits ? "It won't fit" : side < 0.5 ? "It fits, but the doors won't open properly" : "It fits, with room to get out";
  const detail = !fits
    ? side < 0.1 ? "The garage is too narrow for this car." : "The garage is too short for this car."
    : `${cm} cm on each side and ${Math.round(end * 100)} cm along the length.`;
  const S = 46, W = gw * S, L = gl * S, cw = car.w * S, cl = car.l * S;
  return (
    <div className="fit">
      <svg viewBox="-160 -100 320 200" role="img" aria-label={`${car.name} in a ${gw.toFixed(1)} by ${gl.toFixed(1)} metre garage. ${verdict}.`}>
        <path className="fit-wall" d={`M${L / 2} ${-W / 2}H${-L / 2}V${W / 2}H${L / 2}`} />
        <g className={fits ? "fit-car" : "fit-car no"}>
          <rect x={-cl / 2} y={-cw / 2} width={cl} height={cw} rx={cw * 0.24} />
          <path d={`M${cl * 0.16} ${-cw * 0.36}Q${cl * 0.24} 0 ${cl * 0.16} ${cw * 0.36}L${cl * 0.03} ${cw * 0.29}V${-cw * 0.29}Z`} />
          <path d={`M${-cl * 0.32} ${-cw * 0.33}Q${-cl * 0.37} 0 ${-cl * 0.32} ${cw * 0.33}L${-cl * 0.24} ${cw * 0.27}V${-cw * 0.27}Z`} />
        </g>
      </svg>
      <div className="fit-form">
        <div className="picker small" role="group" aria-label="Car">
          {cars.map((x, i) => <button key={x.name} aria-pressed={i === c} onClick={() => setC(i)}>{x.name}</button>)}
        </div>
        <label>Garage width <output>{gw.toFixed(1)} m</output>
          <input type="range" min={1.8} max={3.8} step={0.1} value={gw} onChange={(e) => setGw(+e.target.value)} />
        </label>
        <label>Garage length <output>{gl.toFixed(1)} m</output>
          <input type="range" min={3.8} max={6.4} step={0.1} value={gl} onChange={(e) => setGl(+e.target.value)} />
        </label>
        <p aria-live="polite"><strong>{verdict}.</strong> {detail}</p>
      </div>
    </div>
  );
}
