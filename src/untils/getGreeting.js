function getGreeting() {
    const currentHour = new Date().getHours();

    if (currentHour >= 17) {
        return "Goedenavond";
    }

    if (currentHour >= 12) {
        return "Goedemiddag";
    }

    return "Goedemorgen";
}

export default getGreeting;