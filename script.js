// ============================================
// RELIEVE PHYSIOTHERAPY WEBSITE
// Complete JavaScript Functionality
// ============================================

// Global Variables
let currentLanguage = 'en';
let userData = null;

// ============================================
// ACCESS FORM - Entry Gate
// ============================================
document.addEventListener('DOMContentLoaded', function () {
    // Check if user already submitted form (session storage)
    const hasAccess = sessionStorage.getItem('relieveAccess');

    if (hasAccess) {
        showMainWebsite();
    } else {
        showAccessModal();
    }

    // Initialize form handler
    const accessForm = document.getElementById('accessForm');
    if (accessForm) {
        accessForm.addEventListener('submit', handleAccessForm);
    }

    // Initialize scroll effects
    initScrollEffects();

    // Initialize animations
    initAnimations();
});

function showAccessModal() {
    const modal = document.getElementById('accessModal');
    const mainWebsite = document.getElementById('mainWebsite');

    if (modal) modal.style.display = 'flex';
    if (mainWebsite) mainWebsite.classList.add('hidden');
    document.body.style.overflow = 'hidden';
}

function showMainWebsite() {
    const modal = document.getElementById('accessModal');
    const mainWebsite = document.getElementById('mainWebsite');

    if (modal) modal.style.display = 'none';
    if (mainWebsite) {
        mainWebsite.classList.remove('hidden');
        mainWebsite.classList.add('fade-in');
    }
    document.body.style.overflow = 'auto';
}

function handleAccessForm(e) {
    e.preventDefault();

    // Get form values
    const name = document.getElementById('userName').value.trim();
    const phone = document.getElementById('userPhone').value.trim();
    const email = document.getElementById('userEmail').value.trim();

    // Validate
    if (!name || !phone || !email) {
        alert('Please fill in all fields.');
        return;
    }

    // Validate phone format (Pakistan)
    const phoneRegex = /^03\d{2}-?\d{7}$/;
    if (!phoneRegex.test(phone.replace(/-/g, ''))) {
        alert('Please enter a valid Pakistani mobile number (03XX-XXXXXXX).');
        return;
    }

    // Store user data
    userData = { name, phone, email, timestamp: new Date().toISOString() };
    sessionStorage.setItem('relieveUser', JSON.stringify(userData));
    sessionStorage.setItem('relieveAccess', 'true');

    // Show success animation
    const btn = e.target.querySelector('.btn-submit');
    btn.innerHTML = '<i class="fas fa-check"></i> Access Granted!';
    btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';

    setTimeout(() => {
        showMainWebsite();
    }, 1000);

    // Optional: Send data to server/email
    sendUserDataToServer(userData);
}

function sendUserDataToServer(data) {
    // This would connect to your backend
    console.log('User Data:', data);

    // Example: Send email using EmailJS or similar service
    // emailjs.send('service_id', 'template_id', data);

    // Or send to WhatsApp (for immediate notification)
    const whatsappMessage = `New Website Access:%0A%0AName: ${data.name}%0APhone: ${data.phone}%0AEmail: ${data.email}%0ATime: ${new Date().toLocaleString()}`;

    // You can use this to notify yourself
    // window.open(`https://wa.me/923222838214?text=${whatsappMessage}`, '_blank');
}

// ============================================
// LANGUAGE TOGGLE - English/Urdu
// ============================================
function toggleLanguage() {
    currentLanguage = currentLanguage === 'en' ? 'ur' : 'en';

    // Update ALL lang toggle button spans (navbar + floating)
    document.querySelectorAll('#langText, .lang-text').forEach(el => {
        el.textContent = currentLanguage === 'en' ? 'اردو' : 'English';
    });

    // ── Condition pages: toggle .eng / .ur / .urdu divs ──────────────
    const engDivs = document.querySelectorAll('.eng');
    const urDivs  = document.querySelectorAll('.ur, .urdu');
    if (engDivs.length || urDivs.length) {
        if (currentLanguage === 'ur') {
            engDivs.forEach(el => el.style.display = 'none');
            urDivs.forEach(el  => el.style.display = 'block');
        } else {
            engDivs.forEach(el => el.style.display = 'block');
            urDivs.forEach(el  => el.style.display = 'none');
        }
    }

    // ── Index.html cards: swap data-en / data-ur text ────────────────
    const elements = document.querySelectorAll('[data-en][data-ur]');
    elements.forEach(el => {
        el.textContent = el.getAttribute(`data-${currentLanguage}`);

        // Set RTL for Urdu
        if (currentLanguage === 'ur') {
            el.setAttribute('dir', 'rtl');
            el.style.textAlign = 'right';
        } else {
            el.removeAttribute('dir');
            el.style.textAlign = '';
        }
    });

    // Update placeholders
    const inputs = document.querySelectorAll('input[placeholder]');
    inputs.forEach(input => {
        if (currentLanguage === 'ur') {
            if (input.type === 'email') input.placeholder = 'ای میل درج کریں';
            if (input.type === 'tel') input.placeholder = 'واٹس ایپ (اختیاری)';
        } else {
            if (input.type === 'email') input.placeholder = 'Enter your email';
            if (input.type === 'tel') input.placeholder = 'WhatsApp (optional)';
        }
    });

    // Store preference
    localStorage.setItem('relieveLanguage', currentLanguage);
}

// Load saved language preference
document.addEventListener('DOMContentLoaded', function () {
    const savedLang = localStorage.getItem('relieveLanguage');
    if (savedLang && savedLang !== currentLanguage) {
        toggleLanguage();
    }
});

// ============================================
// MOBILE MENU
// ============================================
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');

    if (mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.remove('hidden');
        mobileMenu.classList.add('slide-up');
    } else {
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('slide-up');
    }
}

// Close mobile menu when clicking a link
document.querySelectorAll('.mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
        document.getElementById('mobileMenu').classList.add('hidden');
    });
});

// ============================================
// CONDITIONS MODAL - Detailed Information
// ============================================
const conditionData = {
    back: {
        title: { en: 'Back Pain', ur: 'کمر کا درد' },
        content: {
            en: `
                <div class="condition-detail">
                    <h2>Back Pain - Understand the Cause, Warning Signs & Safe Next Steps</h2>

                    <img src="images/back.jpg" alt="Dr Ahmed Raza">

                    <h3><i class="fas fa-list-check"></i> Common Symptoms</h3>
                    <ul>
                        <li>Pain in the lower back (most common)</li>
                        <li>Stiffness after waking up</li>
                        <li>Pain after long sitting / driving</li>
                        <li>Pain during bending forward</li>
                        <li>Pain while lifting or twisting</li>
                        <li>Pain when standing too long</li>
                        <li>Pain that goes into buttock or leg</li>
                        <li>Tingling/numbness (sometimes)</li>
                        <li>Pain during prayer positions (sajdah / ruku) or floor sitting</li>
                    </ul>

                    <h3><i class="fas fa-stethoscope"></i> Common Causes</h3>
                    <ul>
                        <li><strong>Mechanical / overload pain:</strong> Overuse, sudden activity, lifting, poor movement control</li>
                        <li><strong>Disc-related irritation:</strong> Bending + lifting repeatedly, prolonged sitting</li>
                        <li><strong>Facet joint irritation:</strong> Worse with backward bending, stiff in morning</li>
                        <li><strong>Muscle guarding:</strong> Protective spasm to protect sensitive area</li>
                        <li><strong>Referred pain:</strong> From hip stiffness or sacroiliac joint</li>
                        <li><strong>Lifestyle factors:</strong> Floor sitting, long driving, poor lifting habits</li>
                    </ul>

                    <div class="red-flags">
                        <h3><i class="fas fa-exclamation-triangle"></i> Warning Signs (Red Flags) - Do NOT Ignore</h3>
                        <ul>
                            <li>Back pain after major trauma (fall/accident)</li>
                            <li>Fever, chills, unexplained illness with back pain</li>
                            <li>Unexplained weight loss</li>
                            <li>History of cancer</li>
                            <li>New bowel/bladder problems</li>
                            <li>Numbness around groin/saddle area</li>
                            <li>Progressive weakness in leg/foot drop</li>
                            <li>Severe night pain that does not change with position</li>
                        </ul>
                        <p style="margin-top: 15px; color: #dc2626; font-weight: 600;">If you have any of these, seek medical evaluation urgently!</p>
                    </div>

                    <h3><i class="fas fa-clipboard-check"></i> Self-Check Questions</h3>
                    <ul>
                        <li>Did pain start after a fall/accident?</li>
                        <li>Is pain going below the knee?</li>
                        <li>Any tingling, numbness, or burning?</li>
                        <li>Do you have weakness in leg?</li>
                        <li>Is pain severe at night?</li>
                        <li>Is pain improving within 7-14 days?</li>
                    </ul>

                    <h3><i class="fas fa-thumbs-up"></i> What Usually Helps</h3>
                    <ul>
                        <li>Staying active with safe movement (not bed rest)</li>
                        <li>Short walks</li>
                        <li>Avoiding prolonged sitting</li>
                        <li>Improving sleep and hydration</li>
                        <li>Heat therapy for stiffness</li>
                        <li>Correct lifting mechanics</li>
                    </ul>

                    <h3><i class="fas fa-phone"></i> When to Contact</h3>
                    <ul>
                        <li>Pain lasts more than 1 week</li>
                        <li>Pain keeps recurring</li>
                        <li>Pain affects prayer, sleep, job, driving</li>
                        <li>Pain radiates towards hip, leg & feet</li>
                        <li>You are afraid to move due to pain</li>
                    </ul>

                    <div style="text-align: center; margin-top: 30px;">
                        <a href="https://wa.me/923222838214" class="btn-primary" target="_blank">
                            <i class="fab fa-whatsapp"></i> WhatsApp Dr. Ahmad Raza
                        </a>
                    </div>
                </div>
            `,
            ur: `
                <div class="condition-detail" dir="rtl">
                    <h2>کمر کا درد - وجہ، خطرناک علامات اور محفوظ اگلا قدم</h2>

                    <h3><i class="fas fa-list-check"></i> عام علامات</h3>
                    <ul>
                        <li>کمر کے نچلے حصے میں درد</li>
                        <li>صبح اٹھتے اکڑاؤ</li>
                        <li>زیادہ دیر بیٹھنے/ڈرائیونگ کے بعد درد</li>
                        <li>آگے جھکنے پر درد</li>
                        <li>وزن اٹھانے یا مڑنے پر درد</li>
                        <li>زیادہ دیر کھڑے ہونے سے درد</li>
                        <li>کولہے/ٹانگ میں درد جانا</li>
                        <li>کبھی کبھی سن ہونا/جھنجھناہٹ</li>
                        <li>نماز (رکوع/سجدہ) یا فرش پر بیٹھنے سے درد</li>
                    </ul>

                    <h3><i class="fas fa-stethoscope"></i> عام وجوہات</h3>
                    <ul>
                        <li><strong>Mechanical / Overload:</strong> زیادہ کام، غلط posture، غلط lifting</li>
                        <li><strong>Disc irritation:</strong> بیٹھنا زیادہ، جھک کر وزن اٹھانا</li>
                        <li><strong>Facet joint irritation:</strong> پیچھے جھکنے سے درد، صبح اکڑاؤ</li>
                        <li><strong>Muscle spasm:</strong> body protective tightness</li>
                        <li><strong>Referred pain:</strong> کولہے یا sacroiliac joint کی وجہ سے</li>
                        <li><strong>Lifestyle factors:</strong> فرش پر بیٹھنا، لمبی ڈرائیونگ</li>
                    </ul>

                    <div class="red-flags">
                        <h3><i class="fas fa-exclamation-triangle"></i> خطرناک علامات (Red Flags) - نظر انداز نہ کریں</h3>
                        <ul>
                            <li>بڑے حادثے/گرنے کے بعد کمر میں درد</li>
                            <li>بخار، کپکپی یا بیماری کے ساتھ درد</li>
                            <li>بغیر وجہ وزن کم ہونا</li>
                            <li>کیینسر کی history</li>
                            <li>پیشاب/پاخانہ کنٹرول میں مسئلہ</li>
                            <li>groin area میں سن ہونا</li>
                            <li>ٹانگ میں کمزوری بڑھنا / foot drop</li>
                            <li>رات کو شدید درد جو position بدلنے سے بھی کم نہ ہو</li>
                        </ul>
                        <p style="margin-top: 15px; color: #dc2626; font-weight: 600;">اگر ان میں سے کوئی علامت ہو تو فوراً ڈاکٹر سے رجوع کریں!</p>
                    </div>

                    <h3><i class="fas fa-clipboard-check"></i> خود چیک کریں</h3>
                    <ul>
                        <li>کیا گرنے/حادثے کے بعد درد شروع ہوا؟</li>
                        <li>کیا درد گھٹنے سے نیچے جا رہا ہے؟</li>
                        <li>سن ہونا/جھنجھناہٹ/جلن؟</li>
                        <li>ٹانگ میں کمزوری؟</li>
                        <li>رات کو شدید درد؟</li>
                        <li>سات دن میں ٹھیک ہوا؟</li>
                    </ul>

                    <h3><i class="fas fa-thumbs-up"></i> کیا فائدہ دیتا ہے</h3>
                    <ul>
                        <li>دھیان سے حرکت کریں</li>
                        <li>کم چلیں</li>
                        <li>زیادہ دیر بیٹھنے سے پرہیز کریں</li>
                        <li>نیند بہتر کرنا</li>
                        <li>وزن اٹھانے کے طریقے کو بہتر کریں</li>
                    </ul>

                    <h3><i class="fas fa-phone"></i> کب رابطہ کریں</h3>
                    <ul>
                        <li>اگر ایک ہفتے سے زیادہ درد رہے</li>
                        <li>بار بار درد واپس آئے</li>
                        <li>نماز، نیند، کام متاثر ہو</li>
                        <li>ٹانگ میں درد آ جائے</li>
                        <li>آپ کوئی بھی حرکت سے ڈر رہے ہوں</li>
                    </ul>

                    <div style="text-align: center; margin-top: 30px;">
                        <a href="https://wa.me/923222838214" class="btn-primary" target="_blank">
                            <i class="fab fa-whatsapp"></i> Dr Ahmad Raza سے رابطہ کریں
                        </a>
                    </div>
                </div>
            `
        }
    },

    knee: {
        title: { en: 'Knee Pain', ur: 'گھٹنے کا درد' },
        content: {
            en: `
                <div class="condition-detail">
                    <h2>Knee Pain - Understand the Cause, Warning Signs & Safe Next Steps</h2>

                    <div class="modern-card">
        
        <img src="images/knee.jpg" alt="Knee">
    </div>

                    
                    
                    

                    <h3><i class="fas fa-list-check"></i> Common Symptoms</h3>
                    <ul>
                        <li>Pain while climbing stairs (up or down)</li>
                        <li>Pain while sitting-to-standing (chair/toilet)</li>
                        <li>Pain during prayer (sajdah / sitting)</li>
                        <li>Pain while squatting</li>
                        <li>Clicking/popping sounds</li>
                        <li>Swelling around knee</li>
                        <li>Knee stiffness (especially morning)</li>
                        <li>Pain after walking</li>
                        <li>Knee feels unstable / "giving way"</li>
                    </ul>

                    <h3><i class="fas fa-stethoscope"></i> Common Causes</h3>
                    <ul>
                        <li><strong>Patellofemoral pain:</strong> Kneecap overload - pain on stairs, after sitting, in squats/prayer</li>
                        <li><strong>Early osteoarthritis:</strong> After age 40 or overweight - stiffness, pain after walking</li>
                        <li><strong>Tendon overload:</strong> Patellar/quadriceps tendon - pain below kneecap, jumping/stairs pain</li>
                        <li><strong>Meniscus irritation:</strong> Pain inside knee, swelling after activity, catching sensation</li>
                        <li><strong>Weak hip control:</strong> Hidden cause - hip/glute weakness causes knee overload</li>
                        <li><strong>Foot/ankle contribution:</strong> Flat feet, weak arch control, wrong footwear</li>
                    </ul>

                    <div class="red-flags">
                        <h3><i class="fas fa-exclamation-triangle"></i> Warning Signs (Red Flags)</h3>
                        <ul>
                            <li>Knee swelling after injury</li>
                            <li>Unable to bear weight</li>
                            <li>Knee locked (cannot fully bend/straighten)</li>
                            <li>Sudden severe pain with a "pop"</li>
                            <li>Hot red knee with fever</li>
                            <li>Rapidly increasing swelling</li>
                            <li>Calf swelling + pain (blood clot suspicion)</li>
                        </ul>
                    </div>

                    <h3><i class="fas fa-thumbs-down"></i> What Usually Worsens</h3>
                    <ul>
                        <li>Deep squats repeatedly</li>
                        <li>Sitting cross-legged long time</li>
                        <li>Sudden gym exercises like heavy leg press</li>
                        <li>Ignoring swelling</li>
                        <li>Pushing through sharp pain</li>
                    </ul>

                    <h3><i class="fas fa-shield-alt"></i> Safe Next Steps</h3>
                    <ul>
                        <li><strong>Step 1:</strong> Identify the trigger (stairs? squatting? walking? gym?)</li>
                        <li><strong>Step 2:</strong> Reduce overload temporarily (not forever - only to calm irritation)</li>
                        <li><strong>Step 3:</strong> Observe pattern for 7 days - Is swelling increasing? Is pain improving?</li>
                        <li><strong>Step 4:</strong> Seek assessment if pain persists</li>
                    </ul>

                    <div style="text-align: center; margin-top: 30px;">
                        <a href="https://wa.me/923222838214" class="btn-primary" target="_blank">
                            <i class="fab fa-whatsapp"></i> WhatsApp Dr. Ahmed Raza
                        </a>
                    </div>
                </div>
            `,
            ur: `
                <div class="condition-detail" dir="rtl">
                    <h2>گھٹنے کا درد - وجہ، خطرناک علامات اور محفوظ اگلا قدم</h2>

                    <h3><i class="fas fa-list-check"></i> عام علامات</h3>
                    <ul>
                        <li>سیڑھیاں چڑھتے یا اترتے درد</li>
                        <li>بیٹھنے کے بعد اٹھتے درد</li>
                        <li>نماز میں (سجدہ/تشہد) میں درد</li>
                        <li>اسکواٹ میں درد</li>
                        <li>گھٹنوں میں سے آواز آنا</li>
                        <li>سوجن</li>
                        <li>صبح اکڑاؤ ہونا</li>
                        <li>چلنے کے بعد درد ہونا</li>
                        <li>گھٹنے کے آگے یا اندر درد ہونا</li>
                    </ul>

                    <h3><i class="fas fa-stethoscope"></i> عام وجوہات</h3>
                    <ul>
                        <li><strong>Patellofemoral pain:</strong> سیڑھیاں اترنے یا چڑھنے میں درد ہونا، بیٹھنے کے بعد درد</li>
                        <li><strong>Early osteoarthritis:</strong> اکڑاٰو، چلنے کے بعد درد، کبھی سوجن</li>
                        <li><strong>Tendon overload:</strong> گھٹنوں کے عین نیچے درد ہونا، سیڑھیاں اترنے یا چڑھنے میں بڑھنا</li>
                        <li><strong>Meniscus irritation:</strong> اندرونی حصے میں درد ہونا، کسی کام کے بعد سوجن ہونا</li>
                        <li><strong>Hip weakness:</strong> کولہے کے پٹھے کمزور ہونے کی وجہ سے گھٹنوں میں وزن بڑھ جاتا ہے</li>
                        <li><strong>Foot/ankle:</strong> فلیٹ فٹ، کمزور arch control، غلط جوتے</li>
                    </ul>

                    <div class="red-flags">
                        <h3><i class="fas fa-exclamation-triangle"></i> خطرناک علامات</h3>
                        <ul>
                            <li>چوٹ کے بعد سوجن</li>
                            <li>وزن نہ ڈال سکنا</li>
                            <li>گھٹنوں کو بلکل ہلا نہ پانا</li>
                            <li>گھٹنوں میں آواز کے ساتھ شدید درد ہونا</li>
                            <li>بخار کے ساتھ گرم سرخ گھٹنا</li>
                            <li>تیزی سے بڑھتی سوجن</li>
                            <li>پنڈلی میں درد/سوجن</li>
                        </ul>
                    </div>

                    <h3><i class="fas fa-thumbs-down"></i> اور کیا نقصان</h3>
                    <ul>
                        <li>غلط ورزش کرنا</li>
                        <li>سوجن کو نظر انداز کرنا</li>
                        <li>چبھن ہونا</li>
                    </ul>

                    <h3><i class="fas fa-shield-alt"></i> محفوظ اگلا قدم</h3>
                    <ul>
                        <li>بوجھ کم کریں</li>
                        <li>7 دن میں درد کم نہ ہونے کی صورت میں رابطہ کریں</li>
                        <li>اگر مسئلہ رہے تو بروقت تشخیص ضروری ہے</li>
                    </ul>

                    <div style="text-align: center; margin-top: 30px;">
                        <a href="https://wa.me/923222838214" class="btn-primary" target="_blank">
                            <i class="fab fa-whatsapp"></i> رہنمائی کے لیے رابطہ کریں
                        </a>
                    </div>
                </div>
            `
        }
    },

    neck: {
        title: {
            en: 'Neck Pain',
            ur: 'گردن کا درد'
        },
        content: {
            en: `
        <div class="condition-detail">
            <h2>Neck Pain Is Common in Modern Life.<br>But It Is Not “Normal.”</h2>

            <p><strong>Most neck pain is related to posture, load, and muscle control — not permanent damage.</strong></p>

            <img src="images/neck.jpg" alt="Dr Ahmed Raza">

            <h3>What People Usually Think</h3>
            <ul>
                <li>My pillow is the problem</li>
                <li>My bone is out of place</li>
                <li>I have cervical spondylosis</li>
                <li>I should avoid moving my neck</li>
            </ul>

            <h3>What Actually Happens</h3>
            <ul>
                <li>Forward head posture</li>
                <li>Weak deep neck muscles</li>
                <li>Poor shoulder stability</li>
                <li>Stress related muscle tension</li>
                <li>Sudden overload (gym, long driving)</li>
            </ul>

            <div class="red-flags">
                <h3>When It May Be Serious (Red Flags)</h3>
                <ul>
                    <li>Severe trauma</li>
                    <li>Progressive arm weakness</li>
                    <li>Loss of coordination</li>
                    <li>Persistent numbness in both arms</li>
                    <li>Fever with neck stiffness</li>
                </ul>
            </div>

            <h3>What Proper Rehabilitation Looks Like</h3>
            <ul>
                <li>Posture correction</li>
                <li>Motor control training</li>
                <li>Shoulder strengthening</li>
                <li>Gradual load exposure</li>
            </ul>

            <div style="text-align:center;margin-top:30px;">
                <a href="https://wa.me/923222838214" class="btn-primary" target="_blank">
                    <i class="fab fa-whatsapp"></i> WhatsApp Dr. Ahmed Raza
                </a>
            </div>
        </div>
        `,
            ur: `
        <div class="condition-detail" dir="rtl">
            <h2>گردن کا درد عام ہے، مگر نارمل نہیں</h2>

            <p><strong>زیادہ تر گردن کا درد پوسچر اور پٹھوں کی کمزوری کی وجہ سے ہوتا ہے</strong></p>

            <img src="images/neck-illustration.png" alt="گردن کا درد" class="condition-image">

            <h3>لوگ کیا سمجھتے ہیں</h3>
            <ul>
                <li>تکیہ خراب ہے</li>
                <li>ہڈی اپنی جگہ سے ہٹ گئی ہے</li>
                <li>cervical spondylosis ہے</li>
                <li>گردن ہلانی نہیں چاہیے</li>
            </ul>

            <h3>اصل مسئلہ کیا ہوتا ہے</h3>
            <ul>
                <li>آگے کو جھکی ہوئی گردن</li>
                <li>گردن کے اندرونی پٹھے کمزور</li>
                <li>کندھوں کی کمزوری</li>
                <li>ذہنی دباؤ</li>
                <li>اچانک زیادہ بوجھ</li>
            </ul>

            <div class="red-flags">
                <h3>خطرناک علامات</h3>
                <ul>
                    <li>حادثہ</li>
                    <li>بازوؤں میں کمزوری</li>
                    <li>چکر یا توازن کا مسئلہ</li>
                    <li>دونوں بازوؤں میں سن ہونا</li>
                    <li>بخار کے ساتھ اکڑاؤ</li>
                </ul>
            </div>

            <h3>صحیح علاج کی سمت</h3>
            <ul>
                <li>پوسچر درست کرنا</li>
                <li>کنٹرولڈ ایکسرسائز</li>
                <li>کندھوں کو مضبوط بنانا</li>
                <li>آہستہ آہستہ لوڈ بڑھانا</li>
            </ul>

            <div style="text-align:center;margin-top:30px;">
                <a href="https://wa.me/923222838214" class="btn-primary" target="_blank">
                    <i class="fab fa-whatsapp"></i> رہنمائی کے لیے رابطہ کریں
                </a>
            </div>
        </div>
        `
        }
    },




    sciatica: {
        title: { en: 'Sciatica', ur: 'سائٹیکا درد' },
        content: {
            en: `
            <div class="condition-detail">
                <h2>Sciatica - Understand the Cause, Warning Signs & Safe Next Steps</h2>


                <img src="images/sciatica.jpg" alt="Dr Ahmed Raza">

                <h3><i class="fas fa-list-check"></i> Common Symptoms</h3>
                <ul>
                    <li>Pain starting in lower back going to buttock</li>
                    <li>Pain traveling down the leg (sometimes to foot)</li>
                    <li>Burning or electric shock type pain</li>
                    <li>Tingling or numbness in leg</li>
                    <li>Pain worse while sitting</li>
                    <li>Pain during bending forward</li>
                    <li>Weakness in leg (sometimes)</li>
                    <li>Pain increases with coughing or sneezing</li>
                </ul>

                <h3><i class="fas fa-stethoscope"></i> Common Causes</h3>
                <ul>
                    <li><strong>Disc irritation:</strong> Most common cause</li>
                    <li><strong>Nerve sensitivity:</strong> Nerve becomes irritated, not always compressed</li>
                    <li><strong>Prolonged sitting:</strong> Office work / driving</li>
                    <li><strong>Sudden heavy lifting:</strong> Improper technique</li>
                    <li><strong>Poor movement control:</strong> Weak core and hip muscles</li>
                    <li><strong>Fear of movement:</strong> Avoiding activity makes it worse</li>
                </ul>

                <div class="red-flags">
                    <h3><i class="fas fa-exclamation-triangle"></i> Warning Signs (Red Flags)</h3>
                    <ul>
                        <li>Loss of bowel or bladder control</li>
                        <li>Numbness in groin/saddle area</li>
                        <li>Severe progressive leg weakness</li>
                        <li>Pain after major accident</li>
                        <li>Fever with back pain</li>
                        <li>Unexplained weight loss</li>
                    </ul>
                </div>

                <h3><i class="fas fa-thumbs-down"></i> What Usually Worsens</h3>
                <ul>
                    <li>Long sitting without breaks</li>
                    <li>Complete bed rest</li>
                    <li>Heavy forward bending</li>
                    <li>Lifting with rounded back</li>
                    <li>Ignoring gradual weakness</li>
                </ul>

                <h3><i class="fas fa-shield-alt"></i> Safe Next Steps</h3>
                <ul>
                    <li><strong>Step 1:</strong> Stay active (avoid bed rest)</li>
                    <li><strong>Step 2:</strong> Short frequent walks</li>
                    <li><strong>Step 3:</strong> Reduce prolonged sitting</li>
                    <li><strong>Step 4:</strong> Seek assessment if symptoms persist beyond 1-2 weeks</li>
                </ul>

                <div style="text-align: center; margin-top: 30px;">
                    <a href="https://wa.me/923222838214" class="btn-primary" target="_blank">
                        <i class="fab fa-whatsapp"></i> WhatsApp Dr. Ahmed Raza
                    </a>
                </div>
            </div>
        `,
            ur: `
            <div class="condition-detail" dir="rtl">
                <h2>سائٹیکا - وجہ، خطرناک علامات اور محفوظ اگلا قدم</h2>

                <h3><i class="fas fa-list-check"></i> عام علامات</h3>
                <ul>
                    <li>کمر سے کولہے اور ٹانگ تک درد جانا</li>
                    <li>ٹانگ میں جلن یا بجلی جیسا درد</li>
                    <li>سن ہونا یا جھنجھناہٹ</li>
                    <li>زیادہ دیر بیٹھنے سے درد بڑھنا</li>
                    <li>آگے جھکنے سے درد بڑھنا</li>
                    <li>کبھی ٹانگ میں کمزوری</li>
                    <li>کھانسنے یا چھینکنے سے درد بڑھنا</li>
                </ul>

                <h3><i class="fas fa-stethoscope"></i> عام وجوہات</h3>
                <ul>
                    <li><strong>Disc irritation:</strong> سب سے عام وجہ</li>
                    <li><strong>Nerve sensitivity:</strong> عصب حساس ہو جاتا ہے</li>
                    <li><strong>زیادہ بیٹھنا:</strong> دفتر یا ڈرائیونگ</li>
                    <li><strong>غلط طریقے سے وزن اٹھانا</strong></li>
                    <li><strong>کمزور core اور hip muscles</strong></li>
                    <li><strong>حرکت سے ڈرنا</strong></li>
                </ul>

                <div class="red-flags">
                    <h3><i class="fas fa-exclamation-triangle"></i> خطرناک علامات</h3>
                    <ul>
                        <li>پیشاب یا پاخانے پر کنٹرول ختم ہونا</li>
                        <li>groin area میں سن ہونا</li>
                        <li>ٹانگ میں بڑھتی ہوئی کمزوری</li>
                        <li>حادثے کے بعد شدید درد</li>
                        <li>بخار کے ساتھ کمر درد</li>
                        <li>بغیر وجہ وزن کم ہونا</li>
                    </ul>
                </div>

                <h3><i class="fas fa-thumbs-down"></i> کن چیزوں سے درد بڑھتا ہے</h3>
                <ul>
                    <li>زیادہ دیر بیٹھنا</li>
                    <li>مکمل آرام کرنا (bed rest)</li>
                    <li>آگے زیادہ جھکنا</li>
                    <li>غلط طریقے سے وزن اٹھانا</li>
                </ul>

                <h3><i class="fas fa-shield-alt"></i> محفوظ اگلا قدم</h3>
                <ul>
                    <li>مکمل آرام نہ کریں، ہلکی حرکت جاری رکھیں</li>
                    <li>چھوٹے چھوٹے وقفوں سے چلیں</li>
                    <li>زیادہ دیر بیٹھنے سے پرہیز کریں</li>
                    <li>اگر درد برقرار رہے تو رہنمائی حاصل کریں</li>
                </ul>

                <div style="text-align: center; margin-top: 30px;">
                    <a href="https://wa.me/923222838214" class="btn-primary" target="_blank">
                        <i class="fab fa-whatsapp"></i> رہنمائی کے لیے رابطہ کریں
                    </a>
                </div>
            </div>
        `
        }
    },

    shoulder: {
        title: { en: 'Shoulder Pain', ur: 'کندھے کا درد' },
        content: {
            en: `
            <div class="condition-detail">
                <h2>Shoulder Pain - Understand the Cause, Warning Signs & Safe Next Steps</h2>

                <h3><i class="fas fa-list-check"></i> Common Symptoms</h3>
                <ul>
                    <li>Pain when lifting arm overhead</li>
                    <li>Pain while reaching behind back</li>
                    <li>Difficulty wearing shirt or combing hair</li>
                    <li>Night pain while lying on shoulder</li>
                    <li>Weakness while lifting objects</li>
                    <li>Clicking or catching sensation</li>
                    <li>Stiffness in shoulder movement</li>
                    <li>Pain during gym exercises</li>
                </ul>

                <h3><i class="fas fa-stethoscope"></i> Common Causes</h3>
                <ul>
                    <li><strong>Rotator cuff irritation:</strong> Most common cause</li>
                    <li><strong>Shoulder impingement:</strong> Pain during overhead movement</li>
                    <li><strong>Frozen shoulder:</strong> Progressive stiffness</li>
                    <li><strong>Muscle imbalance:</strong> Weak upper back muscles</li>
                    <li><strong>Postural overload:</strong> Rounded shoulders</li>
                    <li><strong>Sudden overload:</strong> Heavy lifting or gym strain</li>
                </ul>

                <div class="red-flags">
                    <h3><i class="fas fa-exclamation-triangle"></i> Warning Signs (Red Flags)</h3>
                    <ul>
                        <li>Severe trauma or fall</li>
                        <li>Sudden inability to lift arm</li>
                        <li>Visible deformity</li>
                        <li>High fever with shoulder pain</li>
                        <li>Progressive unexplained weakness</li>
                        <li>Unexplained weight loss</li>
                    </ul>
                </div>

                <h3><i class="fas fa-thumbs-down"></i> What Usually Worsens</h3>
                <ul>
                    <li>Ignoring early pain</li>
                    <li>Heavy overhead lifting</li>
                    <li>Complete rest for long time</li>
                    <li>Poor posture during desk work</li>
                    <li>Random aggressive stretching</li>
                </ul>

                <h3><i class="fas fa-shield-alt"></i> Safe Next Steps</h3>
                <ul>
                    <li><strong>Step 1:</strong> Reduce painful overhead load temporarily</li>
                    <li><strong>Step 2:</strong> Gentle controlled movement</li>
                    <li><strong>Step 3:</strong> Strengthen upper back and rotator cuff</li>
                    <li><strong>Step 4:</strong> Seek professional guidance if persistent</li>
                </ul>

                <div style="text-align: center; margin-top: 30px;">
                    <a href="https://wa.me/923222838214" class="btn-primary" target="_blank">
                        <i class="fab fa-whatsapp"></i> WhatsApp for Guidance
                    </a>
                </div>
            </div>
        `,
            ur: `
            <div class="condition-detail" dir="rtl">
                <h2>کندھے کا درد - وجہ، خطرناک علامات اور محفوظ اگلا قدم</h2>

                <h3><i class="fas fa-list-check"></i> عام علامات</h3>
                <ul>
                    <li>بازو اوپر اٹھانے میں درد</li>
                    <li>پیچھے کی طرف ہاتھ لے جانے میں درد</li>
                    <li>کپڑے پہننے یا بال بنانے میں مشکل</li>
                    <li>رات کو سوتے وقت درد</li>
                    <li>وزن اٹھانے میں کمزوری</li>
                    <li>کندھے میں آواز یا اٹکنا</li>
                    <li>کندھے کی حرکت میں اکڑاؤ</li>
                    <li>جم میں ورزش کے دوران درد</li>
                </ul>

                <h3><i class="fas fa-stethoscope"></i> عام وجوہات</h3>
                <ul>
                    <li><strong>Rotator cuff irritation:</strong> سب سے عام وجہ</li>
                    <li><strong>Shoulder impingement:</strong> بازو اوپر کرنے میں درد</li>
                    <li><strong>Frozen shoulder:</strong> حرکت کم ہونا</li>
                    <li><strong>Muscle imbalance:</strong> اوپری کمر کے مسلز کمزور ہونا</li>
                    <li><strong>غلط پوسچر:</strong> کندھے آگے کی طرف جھک جانا</li>
                    <li><strong>اچانک بوجھ:</strong> زیادہ وزن اٹھانا</li>
                </ul>

                <div class="red-flags">
                    <h3><i class="fas fa-exclamation-triangle"></i> خطرناک علامات</h3>
                    <ul>
                        <li>حادثے کے بعد شدید درد</li>
                        <li>بازو بالکل نہ اٹھا سکنا</li>
                        <li>واضح شکل میں تبدیلی</li>
                        <li>بخار کے ساتھ کندھے کا درد</li>
                        <li>بغیر وجہ کمزوری بڑھنا</li>
                        <li>بغیر وجہ وزن کم ہونا</li>
                    </ul>
                </div>

                <h3><i class="fas fa-thumbs-down"></i> کن چیزوں سے درد بڑھتا ہے</h3>
                <ul>
                    <li>شروع کے درد کو نظر انداز کرنا</li>
                    <li>اوپر کی طرف زیادہ وزن اٹھانا</li>
                    <li>لمبے عرصے تک مکمل آرام</li>
                    <li>غلط پوسچر میں کام کرنا</li>
                    <li>اچانک سخت اسٹریچنگ کرنا</li>
                </ul>

                <h3><i class="fas fa-shield-alt"></i> محفوظ اگلا قدم</h3>
                <ul>
                    <li>درد والی حرکت کو عارضی کم کریں</li>
                    <li>ہلکی کنٹرولڈ موومنٹ جاری رکھیں</li>
                    <li>اوپری کمر اور کندھے کے مسلز مضبوط کریں</li>
                    <li>اگر درد برقرار رہے تو رہنمائی حاصل کریں</li>
                </ul>

                <div style="text-align: center; margin-top: 30px;">
                    <a href="https://wa.me/923222838214" class="btn-primary" target="_blank">
                        <i class="fab fa-whatsapp"></i> رہنمائی کے لیے رابطہ کریں
                    </a>
                </div>
            </div>
        `
        }
    },

    heel: {
        title: { en: 'Heel Pain', ur: 'ایڑی کا درد' },
        content: {
            en: `
            <div class="condition-detail">
                <h2>Heel Pain – Understand the Cause, Warning Signs & Safe Next Steps</h2>

                <h3><i class="fas fa-list-check"></i> Common Symptoms</h3>
                <ul>
                    <li>Pain under the heel (especially first steps in morning)</li>
                    <li>Sharp pain after long sitting</li>
                    <li>Pain after prolonged standing</li>
                    <li>Pain during walking or running</li>
                    <li>Tight calf muscles</li>
                    <li>Heel tenderness when pressed</li>
                    <li>Pain that improves slightly with movement</li>
                    <li>Burning sensation under heel</li>
                </ul>

                <h3><i class="fas fa-stethoscope"></i> Common Causes</h3>
                <ul>
                    <li><strong>Plantar Fasciitis:</strong> Most common cause – pain with first morning steps</li>
                    <li><strong>Heel Fat Pad Irritation:</strong> Pain directly under heel, worse on hard surfaces</li>
                    <li><strong>Achilles Tendon Overload:</strong> Pain at back of heel</li>
                    <li><strong>Calf Tightness:</strong> Increased heel strain due to reduced ankle mobility</li>
                    <li><strong>Improper Footwear:</strong> Flat shoes or worn-out soles</li>
                    <li><strong>Sudden Activity Increase:</strong> Long walks, running, gym overload</li>
                </ul>

                <div class="red-flags">
                    <h3><i class="fas fa-exclamation-triangle"></i> Warning Signs (Red Flags)</h3>
                    <ul>
                        <li>Severe swelling after injury</li>
                        <li>Unable to bear weight</li>
                        <li>Sudden sharp pain with a snap sensation</li>
                        <li>Persistent night pain</li>
                        <li>Red, hot heel with fever</li>
                        <li>Numbness or tingling in foot</li>
                    </ul>
                </div>

                <h3><i class="fas fa-thumbs-down"></i> What Usually Worsens</h3>
                <ul>
                    <li>Walking barefoot on hard floor</li>
                    <li>Sudden long-distance walking</li>
                    <li>Ignoring early morning pain</li>
                    <li>Using very soft or very flat footwear</li>
                    <li>Pushing through sharp pain</li>
                </ul>

                <h3><i class="fas fa-shield-alt"></i> Safe Next Steps</h3>
                <ul>
                    <li><strong>Step 1:</strong> Reduce overload temporarily (avoid excessive walking)</li>
                    <li><strong>Step 2:</strong> Use supportive footwear</li>
                    <li><strong>Step 3:</strong> Start gradual calf and foot strengthening</li>
                    <li><strong>Step 4:</strong> Seek assessment if pain persists beyond 1–2 weeks</li>
                </ul>

                <div style="text-align: center; margin-top: 30px;">
                    <a href="https://wa.me/923222838214" class="btn-primary" target="_blank">
                        <i class="fab fa-whatsapp"></i> WhatsApp for Guidance
                    </a>
                </div>
            </div>
        `,
            ur: `
            <div class="condition-detail" dir="rtl">
                <h2>ایڑی کا درد – وجہ، خطرناک علامات اور محفوظ اگلا قدم</h2>

                <h3><i class="fas fa-list-check"></i> عام علامات</h3>
                <ul>
                    <li>صبح کے پہلے قدم پر ایڑی میں درد</li>
                    <li>زیادہ دیر بیٹھنے کے بعد اٹھتے وقت درد</li>
                    <li>زیادہ دیر کھڑے رہنے پر درد</li>
                    <li>چلنے یا دوڑنے میں درد</li>
                    <li>پنڈلی کے پٹھوں میں سختی</li>
                    <li>ایڑی دبانے پر تکلیف</li>
                    <li>چلنے سے تھوڑا آرام آنا</li>
                    <li>جلن کا احساس</li>
                </ul>

                <h3><i class="fas fa-stethoscope"></i> عام وجوہات</h3>
                <ul>
                    <li><strong>Plantar Fasciitis:</strong> سب سے عام وجہ – صبح کے پہلے قدم میں درد</li>
                    <li><strong>Heel Fat Pad Irritation:</strong> سخت فرش پر زیادہ درد</li>
                    <li><strong>Achilles Tendon Overload:</strong> ایڑی کے پچھلے حصے میں درد</li>
                    <li><strong>Calf Tightness:</strong> پنڈلی کی سختی کی وجہ سے ایڑی پر زیادہ دباؤ</li>
                    <li><strong>غلط جوتے:</strong> فلیٹ یا گھسے ہوئے جوتے</li>
                    <li><strong>اچانک زیادہ چلنا:</strong> لمبی واک یا جم اوورلوڈ</li>
                </ul>

                <div class="red-flags">
                    <h3><i class="fas fa-exclamation-triangle"></i> خطرناک علامات</h3>
                    <ul>
                        <li>چوٹ کے بعد شدید سوجن</li>
                        <li>وزن نہ ڈال سکنا</li>
                        <li>اچانک شدید درد کے ساتھ آواز آنا</li>
                        <li>رات میں مستقل درد</li>
                        <li>بخار کے ساتھ گرم سرخ ایڑی</li>
                        <li>پاؤں میں سن ہونا</li>
                    </ul>
                </div>

                <h3><i class="fas fa-thumbs-down"></i> اور کیا نقصان بڑھاتا ہے</h3>
                <ul>
                    <li>ننگے پاؤں سخت فرش پر چلنا</li>
                    <li>اچانک لمبی واک</li>
                    <li>صبح کے درد کو نظر انداز کرنا</li>
                    <li>بہت نرم یا بالکل فلیٹ جوتے</li>
                    <li>تیز درد کے باوجود چلتے رہنا</li>
                </ul>

                <h3><i class="fas fa-shield-alt"></i> محفوظ اگلا قدم</h3>
                <ul>
                    <li>عارضی طور پر دباؤ کم کریں</li>
                    <li>اچھے سپورٹ والے جوتے پہنیں</li>
                    <li>آہستہ آہستہ مضبوطی کی ورزش شروع کریں</li>
                    <li>اگر 1–2 ہفتے میں بہتر نہ ہو تو معائنہ کروائیں</li>
                </ul>

                <div style="text-align: center; margin-top: 30px;">
                    <a href="https://wa.me/923222838214" class="btn-primary" target="_blank">
                        <i class="fab fa-whatsapp"></i> رہنمائی کے لیے رابطہ کریں
                    </a>
                </div>
            </div>
        `
        }
    },

    flatfeet: {
        title: { en: 'Flat Feet', ur: 'چپٹے پاؤں' },
        content: {
            en: `
            <div class="condition-detail">
                <h2>Flat Feet – Understand the Cause, Warning Signs & Safe Next Steps</h2>

                <h3><i class="fas fa-list-check"></i> Common Symptoms</h3>
                <ul>
                    <li>Foot arch appears low or completely flat</li>
                    <li>Pain in inner side of foot or ankle</li>
                    <li>Heel pain after long standing</li>
                    <li>Foot fatigue during walking</li>
                    <li>Swelling near ankle</li>
                    <li>Knee or lower back discomfort</li>
                    <li>Shoes wearing out unevenly</li>
                </ul>

                <h3><i class="fas fa-stethoscope"></i> Common Causes</h3>
                <ul>
                    <li><strong>Genetic Factors:</strong> Born with low arch</li>
                    <li><strong>Posterior Tibial Tendon Weakness</strong></li>
                    <li><strong>Obesity:</strong> Increased load on feet</li>
                    <li><strong>Pregnancy-related changes</strong></li>
                    <li><strong>Improper Footwear</strong></li>
                    <li><strong>Age-related ligament laxity</strong></li>
                </ul>

                <div class="red-flags">
                    <h3><i class="fas fa-exclamation-triangle"></i> Warning Signs (Red Flags)</h3>
                    <ul>
                        <li>Sudden collapse of arch in adulthood</li>
                        <li>Severe swelling and redness</li>
                        <li>Unable to stand on toes</li>
                        <li>Severe ankle instability</li>
                        <li>Persistent pain despite rest</li>
                    </ul>
                </div>

                <h3><i class="fas fa-thumbs-down"></i> What Usually Worsens</h3>
                <ul>
                    <li>Standing for long hours</li>
                    <li>Wearing flat, unsupportive shoes</li>
                    <li>Sudden increase in activity</li>
                    <li>Ignoring ankle weakness</li>
                </ul>

                <h3><i class="fas fa-shield-alt"></i> Safe Next Steps</h3>
                <ul>
                    <li><strong>Step 1:</strong> Use arch-support footwear</li>
                    <li><strong>Step 2:</strong> Start foot strengthening exercises</li>
                    <li><strong>Step 3:</strong> Improve calf flexibility</li>
                    <li><strong>Step 4:</strong> Seek professional assessment if pain persists</li>
                </ul>

                <div style="text-align: center; margin-top: 30px;">
                    <a href="https://wa.me/923222838214" class="btn-primary" target="_blank">
                        <i class="fab fa-whatsapp"></i> WhatsApp for Guidance
                    </a>
                </div>
            </div>
        `,
            ur: `
            <div class="condition-detail" dir="rtl">
                <h2>چپٹے پاؤں – وجہ، خطرناک علامات اور محفوظ اگلا قدم</h2>

                <h3><i class="fas fa-list-check"></i> عام علامات</h3>
                <ul>
                    <li>پاؤں کی محراب کم یا بالکل نہ ہونا</li>
                    <li>پاؤں کے اندرونی حصے یا ٹخنے میں درد</li>
                    <li>زیادہ دیر کھڑے رہنے کے بعد ایڑی میں درد</li>
                    <li>چلنے میں جلدی تھکن</li>
                    <li>ٹخنے کے پاس سوجن</li>
                    <li>گھٹنے یا کمر میں تکلیف</li>
                    <li>جوتے کا ایک طرف سے زیادہ گھسنا</li>
                </ul>

                <h3><i class="fas fa-stethoscope"></i> عام وجوہات</h3>
                <ul>
                    <li><strong>پیدائشی کم محراب</strong></li>
                    <li><strong>ٹینڈن کی کمزوری</strong></li>
                    <li><strong>زیادہ وزن</strong></li>
                    <li><strong>حمل کے دوران تبدیلیاں</strong></li>
                    <li><strong>غلط جوتے</strong></li>
                    <li><strong>عمر کے ساتھ رباط کی کمزوری</strong></li>
                </ul>

                <div class="red-flags">
                    <h3><i class="fas fa-exclamation-triangle"></i> خطرناک علامات</h3>
                    <ul>
                        <li>بالغ عمر میں اچانک محراب کا گر جانا</li>
                        <li>شدید سوجن اور سرخی</li>
                        <li>پنجوں پر کھڑے نہ ہو پانا</li>
                        <li>ٹخنے کی شدید کمزوری</li>
                        <li>آرام کے باوجود مسلسل درد</li>
                    </ul>
                </div>

                <h3><i class="fas fa-thumbs-down"></i> اور کیا نقصان بڑھاتا ہے</h3>
                <ul>
                    <li>زیادہ دیر کھڑے رہنا</li>
                    <li>فلیٹ اور بغیر سپورٹ جوتے</li>
                    <li>اچانک زیادہ چلنا</li>
                    <li>ٹخنے کی کمزوری کو نظر انداز کرنا</li>
                </ul>

                <h3><i class="fas fa-shield-alt"></i> محفوظ اگلا قدم</h3>
                <ul>
                    <li>Arch-support والے جوتے استعمال کریں</li>
                    <li>پاؤں کی مضبوطی کی ورزش شروع کریں</li>
                    <li>پنڈلی کی flexibility بہتر کریں</li>
                    <li>اگر درد برقرار رہے تو ماہر سے مشورہ کریں</li>
                </ul>

                <div style="text-align: center; margin-top: 30px;">
                    <a href="https://wa.me/923222838214" class="btn-primary" target="_blank">
                        <i class="fab fa-whatsapp"></i> رہنمائی کے لیے رابطہ کریں
                    </a>
                </div>
            </div>
        `
        }
    },
    posture: {
        title: { en: 'Posture & Movement', ur: 'پوسچر اور حرکت' },
        content: {
            en: `
            <div class="condition-detail">
                <h2>Posture & Movement – Understand the Cause, Warning Signs & Safe Next Steps</h2>

                <h3><i class="fas fa-list-check"></i> Common Signs</h3>
                <ul>
                    <li>Rounded shoulders or forward head posture</li>
                    <li>Slouching while sitting</li>
                    <li>Neck or back discomfort after long sitting</li>
                    <li>Frequent stiffness in upper or lower back</li>
                    <li>Feeling weak during lifting tasks</li>
                    <li>Uneven weight distribution while standing</li>
                    <li>Early fatigue during daily activities</li>
                </ul>

                <h3><i class="fas fa-stethoscope"></i> Common Causes</h3>
                <ul>
                    <li><strong>Prolonged Sitting:</strong> Desk work, mobile use</li>
                    <li><strong>Poor Ergonomics:</strong> Incorrect chair or screen height</li>
                    <li><strong>Muscle Imbalance:</strong> Weak core and glute muscles</li>
                    <li><strong>Lack of Movement:</strong> Sedentary lifestyle</li>
                    <li><strong>Improper Lifting Technique</strong></li>
                    <li><strong>Stress-related muscle tension</strong></li>
                </ul>

                <div class="red-flags">
                    <h3><i class="fas fa-exclamation-triangle"></i> Warning Signs (Red Flags)</h3>
                    <ul>
                        <li>Severe pain after trauma</li>
                        <li>Progressive weakness in arms or legs</li>
                        <li>Loss of balance or coordination</li>
                        <li>Numbness or tingling in limbs</li>
                        <li>Unexplained weight loss with back pain</li>
                    </ul>
                </div>

                <h3><i class="fas fa-thumbs-down"></i> What Usually Worsens</h3>
                <ul>
                    <li>Sitting for long hours without breaks</li>
                    <li>Ignoring early stiffness</li>
                    <li>Sudden intense gym activity</li>
                    <li>Using mobile phone with head down for long time</li>
                    <li>Avoiding movement due to fear of pain</li>
                </ul>

                <h3><i class="fas fa-shield-alt"></i> Safe Next Steps</h3>
                <ul>
                    <li><strong>Step 1:</strong> Assess posture and daily habits</li>
                    <li><strong>Step 2:</strong> Improve workstation setup</li>
                    <li><strong>Step 3:</strong> Start core and postural strengthening</li>
                    <li><strong>Step 4:</strong> Gradually increase activity tolerance</li>
                </ul>

                <div style="text-align: center; margin-top: 30px;">
                    <a href="https://wa.me/923222838214" class="btn-primary" target="_blank">
                        <i class="fab fa-whatsapp"></i> WhatsApp for Guidance
                    </a>
                </div>
            </div>
        `,
            ur: `
            <div class="condition-detail" dir="rtl">
                <h2>پوسچر اور حرکت – وجہ، خطرناک علامات اور محفوظ اگلا قدم</h2>

                <h3><i class="fas fa-list-check"></i> عام نشانیاں</h3>
                <ul>
                    <li>کندھوں کا آگے جھک جانا</li>
                    <li>بیٹھتے وقت کمر کا جھک جانا</li>
                    <li>زیادہ دیر بیٹھنے کے بعد گردن یا کمر میں درد</li>
                    <li>اوپر یا نیچے کی کمر میں اکڑاؤ</li>
                    <li>وزن اٹھاتے وقت کمزوری محسوس ہونا</li>
                    <li>کھڑے ہوتے وقت وزن کا غیر متوازن ہونا</li>
                    <li>روزمرہ کاموں میں جلدی تھکن</li>
                </ul>

                <h3><i class="fas fa-stethoscope"></i> عام وجوہات</h3>
                <ul>
                    <li><strong>زیادہ دیر بیٹھنا</strong></li>
                    <li><strong>غلط بیٹھنے کا انداز</strong></li>
                    <li><strong>پٹھوں کی کمزوری</strong></li>
                    <li><strong>حرکت کی کمی</strong></li>
                    <li><strong>غلط طریقے سے وزن اٹھانا</strong></li>
                    <li><strong>ذہنی دباؤ کی وجہ سے پٹھوں کا تناؤ</strong></li>
                </ul>

                <div class="red-flags">
                    <h3><i class="fas fa-exclamation-triangle"></i> خطرناک علامات</h3>
                    <ul>
                        <li>چوٹ کے بعد شدید درد</li>
                        <li>بازو یا ٹانگ میں بڑھتی کمزوری</li>
                        <li>توازن خراب ہونا</li>
                        <li>ہاتھ یا پاؤں میں سن ہونا</li>
                        <li>بلا وجہ وزن کم ہونا</li>
                    </ul>
                </div>

                <h3><i class="fas fa-thumbs-down"></i> اور کیا نقصان بڑھاتا ہے</h3>
                <ul>
                    <li>بغیر وقفے کے زیادہ دیر بیٹھنا</li>
                    <li>ابتدائی اکڑاؤ کو نظر انداز کرنا</li>
                    <li>اچانک سخت ورزش شروع کرنا</li>
                    <li>زیادہ دیر موبائل نیچے دیکھ کر استعمال کرنا</li>
                    <li>درد کے خوف سے حرکت سے گریز کرنا</li>
                </ul>

                <h3><i class="fas fa-shield-alt"></i> محفوظ اگلا قدم</h3>
                <ul>
                    <li>روزمرہ پوسچر کا جائزہ لیں</li>
                    <li>کام کی جگہ کو بہتر بنائیں</li>
                    <li>کور اور پوسچر مضبوطی کی ورزش شروع کریں</li>
                    <li>آہستہ آہستہ سرگرمی بڑھائیں</li>
                </ul>

                <div style="text-align: center; margin-top: 30px;">
                    <a href="https://wa.me/923222838214" class="btn-primary" target="_blank">
                        <i class="fab fa-whatsapp"></i> رہنمائی کے لیے رابطہ کریں
                    </a>
                </div>
            </div>
        `
        }
    },
    rheumatoid: {
        title: { en: 'Rheumatoid Arthritis', ur: 'رومیٹائڈ آرتھرائٹس' },
        content: {
            en: `
            <div class="condition-detail">
                <h2>Rheumatoid Arthritis – Understand the Cause, Warning Signs & Safe Next Steps</h2>       
                <h3><i class="fas fa-list-check"></i>When the Body’s Immune System Affects the Joints</h3>
                <ul>
                    <li>Rheumatoid Arthritis (RA) is a chronic autoimmune condition in which the body’s immune system mistakenly attacks the lining of the joints.</li> 
                    <li>This leads to inflammation, pain, stiffness, and sometimes progressive joint damage if not properly managed</li>
                    <li>RA is different from age-related osteoarthritis — it can affect people at any age and often involves multiple joints.</li>
               
                </ul>
                <h3><i class="fas fa-stethoscope"></i> What People Usually Think</h3>
                <ul>
                    <li>“My joints will keep getting worse.”</li>
                    <li>“I should avoid movement to protect my joints.”</li>
                    <li>“Exercise will increase damage.”</li>
                    <li>“Nothing can help except medication.”</li>    
                </ul>
                <div class="red-flags">
                    <h3><i class="fas fa-exclamation-triangle"></i> What Is Actually Happening (Red Flags)</h3>
                    <ul>    

                        <li>•	The immune system attacks joint lining (synovium)</li>
                        <li>•	Inflammation causes swelling and pain</li>
                        <li>•	Joint stiffness develops, especially in the morning</li>
                        <li>•	Over time, joint structure may be affected</li>
                        <li>RA often affects joints symmetrically (both sides of the body).
                    It may also involve fatigue and general weakness.
</li>
                    </ul>   
                </div>
                <h3><i class="fas fa-thumbs-down"></i> What Usually Worsens</h3>
                <ul>
                    <li>Ignoring early joint symptoms</li>
                    <li>Smoking or exposure to secondhand smoke</li>
                    <li>Delaying medical evaluation and treatment</li>
                    <li>Excessive joint strain without proper management</li>
                </ul>
                <h3><i class="fas fa-shield-alt"></i> Safe Next Steps</h3>      
                <ul>
                    <li><strong>Step 1:</strong> Seek early medical evaluation</li>
                    <li><strong>Step 2:</strong> Start appropriate medication as prescribed</li>
                    <li><strong>Step 3:</strong> Incorporate gentle joint-friendly exercises</li>
                    <li><strong>Step 4:</strong> Avoid smoking and manage stress</li>
                </ul>
                <div style="text-align: center; margin-top: 30px;">
                    <a href="https://wa.me/923222838214" class="btn-primary" target="_blank">
                        <i class="fab fa-whatsapp"></i> WhatsApp for Guidance
                    </a>
                </div>  
            </div>
        `,
            ur: `
            <div class="condition-detail" dir="rtl">
                <h2>رومیٹائڈ آرتھرائٹس – وجہ، خطرناک علامات اور محفوظ اگلا قدم</h2>
                <h3><i class="fas fa-list-check"></i> عام علامات</h3>
                <ul>

                    <li>جوڑوں میں درد اور سوجن (خاص طور پر ہاتھوں اور پیروں میں)</li>
                    <li>صبح کی اکڑاؤ جو 30 منٹ سے زیادہ رہتی ہے</li>
                    <li>تھکن اور عمومی بیماری کا احساس</li>
                    <li>جوڑوں کا متقارن متاثر ہونا</li>
                    <li>جلد کے نیچے رومیٹائڈ نوڈولز</li>
                    <li>متاثرہ جوڑوں کی حرکت میں کمی</li>
                </ul>
                <h3><i class="fas fa-stethoscope"></i> عام وجوہات</h3>
                <ul>
                    <li><strong>خودکار مدافعتی ردعمل:</strong> جسم کا مدافعتی نظام جوڑوں کی لائننگ پر حملہ کرتا ہے</li>
                    <li><strong>جینیاتی رجحان:</strong> خاندانی تاریخ خطرہ بڑھاتی ہے</li>
                    <li><strong>ماحولیاتی محرکات:</strong> سگریٹ نوشی، انفیکشنز</li>
                    <li><strong>ہارمونی عوامل:</strong> خواتین میں زیادہ عام</li>
                </ul>
                <div class="red-flags">
                    <h3><i class="fas fa-exclamation-triangle"></i> خطرناک علامات</h3>
                    <ul>
                        <li>اچانک شدید جوڑوں کا درد اور سوجن</li>   
                        <li>جوڑوں کی علامات کے ساتھ تیز بخار</li>
                        <li>تیز جوڑوں کی بگاڑ</li>
                        <li>جوڑوں کے درد کے ساتھ بلا وجہ وزن کم ہونا</li>
                        <li>جوڑوں میں مستقل رات کا درد</li>
                    </ul>
                </div>
                <h3><i class="fas fa-thumbs-down"></i> اور کیا نقصان بڑھاتا ہے</h3>
                <ul>

                    <li>ابتدائی جوڑوں کی علامات کو نظر انداز کرنا</li>
                    <li>سگریٹ نوشی یا دوسرے کے سگریٹ کے دھوئیں کا سامنا</li>
                    <li>طبی تشخیص اور علاج میں تاخیر</li>   
                    <li>مناسب انتظام کے بغیر جوڑوں پر زیادہ دباؤ ڈالنا</li>
                </ul>
                <h3><i class="fas fa-shield-alt"></i> محفوظ اگلا قدم</h3>
                <ul>

                    <li>جلدی طبی تشخیص کروائیں</li>
                    <li>طبی مشورے کے مطابق مناسب دوائیں شروع کریں</li>
                    <li>ہلکی جوڑوں کے لیے دوستانہ ورزش شامل کریں</li>
                    <li>سگریٹ نوشی سے بچیں اور دباؤ کو منظم کریں</li>
                </ul>
                <div style="text-align: center; margin-top: 30px;">
                    <a href="https://wa.me/923222838214" class="btn-primary" target="_blank">
                        <i class="fab fa-whatsapp"></i> رہنمائی کے لیے رابطہ کریں
                    </a>
                </div>  
            </div>
        `
        }
    },
    neuropathy: {
        title: { en: 'Neuropathy', ur: 'نیوروپیتھی' },
        content: {
            en: `   
            <div class="condition-detail">
                <h2>Neuropathy – Understand the Cause, Warning Signs & Safe Next Steps</h2>
                <h3><i class="fas fa-list-check"></i> Common Symptoms</h3>
                <ul>
                    <li>Numbness or tingling in hands or feet</li>
                    <li>Burning or shooting pain</li>
                    <li>Muscle weakness</li>
                    <li>Loss of coordination</li>
                    <li>Increased sensitivity to touch</li>
                    <li>Foot ulcers or infections</li>  
                </ul>
                <h3><i class="fas fa-stethoscope"></i> Common Causes</h3>
                <ul>
                    <li><strong>Diabetes:</strong> Most common cause of peripheral neuropathy</li>
                    <li><strong>Vitamin Deficiencies:</strong> B12, B6, E deficiencies</li>
                    <li><strong>Alcoholism:</strong> Toxic effect on nerves</li>    
                    <li><strong>Autoimmune Diseases:</strong> Guillain-Barré, lupus</li>
                    <li><strong>Infections:</strong> Lyme disease, HIV</li>
                    <li><strong>Medications:</strong> Chemotherapy drugs, certain antibiotics</li>
                </ul>
                <div class="red-flags">
                    <h3><i class="fas fa-exclamation-triangle"></i> Warning Signs (Red Flags)</h3>
                    <ul>
                        <li>Sudden onset of severe neuropathic pain</li>
                        <li>Rapid progression of weakness</li>
                        <li>Loss of bladder or bowel control</li>
                        <li>Foot ulcers that do not heal</li>
                        <li>Signs of infection (redness, warmth, fever)</li>
                    </ul>
                </div>
                <h3><i class="fas fa-thumbs-down"></i> What Usually Worsens</h3>
                <ul>
                    <li>Ignoring early symptoms of numbness or tingling</li>
                    <li>Continuing to expose nerves to toxins (e.g., alcohol)</li>
                    <li>Delaying medical evaluation and treatment</li>
                    <li>Walking barefoot with numb feet, increasing risk of injury</li>
                </ul>
                <h3><i class="fas fa-shield-alt"></i> Safe Next Steps</h3>
                <ul>
                    <li><strong>Step 1:</strong> Seek medical evaluation for diagnosis</li>
                    <li><strong>Step 2:</strong> Manage underlying conditions (e.g., diabetes)</li>
                    <li><strong>Step 3:</strong> Start appropriate medications for neuropathic pain</li>
                    <li><strong>Step 4:</strong> Protect feet and avoid injury (e.g., wear shoes)</li>
                </ul>
                <div style="text-align: center; margin-top: 30px;">
                    <a href="https://wa.me/923222838214" class="btn-primary" target="_blank">
                        <i class="fab fa-whatsapp"></i> WhatsApp for Guidance
                    </a>
                </div>
            </div>
        `,
            ur: `
            <div class="condition-detail" dir="rtl">
                <h2>نیوروپیتھی – وجہ، خطرناک علامات اور محفوظ اگلا قدم</h2>
                <h3><i class="fas fa-list-check"></i> عام علامات</h3>
                <ul>
                    <li>ہاتھوں یا پیروں میں سن ہونا یا جھنجھناہٹ</li>
                    <li>جلن یا شوٹنگ درد</li>
                    <li>پٹھوں کی کمزوری</li>
                    <li>ہم آہنگی کا نقصان</li>
                    <li>چھونے کے لیے حساسیت میں اضافہ</li>
                    <li>پاؤں کے زخم یا انفیکشن</li>
                </ul>   
                <h3><i class="fas fa-stethoscope"></i> عام وجوہات</h3>
                <ul>
                    <li><strong>ذیابیطس:</strong> سب سے عام وجہ</li>
                    <li><strong>وٹامن کی کمی:</strong> B12، B6، E کی کمی</li>
                    <li><strong>الکحل نوشی:</strong> اعصاب پر زہریلا اثر</li>
                    <li><strong>خودکار مدافعتی بیماریاں:</strong> Guillain-Barré، lupus</li>
                    <li><strong>انفیکشنز:</strong> Lyme disease، HIV</li>
                    <li><strong>دوائیں:</strong> کیموتھراپی کی دوائیں، کچھ اینٹی بایوٹکس</li>
                </ul>
                <div class="red-flags">
                    <h3><i class="fas fa-exclamation-triangle"></i> خطرناک علامات</h3>
                    <ul>
                        <li>اچانک شدید نیوروپیتھی درد کا آغاز</li>
                        <li>کمزوری کی تیز رفتار پیش رفت</li>
                        <li>مثانے یا آنتوں کے کنٹرول کا نقصان</li>
                        <li>پاؤں کے زخم جو ٹھیک نہیں ہوتے</li>
                        <li>انفیکشن کی علامات (سرخی، گرمی، بخار)</li>
                    </ul>
                </div>
                <h3><i class="fas fa-thumbs-down"></i> اور کیا نقصان بڑھاتا ہے</h3>
                <ul>

                    <li>سن ہونے یا جھنجھناہٹ کی ابتدائی علامات کو نظر انداز کرنا</li>
                    <li>اعصاب کو زہریلے مادوں (مثلاً الکحل) کے سامنے رکھنا جاری رکھنا</li>
                    <li>طبی تشخیص اور علاج میں تاخیر</li>
                    <li>ننگے پاؤں چلنا، جس سے چوٹ کا خطرہ بڑھ جاتا ہے</li>
                </ul>
                <h3><i class="fas fa-shield-alt"></i> محفوظ اگلا قدم</h3>
                <ul>
                    <li>تشخیص کے لیے طبی تشخیص کروائیں</li>
                    <li>بنیادی حالات کا انتظام کریں (مثلاً ذیابیطس)</li>
                    <li>نیوروپیتھی درد کے لیے مناسب دوائیں شروع کریں</li>
                    <li>پاؤں کی حفاظت کریں اور چوٹ سے بچیں (مثلاً جوتے پہنیں)</li>
                </ul>
                <div style="text-align: center; margin-top: 30px;">
                    <a href="https://wa.me/923222838214" class="btn-primary" target="_blank">
                        <i class="fab fa-whatsapp"></i> رہنمائی کے لیے رابطہ کریں
                    </a>
                </div>
            </div>
        `
        }
    }




};


function showCondition(conditionKey) {
    const modal = document.getElementById('conditionModal');
    const content = document.getElementById('conditionContent');
    const condition = conditionData[conditionKey];

    if (condition) {
        content.innerHTML = condition.content[currentLanguage];
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
}

function closeConditionModal() {
    const modal = document.getElementById('conditionModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.onclick = function (event) {
    const modal = document.getElementById('conditionModal');
    if (event.target === modal) {
        closeConditionModal();
    }
}

// ============================================
// NEWSLETTER SUBSCRIPTION
// ============================================
function handleSubscribe(e) {
    e.preventDefault();

    const email = e.target.querySelector('input[type="email"]').value;
    const phone = e.target.querySelector('input[type="tel"]').value;

    // Show success message
    const btn = e.target.querySelector('button');
    const originalText = btn.textContent;

    btn.innerHTML = '<i class="fas fa-check"></i> Subscribed!';
    btn.style.background = '#10b981';

    // Store subscription
    const subscription = {
        email,
        phone,
        timestamp: new Date().toISOString(),
        language: currentLanguage
    };

    let subscriptions = JSON.parse(localStorage.getItem('relieveSubscriptions') || '[]');
    subscriptions.push(subscription);
    localStorage.setItem('relieveSubscriptions', JSON.stringify(subscriptions));

    // Send to WhatsApp (optional)
    if (phone) {
        console.log('New subscription:', subscription);
    }

    setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '';
        e.target.reset();
    }, 3000);
}

// ============================================
// SCROLL EFFECTS
// ============================================
function initScrollEffects() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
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

    // Navbar background on scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
        } else {
            navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
        }
    });
}

// ============================================
// ANIMATIONS
// ============================================
function initAnimations() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all cards and sections
    const animatedElements = document.querySelectorAll(
        '.condition-card, .trust-item, .step-card, .testimonial-card'
    );

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Throttle function for performance
function throttle(func, limit) {
    let inThrottle;
    return function () {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Format phone number
function formatPhoneNumber(input) {
    let value = input.value.replace(/\D/g, '');
    if (value.length >= 4) {
        value = value.slice(0, 4) + '-' + value.slice(4, 11);
    }
    input.value = value;
}

// Add phone formatting to phone input
const phoneInput = document.getElementById('userPhone');
if (phoneInput) {
    phoneInput.addEventListener('input', () => formatPhoneNumber(phoneInput));
}

// ============================================
// ANALYTICS & TRACKING (Optional)
// ============================================
function trackEvent(eventName, data) {
    // Google Analytics or custom tracking
    console.log('Event:', eventName, data);

    // Example: gtag('event', eventName, data);
}

// Track important interactions
document.addEventListener('DOMContentLoaded', () => {
    // Track WhatsApp clicks
    document.querySelectorAll('a[href*="wa.me"]').forEach(link => {
        link.addEventListener('click', () => {
            trackEvent('whatsapp_click', { location: link.closest('section')?.id || 'unknown' });
        });
    });

    // Track condition views
    document.querySelectorAll('.condition-card').forEach(card => {
        card.addEventListener('click', () => {
            trackEvent('condition_view', { condition: card.getAttribute('href') });
        });
    });
});

