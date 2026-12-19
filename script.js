// =========================================================
// المحرك البرمجي الشامل — ديوان الروائع الخالدة (2026)
// =========================================================

// 1. نظام الهالات اللونية وشخصية كل شاعر وأديب (تتحكم بإطار الشاشة الأربعة)
const literaryPersonas = {
    mutanabbi: {
        color: "#f3d266",
        glow: "rgba(243, 210, 102, 0.35)",
        title: "هالة المتنبي: الذهب الملكي والشموخ"
    },
    jahiz: {
        color: "#f3d266",
        glow: "rgba(243, 210, 102, 0.35)",
        title: "هالة الجاحظ: إشراقة البيان والفصاحة"
    },
    imru: {
        color: "#38bdf8",
        glow: "rgba(56, 189, 248, 0.35)",
        title: "هالة امرئ القيس: ضوء القمر وسهر الليل"
    },
    tawhidi: {
        color: "#38bdf8",
        glow: "rgba(56, 189, 248, 0.35)",
        title: "هالة التوحيدي: صفاء الفلسفة وعمق الروح"
    },
    antara: {
        color: "#f97316",
        glow: "rgba(249, 115, 22, 0.4)",
        title: "هالة عنترة: وهج السيوف وحرارة الفروسية"
    },
    hamadhani: {
        color: "#f97316",
        glow: "rgba(249, 115, 22, 0.4)",
        title: "هالة الهمذاني: اتقاد الذكاء وسحر المقامات"
    },
    tarafa: {
        color: "#10b981",
        glow: "rgba(16, 185, 129, 0.35)",
        title: "هالة طرفة: زمرد الحكمة وإباء الشباب"
    },
    muqaffa: {
        color: "#10b981",
        glow: "rgba(16, 185, 129, 0.35)",
        title: "هالة ابن المقفع: رصانة العقل ووفاء الإخوان"
    },
    muraqqish: {
        color: "#c084fc",
        glow: "rgba(192, 132, 252, 0.38)",
        title: "هالة المرقش الأكبر: أرجوان الوجد ولوعة الفراق"
    },
    maarri: {
        color: "#c084fc",
        glow: "rgba(192, 132, 252, 0.38)",
        title: "هالة المعري: تأمل البصيرة ووقار العزلة"
    }
};

function applyScreenAura(personKey) {
    const persona = literaryPersonas[personKey] || literaryPersonas.mutanabbi;
    const frame = document.getElementById('screen-aura-frame');
    if (!frame) return;

    // تغيير التوهج الداخلي لحواف الشاشة الأربعة بالكامل
    frame.style.boxShadow = `inset 0 0 45px ${persona.glow}`;

    const topEdge = frame.querySelector('.aura-top');
    const bottomEdge = frame.querySelector('.aura-bottom');
    const rightEdge = frame.querySelector('.aura-right');
    const leftEdge = frame.querySelector('.aura-left');

    if (topEdge && bottomEdge) {
        const horizGrad = `linear-gradient(90deg, transparent, ${persona.color}, #ffffff, ${persona.color}, transparent)`;
        topEdge.style.background = horizGrad;
        bottomEdge.style.background = horizGrad;
        topEdge.style.boxShadow = `0 0 20px ${persona.color}`;
        bottomEdge.style.boxShadow = `0 0 20px ${persona.color}`;
    }

    if (rightEdge && leftEdge) {
        const vertGrad = `linear-gradient(180deg, transparent, ${persona.color}, #ffffff, ${persona.color}, transparent)`;
        rightEdge.style.background = vertGrad;
        leftEdge.style.background = vertGrad;
        rightEdge.style.boxShadow = `0 0 20px ${persona.color}`;
        leftEdge.style.boxShadow = `0 0 20px ${persona.color}`;
    }

    // تحديث لون حدود الهيدر العلوي ليتناغم مع الشاعر
    const header = document.querySelector('.diwan-header');
    if (header) {
        header.style.borderBottomColor = persona.color;
    }
}

// 2. بناء المشهد البصري الحي خلف القصائد والنثر
function buildKineticScene(pillarKey) {
    if (pillarKey === 'pride') {
        let sparks = '';
        for (let i = 0; i < 18; i++) {
            sparks += `<span class="spark-blade" style="left:${(i * 5.5) + 2}%; animation-delay:${(i * 0.16)}s;"></span>`;
        }
        return `<div class="kinetic-canvas scene-pride">${sparks}</div>`;
    }
    if (pillarKey === 'longing') {
        let drops = '<div class="crescent-moon"></div>';
        for (let i = 0; i < 20; i++) {
            drops += `<span class="rain-streak" style="left:${(i * 5) + 1}%; animation-delay:${(i * 0.12)}s;"></span>`;
        }
        return `<div class="kinetic-canvas scene-longing">${drops}</div>`;
    }
    if (pillarKey === 'wisdom') {
        return `
            <div class="kinetic-canvas scene-wisdom">
                <div class="astrolabe" style="width:280px; height:280px;"></div>
                <div class="astrolabe" style="width:460px; height:460px; animation-direction:reverse; animation-duration:26s; border-style:dashed;"></div>
                <div class="astrolabe" style="width:650px; height:650px; animation-duration:35s;"></div>
            </div>`;
    }
    let gusts = '';
    for (let i = 0; i < 8; i++) {
        gusts += `<div class="sand-gust" style="top:${(i * 11) + 10}%; animation-delay:${(i * 0.4)}s;"></div>`;
    }
    return `<div class="kinetic-canvas scene-exile">${gusts}</div>`;
}
// 3. تشغيل أطلس الحياة عند فحول الشعر (الصفحة الرئيسية)
let activePoetKey = 'mutanabbi';
let activePillarKey = 'pride';

function loadPoetAtlas(poetKey, tabEl) {
    activePoetKey = poetKey;
    activePillarKey = 'pride';

    if (tabEl) {
        document.querySelectorAll('.poet-tab').forEach(t => t.classList.remove('active'));
        tabEl.classList.add('active');
    }

    applyScreenAura(poetKey);
    renderAtlasStage();
}

function switchPillar(pillarKey) {
    activePillarKey = pillarKey;
    renderAtlasStage();
}

function renderAtlasStage() {
    const stage = document.getElementById('atlas-stage');
    if (!stage || typeof poetsAtlas === 'undefined') return;

    const poet = poetsAtlas[activePoetKey];
    const pillar = poet.pillars[activePillarKey];

    stage.className = `poet-stage-box theme-${activePillarKey}`;

    const pillarsKeys = ['pride', 'longing', 'wisdom', 'exile'];
    const gatesHtml = pillarsKeys.map(k => `
        <button type="button" class="pillar-gate ${k === activePillarKey ? 'active' : ''}" onclick="switchPillar('${k}')">
            ${poet.pillars[k].pillarName}
        </button>
    `).join('');

    const versesHtml = pillar.verses.map((v, idx) => `
        <div class="bayt-unit animated-bayt" style="animation-delay: ${idx * 0.12}s;">
            <div class="bayt" onclick="toggleAtlasExplain(this)">
                <span class="sadr">${v[0]}</span>
                <span class="bayt-star">✦</span>
                <span class="ajuz">${v[1]}</span>
            </div>
            <div class="bayt-explain">
                <strong>📖 شرح البيت:</strong> ${v[2]}
            </div>
        </div>
    `).join('');

    stage.innerHTML = `
        ${buildKineticScene(activePillarKey)}
        <div style="border-bottom: 1px dashed var(--gold-dim); padding-bottom: 15px; margin-bottom: 15px;">
            <h2 style="color: #d4af37; font-size: 1.75rem; margin-bottom: 5px;">${poet.name}</h2>
            <span style="color: #f3d266; font-size: 0.95rem; font-weight: bold;">${poet.title}</span>
            <p style="color: #f4eedc; margin-top: 10px; font-size: 1.05rem;">${poet.bio}</p>
        </div>
        <div class="pillars-grid">${gatesHtml}</div>
        <article class="poem-card active-read" style="cursor: default; margin-bottom: 0; background: rgba(15, 13, 10, 0.78); backdrop-filter: blur(4px);">
            <div class="poem-header">
                <h3>${pillar.poemTitle}</h3>
                <span class="poem-tag">${pillar.pillarName}</span>
            </div>
            <div class="life-insight-banner">
                <strong>💡 رؤية القصيدة في الحياة:</strong> ${pillar.lifeInsight}
            </div>
            ${versesHtml}
        </article>
    `;
}

function toggleAtlasExplain(baytEl) {
    const explainBox = baytEl.nextElementSibling;
    if (explainBox) {
        explainBox.style.display = (explainBox.style.display === 'block') ? 'none' : 'block';
    }
}

// 4. بُوصلة الرُّوح والشِّعر (مناجاة تفاعلية مع وجدان المستخدم)
const soulResponses = {
    ambition: {
        whisper: "إلى روحِكَ الطموحةِ التي ترفضُ العاديَّ والمُكرَّر.. يُربّتُ المتنبي على كتفِكَ قائلاً:",
        sadr: "وَإِذا كانتِ النُفوسُ كِباراً",
        ajuz: "تَعِبَت في مُرادِها الأَجسامُ",
        aura: "mutanabbi"
    },
    loneliness: {
        whisper: "إلى قلبِكَ الذي أرهقَهُ البُعدُ والغربةُ عن الأحبّة.. يُواسيكَ امرؤ القيس في وحدتِه قائلاً:",
        sadr: "أَجارَتَنا إِنّا غَريبانِ هاهُنا",
        ajuz: "وَكُلُّ غَريبٍ لِلغَريبِ نَسيبُ",
        aura: "imru"
    },
    injustice: {
        whisper: "حينَ يأتيكَ الأذى ممّن ظننتَهُم سنداً.. يُعبّرُ طرفةُ بن العبد عن جرحِكَ قائلاً:",
        sadr: "وَظُلمُ ذَوي القُربى أَشَدُّ مَضاضَةً",
        ajuz: "عَلى المَرءِ مِن وَقعِ الحُسامِ المُهَنَّدِ",
        aura: "tarafa"
    },
    wisdom: {
        whisper: "حينَ تشتدُّ عليكَ تقلباتُ الدنيا وتبحثُ عن السكينة.. يُذكّرُكَ لبيدُ بن ربيعة قائلاً:",
        sadr: "أَلا كُلُّ شَيءٍ ما خَلا اللَهَ باطِلُ",
        ajuz: "وَكُلُّ نَعيمٍ لا مَحالَةَ زائِلُ",
        aura: "muraqqish"
    }
};

function speakToSoul(mood, btn) {
    document.querySelectorAll('.soul-compass-box .filter-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');

    const data = soulResponses[mood];
    const area = document.getElementById('soul-message-area');
    const whisperEl = document.getElementById('soul-whisper');
    const verseEl = document.getElementById('soul-verse');

    if (data && area && whisperEl && verseEl) {
        applyScreenAura(data.aura);
        whisperEl.innerText = "✒ " + data.whisper;
        verseEl.innerHTML = `<span class="sadr">${data.sadr}</span><span class="bayt-star">✦</span><span class="ajuz">${data.ajuz}</span>`;
        area.style.display = 'none';
        area.offsetHeight;
        area.style.display = 'block';
    }
}

// 5. التهيئة الشاملة عند تحميل أي صفحة من صفحات المشروع
document.addEventListener('DOMContentLoaded', () => {
    // حقن إطار الحواف الأربعة المهيب حول كامل الشاشة
    if (!document.getElementById('screen-aura-frame')) {
        const auraFrame = document.createElement('div');
        auraFrame.id = 'screen-aura-frame';
        auraFrame.className = 'screen-aura-frame';
        auraFrame.innerHTML = `
            <span class="aura-edge aura-top"></span>
            <span class="aura-edge aura-right"></span>
            <span class="aura-edge aura-bottom"></span>
            <span class="aura-edge aura-left"></span>
        `;
        document.body.appendChild(auraFrame);
    }

    // تحديد الهالة الافتراضية المناسبة للصفحة المفتوحة
    const isProsePage = document.getElementById('prose-stage') !== null;
    applyScreenAura(isProsePage ? 'jahiz' : 'mutanabbi');

    // تشغيل أطلس الشعر إذا كنا في الصفحة الرئيسية
    renderAtlasStage();

    // ربط تغيير هالة الشاشة تلقائياً مع أئمة النثر وسوق عكاظ وأي بطاقة شاعر
    document.body.addEventListener('click', (e) => {
        const target = e.target.closest('[onclick]');
        if (!target) return;
        const code = target.getAttribute('onclick') || '';
        Object.keys(literaryPersonas).forEach(key => {
            if (code.includes(`'${key}'`) || code.includes(`"${key}"`)) {
                applyScreenAura(key);
            }
        });
    });
});
// تمييز الصفحة النشطة تلقائياً في شريط التنقل العلوي
document.addEventListener('DOMContentLoaded', () => {
    const currentFile = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.removeAttribute('style');
        const href = link.getAttribute('href');
        if (href === currentFile) {
            link.style.background = '#d4af37';
            link.style.color = '#0c0b09';
            link.style.boxShadow = '0 0 15px rgba(212, 175, 55, 0.45)';
        }
    });
});
// =========================================================
// 11. أفق الليل العربي في التذييل (حركة كاملة من أقصى اليسار إلى أقصى اليمين)
// =========================================================
document.addEventListener('DOMContentLoaded', () => {
    const footer = document.querySelector('.diwan-footer');
    if (!footer || footer.querySelector('.caravan-track')) return;

    const styleFix = document.createElement('style');
    styleFix.innerHTML = `
        @keyframes fullHorizonScroll {
            0%   { transform: translateX(-100%); }
            100% { transform: translateX(100vw); }
        }
    `;
    document.head.appendChild(styleFix);

    const track = document.createElement('div');
    track.className = 'caravan-track';
    track.style.height = '95px';
    track.innerHTML = `
        <div class="desert-stars"></div>
        <div class="desert-moon"></div>
        <div class="desert-dunes"></div>
        <div style="position: absolute; left: 0; bottom: 28px; white-space: nowrap; will-change: transform; animation: fullHorizonScroll 34s linear infinite;">
            <span style="color: #f3d266; font-size: 1.15rem; font-weight: bold; letter-spacing: 1px;">
                ۞ وَمَا نَيْلُ الْمَطَالِبِ بِالتَّمَنِّي وَلَكِنْ تُؤْخَذُ الدُّنْيَا غِلَابَا &nbsp;&nbsp;&nbsp; ✦ &nbsp;&nbsp;&nbsp; 
                أَنَا الْبَحْرُ فِي أَحْشَائِهِ الدُّرُّ كَامِنٌ فَهَلْ سَاءَلُوا الْغَوَّاصَ عَنْ صَدَفَاتِي &nbsp;&nbsp;&nbsp; ✦ &nbsp;&nbsp;&nbsp; 
                إِذَا غَامَرْتَ فِي شَرَفٍ مَرُومٍ فَلَا تَقْنَعْ بِمَا دُونَ النُّجُومِ ۞
            </span>
        </div>
    `;
    footer.appendChild(track);
});
/* ==========================================================================
   محرك البخار المائي وتفاعل الإطار مع الأبيات (Watercolor Mist Engine)
   ========================================================================== */
function initWatercolorMistEngine() {
    document.querySelectorAll('.bayt').forEach(card => {
        if (card.dataset.mistReady) return;
        card.dataset.mistReady = "true";
        card.classList.add('museum-angle');

        const moveMist = (clientX, clientY) => {
            const rect = card.getBoundingClientRect();
            const nx = ((clientX - rect.left) / rect.width) - 0.5;
            const ny = ((clientY - rect.top) / rect.height) - 0.5;

            // تحريك السحابة البخارية بنعومة
            card.style.setProperty('--cx', `${(50 + nx * 45).toFixed(1)}%`);
            card.style.setProperty('--cy', `${(50 + ny * 45).toFixed(1)}%`);

            // التفاف بصري هادئ ومريح للعين
            card.style.setProperty('--ry', `${(nx * -10).toFixed(1)}deg`);
            card.style.setProperty('--rx', `${(ny * 8).toFixed(1)}deg`);

            // تفاعل إطار القصيدة الكبير مع نفس حركة البخار
            const parentFrame = card.closest('.poem-card, .prose-card');
            if (parentFrame) {
                const fRect = parentFrame.getBoundingClientRect();
                const fx = ((clientX - fRect.left) / fRect.width) * 100;
                const fy = ((clientY - fRect.top) / fRect.height) * 100;
                parentFrame.style.setProperty('--frame-lx', `${fx.toFixed(1)}%`);
                parentFrame.style.setProperty('--frame-ly', `${fy.toFixed(1)}%`);
            }
        };

        const resetMist = () => {
            card.style.setProperty('--cx', '45%');
            card.style.setProperty('--cy', '50%');
            card.style.setProperty('--ry', '0deg');
            card.style.setProperty('--rx', '0deg');
        };

        card.addEventListener('mousemove', e => moveMist(e.clientX, e.clientY));
        card.addEventListener('mouseleave', resetMist);

        card.addEventListener('touchmove', e => {
            if (e.touches.length > 0) {
                moveMist(e.touches[0].clientX, e.touches[0].clientY);
            }
        }, { passive: true });
        card.addEventListener('touchend', resetMist);
    });
}

// انسياب البخار المائي وإضاءة إطار القصيدة أثناء التمرير العمودي
document.addEventListener('scroll', () => {
    const midY = window.innerHeight / 2;

    document.querySelectorAll('.poem-card, .prose-card').forEach(frame => {
        const fRect = frame.getBoundingClientRect();
        if (fRect.top < window.innerHeight && fRect.bottom > 0) {
            const fy = ((midY - fRect.top) / fRect.height) * 100;
            frame.style.setProperty('--frame-ly', `${Math.max(0, Math.min(100, fy)).toFixed(1)}%`);
        }
    });

    document.querySelectorAll('.bayt.museum-angle').forEach(card => {
        const rect = card.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            const ny = ((rect.top + rect.height / 2) - midY) / midY;
            card.style.setProperty('--cy', `${(50 + ny * 38).toFixed(1)}%`);
            card.style.setProperty('--rx', `${(ny * 8).toFixed(1)}deg`);
        }
    });
}, { capture: true, passive: true });

// التشغيل التلقائي عند تحميل الصفحة وعند التنقل بين الشعراء والأركان
document.addEventListener('DOMContentLoaded', initWatercolorMistEngine);
const mistObserver = new MutationObserver(initWatercolorMistEngine);
mistObserver.observe(document.body, { childList: true, subtree: true });
