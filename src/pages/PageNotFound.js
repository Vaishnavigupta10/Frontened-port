import React from "react";

export const PageNotFound = () => {
    const isMobile = window.innerWidth <= 1024;
    const style = isMobile
        ? { alignItems: 'center', justifyContent: 'center' }
        : { marginLeft: '6.5rem', marginRight: '6.5rem', alignItems: 'center', justifyContent: 'center' };
    return <div style={style}>Page not found...</div>;
};
