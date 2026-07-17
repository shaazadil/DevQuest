export default function XPGainFloat({ amount, id }) {
  return (
    <div
      key={id}
      className="fixed top-1/3 left-1/2 -translate-x-1/2 z-[90] pointer-events-none animate-xp-float"
    >
      <span className="text-2xl font-bold gradient-text">+{amount} XP</span>
    </div>
  );
}
