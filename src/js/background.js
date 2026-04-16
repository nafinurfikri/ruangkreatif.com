export function Background(){
    const styleId = "background-styles";
    if (!document.getElementById(styleId)) {
        const style = document.createElement("style");
        style.id = styleId;
        style.textContent = `
            body{
                background-color: black;
                background-image: linear-gradient(rgba(0, 255, 0, 0.2) 1px, transparent 1px),linear-gradient(90deg, rgba(0, 255, 0, 0.2) 1px, transparent 1px);
                background-size: 40px 40px;
            }
        `;
        document.head.appendChild(style);
    };
};