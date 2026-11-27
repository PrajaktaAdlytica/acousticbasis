import { useLayoutEffect, useRef, useState } from 'react';
import {
  CartesianGrid, Line, LineChart, ReferenceLine, Tooltip, XAxis, YAxis,
} from 'recharts';
import caseRecord from './case.json';

const plot = caseRecord.comparison.bandsHz.map((band, index) => ({
  band: String(band),
  a: caseRecord.comparison.alternatives[0].predictedSeconds[index],
  b: caseRecord.comparison.alternatives[1].predictedSeconds[index],
  field: band === caseRecord.fieldReading.bandHz ? caseRecord.fieldReading.measuredSeconds : null,
}));

function FieldDot({ cx, cy, payload }) {
  if (payload?.field == null || cx == null || cy == null) return null;
  return <circle cx={cx} cy={cy} r={5.5} fill="#a35348" stroke="#fff" strokeWidth="1.5" />;
}

export default function Chart({ compact = false }) {
  const plotElement = useRef(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useLayoutEffect(() => {
    const element = plotElement.current;
    function update(width, height) {
      const next = { width: Math.floor(width), height: Math.floor(height) };
      setSize((current) => current.width === next.width && current.height === next.height ? current : next);
    }
    const observer = new ResizeObserver(([entry]) => update(entry.contentRect.width, entry.contentRect.height));
    observer.observe(element);
    update(element.clientWidth, element.clientHeight);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={'chart-figure' + (compact ? ' chart-compact' : '')}>
      <div ref={plotElement} className="chart-plot" role="img" aria-label="Reverberation time by octave band. At 500 hertz, the selected Option B estimate is 0.36 seconds and the field point is 0.43 seconds. Full values follow.">
        {size.width > 0 && size.height > 0 &&
          <LineChart width={size.width} height={size.height} data={plot} margin={{ top: 14, right: 10, left: 0, bottom: 5 }} accessibilityLayer={false}>
            <CartesianGrid vertical={false} stroke="#e4e6dd" />
            <XAxis dataKey="band" tick={{ fill: '#43513b', fontSize: 11 }} tickLine={false} axisLine={false} tickFormatter={(value) => Number(value) >= 1000 ? `${Number(value) / 1000}k` : value} />
            <YAxis unit=" s" width={40} domain={[0.2, 0.7]} ticks={[0.2, 0.3, 0.4, 0.5, 0.6, 0.7]} tick={{ fill: '#43513b', fontSize: 11 }} tickLine={false} axisLine={false} />
            <ReferenceLine x="500" stroke="#a35348" strokeDasharray="3 5" strokeOpacity={0.63} />
            <Tooltip labelFormatter={(value) => `${value} Hz`} formatter={(value) => `${Number(value).toFixed(2)} s`} contentStyle={{ borderColor: '#d9ded2', borderRadius: '8px', fontSize: '13px' }} />
            <Line dataKey="a" name="Option A" type="linear" stroke="#5f7a53" strokeWidth={2} strokeDasharray="6 4" dot={{ r: 2, fill: '#fff' }} isAnimationActive={false} />
            <Line dataKey="b" name="Option B" type="linear" stroke="#273b32" strokeWidth={2.3} dot={{ r: 2, fill: '#273b32' }} isAnimationActive={false} />
            <Line dataKey="field" name="Field point" stroke="#a35348" strokeWidth={0} dot={<FieldDot />} activeDot={false} isAnimationActive={false} />
          </LineChart>}
      </div>
      <ul className="chart-legend" aria-label="Chart legend">
        <li><i className="swatch swatch-dash" />Option A</li>
        <li><i className="swatch" />Option B</li>
        <li><i className="swatch swatch-point" />Field point</li>
      </ul>
      {!compact && <details className="chart-values">
        <summary>View chart values</summary>
        <div className="table-scroll"><table><thead><tr><th scope="col">Frequency</th><th scope="col">Option A</th><th scope="col">Option B</th><th scope="col">Field point</th></tr></thead>
          <tbody>{plot.map((point) => <tr key={point.band}><th scope="row">{point.band} Hz</th><td>{point.a.toFixed(2)} s</td><td>{point.b.toFixed(2)} s</td><td>{point.field == null ? '—' : point.field.toFixed(2) + ' s'}</td></tr>)}</tbody>
        </table></div>
      </details>}
    </div>
  );
}

