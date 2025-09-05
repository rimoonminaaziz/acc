// Environmental tips for the learn page
const environmentalTips = [
    "استبدل المصابيح التقليدية بمصابيح LED لتوفير حتى 80% من الطاقة",
    "استخدم النقل العام أو الدراجة الهوائية لتقليل انبعاثات الكربون",
    "قم بإعادة تدوير البلاستيك والورق والمعادن لتقليل النفايات",
    "ازرع الأشجار في منطقتك لامتصاص ثاني أكسيد الكربون",
    "قلل من استهلاك اللحوم واختر المنتجات المحلية",
    "استخدم أكياس قماشية قابلة لإعادة الاستخدام بدلاً من البلاستيكية",
    "أطفئ الأجهزة الإلكترونية عند عدم استخدامها",
    "استخدم الماء بحكمة وأصلح التسريبات فوراً",
    "اختر المنتجات ذات التغليف الأقل أو القابل للتحلل",
    "شارك في أنشطة التوعية البيئية في مجتمعك"
];

// Chart data
const emissionsData = [
    { label: 'الطاقة', value: 35, color: '#1E7D5A' },
    { label: 'الزراعة', value: 25, color: '#0B6FA4' },
    { label: 'النقل', value: 20, color: '#FF8C42' },
    { label: 'الصناعة', value: 15, color: '#6C757D' },
    { label: 'أخرى', value: 5, color: '#17A2B8' }
];

// Draw pie chart
function drawPieChart() {
    const canvas = document.getElementById('emissionsChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(centerX, centerY) - 20;
    
    let currentAngle = -Math.PI / 2; // Start from top
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw pie slices
    emissionsData.forEach(segment => {
        const sliceAngle = (segment.value / 100) * 2 * Math.PI;
        
        // Draw slice
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
        ctx.closePath();
        ctx.fillStyle = segment.color;
        ctx.fill();
        
        // Draw border
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        // Draw percentage text
        const textAngle = currentAngle + sliceAngle / 2;
        const textX = centerX + Math.cos(textAngle) * (radius * 0.7);
        const textY = centerY + Math.sin(textAngle) * (radius * 0.7);
        
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 16px Cairo';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`${segment.value}%`, textX, textY);
        
        currentAngle += sliceAngle;
    });
}

// Animate chart drawing
function animateChart() {
    const canvas = document.getElementById('emissionsChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let animationProgress = 0;
    const animationDuration = 2000; // 2 seconds
    const startTime = Date.now();
    
    function animate() {
        const currentTime = Date.now();
        animationProgress = Math.min((currentTime - startTime) / animationDuration, 1);
        
        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const radius = Math.min(centerX, centerY) - 20;
        let currentAngle = -Math.PI / 2;
        
        // Draw animated slices
        emissionsData.forEach(segment => {
            const sliceAngle = (segment.value / 100) * 2 * Math.PI * animationProgress;
            
            if (sliceAngle > 0) {
                ctx.beginPath();
                ctx.moveTo(centerX, centerY);
                ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
                ctx.closePath();
                ctx.fillStyle = segment.color;
                ctx.fill();
                
                ctx.strokeStyle = '#ffffff';
                ctx.lineWidth = 2;
                ctx.stroke();
                
                // Draw percentage text if slice is large enough
                if (sliceAngle > 0.2) {
                    const textAngle = currentAngle + sliceAngle / 2;
                    const textX = centerX + Math.cos(textAngle) * (radius * 0.7);
                    const textY = centerY + Math.sin(textAngle) * (radius * 0.7);
                    
                    ctx.fillStyle = '#ffffff';
                    ctx.font = 'bold 16px Cairo';
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    ctx.fillText(`${segment.value}%`, textX, textY);
                }
            }
            
            currentAngle += (segment.value / 100) * 2 * Math.PI;
        });
        
        if (animationProgress < 1) {
            requestAnimationFrame(animate);
        }
    }
    
    animate();
}

// Display random environmental tip
function displayEnvironmentalTip() {
    const tipElement = document.getElementById('environmental-tip');
    if (tipElement) {
        const randomIndex = Math.floor(Math.random() * environmentalTips.length);
        tipElement.textContent = environmentalTips[randomIndex];
    }
}

// Run when page loads
window.onload = function() {
    animateChart();
    displayEnvironmentalTip();
};