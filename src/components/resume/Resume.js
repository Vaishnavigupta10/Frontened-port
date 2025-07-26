import React from "react";
import useIsMobile from '../../hooks/useIsMobile';

const Resume = () => {
    const isMobile = useIsMobile(1024);
    const style = isMobile
        ? { alignItems: 'center', justifyContent: 'center' }
        : { marginLeft: '6.5rem', marginRight: '6.5rem', alignItems: 'center', justifyContent: 'center' };
    return <div style={style}>Resume...</div>;
};

export default Resume;


