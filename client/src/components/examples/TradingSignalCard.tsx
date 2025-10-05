import TradingSignalCard from '../TradingSignalCard';

export default function TradingSignalCardExample() {
  return (
    <div className="p-4 max-w-md">
      <TradingSignalCard
        symbol="AAPL"
        action="buy"
        confidence={87}
        currentPrice="$178.45"
        targetPrice="$195.00"
        aiAnalysis="Strong buy signal detected. Bullish momentum with support at $175. RSI indicates oversold conditions."
      />
    </div>
  );
}
