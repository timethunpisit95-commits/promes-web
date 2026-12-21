export function StatBlock({ value, label }: { value: React.ReactNode; label: string }) {
  return (
    <div>
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-2 text-3xl font-bold text-white sm:text-4xl">{value}</p>
    </div>
  );
}
