import ModuleAccordion from "@/components/commonComponents/ModuleAccordion";
import ProgressBar from "@/components/commonComponents/ProgressBar";
import { Accordion } from "@radix-ui/react-accordion";

const CourseModuleSidebar = ({ modules, onSelectVideo }) => {
    return (
        <div className="space-y-4">
            <ProgressBar />
            {modules.map((module) => (
                <div key={module.id} className="mb-4">
                    {/* <div className="font-bold mb-2">{module.title}</div>
                    <ul>
                        {module.lessons.map((lesson) => (
                            <li
                                key={lesson.id}
                                className="cursor-pointer hover:underline mb-1 text-blue-600"
                                onClick={() => onSelectVideo(lesson.url)}
                            >
                                {lesson.title}
                            </li>
                        ))}
                    </ul> */}
                    <ModuleAccordion module={module} onSelectVideo={onSelectVideo} />
                </div>
            ))}
        </div>
    );
};

export default CourseModuleSidebar;