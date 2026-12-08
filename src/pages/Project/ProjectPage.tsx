import ProjectCards from './ProjectCards';
import Seo from '../../components/Seo';

const ProjectPage = () => {
  return (
    <>
      <Seo
        title="Kanchan Basnet - Projects"
        description="A showcase of projects built by Kanchan Basnet."
        pathName="projects"
      />

      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        <ProjectCards />
      </main>
    </>
  );
};

export default ProjectPage;
