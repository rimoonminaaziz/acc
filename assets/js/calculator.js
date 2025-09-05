document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('carbon-calculator-form');
    const resultContainer = document.getElementById('calculator-result');

    // عوامل تحويل تقديرية. هذه ليست قيمًا علمية دقيقة وإنما للتمثيل.
    const elecFactor = 0.5; // kg CO2 per kWh
    const transportFactor = 0.2; // kg CO2 per km
    const waterFactor = 0.3; // kg CO2 per m³

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const electricity = parseFloat(document.getElementById('electricity').value) || 0;
        const transport = parseFloat(document.getElementById('transport').value) || 0;
        const water = parseFloat(document.getElementById('water').value) || 0;

        const elecFootprint = electricity * elecFactor;
        const transportFootprint = transport * 4 * transportFactor; // * 4 for weekly -> monthly
        const waterFootprint = water * waterFactor;

        const totalFootprint = elecFootprint + transportFootprint + waterFootprint;

        let tips = '<ul>';
        if (electricity > 200) {
            tips += '<li>حاول استخدام مصابيح LED وإطفاء الأجهزة غير المستخدمة لتقليل استهلاك الكهرباء.</li>';
        }
        if (transport > 40) {
            tips += '<li>فكر في استخدام الدراجة أو المشي للمسافات القصيرة لتقليل انبعاثات النقل.</li>';
        }
        if (water > 15) {
            tips += '<li>تأكد من إغلاق الصنبور جيدًا وتقليل مدة الاستحمام لتوفير المياه.</li>';
        }
        if (tips === '<ul>') {
            tips += '<li>بصمتك الكربونية منخفضة نسبيًا، عمل رائع!</li>'
        }
        tips += '</ul>';

        resultContainer.innerHTML = `
            <h3>نتائج بصمتك الكربونية الشهرية</h3>
            <p>بصمتك الكربونية التقديرية هي حوالي <strong>${totalFootprint.toFixed(2)} كجم من CO₂ شهريًا</strong>.</p>
            <h3>نصائح مخصصة لك:</h3>
            ${tips}
        `;
        resultContainer.style.display = 'block';
    });
});