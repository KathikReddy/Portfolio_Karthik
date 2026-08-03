import SectionTitle from "@/components/ui/SectionTitle";

export default function GitHubStats() {
  return (
    <section
      id="github"
      className="bg-[#030712] py-28 text-white"
    >
      <div className="mx-auto max-w-7xl px-6">

        <SectionTitle
          title="GitHub"
          highlight="Statistics"
        />

        <div className="grid gap-8 lg:grid-cols-2">

          <img
            src="https://github-readme-stats.vercel.app/api?username=KathikReddy&show_icons=true&theme=tokyonight"
            alt="GitHub Stats"
            className="rounded-2xl w-full"
          />

          <img
            src="https://github-readme-stats.vercel.app/api/top-langs/?username=KathikReddy&layout=compact&theme=tokyonight"
            alt="Top Languages"
            className="rounded-2xl w-full"
          />

        </div>

      </div>
    </section>
  );
}