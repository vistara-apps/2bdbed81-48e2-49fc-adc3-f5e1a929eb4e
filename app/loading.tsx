export default function Loading() {
  return (
    <div className="min-h-screen bg-dark-bg flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 rounded-full bg-network-blue animate-pulse-glow mx-auto mb-4 flex items-center justify-center">
          <span className="text-white font-bold text-xl">A</span>
        </div>
        <h2 className="text-xl font-semibold text-white mb-2">Loading AnonySphere</h2>
        <p className="text-gray-400">Connecting to the Web3 network...</p>
      </div>
    </div>
  );
}
