document.querySelectorAll('.key').forEach(key => {
    key.addEventListener('click', () => {
        const note = key.dataset.note;

        if (!note) return;

        // Convert "C#" → "CSHARP"
        const fileName = note.includes('#')
            ? note[0] + "SHARP"
            : note;

        const audio = new Audio(`sounds/${fileName.toUpperCase()}.mp3`);

        key.classList.add("pressed");
        audio.currentTime = 0;
        audio.play();

        setTimeout(() => key.classList.remove("pressed"), 120);
    });
});

