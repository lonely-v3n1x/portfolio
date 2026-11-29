import HomeClient from "@/components/HomeClient";
import { getGitHubData } from "@/data/github";

export default async function Home() {
  const { profile, repos } = await getGitHubData();
  return <HomeClient initialProfile={profile} initialRepos={repos} />;
}
