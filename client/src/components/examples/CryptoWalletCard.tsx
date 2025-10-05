import CryptoWalletCard from '../CryptoWalletCard';

export default function CryptoWalletCardExample() {
  return (
    <div className="p-4 max-w-md">
      <CryptoWalletCard
        blockchain="Ethereum"
        address="0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb4"
        balance="2.456 ETH"
        usdValue="$4,821.34"
        status="tracked"
        lastActivity="2 hours ago"
      />
    </div>
  );
}
