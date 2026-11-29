import PortfolioShell from "@/components/PortfolioShell";
import { getGitHubSnapshot } from "@/data/portfolio";

export default async function HomePage() {
  const snapshot = await getGitHubSnapshot();
  return <PortfolioShell snapshot={snapshot} />;
}
