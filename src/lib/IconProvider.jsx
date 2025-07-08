export const CustomDuration = () => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#7F7F7F" stroke-width="1.5" />
            <path d="M12.0078 10.5082C11.1794 10.5082 10.5078 11.1798 10.5078 12.0082C10.5078 12.8366 11.1794 13.5082 12.0078 13.5082C12.8362 13.5082 13.5078 12.8366 13.5078 12.0082C13.5078 11.1798 12.8362 10.5082 12.0078 10.5082ZM12.0078 10.5082V6.99902M15.0147 15.0198L13.0661 13.0712" stroke="#7F7F7F" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
    );
};

export const CustomLesson = () => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M20.5 16.9286V10C20.5 6.22876 20.5 4.34315 19.3284 3.17157C18.1569 2 16.2712 2 12.5 2H11.5C7.72876 2 5.84315 2 4.67157 3.17157C3.5 4.34315 3.5 6.22876 3.5 10V19.5" stroke="#7F7F7F" stroke-width="1.5" stroke-linecap="round" />
            <path d="M20.5 17H6C4.61929 17 3.5 18.1193 3.5 19.5C3.5 20.8807 4.61929 22 6 22H20.5" stroke="#7F7F7F" stroke-width="1.5" stroke-linecap="round" />
            <path d="M20.5 22C19.1193 22 18 20.8807 18 19.5C18 18.1193 19.1193 17 20.5 17" stroke="#7F7F7F" stroke-width="1.5" stroke-linecap="round" />
            <path d="M15 7H9" stroke="#7F7F7F" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M12 11H9" stroke="#7F7F7F" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
    );
};


export const CustomFB2 = ({ color = "#000000" }) => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" style={{ stroke: color }} viewBox="0 0 24 24" fill="none"
            className={`group-hover:stroke-white stroke-[${color}]`} // Added classes here

        >
            <path fill-rule="evenodd" clip-rule="evenodd" d="M6.18182 10.3333C5.20406 10.3333 5 10.5252 5 11.4444V13.1111C5 14.0304 5.20406 14.2222 6.18182 14.2222H8.54545V20.8889C8.54545 21.8081 8.74951 22 9.72727 22H12.0909C13.0687 22 13.2727 21.8081 13.2727 20.8889V14.2222H15.9267C16.6683 14.2222 16.8594 14.0867 17.0631 13.4164L17.5696 11.7497C17.9185 10.6014 17.7035 10.3333 16.4332 10.3333H13.2727V7.55556C13.2727 6.94191 13.8018 6.44444 14.4545 6.44444H17.8182C18.7959 6.44444 19 6.25259 19 5.33333V3.11111C19 2.19185 18.7959 2 17.8182 2H14.4545C11.191 2 8.54545 4.48731 8.54545 7.55556V10.3333H6.18182Z" stroke="inherit" stroke-width="1.5" stroke-linejoin="round" />
        </svg>
    );
};


export const CustomInsta2 = ({ color = "#000000" }) => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            style={{ stroke: color }}
            viewBox="0 0 24 24"
            fill="none"
            className={`group-hover:stroke-white stroke-[${color}]`}

        >
            <path d="M2.5 12C2.5 7.52166 2.5 5.28249 3.89124 3.89124C5.28249 2.5 7.52166 2.5 12 2.5C16.4783 2.5 18.7175 2.5 20.1088 3.89124C21.5 5.28249 21.5 7.52166 21.5 12C21.5 16.4783 21.5 18.7175 20.1088 20.1088C18.7175 21.5 16.4783 21.5 12 21.5C7.52166 21.5 5.28249 21.5 3.89124 20.1088C2.5 18.7175 2.5 16.4783 2.5 12Z" stroke="inherit" stroke-width="1.5" stroke-linejoin="round" />

            <path d="M16.5 12C16.5 14.4853 14.4853 16.5 12 16.5C9.51472 16.5 7.5 14.4853 7.5 12C7.5 9.51472 9.51472 7.5 12 7.5C14.4853 7.5 16.5 9.51472 16.5 12Z" stroke="inherit" stroke-width="1.5" />
            <path d="M17.508 6.5H17.499" stroke="inherit" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
    );
};

export const CustomLock = () => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="25" viewBox="0 0 24 25" fill="none">
            <path d="M5 15.5C5 11.634 8.13401 8.5 12 8.5C15.866 8.5 19 11.634 19 15.5C19 19.366 15.866 22.5 12 22.5C8.13401 22.5 5 19.366 5 15.5Z" stroke="#002D2D" stroke-width="1.5" />
            <path d="M16.5 10V7C16.5 4.51472 14.4853 2.5 12 2.5C9.51472 2.5 7.5 4.51472 7.5 7V10" stroke="#002D2D" stroke-width="1.5" stroke-linecap="round" />
            <path d="M12 15.5H12.009" stroke="#002D2D" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
    );
};


export const CustomVideo = () => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="25" viewBox="0 0 24 25" fill="none">
            <path d="M12 22.5C17.5228 22.5 22 18.0228 22 12.5C22 6.97715 17.5228 2.5 12 2.5C6.47715 2.5 2 6.97715 2 12.5C2 18.0228 6.47715 22.5 12 22.5Z" stroke="#002D2D" stroke-width="1.5" />
            <path d="M9.5 11.6998V13.3002C9.5 14.8195 9.5 15.5791 9.95576 15.8862C10.4115 16.1932 11.0348 15.8535 12.2815 15.1741L13.7497 14.3738C15.2499 13.5562 16 13.1474 16 12.5C16 11.8526 15.2499 11.4438 13.7497 10.6262L12.2815 9.82594C11.0348 9.1465 10.4115 8.80678 9.95576 9.11382C9.5 9.42086 9.5 10.1805 9.5 11.6998Z" fill="#002D2D" />
        </svg>
    );
};

export const CustomX2 = ({ color = "#000000" }) => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" style={{ stroke: color }} height="24" viewBox="0 0 24 24" fill="none"
            className={`group-hover:stroke-white stroke-[${color}]`}

        >
            <path d="M3 21L10.5484 13.4516M10.5484 13.4516L3 3H8L13.4516 10.5484M10.5484 13.4516L16 21H21L13.4516 10.5484M21 3L13.4516 10.5484" stroke="inherit" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
    );
};


export const CustomYoutube2 = ({ color = "#000000" }) => {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            style={{ stroke: color }}
            viewBox="0 0 24 24"
            fill="none"
            className={`group-hover:stroke-white stroke-[${color}]`} // Added classes here
        >
            <path
                d="M12 20.5C13.8097 20.5 15.5451 20.3212 17.1534 19.9934C19.1623 19.5839 20.1668 19.3791 21.0834 18.2006C22 17.0221 22 15.6693 22 12.9635V11.0365C22 8.33073 22 6.97787 21.0834 5.79937C20.1668 4.62088 19.1623 4.41613 17.1534 4.00662C15.5451 3.67877 13.8097 3.5 12 3.5C10.1903 3.5 8.45489 3.67877 6.84656 4.00662C4.83766 4.41613 3.83321 4.62088 2.9166 5.79937C2 6.97787 2 8.33073 2 11.0365V12.9635C2 15.6693 2 17.0221 2.9166 18.2006C3.83321 19.3791 4.83766 19.5839 6.84656 19.9934C8.45489 20.3212 10.1903 20.5 12 20.5Z"
                strokeWidth="1.5"
                stroke="inherit" // Changed to inherit from parent
            />
            <path
                d="M15.9621 12.3129C15.8137 12.9187 15.0241 13.3538 13.4449 14.2241C11.7272 15.1705 10.8684 15.6438 10.1728 15.4615C9.9372 15.3997 9.7202 15.2911 9.53799 15.1438C9 14.7089 9 13.8059 9 12C9 10.1941 9 9.29112 9.53799 8.85618C9.7202 8.70886 9.9372 8.60029 10.1728 8.53854C10.8684 8.35621 11.7272 8.82945 13.4449 9.77593C15.0241 10.6462 15.8137 11.0813 15.9621 11.6871C16.0126 11.8933 16.0126 12.1067 15.9621 12.3129Z"
                strokeWidth="1.5"
                strokeLinejoin="round"
                stroke="inherit" // Changed to inherit from parent
            />
        </svg>
    );
};


export const HourlyRate = () => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
            <path d="M2.66797 18.6663C2.66797 14.9211 2.66797 13.0485 3.5668 11.7033C3.95592 11.121 4.45592 10.621 5.03826 10.2318C6.38345 9.33301 8.25608 9.33301 12.0013 9.33301H20.0013C23.7465 9.33301 25.6192 9.33301 26.9644 10.2318C27.5466 10.621 28.0466 11.121 28.4358 11.7033C29.3346 13.0485 29.3346 14.9211 29.3346 18.6663C29.3346 22.4115 29.3346 24.2842 28.4358 25.6294C28.0466 26.2117 27.5466 26.7117 26.9644 27.1009C25.6192 27.9997 23.7465 27.9997 20.0013 27.9997H12.0013C8.25608 27.9997 6.38345 27.9997 5.03826 27.1009C4.45592 26.7117 3.95592 26.2117 3.5668 25.6294C2.66797 24.2842 2.66797 22.4115 2.66797 18.6663Z" stroke="#7F7F7F" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M21.3346 9.33333C21.3346 6.81917 21.3346 5.56209 20.5536 4.78105C19.7725 4 18.5154 4 16.0013 4C13.4872 4 12.2301 4 11.449 4.78105C10.668 5.56209 10.668 6.81917 10.668 9.33333" stroke="#7F7F7F" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M8 14.667L8.86929 14.9363C13.4468 16.355 18.5532 16.355 23.1307 14.9363L24 14.667M16 16.0003V18.667" stroke="#7F7F7F" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
    );
};

export const Location = () => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
            <path d="M20 14C20 15.0609 19.5786 16.0783 18.8284 16.8284C18.0783 17.5786 17.0609 18 16 18C14.9391 18 13.9217 17.5786 13.1716 16.8284C12.4214 16.0783 12 15.0609 12 14C12 12.9391 12.4214 11.9217 13.1716 11.1716C13.9217 10.4214 14.9391 10 16 10C17.0609 10 18.0783 10.4214 18.8284 11.1716C19.5786 11.9217 20 12.9391 20 14Z" stroke="#7F7F7F" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M26 14C26 23.5227 16 29 16 29C16 29 6 23.5227 6 14C6 11.3478 7.05357 8.8043 8.92893 6.92893C10.8043 5.05357 13.3478 4 16 4C18.6522 4 21.1957 5.05357 23.0711 6.92893C24.9464 8.8043 26 11.3478 26 14Z" stroke="#7F7F7F" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
    );
};