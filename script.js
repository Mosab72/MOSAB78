// ======================================
// نظام التبويبات
// ======================================
document.addEventListener('DOMContentLoaded', function() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');

            // إزالة الفئة النشطة من جميع الأزرار والمحتويات
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // إضافة الفئة النشطة للزر والمحتوى المحدد
            this.classList.add('active');
            document.getElementById(targetTab).classList.add('active');

            // تمرير سلس للأعلى
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    });

    // تفعيل الرسوم المتحركة للأشرطة عند التمرير
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // تفعيل الرسوم المتحركة للأشرطة
                const progressBars = entry.target.querySelectorAll('.progress-fill, .bar-fill');
                progressBars.forEach(bar => {
                    const width = bar.style.width;
                    bar.style.width = '0';
                    setTimeout(() => {
                        bar.style.width = width;
                    }, 100);
                });

                // تفعيل الرسوم المتحركة للأرقام
                const statValues = entry.target.querySelectorAll('.stat-value, .department-value, .expiry-value');
                statValues.forEach(stat => {
                    animateValue(stat);
                });
            }
        });
    }, observerOptions);

    // مراقبة جميع أقسام التحليل
    const analysisSections = document.querySelectorAll('.analysis-section');
    analysisSections.forEach(section => {
        observer.observe(section);
    });

    // دالة لتحريك الأرقام
    function animateValue(element) {
        const target = parseInt(element.textContent);
        if (isNaN(target)) return;

        const duration = 1500;
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current);
            }
        }, 16);
    }

    // إضافة تأثير التمرير السلس للروابط الداخلية
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // تفعيل التلميحات عند التمرير فوق العناصر
    const cards = document.querySelectorAll('.stat-card, .university-detail-card, .department-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
        });
    });

    // إضافة مؤثرات صوتية عند النقر (اختياري)
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // يمكن إضافة صوت عند النقر هنا
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 100);
        });
    });

    // تفعيل البحث السريع (يمكن توسيعه لاحقاً)
    let searchTimeout;
    document.addEventListener('keydown', function(e) {
        if (e.ctrlKey && e.key === 'f') {
            e.preventDefault();
            // يمكن إضافة وظيفة بحث مخصصة هنا
            console.log('البحث السريع');
        }
    });

    // حفظ حالة التبويب المفتوح في LocalStorage
    const activeTab = localStorage.getItem('activeTab');
    if (activeTab) {
        const button = document.querySelector(`[data-tab="${activeTab}"]`);
        if (button) {
            button.click();
        }
    }

    // حفظ التبويب النشط عند التغيير
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            localStorage.setItem('activeTab', this.getAttribute('data-tab'));
        });
    });

    // إضافة مؤشر التحميل للبيانات الكبيرة
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
    });

    // تحديث التاريخ والوقت بشكل ديناميكي
    updateDateTime();
    setInterval(updateDateTime, 60000); // تحديث كل دقيقة

    function updateDateTime() {
        const now = new Date();
        const options = { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        const dateTimeString = now.toLocaleDateString('ar-SA', options);
        // يمكن إضافة عنصر لعرض التاريخ والوقت
    }

    // إضافة وظيفة الطباعة
    const printButton = document.createElement('button');
    printButton.textContent = '🖨️ طباعة التقرير';
    printButton.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 20px;
        background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
        color: white;
        border: none;
        padding: 15px 30px;
        border-radius: 30px;
        font-size: 16px;
        font-weight: 600;
        cursor: pointer;
        box-shadow: 0 10px 25px rgba(37, 99, 235, 0.3);
        z-index: 1000;
        transition: all 0.3s ease;
        font-family: 'Cairo', sans-serif;
    `;
    
    printButton.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px)';
        this.style.boxShadow = '0 15px 35px rgba(37, 99, 235, 0.4)';
    });
    
    printButton.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 10px 25px rgba(37, 99, 235, 0.3)';
    });
    
    printButton.addEventListener('click', function() {
        window.print();
    });
    
    document.body.appendChild(printButton);

    // إضافة زر التصدير إلى PDF (يتطلب مكتبة خارجية)
    const exportButton = document.createElement('button');
    exportButton.textContent = '📥 تصدير PDF';
    exportButton.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 200px;
        background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%);
        color: white;
        border: none;
        padding: 15px 30px;
        border-radius: 30px;
        font-size: 16px;
        font-weight: 600;
        cursor: pointer;
        box-shadow: 0 10px 25px rgba(34, 197, 94, 0.3);
        z-index: 1000;
        transition: all 0.3s ease;
        font-family: 'Cairo', sans-serif;
    `;
    
    exportButton.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px)';
        this.style.boxShadow = '0 15px 35px rgba(34, 197, 94, 0.4)';
    });
    
    exportButton.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 10px 25px rgba(34, 197, 94, 0.3)';
    });
    
    exportButton.addEventListener('click', function() {
        alert('لتصدير PDF، يرجى استخدام وظيفة الطباعة في المتصفح واختيار "حفظ كـ PDF"');
    });
    
    document.body.appendChild(exportButton);

    // إضافة زر العودة للأعلى
    const scrollTopButton = document.createElement('button');
    scrollTopButton.innerHTML = '⬆️';
    scrollTopButton.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
        color: white;
        border: none;
        width: 60px;
        height: 60px;
        border-radius: 50%;
        font-size: 24px;
        cursor: pointer;
        box-shadow: 0 10px 25px rgba(245, 158, 11, 0.3);
        z-index: 1000;
        transition: all 0.3s ease;
        opacity: 0;
        visibility: hidden;
    `;
    
    scrollTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollTopButton.style.opacity = '1';
            scrollTopButton.style.visibility = 'visible';
        } else {
            scrollTopButton.style.opacity = '0';
            scrollTopButton.style.visibility = 'hidden';
        }
    });
    
    scrollTopButton.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1) translateY(-5px)';
        this.style.boxShadow = '0 15px 35px rgba(245, 158, 11, 0.4)';
    });
    
    scrollTopButton.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1) translateY(0)';
        this.style.boxShadow = '0 10px 25px rgba(245, 158, 11, 0.3)';
    });
    
    document.body.appendChild(scrollTopButton);

    // إضافة مؤشر التقدم في قراءة الصفحة
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 4px;
        background: linear-gradient(90deg, #22c55e 0%, #06b6d4 50%, #2563eb 100%);
        z-index: 9999;
        transition: width 0.2s ease;
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', function() {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight - windowHeight;
        const scrolled = window.pageYOffset;
        const progress = (scrolled / documentHeight) * 100;
        progressBar.style.width = progress + '%';
    });

    // إضافة وظيفة البحث في البيانات
    const searchContainer = document.createElement('div');
    searchContainer.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        z-index: 1000;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
    `;
    
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'بحث في التقرير...';
    searchInput.style.cssText = `
        padding: 12px 20px;
        border: 2px solid #2563eb;
        border-radius: 25px;
        font-size: 16px;
        width: 300px;
        font-family: 'Cairo', sans-serif;
        box-shadow: 0 10px 25px rgba(37, 99, 235, 0.2);
    `;
    
    searchContainer.appendChild(searchInput);
    document.body.appendChild(searchContainer);

    // تفعيل البحث بالضغط على Ctrl+K
    document.addEventListener('keydown', function(e) {
        if (e.ctrlKey && e.key === 'k') {
            e.preventDefault();
            searchContainer.style.opacity = '1';
            searchContainer.style.visibility = 'visible';
            searchInput.focus();
        }
        if (e.key === 'Escape') {
            searchContainer.style.opacity = '0';
            searchContainer.style.visibility = 'hidden';
        }
    });

    // وظيفة البحث البسيطة
    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        if (searchTerm.length < 2) return;

        // يمكن تطوير وظيفة بحث أكثر تقدماً هنا
        const allText = document.querySelectorAll('.analysis-section, .university-detail-card');
        allText.forEach(element => {
            const text = element.textContent.toLowerCase();
            if (text.includes(searchTerm)) {
                element.style.background = 'rgba(37, 99, 235, 0.1)';
                setTimeout(() => {
                    element.style.background = '';
                }, 2000);
            }
        });
    });

    // إضافة إحصائيات الأداء
    console.log('📊 نظام تحليل عقود الاعتماد الأكاديمي');
    console.log('✅ تم تحميل جميع المكونات بنجاح');
    console.log('📈 إجمالي العقود: 445');
    console.log('🎓 إجمالي الجامعات: 45');
    console.log('⏱️ وقت التحميل:', performance.now().toFixed(2), 'ميلي ثانية');
});

// وظيفة لتصدير البيانات إلى CSV
function exportToCSV() {
    // يمكن إضافة وظيفة التصدير هنا
    console.log('تصدير البيانات إلى CSV...');
}

// وظيفة لطباعة قسم معين
function printSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const printWindow = window.open('', '', 'height=600,width=800');
        printWindow.document.write('<html><head><title>طباعة</title>');
        printWindow.document.write('<link rel="stylesheet" href="styles.css">');
        printWindow.document.write('</head><body>');
        printWindow.document.write(section.innerHTML);
        printWindow.document.write('</body></html>');
        printWindow.document.close();
        printWindow.print();
    }
}

// معالجة الأخطاء العامة
window.addEventListener('error', function(e) {
    console.error('حدث خطأ:', e.message);
});

// إضافة دعم وضع الظلام (اختياري)
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

// التحقق من الوضع المحفوظ
if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark-mode');
}