// マニュアル：GIF をタップすると大きく表示する
const zoom = document.getElementById('zoom');
if (zoom && typeof zoom.showModal === 'function') {
    const zoomImg = zoom.querySelector('img');
    document.querySelectorAll('[data-zoom]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const img = btn.querySelector('img');
            zoomImg.src = img.currentSrc || img.src;
            zoomImg.alt = img.alt;
            zoom.showModal();
        });
    });
    // 閉じるボタン・背景のクリックで閉じる
    zoom.addEventListener('click', (e) => {
        if (e.target === zoom || e.target.closest('.zoom-close')) zoom.close();
    });
    zoom.addEventListener('close', () => { zoomImg.src = ''; });
}
