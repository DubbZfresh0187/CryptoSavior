import BugBountyCard from '../BugBountyCard';

export default function BugBountyCardExample() {
  return (
    <div className="p-4 max-w-2xl">
      <BugBountyCard
        title="XSS Vulnerability in API Gateway"
        platform="HackerOne"
        severity="critical"
        reward="$5,000"
        status="scanning"
        description="Cross-site scripting vulnerability discovered in authentication endpoint"
      />
    </div>
  );
}
