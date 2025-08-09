import Title from "@/common/Title";
import ModuleAccordion from "@/components/commonComponents/ModuleAccordion";
import ProgressBar from "@/components/commonComponents/ProgressBar";

const CourseModuleSidebar = ({ modules, activeLessonId, onSelectLesson }) => {
  return (
    <div className="space-y-4">
      <Title level="title32" className="!font-bold mb-2">
        UI/UX Course
      </Title>
      <ProgressBar />
      {modules.map((module) => (
        <div key={module.id} className="mb-4">
          <ModuleAccordion
            module={module}
            activeLessonId={activeLessonId}
            onSelectLesson={onSelectLesson}
          />
        </div>
      ))}
    </div>
  );
};

export default CourseModuleSidebar;
