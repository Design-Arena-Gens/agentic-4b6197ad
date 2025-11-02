const sizeChart = [
  { label: "XS", bust: "31"–"33" in, waist: "24"–"25" in, hip: "34"–"35" in },
  { label: "S", bust: "34"–"35" in, waist: "26"–"27" in, hip: "36"–"37" in },
  { label: "M", bust: "36"–"37" in, waist: "28"–"29" in, hip: "38"–"39" in },
  { label: "L", bust: "38"–"40" in, waist: "30"–"32" in, hip: "40"–"42" in },
];

export default function SizeGuidePage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-16">
      <div className="flex flex-col gap-2">
        <span className="text-xs uppercase tracking-[0.4em] text-neutral-500">Support</span>
        <h1 className="text-3xl font-semibold text-neutral-900">Size guide</h1>
        <p className="text-sm text-neutral-500">
          Our silhouettes are cut with a tailored-yet-relaxed drape. Use this chart as a reference,
          or connect with our atelier for precise fit guidance.
        </p>
      </div>
      <div className="overflow-hidden rounded-3xl border border-neutral-200 bg-white/80">
        <table className="w-full text-left text-sm text-neutral-600">
          <thead className="bg-neutral-100 text-xs uppercase tracking-[0.3em] text-neutral-500">
            <tr>
              <th className="px-6 py-4">Size</th>
              <th className="px-6 py-4">Bust</th>
              <th className="px-6 py-4">Waist</th>
              <th className="px-6 py-4">Hip</th>
            </tr>
          </thead>
          <tbody>
            {sizeChart.map((row) => (
              <tr key={row.label} className="border-t border-neutral-200">
                <td className="px-6 py-4 font-medium text-neutral-900">{row.label}</td>
                <td className="px-6 py-4">{row.bust}</td>
                <td className="px-6 py-4">{row.waist}</td>
                <td className="px-6 py-4">{row.hip}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-sm text-neutral-500">
        For menswear sizing or bespoke tailoring, book a virtual fitting. Footwear measurements are
        true to size with a narrow last; size up for wider widths.
      </p>
    </div>
  );
}
