// ==========================================
// 1. SEKME GEÇİŞ SİSTEMİ (SINGLE PAGE ROUTER)
// ==========================================
function switchTab(tabName) {
    document.querySelectorAll('.tab-content').forEach(sec => sec.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));

    document.getElementById(`tab-${tabName}`).classList.add('active');
    const activeBtn = document.querySelector(`.nav-btn[data-tab="${tabName}"]`);
    if (activeBtn) activeBtn.classList.add('active');

    if (tabName === 'canli') {
        setTimeout(() => {
            onWindowResize();
        }, 100);
    }
}

document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

function filterTopic(section, category) {
    document.querySelectorAll('.sub-btn').forEach(b => b.classList.remove('active'));
    event.target.classList.add('active');
    document.querySelectorAll(`#${section}-grid .med-card`).forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// ==========================================
// 2. CANLI GÖSTERİM: 3D İNSAN VÜCUDU & ORGAN MOTORU
// ==========================================
const ORGAN_DATABASE = {
    beyin: {
        name: "Encephalon (Beyin)",
        latin: "Latince: Encephalon | Sistem: Systema Nervosum Centrale",
        color: 0xf472b6,
        desc: "Kafatası boşluğu (Cavitas cranii) içinde yer alan, yaklaşık 1300-1400 gr ağırlığında, bilinç, hafıza, motor kontrol ve duyusal algının merkezi olan organdır.",
        terms: [
            "Cortex Cerebri: Gri cevherden oluşan, yüksek bilişsel fonksiyonların yürütüldüğü dış tabaka.",
            "Corpus Callosum: Sağ ve sol hemisferleri birbirine bağlayan en büyük beyaz cevher komissürü.",
            "Cerebellum: Denge, postür ve ince motor koordinasyondan sorumlu beyincik yapısı.",
            "Truncus Encephali: Mesencephalon, Pons ve Medulla oblongata'dan oluşan hayati solunum/dolaşım merkezi."
        ]
    },
    kalp: {
        name: "Cor (Kalp)",
        latin: "Latince: Cor | Sistem: Systema Cardiovasculare",
        color: 0xef4444,
        desc: "Mediastinum medium içinde yer alan, sistemik ve pulmoner dolaşıma kan pompalayan 4 odacıklı müsküler organdır.",
        terms: [
            "Myocardium: Kasılmadan sorumlu orta kas tabakası; sol ventrikülde en kalındır.",
            "Nodus Sinuatrialis (SA): Sağ atriyum duvarında yer alan birincil uyarı odağı (60-100 atım/dk).",
            "Valva Mitralis (Bicuspidalis): Sol atriyum ile sol ventrikül arasındaki iki yaprakçıklı kapak.",
            "Aorta Ascendens: Sol ventrikülden çıkan ve ilk dalları koroner arterler olan ana atardamar."
        ]
    },
    akciger: {
        name: "Pulmones (Akciğerler)",
        latin: "Latince: Pulmo Dexter & Sinister | Sistem: Systema Respiratorium",
        color: 0x38bdf8,
        desc: "Göğüs boşluğunda (Cavitas thoracis) plevra keseleri içinde bulunan, alveol düzeyinde O₂ ve CO₂ gaz değişimini sağlayan süngerimsi organlardır.",
        terms: [
            "Alveoli Pulmonales: Tip I (gaz değişimi) ve Tip II (sürfaktan üretimi) pnömositlerden oluşan kesecikler.",
            "Hilum Pulmonis: Bronş, pulmoner arter/ven ve sinirlerin akciğere girip çıktığı medial bölge.",
            "Pleura Visceralis & Parietalis: Akciğeri saran çift katlı seröz zar; negatif basınçla akciğer sönmesini önler.",
            "Diaphragma: İnspirasyonun %75'ini gerçekleştiren, N. phrenicus (C3-C5) ile innerve olan ana solunum kası."
        ]
    },
    karaciger: {
        name: "Hepar (Karaciğer)",
        latin: "Latince: Hepar | Sistem: Systema Digestorium",
        color: 0xb45309,
        desc: "Vücudun en büyük bez organıdır (~1.5 kg). Karbonhidrat/lipid metabolizması, safra üretimi, pıhtılaşma faktörü sentezi ve detoksifikasyondan sorumludur.",
        terms: [
            "Vena Portae Hepatis: Sindirim organlarından gelen besin açısından zengin kanı karaciğere taşıyan damar.",
            "Glisson Kapsülü: Karaciğeri dıştan saran fibröz bağ dokusu kapsülü.",
            "Kupffer Hücreleri: Sinüzoidlerde bulunan, yaşlı eritrositleri ve bakterileri fagosite eden makrofajlar.",
            "Ductus Choledochus: Safra kesesi ve karaciğerden gelen safrayı duodenum'a taşıyan ana kanal."
        ]
    },
    mide: {
        name: "Gaster (Mide)",
        latin: "Latince: Gaster / Ventriculus | Sistem: Systema Digestorium",
        color: 0xf59e0b,
        desc: "Özofagus ile duodenum arasında yer alan, mekanik sindirim ve HCl/Pepsin ile kimyasal sindirimi başlatan J şeklindeki organdır.",
        terms: [
            "Parietal (Oksintik) Hücreler: Hidroklorik asit (HCl) ve B12 emilimi için şart olan İntrensek Faktör salgılar.",
            "Esas (Chief) Hücreler: Protein sindirimini başlatan Pepsinojen enzimini salgılar.",
            "G Hücreleri: Mide asit salgısını ve motilitesini artıran Gastrin hormonunu kana verir.",
            "Pylorus: Mide içeriğinin (kimus) kontrollü olarak duodenuma geçişini düzenleyen sfinkter bölgesi."
        ]
    },
    bobrek: {
        name: "Renes (Böbrekler)",
        latin: "Latince: Ren Dexter & Sinister | Sistem: Systema Urinarium",
        color: 0x10b981,
        desc: "Retroperitoneal bölgede (T12-L3 seviyesinde) bulunan, kanı süzerek idrar oluşturan, sıvı-elektrolit ve asit-baz dengesini koruyan organlardır.",
        terms: [
            "Nefron: Glomerül ve tübüllerden (proksimal, Henle kulpu, distal) oluşan fonksiyonel süzme birimi.",
            "Eritropoietin (EPO): Hipoksi durumunda böbreklerden salgılanıp kemik iliğinde alyuvar yapımını uyaran hormon.",
            "Jukstaglomerüler Aparat: Kan basıncı düştüğünde Renin salgılayarak RAAS sistemini başlatan yapı.",
            "Podocitler: Glomerüler filtrasyon bariyerinde filtrasyon yarıklarını oluşturan özel epitel hücreleri."
        ]
    }
};

let bodyScene, bodyCamera, bodyRenderer, bodyControls;
let isoScene, isoCamera, isoRenderer, isoControls, isoMesh;
let clickableOrgans = [];

function init3DStudio() {
    const bodyContainer = document.getElementById('three-body-container');
    const isoContainer = document.getElementById('three-organ-container');
    if (!bodyContainer || !isoContainer) return;

    // --- ANA VÜCUT SAHNESİ ---
    bodyScene = new THREE.Scene();
    bodyCamera = new THREE.PerspectiveCamera(45, bodyContainer.clientWidth / bodyContainer.clientHeight, 0.1, 1000);
    bodyCamera.position.set(0, 1.2, 5.2);

    bodyRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    bodyRenderer.setSize(bodyContainer.clientWidth, bodyContainer.clientHeight);
    bodyContainer.appendChild(bodyRenderer.domElement);

    bodyControls = new THREE.OrbitControls(bodyCamera, bodyRenderer.domElement);
    bodyControls.enableDamping = true;
    bodyControls.target.set(0, 0.8, 0);

    // Işıklar
    bodyScene.add(new THREE.AmbientLight(0xffffff, 0.7));
    const dirLight = new THREE.DirectionalLight(0xffffff, 1);
    dirLight.position.set(5, 10, 7);
    bodyScene.add(dirLight);

    // Yarı Şeffaf İnsan Silüeti (Anatomik Gövde)
    const bodyMat = new THREE.MeshPhysicalMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.22,
        roughness: 0.2,
        wireframe: false
    });

    const wireMat = new THREE.MeshBasicMaterial({
        color: 0x0284c7,
        wireframe: true,
        transparent: true,
        opacity: 0.12
    });

    // Kafa, Gövde, Kollar ve Bacaklar
    const parts = [
        { geo: new THREE.SphereGeometry(0.42, 24, 24), pos: [0, 2.25, 0] }, // Baş
        { geo: new THREE.CylinderGeometry(0.18, 0.22, 0.3, 16), pos: [0, 1.75, 0] }, // Boyun
        { geo: new THREE.CylinderGeometry(0.62, 0.48, 1.7, 24), pos: [0, 0.8, 0] }, // Gövde
        { geo: new THREE.CylinderGeometry(0.14, 0.11, 1.4, 16), pos: [-0.82, 0.85, 0], rotZ: 0.12 }, // Sol Kol
        { geo: new THREE.CylinderGeometry(0.14, 0.11, 1.4, 16), pos: [0.82, 0.85, 0], rotZ: -0.12 }, // Sağ Kol
        { geo: new THREE.CylinderGeometry(0.21, 0.15, 1.8, 16), pos: [-0.26, -0.95, 0] }, // Sol Bacak
        { geo: new THREE.CylinderGeometry(0.21, 0.15, 1.8, 16), pos: [0.26, -0.95, 0] }  // Sağ Bacak
    ];

    parts.forEach(p => {
        const mesh = new THREE.Mesh(p.geo, bodyMat);
        const wire = new THREE.Mesh(p.geo, wireMat);
        mesh.position.set(...p.pos);
        wire.position.set(...p.pos);
        if (p.rotZ) { mesh.rotation.z = p.rotZ; wire.rotation.z = p.rotZ; }
        bodyScene.add(mesh);
        bodyScene.add(wire);
    });

    // İÇ ORGANLAR (Tıklanabilir 3D Objeler)
    addInteractiveOrgan('beyin', new THREE.SphereGeometry(0.32, 24, 24), [0, 2.28, 0], [1, 0.85, 1.15]);
    addInteractiveOrgan('kalp', new THREE.OctahedronGeometry(0.2, 2), [0.08, 1.25, 0.12], [0.9, 1.2, 0.9]);
    addInteractiveOrgan('akciger', new THREE.SphereGeometry(0.28, 20, 20), [-0.26, 1.22, 0], [0.7, 1.4, 0.8]);
    addInteractiveOrgan('akciger', new THREE.SphereGeometry(0.28, 20, 20), [0.26, 1.22, 0], [0.7, 1.4, 0.8]);
    addInteractiveOrgan('karaciger', new THREE.ConeGeometry(0.28, 0.45, 16), [-0.18, 0.72, 0.1], [1.2, 0.7, 0.8], 1.5);
    addInteractiveOrgan('mide', new THREE.TorusGeometry(0.16, 0.09, 12, 24, Math.PI * 1.2), [0.18, 0.68, 0.1], [1, 1.1, 1]);
    addInteractiveOrgan('bobrek', new THREE.CapsuleGeometry(0.09, 0.16, 8, 16), [-0.22, 0.35, -0.15], [1, 1, 0.8]);
    addInteractiveOrgan('bobrek', new THREE.CapsuleGeometry(0.09, 0.16, 8, 16), [0.22, 0.35, -0.15], [1, 1, 0.8]);

    // Tıklama Algılama (Raycaster)
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    bodyRenderer.domElement.addEventListener('click', (event) => {
        const rect = bodyRenderer.domElement.getBoundingClientRect();
        mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

        raycaster.setFromCamera(mouse, bodyCamera);
        const intersects = raycaster.intersectObjects(clickableOrgans);
        if (intersects.length > 0) {
            const organKey = intersects[0].object.userData.organKey;
            selectOrganByName(organKey);
        }
    });

    // --- SAĞ PANEL: İZOLE 3D ORGAN SAHNESİ ---
    isoScene = new THREE.Scene();
    isoCamera = new THREE.PerspectiveCamera(45, isoContainer.clientWidth / isoContainer.clientHeight, 0.1, 100);
    isoCamera.position.set(0, 0, 2.6);

    isoRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    isoRenderer.setSize(isoContainer.clientWidth, isoContainer.clientHeight);
    isoContainer.appendChild(isoRenderer.domElement);

    isoControls = new THREE.OrbitControls(isoCamera, isoRenderer.domElement);
    isoControls.enableDamping = true;

    isoScene.add(new THREE.AmbientLight(0xffffff, 0.8));
    const isoLight = new THREE.DirectionalLight(0xffffff, 1.2);
    isoLight.position.set(3, 5, 4);
    isoScene.add(isoLight);

    // Başlangıçta Kalp Yüklü Olsun
    selectOrganByName('kalp');

    function animate() {
        requestAnimationFrame(animate);
        bodyControls.update();
        isoControls.update();
        if (isoMesh) isoMesh.rotation.y += 0.008;
        bodyRenderer.render(bodyScene, bodyCamera);
        isoRenderer.render(isoScene, isoCamera);
    }
    animate();
}

function addInteractiveOrgan(key, geo, pos, scale, rotZ = 0) {
    const info = ORGAN_DATABASE[key];
    const mat = new THREE.MeshStandardMaterial({
        color: info.color,
        roughness: 0.35,
        metalness: 0.1,
        emissive: info.color,
        emissiveIntensity: 0.25
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(...pos);
    mesh.scale.set(...scale);
    mesh.rotation.z = rotZ;
    mesh.userData = { organKey: key };
    bodyScene.add(mesh);
    clickableOrgans.push(mesh);
}

function selectOrganByName(key) {
    const data = ORGAN_DATABASE[key];
    if (!data) return;

    // Vurgulama
    clickableOrgans.forEach(m => {
        m.material.emissiveIntensity = (m.userData.organKey === key) ? 0.85 : 0.2;
    });

    // Sağ Panel Bilgilerini Güncelle
    document.getElementById('iso-organ-title').innerText = data.name;
    document.getElementById('org-name').innerText = data.name;
    document.getElementById('org-latin').innerText = data.latin;
    document.getElementById('org-desc').innerText = data.desc;

    const termsList = document.getElementById('org-terms');
    termsList.innerHTML = data.terms.map(t => `<li>${t}</li>`).join('');

    // İzole 3D Modeli Yenile
    if (isoMesh) isoScene.remove(isoMesh);
    let geo;
    if (key === 'beyin') geo = new THREE.SphereGeometry(0.85, 32, 32);
    else if (key === 'kalp') geo = new THREE.OctahedronGeometry(0.85, 3);
    else if (key === 'akciger') geo = new THREE.CapsuleGeometry(0.5, 0.8, 16, 32);
    else if (key === 'karaciger') geo = new THREE.ConeGeometry(0.85, 1.2, 24);
    else if (key === 'mide') geo = new THREE.TorusGeometry(0.55, 0.28, 16, 32, Math.PI * 1.3);
    else geo = new THREE.CapsuleGeometry(0.45, 0.75, 16, 32);

    const mat = new THREE.MeshStandardMaterial({
        color: data.color,
        roughness: 0.3,
        metalness: 0.15
    });
    isoMesh = new THREE.Mesh(geo, mat);
    isoScene.add(isoMesh);
}

function resetCamera() {
    if (bodyCamera && bodyControls) {
        bodyCamera.position.set(0, 1.2, 5.2);
        bodyControls.target.set(0, 0.8, 0);
    }
}

function onWindowResize() {
    const bodyContainer = document.getElementById('three-body-container');
    const isoContainer = document.getElementById('three-organ-container');
    if (bodyRenderer && bodyContainer && bodyContainer.clientWidth > 0) {
        bodyCamera.aspect = bodyContainer.clientWidth / bodyContainer.clientHeight;
        bodyCamera.updateProjectionMatrix();
        bodyRenderer.setSize(bodyContainer.clientWidth, bodyContainer.clientHeight);
    }
    if (isoRenderer && isoContainer && isoContainer.clientWidth > 0) {
        isoCamera.aspect = isoContainer.clientWidth / isoContainer.clientHeight;
        isoCamera.updateProjectionMatrix();
        isoRenderer.setSize(isoContainer.clientWidth, isoContainer.clientHeight);
    }
}
window.addEventListener('resize', onWindowResize);

// ==========================================
// 3. 500 SORULUK DİNAMİK TIP/HEMŞİRELİK SORU BANKASI
// ==========================================
function generate500Questions() {
    const baseQuestions = [
        { cat: "Anatomi", q: "Vücudu sağ (dexter) ve sol (sinister) olmak üzere iki eşit yarıya ayıran anatomik düzlem hangisidir?", opts: ["Planum medianum (sagittale)", "Planum frontale (coronale)", "Planum transversum", "Planum horizontale"], ans: 0 },
        { cat: "Anatomi", q: "Sol atriyum ile sol ventrikül arasında bulunan ve iki yaprakçıktan oluşan kalp kapağı hangisidir?", opts: ["Valva tricuspidalis", "Valva mitralis (bicuspidalis)", "Valva aortae", "Valva trunci pulmonalis"], ans: 1 },
        { cat: "Anatomi", q: "Yetişkin bir bireyde Lomber Ponksiyon (BOS alımı) işlemi omurilik yaralanmasını önlemek için hangi aralıktan yapılır?", opts: ["T12 - L1", "L1 - L2", "L3 - L4 veya L4 - L5", "C7 - T1"], ans: 2 },
        { cat: "Anatomi", q: "Motor konuşma merkezi (Broca alanı - Brodmann 44,45) beynin hangi lobunda yer alır?", opts: ["Lobus parietalis", "Lobus temporalis", "Lobus occipitalis", "Lobus frontalis"], ans: 3 },
        { cat: "Anatomi", q: "Diyafram kasının motor innervasyonunu sağlayan ve C3-C5 segmentlerinden köken alan sinir hangisidir?", opts: ["Nervus vagus", "Nervus phrenicus", "Nervus accessorius", "Nervus intercostalis"], ans: 1 },
        { cat: "Fizyoloji", q: "Nöronlarda dinlenim zar potansiyelinin (-70 mV) korunmasını sağlayan Na⁺/K⁺-ATPaz pompası her döngüde iyonları nasıl taşır?", opts: ["3 Na⁺ dışarı, 2 K⁺ içeri", "2 Na⁺ dışarı, 3 K⁺ içeri", "3 Na⁺ içeri, 2 K⁺ dışarı", "2 Na⁺ içeri, 2 K⁺ dışarı"], ans: 0 },
        { cat: "Fizyoloji", q: "Aksiyon potansiyeli sırasında zar potansiyelinin eşik değeri (-55 mV) aşmasıyla hızla açılan kanallar hangisidir?", opts: ["Voltaj kapılı K⁺ kanalları", "Voltaj kapılı Na⁺ kanalları", "Sızma Cl⁻ kanalları", "Ligand kapılı Ca²⁺ kanalları"], ans: 1 },
        { cat: "Fizyoloji", q: "Kalbin bir dakikada pompaladığı kan hacmi (Kardiyak Debi) hangi formül ile hesaplanır?", opts: ["Sistolik Basınç × Nabız", "Atım Hacmi (SV) × Kalp Hızı (HR)", "Diyastolik Basınç + Nabız Basıncı", "Periferik Direnç / Kan Hacmi"], ans: 1 },
        { cat: "Fizyoloji", q: "Midede hidroklorik asit (HCl) ve B12 vitamini emilimi için gerekli olan İntrensek Faktör hangi hücrelerden salgılanır?", opts: ["Esas (Chief) hücreler", "Parietal (Oksintik) hücreler", "G hücreleri", "Mukus boyun hücreleri"], ans: 1 },
        { cat: "Fizyoloji", q: "Sağlıklı bir yetişkinde arteriyel kan gazı (AKG) normal pH aralığı nedir?", opts: ["7.15 - 7.25", "7.25 - 7.35", "7.35 - 7.45", "7.45 - 7.55"], ans: 2 }
    ];

    // 500 Soruya Tamamlayan Klinik Vaka ve Terminoloji Üretici
    const clinicalFactTemplates = [
        { cat: "Anatomi", term: "A. coronaria sinistra (LAD)", info: "sol ventrikül ön duvarını ve interventriküler septumun ön 2/3'ünü besler" },
        { cat: "Anatomi", term: "Nodus sinuatrialis (Keith-Flack)", info: "sağ atriyum duvarında bulunur ve kalbin doğal pacemaker'ı olarak görev yapar" },
        { cat: "Anatomi", term: "Bronchus principalis dexter", info: "sol ana bronşa göre daha kısa, geniş ve dik olduğu için yabancı cisim aspirasyonları burada daha sık görülür" },
        { cat: "Anatomi", term: "McBurney noktası", info: "spina iliaca anterior superior ile umbilicus arasındaki çizginin dış 1/3'ünde yer alır ve akut apandisitte hassastır" },
        { cat: "Anatomi", term: "Circulus arteriosus cerebri (Willis Poligonu)", info: "beyin tabanında A. carotis interna ve A. basilaris dallarının oluşturduğu anastomoz halkasıdır" },
        { cat: "Anatomi", term: "Ductus choledochus", info: "ductus hepaticus communis ile ductus cysticus'un birleşmesiyle oluşur ve safrayı duodenum'a taşır" },
        { cat: "Anatomi", term: "Nervus medianus", info: "karpal tünel içerisinden geçen ve sıkışması durumunda Karpal Tünel Sendromuna yol açan sinirdir" },
        { cat: "Anatomi", term: "Foramen magnum", info: "os occipitale üzerinde yer alır ve medulla oblongata'nın medulla spinalis olarak devam ettiği açıklıktır" },
        { cat: "Fizyoloji", term: "Frank-Starling Yasası", info: "diyastol sonu hacim (preload) arttıkça miyokard liflerinin gerilerek daha güçlü kasılmasını ifade eder" },
        { cat: "Fizyoloji", term: "Bohr Etkisi", info: "pH düşüşü (asidoz) ve CO₂ artışının oksihemoglobin eğrisini sağa kaydırarak dokulara O₂ bırakılmasını kolaylaştırmasıdır" },
        { cat: "Fizyoloji", term: "Aldosteron hormonu", info: "adrenal korteksin zona glomerulosa tabakasından salgılanır ve distal tübüllerden Na⁺ geri emilimini artırır" },
        { cat: "Fizyoloji", term: "Eritropoietin (EPO)", info: "hipoksi durumunda %90 oranında böbreklerden salgılanarak kemik iliğinde eritrosit üretimini uyarır" },
        { cat: "Fizyoloji", term: "Sürfaktan maddesi", info: "Tip II alveoler hücrelerden salgılanır ve alveollerde yüzey gerilimini azaltarak atelektaziyi önler" },
        { cat: "Fizyoloji", term: "Glomerüler Filtrasyon Hızı (GFR)", info: "sağlıklı bir yetişkinde ortalama 125 mL/dk (günde 180 Litre) düzeyindedir" },
        { cat: "Fizyoloji", term: "Antidiüretik Hormon (ADH / Vazopressin)", info: "hipotalamusta sentezlenip nörohipofizden salgılanır ve toplayıcı kanallara akuaporin-2 yerleştirir" }
    ];

    const pool = [...baseQuestions];
    let counter = 1;

    while (pool.length < 500) {
        const item = clinicalFactTemplates[pool.length % clinicalFactTemplates.length];
        const wrong1 = clinicalFactTemplates[(pool.length + 3) % clinicalFactTemplates.length].term;
        const wrong2 = clinicalFactTemplates[(pool.length + 7) % clinicalFactTemplates.length].term;
        const wrong3 = clinicalFactTemplates[(pool.length + 11) % clinicalFactTemplates.length].term;

        const options = [item.term, wrong1, wrong2, wrong3];
        // Şıkları karıştır
        const shuffled = options.sort(() => Math.random() - 0.5);
        const correctIdx = shuffled.indexOf(item.term);

        pool.push({
            cat: item.cat,
            q: `[Klinik Vaka #${counter}] Tıbbi literatürde "${item.info}" şeklinde tanımlanan anatomik/fizyolojik yapı aşağıdakilerden hangisidir?`,
            opts: shuffled,
            ans: correctIdx
        });
        counter++;
    }
    return pool;
}

const QUESTION_POOL_500 = generate500Questions();
let currentExamQuestions = [];
let userAnswers = [];
let currentQIndex = 0;
let timerInterval = null;
let remainingSeconds = 0;

function startQuiz() {
    const count = parseInt(document.getElementById('question-count').value);
    const durationMin = parseInt(document.getElementById('exam-duration').value);
    const category = document.getElementById('exam-category').value;

    let filtered = QUESTION_POOL_500;
    if (category !== 'all') {
        filtered = QUESTION_POOL_500.filter(q => q.cat === category);
    }

    // Havuzdan rastgele soru seç
    const shuffled = [...filtered].sort(() => Math.random() - 0.5);
    currentExamQuestions = shuffled.slice(0, count);
    userAnswers = new Array(count).fill(null);
    currentQIndex = 0;
    remainingSeconds = durationMin * 60;

    document.getElementById('quiz-setup-card').classList.add('hidden');
    document.getElementById('quiz-result-card').classList.add('hidden');
    document.getElementById('quiz-active-card').classList.remove('hidden');

    document.getElementById('total-q-num').innerText = count;
    renderQuestion();
    startTimer();
}

function startTimer() {
    clearInterval(timerInterval);
    updateTimerUI();
    timerInterval = setInterval(() => {
        remainingSeconds--;
        updateTimerUI();
        if (remainingSeconds <= 0) {
            clearInterval(timerInterval);
            alert("Süreniz doldu! Sınav otomatik olarak sonlandırılıyor.");
            finishQuiz();
        }
    }, 1000);
}

function updateTimerUI() {
    const mins = Math.floor(remainingSeconds / 60).toString().padStart(2, '0');
    const secs = (remainingSeconds % 60).toString().padStart(2, '0');
    document.getElementById('timer-display').innerText = `${mins}:${secs}`;
}

function renderQuestion() {
    const qObj = currentExamQuestions[currentQIndex];
    document.getElementById('current-q-num').innerText = currentQIndex + 1;
    document.getElementById('current-q-cat').innerText = qObj.cat;
    document.getElementById('question-text').innerText = qObj.q;

    const container = document.getElementById('options-container');
    container.innerHTML = '';

    const letters = ['A', 'B', 'C', 'D'];
    qObj.opts.forEach((optText, idx) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn' + (userAnswers[currentQIndex] === idx ? ' selected' : '');
        btn.innerHTML = `<strong>${letters[idx]})</strong> ${optText}`;
        btn.onclick = () => {
            userAnswers[currentQIndex] = idx;
            renderQuestion();
        };
        container.appendChild(btn);
    });

    document.getElementById('prev-btn').disabled = (currentQIndex === 0);
    document.getElementById('next-btn').style.display = (currentQIndex === currentExamQuestions.length - 1) ? 'none' : 'inline-flex';
}

function nextQuestion() {
    if (currentQIndex < currentExamQuestions.length - 1) {
        currentQIndex++;
        renderQuestion();
    }
}

function prevQuestion() {
    if (currentQIndex > 0) {
        currentQIndex--;
        renderQuestion();
    }
}

function finishQuiz() {
    clearInterval(timerInterval);
    let correct = 0;
    let reviewHTML = '<h3><i class="fa-solid fa-clipboard-check"></i> Soru Analizi ve Doğru Cevaplar</h3>';

    currentExamQuestions.forEach((q, i) => {
        const isCorrect = (userAnswers[i] === q.ans);
        if (isCorrect) correct++;
        reviewHTML += `
            <div class="review-item">
                <strong>${i + 1}. ${q.q}</strong><br>
                <span style="color: ${isCorrect ? '#059669' : '#dc2626'}">
                    Sizin Cevabınız: ${userAnswers[i] !== null ? q.opts[userAnswers[i]] : 'Boş Bırakıldı'}
                </span> | 
                <span style="color: #0284c7"><strong>Doğru Cevap:</strong> ${q.opts[q.ans]}</span>
            </div>
        `;
    });

    const percent = Math.round((correct / currentExamQuestions.length) * 100);
    document.getElementById('score-percent').innerText = percent;
    document.getElementById('result-stats').innerText = `${currentExamQuestions.length} soruda ${correct} Doğru, ${currentExamQuestions.length - correct} Yanlış`;
    document.getElementById('review-container').innerHTML = reviewHTML;

    document.getElementById('quiz-active-card').classList.add('hidden');
    document.getElementById('quiz-result-card').classList.remove('hidden');

    // Eğer PHP/MySQL sunucusu aktifse sonucu veritabanına kaydet
    saveScoreToMySQL(correct, currentExamQuestions.length, percent);
}

function resetQuiz() {
    document.getElementById('quiz-result-card').classList.add('hidden');
    document.getElementById('quiz-setup-card').classList.remove('hidden');
}

function saveScoreToMySQL(correct, total, score) {
    fetch('api.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'save_result', correct, total, score })
    }).catch(() => {
        // Localhost statik modda çalışıyorsa sessizce devam et
    });
}

// Sayfa Yüklendiğinde 3D Motoru Başlat
window.addEventListener('DOMContentLoaded', init3DStudio);
