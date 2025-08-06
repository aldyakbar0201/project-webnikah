// components/Stats.tsx
export default function Stats() {
  const stats = [
    { value: '190+', label: 'Satisfied Customers' },
    { value: '460+', label: 'Completed Projects' },
    { value: '230+', label: 'Workers' },
    { value: '50+', label: 'Company Offices' },
  ];

  return (
    <section className="bg-orange-500 bg-opacity-90 py-12 text-white">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {stats.map((s, i) => (
          <div key={i}>
            <h3 className="text-3xl font-bold">{s.value}</h3>
            <p className="text-sm mt-1">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}