document.addEventListener('DOMContentLoaded', () => {
    // --- Lightbox Functionality ---
    const galleryItems = document.querySelectorAll('.gallery-item img');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeBtn = document.querySelector('.close-btn');

    galleryItems.forEach(img => {
        img.addEventListener('click', () => {
            lightbox.style.display = 'flex';
            lightboxImg.src = img.src;
        });
    });

    const closeLightbox = () => {
        lightbox.style.display = 'none';
        lightboxImg.src = ''; // Clear src to stop video/gif loading
    };

    closeBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        // Close only if the overlay itself is clicked, not the image
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // --- Random Reflection Quote Functionality ---
    const reflectionQuotes = [
        "كل صورة هنا هي خطوة نحو عالم أفضل وأكثر استدامة.",
        "التكنولوجيا الخضراء ليست خيالًا، بل هي واقع نبنيه اليوم.",
        "تأمّل هذه الصور، فهي تمثل الأمل في مستقبل نظيف.",
        "الطبيعة والتكنولوجيا يمكن أن يعملا معًا في وئام تام.",
        "دع هذه المشاهد تلهمك لتكون جزءًا من الحل البيئي."
    ];

    const quoteElement = document.getElementById('reflection-quote');
    if (quoteElement) {
        const randomIndex = Math.floor(Math.random() * reflectionQuotes.length);
        quoteElement.textContent = reflectionQuotes[randomIndex];
    }
    
    // --- Staggered Animation for Gallery Items ---
    const animatedItems = document.querySelectorAll('.gallery-page .fade-in');
    animatedItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
    });
});
const style = document.createElement('style');
style.textContent = mobileMenuCSS;
document.head.appendChild(style);
// Lightbox functionality
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('.gallery-item');
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.style.display = 'none';
    lightbox.style.justifyContent = 'center';
    lightbox.style.alignItems = 'center';
    lightbox.style.position = 'fixed';
    lightbox.style.top = '0';
    lightbox.style.left = '0';
    lightbox.style.width = '100%';
    lightbox.style.height = '100%';
    lightbox.style.backgroundColor = 'rgba(0,0,0,0.8)';
    lightbox.style.zIndex = '1000';
    lightbox.style.overflow = 'hidden';

    const lightboxContent = document.createElement('img');
    lightboxContent.id = 'lightbox-img';

    const lightboxCaption = document.createElement('p');
    lightboxCaption.className = 'lightbox-caption';
    lightboxCaption.id = 'lightbox-caption';

    const lightboxClose = document.createElement('span');
    lightboxClose.className = 'lightbox-close';
    lightboxClose.innerHTML = '✖';

    lightbox.appendChild(lightboxContent);
    lightbox.appendChild(lightboxCaption);
    lightbox.appendChild(lightboxClose);
    document.body.appendChild(lightbox);

    images.forEach(image => {
        image.addEventListener('click', () => {
            const src = image.getAttribute('data-image');
            const caption = image.getAttribute('data-caption');
            
            lightbox.style.display = 'flex';
            lightboxContent.src = src;
            lightboxCaption.textContent = caption;
            lightboxContent.style.maxWidth = '90%';
            lightboxContent.style.maxHeight = '90%';
            lightboxContent.style.borderRadius = '15px';
            lightboxContent.style.boxShadow = '0 10px 25px rgba(0,0,0,0.2';
            lightboxContent.style.cursor = 'pointer';
            lightboxContent.style.transition = 'transform 0.3s ease';
        });
    });

    lightboxClose.addEventListener('click', () => {
        lightbox.style.display = 'none';
    });

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.style.display = 'none';
        }
    });

    // Motivational message
    const motivationalText = document.getElementById('motivational-text');
    const messages = [
        "كل صورة تُظهر حقيقة حول مستقبل الأرض وتساعدك على التفكير في الحلول.",
        "الصورة تُظهر كيف تساعد التكنولوجيا في تحسين البيئة.",
        "الرؤية للأفضل تبدأ بفهم، والفهم يبدأ بالصور.",
        "الصورة تُحوّل المعرفة إلى تجربة.",
        "العالم مُحاط بالصور، واخترع من خلالها."
    ];

    if (motivationalText) {
        motivationalText.textContent = messages[Math.floor(Math.random() * messages.length)];
    }
});