export default function RootLoading() {
  return (
    <div className="flex min-h-[48vh] flex-col items-center justify-center bg-background px-6 py-32 text-foreground">
      <div className="relative h-14 w-14">
        <span className="absolute inset-0 animate-spin rounded-full border-2 border-accent-gold/35 border-t-accent-gold" />
        <span className="absolute inset-3 rounded-full bg-accent-gold/10" />
      </div>
      <p className="mt-10 text-[12px] uppercase tracking-[0.32em] text-muted">Curating the next view</p>
    </div>
  );
}
