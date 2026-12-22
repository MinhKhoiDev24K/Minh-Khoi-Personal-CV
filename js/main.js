document.addEventListener('DOMContentLoaded', () => {
  const printBtn = document.getElementById("printCvBtn");
  const printFitBtn = document.getElementById("printFitBtn");
  const cvContainer = document.querySelector(".cv-container");

  const clearPrintFit = () => {
    document.body.classList.remove('print-fit');
    const dynamicStyle = document.getElementById("printFitPageStyle");
    if (dynamicStyle) dynamicStyle.remove();
  };

  if (printBtn) {
    printBtn.addEventListener('click', () => {
      clearPrintFit();
      window.print();
    });
  }

  if (printFitBtn) {
    printFitBtn.addEventListener('click', () => {
      clearPrintFit();
      document.body.classList.add('print-fit');

      if (cvContainer) {
        const widthMm = Math.ceil((960 + 48) * 25.4 / 96);
        const heightMm = Math.ceil((cvContainer.scrollHeight + 36) * 25.4 / 96);
        const styleEl = document.createElement("style");
        styleEl.id = "printFitPageStyle";
        styleEl.textContent = `@media print { @page { size: ${widthMm}mm ${heightMm}mm; margin: 0; } }`;
        document.head.appendChild(styleEl);
      }

      window.print();
    });
  }

  window.addEventListener('afterprint', clearPrintFit);

  const modal = document.getElementById("detailModal");
  const imageContainer = document.getElementById("imageContainer");
  const captionText = document.getElementById("caption");
  const closeModal = document.querySelector(".close-modal");

  // Modal image viewer
  document.querySelectorAll(".view-detail-btn").forEach(btn => {
    btn.addEventListener('click', function() {
      const srcList = this.getAttribute('data-src').split(',');
      const title = this.getAttribute('data-title');
      
      modal.style.display = "block";
      captionText.textContent = title;
      document.body.style.overflow = "hidden";

      imageContainer.innerHTML = "";
      srcList.forEach(src => {
        const img = document.createElement("img");
        img.src = src.trim();
        img.className = "modal-content";
        img.setAttribute("draggable", "false");
        imageContainer.appendChild(img);
      });
    });
  });

  const closeFunc = () => { 
    modal.style.display = "none"; 
    imageContainer.innerHTML = ""; 
    document.body.style.overflow = "auto"; 
  };

  closeModal.addEventListener('click', closeFunc);
  window.addEventListener('click', (e) => { if (e.target === modal) closeFunc(); });

  // Keyboard support: ESC to close modal
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'block') {
      closeFunc();
    }
  });

  // Smooth reveal animation on scroll
  const isMobile = window.matchMedia('(max-width: 820px)').matches;
  const observerOptions = {
    threshold: isMobile ? 0.05 : 0.1,
    rootMargin: isMobile ? '0px 0px -20px 0px' : '0px 0px -40px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Apply fade-in to sections (no DOM-order stagger on mobile since CSS reorders sections)
  document.querySelectorAll('section').forEach((section, index) => {
    const delay = isMobile ? 0 : index * 0.08;
    section.style.opacity = '0';
    section.style.transform = 'translateY(15px)';
    section.style.transition = `opacity 0.45s ease ${delay}s, transform 0.45s ease ${delay}s`;
    observer.observe(section);
  });
});
