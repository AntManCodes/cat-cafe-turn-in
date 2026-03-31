(function () {
    window.addEventListener('load', function () {
        var docH = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
        var total = 32;
        var sideW = 130; // max px from each edge
        var paws = [];

        for (var i = 0; i < total; i++) {
            var span = document.createElement('span');
            span.textContent = '🐾';
            span.className = 'paw-print';

            var docY = 80 + (i / total) * (docH - 160);
            var isLeft = i % 2 === 0;
            var xOff = Math.floor(Math.random() * (sideW - 28)) + 10;
            var rot   = (Math.random() * 60 - 30).toFixed(1);
            var size  = (Math.random() * 0.6 + 1.0).toFixed(2);

            span.style.top       = docY.toFixed(0) + 'px';
            span.style.transform = 'rotate(' + rot + 'deg)';
            span.style.fontSize  = size + 'rem';
            if (isLeft) span.style.left  = xOff + 'px';
            else         span.style.right = xOff + 'px';

            document.body.appendChild(span);
            paws.push({ el: span, y: docY });
        }

        function checkPaws() {
            var sy  = window.scrollY;
            var vh  = window.innerHeight;
            for (var j = 0; j < paws.length; j++) {
                if (paws[j].y < sy + vh + 100) {
                    paws[j].el.classList.add('paw-visible');
                }
            }
        }

        window.addEventListener('scroll', checkPaws, { passive: true });
        checkPaws();
    });
})();
