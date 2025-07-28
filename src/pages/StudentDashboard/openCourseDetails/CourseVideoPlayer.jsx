import ReactPlayer from 'react-player'
const CourseVideoPlayer = ({ url }) => {
    
    return (
        <div className='w-full rounded-2xl overflow-hidden h-[600px]'>
            <ReactPlayer
                width={'100%'}
                height={'100%'}
                src={url} />
        </div>
    );
};

export default CourseVideoPlayer;