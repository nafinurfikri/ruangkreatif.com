const planets = document.querySelectorAll(".planet");

planets.forEach((planet, index) => {
    let randomDegree = Math.floor(Math.random() * 360); // Acak rotasi awal (0 - 360)
    let distance = 120 + index * 30; // Jarak dari pusat

    // Set posisi awal acak
    planet.style.transform = `rotate(${randomDegree}deg) translateX(${distance}px) rotate(-${randomDegree}deg)`;
});