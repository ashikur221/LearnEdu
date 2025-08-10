import video from "../../../assets/images/video.mp4";
import video1 from "../../../assets/images/video1.mp4";
const courseModules = [
  {
    id: 1,
    title: "Chapter 1: Introduction",
    lessons: [
      {
        id: 1,
        title: "Welcome to the Course",
        url: video,
        duration: "10 min",
        quizCount: 5,
      },
      {
        id: 2,
        title: "Course Overview",
        url: video1,
        duration: "8 min",
        quizCount: 3,
      },
    ],
  },
  {
    id: 2,
    title: "Chapter 2: Deep Dive",
    lessons: [
      {
        id: 3,
        title: "Deep Dive Part 1",
        url: video,
        duration: "15 min",
        quizCount: 4,
      },
      {
        id: 4,
        title: "Deep Dive Part 2",
        url: video1,
        duration: "12 min",
        quizCount: 6,
      },
    ],
  },
];

export default courseModules;
