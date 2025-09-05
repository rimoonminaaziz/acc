document.addEventListener('DOMContentLoaded', () => {
    const draggables = document.querySelectorAll('.draggable-item');
    const dropZones = document.querySelectorAll('.drop-zone');
    const feedbackEl = document.getElementById('dnd-feedback');
    let correctMatches = 0;

    draggables.forEach(draggable => {
        draggable.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('text/plain', e.target.id);
            setTimeout(() => e.target.style.visibility = 'hidden', 0);
        });

        draggable.addEventListener('dragend', (e) => {
            e.target.style.visibility = 'visible';
        });
    });

    dropZones.forEach(zone => {
        zone.addEventListener('dragover', (e) => {
            e.preventDefault();
            zone.classList.add('drag-over');
        });

        zone.addEventListener('dragleave', () => {
            zone.classList.remove('drag-over');
        });

        zone.addEventListener('drop', (e) => {
            e.preventDefault();
            zone.classList.remove('drag-over');
            
            const id = e.dataTransfer.getData('text');
            const draggable = document.getElementById(id);
            
            if (draggable.dataset.matchId === zone.dataset.matchId) {
                zone.innerHTML = ''; // Clear placeholder
                zone.appendChild(draggable);
                zone.classList.add('correct-match');
                draggable.setAttribute('draggable', 'false');
                correctMatches++;
                checkWin();
            }
        });
    });
    
    function checkWin() {
        if (correctMatches === draggables.length) {
            feedbackEl.textContent = '🎉 تهانينا! لقد طابقت كل الحلول. أنت خبير بيئي صغير!';
        }
    }
});