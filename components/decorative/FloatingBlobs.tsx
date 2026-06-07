export function FloatingBlobs() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      <div
        className="absolute -top-32 -left-32 h-96 w-96 rounded-full opacity-40 animate-blob motion-reduce:animate-none"
        style={{
          background:
            "radial-gradient(circle, #FFC8DD 0%, #FFE4EC 50%, transparent 70%)",
        }}
      />
      <div
        className="absolute top-1/3 -right-24 h-80 w-80 rounded-full opacity-30 animate-blob motion-reduce:animate-none"
        style={{
          background:
            "radial-gradient(circle, #E8D5F2 0%, #FFE4EC 50%, transparent 70%)",
          animationDelay: "3s",
        }}
      />
      <div
        className="absolute -bottom-20 left-1/3 h-72 w-72 rounded-full opacity-25 animate-blob motion-reduce:animate-none"
        style={{
          background:
            "radial-gradient(circle, #FF9EC0 0%, #FFC8DD 50%, transparent 70%)",
          animationDelay: "6s",
        }}
      />
    </div>
  );
}
