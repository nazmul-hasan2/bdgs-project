import PageHero from "../components/PageHero";
import { ProjectDashboard } from "../components/Process";

export default function ProjectManagementPage() {
  return (
    <>
      <PageHero
        index="09"
        label="Project Management"
        title={
          <>
            Project Management <span className="accent-italic text-lime">Dashboard</span>
          </>
        }
        lead="Efficiently manage your digital growth projects with us — deadlines, progress and delivery, all in one view."
        crumbs={[{ label: "Project Management" }]}
      />
      <ProjectDashboard />
    </>
  );
}
