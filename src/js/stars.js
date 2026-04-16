export function Stars(){
        const styleId = "stars-styles";
        if (!document.getElementById(styleId)) {
            const style = document.createElement("style");
            style.id = styleId;
            style.textContent = `
                .stars {
                    z-index: -1;
                    position: absolute;
                    width: 2px;
                    height: 2px;
                    background: white;
                    border-radius: 50%;
                    animation: twinkling 2s infinite alternate;
                    opacity: 0.3;
                }

                @keyframes twinkling {
                    0% { opacity: 0.2; }
                    100% { opacity: 1; }
                }
            `;
            document.head.appendChild(style);
        };

        const starContainer = document.getElementById('hero'); // Atau gunakan elemen lain sebagai container
        const numStars = 300; // Jumlah bintang

        for (let i = 0; i < numStars; i++) {
            let star = document.createElement("div");
            star.classList.add("stars");

            // Posisi acak di seluruh viewport
            let posX = Math.random() * 100; // 0% - 100% lebar
            let posY = Math.random() * 100; // 0% - 100% tinggi
            let duration = Math.random() * 2 + 1.5; // 1.5s - 3.5s

            star.style.top = `${posY}%`;
            star.style.left = `${posX}%`;
            star.style.animationDuration = `${duration}s`;

            starContainer.appendChild(star);
        };
};