const SUPABASE_URL = 'https://ojfessfzctevkwzcfzse.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9qZmVzc2Z6Y3Rldmt3emNmenNlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQxMDU1MDgsImV4cCI6MjEwOTY4MTUwOH0.LAThwMaMDNL3JOUvYkQctCtT9u2FnsaM2vtPWUWtky8';

const dbClient = {
    from: (table) => ({
        select: (columns) => ({
            eq: (col, val) => ({
                single: async () => {
                    try {
                        const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?select=${columns}&${col}=eq.${val}`, {
                            method: 'GET',
                            headers: {
                                'apikey': SUPABASE_KEY,
                                'Content-Type': 'application/json'
                            }
                        });
                        if (!res.ok) return { error: await res.json() };
                        const data = await res.json();
                        return { data: Array.isArray(data) ? data[0] : data, error: null };
                    } catch (err) {
                        return { error: err };
                    }
                }
            })
        }),
        upsert: async (payload) => {
            try {
                const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
                    method: 'POST',
                    headers: {
                        'apikey': SUPABASE_KEY,
                        'Content-Type': 'application/json',
                        'Prefer': 'resolution=merge-duplicates'
                    },
                    body: JSON.stringify(payload)
                });
                if (!res.ok) {
                    const errText = await res.text();
                    console.error('Save error details:', errText);
                    return { error: { message: errText } };
                }
                return { error: null };
            } catch (err) {
                return { error: err };
            }
        }
    })
};

const KEY = 'fasttechPremiumData';
const base = {
  name: 'FastTech Network',
  heroText: 'বাসা, অফিস ও ব্যবসার জন্য স্থিতিশীল ব্রডব্যান্ড ইন্টারনেট এবং প্রয়োজনের সময় পাশে থাকা সাপোর্ট।',
  phone: '+880 1622492004',
  whatsapp: '8801622492004',
  address: 'আমিরাবাদ, লোহাগাড়া, চট্টগ্রাম',
  hours: 'প্রতিদিন ২৪ ঘণ্টা খোলা',
  logo: '',
  heroImage: '',
    coverageLocations: [
    {id: 1, name: 'লোহার দিঘীর পাড়'},
    {id: 2, name: 'সাতঘরিয়া পাড়া'},
    {id: 3, name: 'পুরাতন থানা রোড'},
    {id: 4, name: 'পোস্ট অফিস রোড'},
    {id: 5, name: 'ইকরা স্কুল রোড'},
    {id: 6, name: 'আলুরঘাট রোড'},
    {id: 7, name: 'মাস্টার হাট'},
    {id: 8, name: 'জনকল্যান'},
    {id: 9, name: 'মাহালদার পাড়া'},
    {id: 10, name: 'স্কুল রোড'},
    {id: 11, name: 'দরবেশ হাট রোড'},
    {id: 12, name: 'বিমান বিল্ডিং রোড'},
    {id: 13, name: 'হাতির পাড়া রোড'},
    {id: 14, name: 'পুরাতন মা-মনি রোড'},
    {id: 15, name: 'রহমানিয়া মাদ্রাসা'},
    {id: 16, name: 'কিল্লার আন্দর'},
    {id: 17, name: 'রাজঘাটা'},
    {id: 18, name: 'হাজারবিঘা'}
  ],
  upcomingCoverage: [
    {id: 101, name: 'Padua', eta: 'শীঘ্রই আসছে'},
    {id: 102, name: 'Chunati', eta: 'ফাইবার সম্প্রসারণ চলছে'}
  ],
  faqs: [
    {
      id: 201,
      category: 'New Connection',
      question: 'নতুন সংযোগ নিতে কী কী ডকুমেন্ট ও কত সময় লাগে?',
      answer: 'সংযোগের জন্য গ্রাহকের জাতীয় পরিচয়পত্রের (NID) ফটোকপি এবং একটি সচল মোবাইল নম্বর প্রয়োজন। আবেদন করার পর সাধারণত ২৪ থেকে ৪৮ ঘণ্টার মধ্যে টেকনিক্যাল টিম সংযোগ সম্পন্ন করে।'
    },
    {
      id: 202,
      category: 'New Connection',
      question: 'সংযোগ চার্জ এবং ONU বা রাউটার কি আপনাদের থেকে পাওয়া যাবে?',
      answer: 'হ্যাঁ, সংযোগ ফি-এর পাশাপাশি প্রয়োজন অনুযায়ী উন্নত মানের ONU এবং সিঙ্গেল বা ডুয়াল-ব্যান্ড রাউটার আমাদের কাছ থেকে সাশ্রয়ী মূল্যে নেওয়ার সুবিধা রয়েছে।'
    },
    {
      id: 203,
      category: 'Billing & Payment',
      question: 'প্রতি মাসে বিল পরিশোধের শেষ তারিখ কবে এবং কীভাবে বিল দেব?',
      answer: 'প্রতি মাসের নির্ধারিত তারিখের মধ্যে বিকাশ, নগদ, রকেট অথবা সরাসরি অফিসে এসে বিল পরিশোধ করা যায়। সময়মতো বিল পরিশোধ করলে সংযোগ নিরবচ্ছিন্ন থাকে।'
    },
    {
      id: 204,
      category: 'Billing & Payment',
      question: 'বিল পরিশোধ করার পর লাইন বন্ধ থাকলে কতক্ষণে চালু হয়?',
      answer: 'বিল ক্লিয়ার হওয়ার সাথে সাথে বা কয়েক মিনিটের মধ্যেই সংযোগ সচল হয়ে যায়। দীর্ঘ সময় বন্ধ থাকলে সাপোর্ট নম্বরে জানালে দ্রুত সমাধান করা হয়।'
    },
    {
      id: 205,
      category: 'Customer Portal',
      question: 'কাস্টমার লগইন পোর্টাল থেকে কী কী সুবিধা পাওয়া যায়?',
      answer: 'ওয়েবসাইটের কাস্টমার লগইন পোর্টাল থেকে আপনার বর্তমান প্যাকেজ, অ্যাকাউন্ট স্ট্যাটাস এবং মাসিক বিলের তথ্য সহজেই চেক করতে পারবেন।'
    },
    {
      id: 206,
      category: 'Speed & Router',
      question: 'প্যাকেজ অনুযায়ী স্পিড কম পেলে বা Wi-Fi স্লো মনে হলে কী করব?',
      answer: 'রাউটারটি ঘরের মাঝামাঝি ও উঁচু স্থানে রাখুন, কাছাকাছি থাকলে 5 GHz ব্যান্ড ব্যবহার করুন এবং অপ্রয়োজনীয় ব্যাকগ্রাউন্ড ডাউনলোড বন্ধ রাখুন। সপ্তাহে অন্তত একবার রাউটার ও ONU ১–২ মিনিট বন্ধ রেখে পুনরায় চালু করলে পারফরম্যান্স ভালো থাকে।'
    },
    {
      id: 207,
      category: 'ONU & Fiber',
      question: 'ONU-তে লাল বাতি (LOS) জ্বলে থাকলে কী করণীয়?',
      answer: 'ONU-তে লাল বাতি জ্বলে থাকা মানে ফাইবার অপটিক লাইনে সংযোগ বিচ্ছিন্ন হয়েছে। প্রথমে ফাইবার প্যাচকর্ডটি ঢিলে হয়েছে কি না বা ভাঁজ পড়েছে কি না দেখুন; ঠিক না হলে দ্রুত আমাদের সাপোর্ট টিমকে জানান।'
    },
    {
      id: 208,
      category: 'Wi-Fi Security',
      question: 'Wi-Fi পাসওয়ার্ড পরিবর্তন বা অপরিচিত ডিভাইস ব্লক করব কীভাবে?',
      answer: 'নিরাপত্তার জন্য নিয়মিত Wi-Fi পাসওয়ার্ড পরিবর্তন করা উচিত। আপনি নিজে রাউটার অ্যাডমিন প্যানেল থেকে পাসওয়ার্ড বদলাতে পারেন অথবা আমাদের সাপোর্ট টিমের সহায়তা নিতে পারেন। রাউটার হার্ড রিসেট করবেন না, এতে ইন্টারনেট কনফিগারেশন মুছে যেতে পারে।'
    },
    {
      id: 209,
      category: 'Public IP',
      question: 'Public IP কী এবং কাদের জন্য এটি প্রয়োজন?',
      answer: 'বাসা বা অফিসের CCTV ক্যামেরা, DVR/NVR, গেমিং সার্ভার বা অফিসের ডিভাইস বাইরে থেকে সরাসরি রিমোট অ্যাক্সেস করার জন্য একটি নির্দিষ্ট Public IP প্রয়োজন হয়। অতিরিক্ত মাসিক চার্জের বিনিময়ে এটি নেওয়া যায়।'
    },
    {
      id: 210,
      category: 'BDIX & Streaming',
      question: 'আপনারা কি BDIX এবং YouTube/Facebook ক্যাশ সুবিধা দেন?',
      answer: 'হ্যাঁ, আমাদের সকল প্যাকেজেই সুপার-ফাস্ট BDIX কানেক্টিভিটি এবং YouTube ও Facebook-এ বাড়তি বাফার-ফ্রি স্পিড সুবিধা পাওয়া যায়।'
    },
    {
      id: 211,
      category: 'Line Shifting',
      question: 'বাসা পরিবর্তন করলে (Line Shifting) সংযোগ স্থানান্তর করা যাবে কি?',
      answer: 'অবশ্যই। আমাদের কভারেজ এলাকার ভেতরে নতুন বাসায় যাওয়ার অন্তত ১–২ দিন আগে সাপোর্টে জানালে টেকনিক্যাল টিম আপনার সংযোগটি নতুন ঠিকানায় স্থানান্তর করে দেবে।'
    },
    {
      id: 212,
      category: 'Temporary Hold',
      question: 'সাময়িকভাবে বাসার বাইরে থাকলে কি লাইন বন্ধ (Temporary Hold) রাখা যায়?',
      answer: 'দীর্ঘ সময়ের জন্য বাইরে থাকলে আগে থেকে অফিসে বা সাপোর্টে জানিয়ে রাখলে নিয়ম অনুযায়ী সংযোগ সাময়িকভাবে স্থগিত রাখার সুযোগ রয়েছে।'
    }
  ],
  packages: [
    {id:1,title:'Padma Pluse',speed:'25 Mbps',price:'৳525',desc:'দৈনন্দিন ব্রাউজিং ও অনলাইন ব্যবহারের জন্য',image:'assets/package-1.svg'},
    {id:2,title:'Meghna',speed:'35 Mbps',price:'৳600',desc:'পরিবারের একাধিক ডিভাইসের জন্য',image:'assets/package-2.svg'},
    {id:3,title:'Jamuna',speed:'40 Mbps',price:'৳700',desc:'স্ট্রিমিং ও অনলাইন কাজের জন্য',image:'assets/package-3.svg'},
    {id:4,title:'Turbo',speed:'50 Mbps',price:'৳800',desc:'দ্রুতগতির স্মুথ ইন্টারনেট অভিজ্ঞতা',image:'assets/package-4.svg'},
    {id:5,title:'Flash',speed:'100 Mbps',price:'৳1000',desc:'হাই-স্পিড ও ভারী ব্যবহারের জন্য',image:'assets/package-5.svg'}
  ],
  gallery: []
};

const clone = x => JSON.parse(JSON.stringify(x));
let adminDataState = clone(base);

async function loadAdminDataFromSupabase() {
    try {
        if (!dbClient) return;
        const { data, error } = await dbClient
            .from('site_data')
            .select('content')
            .eq('id', 1)
            .single();

        if (error || !data || !data.content) {
            const saved = JSON.parse(localStorage.getItem(KEY) || '{}');
            adminDataState = {...clone(base), ...saved};
        } else {
            adminDataState = {...clone(base), ...data.content};
        }
        adminDataState.coverageLocations = adminDataState.coverageLocations || clone(base.coverageLocations);
        adminDataState.upcomingCoverage = adminDataState.upcomingCoverage || clone(base.upcomingCoverage);
        adminDataState.faqs = adminDataState.faqs || clone(base.faqs);
        adminDataState.packages = adminDataState.packages || clone(base.packages);
        adminDataState.gallery = adminDataState.gallery || [];
    } catch (e) {
        const saved = JSON.parse(localStorage.getItem(KEY) || '{}');
        adminDataState = {...clone(base), ...saved};
    }
    draw();
}

function get() { return adminDataState; }

async function put(d) {
    adminDataState = d;
    localStorage.setItem(KEY, JSON.stringify(d));
    try {
        if (dbClient) {
            const { error } = await dbClient.from('site_data').upsert({ id: 1, content: d });
            if (error) console.error('Supabase save error:', error.message);
        }
    } catch (err) {
        console.error('Supabase sync error:', err);
    }
}

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function fileData(file) {
    return new Promise((res, rej) => {
        if (!file) return res('');
        if (file.size > 2000000) return rej(Error('প্রতি ছবির সাইজ ২ MB-এর কম রাখুন।'));
        const r = new FileReader();
        r.onload = () => res(r.result);
        r.onerror = rej;
        r.readAsDataURL(file);
    });
}

function draw() {
    const d = get();

    const f = document.getElementById('settingsForm');
    if (f) {
        ['name','heroText','phone','whatsapp','address','hours'].forEach(k => {
            if (f.elements[k] && document.activeElement !== f.elements[k]) {
                f.elements[k].value = d[k] || '';
            }
        });
    }

    const adminLogoEl = document.getElementById('adminLogo');
    if (adminLogoEl && d.logo) adminLogoEl.src = d.logo;

    const previews = document.getElementById('brandPreviews');
    if (previews) {
        previews.innerHTML = `${d.logo ? `<img class="preview-img" src="${d.logo}" alt="Logo">` : ''}`;
    }

    const pList = document.getElementById('packageList');
    if (pList) {
        pList.innerHTML = (d.packages && d.packages.length > 0)
            ? d.packages.map(p => `
                <div class="admin-item" style="display:flex; justify-content:space-between; align-items:center; background:#050b14; border:1px solid rgba(38,92,148,0.3); padding:15px; border-radius:14px; margin-top:12px;">
                    <div>
                        <b>${esc(p.title)}</b><br>
                        <small style="color:var(--cyan);">${esc(p.speed)} · ${esc(p.price)}</small>
                    </div>
                    <div style="display:flex; gap:8px;">
                        <button type="button" class="btn btn-small" data-edit-package="${p.id}">Edit</button>
                        <button type="button" class="danger" data-del-package="${p.id}">মুছুন</button>
                    </div>
                </div>`).join('')
            : '<p style="color:var(--muted); margin-top:10px;">এখনো কোনো প্যাকেজ নেই।</p>';
    }

    const cList = document.getElementById('coverageList');
    if (cList) {
        const searchInput = document.getElementById('coverageSearch');
        const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
        const locations = (d.coverageLocations || []).filter(loc =>
            !query || String(loc.name || '').toLowerCase().includes(query)
        );

        cList.innerHTML = locations.length > 0
            ? locations.map(loc => `
                <div class="admin-item" style="display:flex; justify-content:space-between; align-items:center; background:#050b14; border:1px solid rgba(38,92,148,0.3); padding:15px; border-radius:14px; margin-top:12px;">
                    <div><b>${esc(loc.name)}</b></div>
                    <div style="display:flex; gap:8px;">
                        <button type="button" class="btn btn-small" data-edit-coverage="${loc.id}">Edit</button>
                        <button type="button" class="danger" data-del-coverage="${loc.id}">Delete</button>
                    </div>
                </div>`).join('')
            : '<p style="color:var(--muted); margin-top:10px;">কোনো কভারেজ এলাকা নেই।</p>';
    }

    const uList = document.getElementById('upcomingList');
    if (uList) {
        const upcomingItems = d.upcomingCoverage || [];
        uList.innerHTML = upcomingItems.length > 0
            ? upcomingItems.map(item => `
                <div class="admin-item" style="display:flex; justify-content:space-between; align-items:center; gap:12px; background:#050b14; border:1px solid rgba(245,158,11,0.35); padding:15px; border-radius:14px; margin-top:12px;">
                    <div>
                        <b>🚀 ${esc(item.name)}</b><br>
                        <small style="color:#fbbf24;">${esc(item.eta || 'শীঘ্রই আসছে')}</small>
                    </div>
                    <div style="display:flex; gap:8px;">
                        <button type="button" class="btn btn-small" data-edit-upcoming="${item.id}">Edit</button>
                        <button type="button" class="danger" data-del-upcoming="${item.id}">Delete</button>
                    </div>
                </div>`).join('')
            : '<p style="color:var(--muted); margin-top:10px;">কোনো আপকামিং এলাকা নেই।</p>';
    }

    const fList = document.getElementById('faqList');
    if (fList) {
        const faqItems = d.faqs || [];
        fList.innerHTML = faqItems.length > 0
            ? faqItems.map(item => `
                <div class="admin-item" style="display:flex; flex-direction:column; gap:10px; background:#050b14; border:1px solid rgba(38,92,148,0.35); padding:16px; border-radius:14px; margin-top:12px;">
                    <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; flex-wrap:wrap;">
                        <div>
                            <small style="color:#00d4ff; font-weight:700;">${esc(item.category || 'General FAQ')}</small>
                            <div style="font-weight:700; font-size:15px; color:#ffffff; margin-top:3px;">${esc(item.question)}</div>
                        </div>
                        <div style="display:flex; gap:8px;">
                            <button type="button" class="btn btn-small" data-edit-faq="${item.id}">Edit</button>
                            <button type="button" class="danger" data-del-faq="${item.id}">Delete</button>
                        </div>
                    </div>
                    <p style="margin:0; color:#94a3b8; font-size:13.5px; line-height:1.55;">${esc(item.answer)}</p>
                </div>`).join('')
            : '<p style="color:var(--muted); margin-top:10px;">এখনো কোনো FAQ যুক্ত করা হয়নি।</p>';
    }

    const gList = document.getElementById('galleryList');
    if (gList) {
        gList.innerHTML = (d.gallery && d.gallery.length > 0)
            ? d.gallery.map(g => `
                <div class="admin-item" style="display:flex; justify-content:space-between; align-items:center; background:#050b14; border:1px solid rgba(38,92,148,0.3); padding:15px; border-radius:14px; margin-top:12px;">
                    <b>${esc(g.title)}</b>
                    <button type="button" class="danger" data-del-gallery="${g.id}">মুছুন</button>
                </div>`).join('')
            : '<p style="color:var(--muted); margin-top:10px;">গ্যালারিতে কোনো ছবি নেই।</p>';
    }

    const statPkg = document.getElementById('statPackagesCount');
    if (statPkg) statPkg.textContent = (d.packages || []).length;

    const statCov = document.getElementById('statCoverageCount');
    if (statCov) statCov.textContent = (d.coverageLocations || []).length;

    const statUpc = document.getElementById('statUpcomingCount');
    if (statUpc) statUpc.textContent = (d.upcomingCoverage || []).length;

    const statFaq = document.getElementById('statFaqCount');
    if (statFaq) statFaq.textContent = (d.faqs || []).length;
}

document.addEventListener('DOMContentLoaded', () => {
    loadAdminDataFromSupabase();

    const coverageSearch = document.getElementById('coverageSearch');
    if (coverageSearch) {
        coverageSearch.addEventListener('input', draw);
    }

    const sf = document.getElementById('settingsForm');
    if (sf) {
        sf.onsubmit = async e => {
            e.preventDefault();
            try {
                const d = get();
                ['name','heroText','phone','whatsapp','address','hours'].forEach(k => {
                    if (sf.elements[k]) d[k] = sf.elements[k].value.trim();
                });
                if (sf.logo && sf.logo.files[0]) d.logo = await fileData(sf.logo.files[0]);
                if (sf.heroImage && sf.heroImage.files[0]) d.heroImage = await fileData(sf.heroImage.files[0]);

                await put(d);
                if (sf.logo) sf.logo.value = '';
                if (sf.heroImage) sf.heroImage.value = '';
                draw();
                alert('তথ্য সফলভাবে সংরক্ষিত ও ক্লাউডে সিঙ্ক হয়েছে!');
            } catch (err) { alert(err.message); }
        };
    }

    const pf = document.getElementById('packageForm');
    function clearPackage() {
        if (!pf) return;
        pf.reset();
        pf.elements.id.value = '';
        const pTitle = document.getElementById('packageFormTitle');
        if (pTitle) pTitle.textContent = 'নতুন প্যাকেজ যোগ করুন';
        const pSave = document.getElementById('packageSave');
        if (pSave) pSave.textContent = 'প্যাকেজ যোগ করুন';
        const cancelBtn = document.getElementById('cancelEdit');
        if (cancelBtn) cancelBtn.hidden = true;
    }

    if (pf) {
        pf.onsubmit = async e => {
            e.preventDefault();
            try {
                const d = get();
                const id = pf.elements.id.value;
                const old = d.packages.find(p => p.id == id);
                const image = (pf.image && pf.image.files[0]) ? await fileData(pf.image.files[0]) : (old?.image || '');

                const pObj = {
                    id: id ? Number(id) : Date.now(),
                    title: pf.title.value.trim(),
                    speed: pf.speed.value.trim(),
                    price: pf.price.value.trim(),
                    desc: pf.desc.value.trim(),
                    image
                };

                if (id) {
                    d.packages = d.packages.map(x => x.id == id ? pObj : x);
                } else {
                    d.packages.push(pObj);
                }

                await put(d);
                clearPackage();
                draw();
                alert('প্যাকেজ সফলভাবে সংরক্ষিত হয়েছে!');
            } catch (err) { alert(err.message); }
        };
    }

    const cancelEditBtn = document.getElementById('cancelEdit');
    if (cancelEditBtn) cancelEditBtn.onclick = clearPackage;

    const cf = document.getElementById('coverageForm');
    function clearCoverage() {
        if (!cf) return;
        cf.reset();
        cf.elements.id.value = '';
        const cSave = document.getElementById('coverageSave');
        if (cSave) cSave.textContent = 'Add Location';
        const cancelBtn = document.getElementById('coverageCancel');
        if (cancelBtn) cancelBtn.hidden = true;
    }

    if (cf) {
        cf.onsubmit = async e => {
            e.preventDefault();
            const d = get();
            const id = cf.elements.id.value;
            const name = cf.elements.name.value.trim();
            if (!name) return;

            d.coverageLocations = d.coverageLocations || [];
            if (id) {
                d.coverageLocations = d.coverageLocations.map(x => String(x.id) === String(id) ? {...x, name} : x);
            } else {
                d.coverageLocations.push({ id: Date.now(), name });
            }

            await put(d);
            clearCoverage();
            draw();
            alert('কভারেজ এলাকা সফলভাবে সংরক্ষিত হয়েছে!');
        };
    }

    const coverageCancel = document.getElementById('coverageCancel');
    if (coverageCancel) coverageCancel.onclick = clearCoverage;

    const uf = document.getElementById('upcomingForm');
    function clearUpcoming() {
        if (!uf) return;
        uf.reset();
        uf.elements.id.value = '';
        const uSave = document.getElementById('upcomingSave');
        if (uSave) uSave.textContent = 'Add Upcoming Area';
        const cancelBtn = document.getElementById('upcomingCancel');
        if (cancelBtn) cancelBtn.hidden = true;
    }

    if (uf) {
        uf.onsubmit = async e => {
            e.preventDefault();
            const d = get();
            const id = uf.elements.id.value;
            const name = uf.elements.name.value.trim();
            const eta = uf.elements.eta ? uf.elements.eta.value.trim() : 'শীঘ্রই আসছে';
            if (!name) return;

            d.upcomingCoverage = d.upcomingCoverage || [];
            if (id) {
                d.upcomingCoverage = d.upcomingCoverage.map(x => String(x.id) === String(id) ? {...x, name, eta} : x);
            } else {
                d.upcomingCoverage.push({ id: Date.now(), name, eta: eta || 'শীঘ্রই আসছে' });
            }

            await put(d);
            clearUpcoming();
            draw();
            alert('আপকামিং এলাকা সফলভাবে সংরক্ষিত হয়েছে!');
        };
    }

    const upcomingCancel = document.getElementById('upcomingCancel');
    if (upcomingCancel) upcomingCancel.onclick = clearUpcoming;

    const fqf = document.getElementById('faqForm');
    function clearFaq() {
        if (!fqf) return;
        fqf.reset();
        fqf.elements.id.value = '';
        const fqSave = document.getElementById('faqSave');
        if (fqSave) fqSave.textContent = 'FAQ যুক্ত করুন';
        const cancelBtn = document.getElementById('faqCancel');
        if (cancelBtn) cancelBtn.hidden = true;
    }

    if (fqf) {
        fqf.onsubmit = async e => {
            e.preventDefault();
            const d = get();
            const id = fqf.elements.id.value;
            const category = fqf.elements.category ? fqf.elements.category.value.trim() : 'General';
            const question = fqf.elements.question.value.trim();
            const answer = fqf.elements.answer.value.trim();
            if (!question || !answer) return;

            d.faqs = d.faqs || [];
            if (id) {
                d.faqs = d.faqs.map(x => String(x.id) === String(id) ? {...x, category: category || 'General', question, answer} : x);
            } else {
                d.faqs.push({ id: Date.now(), category: category || 'General', question, answer });
            }

            await put(d);
            clearFaq();
            draw();
            alert('FAQ সফলভাবে সংরক্ষিত হয়েছে!');
        };
    }

    const faqCancel = document.getElementById('faqCancel');
    if (faqCancel) faqCancel.onclick = clearFaq;

    const gf = document.getElementById('galleryForm');
    if (gf) {
        gf.onsubmit = async e => {
            e.preventDefault();
            try {
                const d = get();
                const files = [...gf.images.files];
                d.gallery = d.gallery || [];
                for (const file of files) {
                    d.gallery.push({ id: Date.now() + Math.random(), title: gf.title.value, image: await fileData(file) });
                }
                await put(d);
                gf.reset();
                draw();
                alert('গ্যালারিতে ছবি সফলভাবে যুক্ত হয়েছে!');
            } catch (err) { alert(err.message); }
        };
    }

    const addCustomerForm = document.getElementById('addCustomerForm');
    if (addCustomerForm) {
        addCustomerForm.onsubmit = async function(e) {
            e.preventDefault();

            const newCustomer = {
                id: document.getElementById('newCustId').value.trim(),
                phone: document.getElementById('newCustPhone').value.trim(),
                name: document.getElementById('newCustName').value.trim(),
                last_name: document.getElementById('newCustLastName').value.trim().toLowerCase(),
                package: document.getElementById('newCustPackage').value.trim(),
                bill: document.getElementById('newCustBill').value.trim(),
                address: document.getElementById('newCustAddress').value.trim(),
                status: "Active"
            };

            try {
                const response = await fetch(`${SUPABASE_URL}/rest/v1/customers`, {
                    method: 'POST',
                    headers: {
                        'apikey': SUPABASE_KEY,
                        'Authorization': `Bearer ${SUPABASE_KEY}`,
                        'Content-Type': 'application/json',
                        'Prefer': 'return=representation'
                    },
                    body: JSON.stringify(newCustomer)
                });

                const resText = await response.text();
                console.log("Server Response:", resText);

                if (response.ok) {
                    alert('সফলভাবে নতুন কাস্টমার ডাটাবেজে যুক্ত করা হয়েছে!');
                    addCustomerForm.reset();
                } else {
                    alert('সেভ করতে সমস্যা হয়েছে। কনসোল (Console) চেক করুন।');
                }
            } catch (err) {
                console.error(err);
                alert('সার্ভারে সংযোগ স্থাপন করা সম্ভব হয়নি।');
            }
        };
    }

    const backupBtn = document.getElementById('backup');
    if (backupBtn) {
        backupBtn.onclick = () => {
            const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(get(), null, 2));
            const dlAnchor = document.createElement('a');
            dlAnchor.setAttribute("href", dataStr);
            dlAnchor.setAttribute("download", "fasttech_backup_" + Date.now() + ".json");
            document.body.appendChild(dlAnchor);
            dlAnchor.click();
            dlAnchor.remove();
        };
    }

    const restoreInput = document.getElementById('restore');
    if (restoreInput) {
        restoreInput.onchange = e => {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = async event => {
                try {
                    const parsed = JSON.parse(event.target.result);
                    await put(parsed);
                    draw();
                    alert('ব্যাকআপ সফলভাবে রিস্টোর করা হয়েছে!');
                } catch (err) {
                    alert('রিস্টোর করতে সমস্যা হয়েছে: সঠিক JSON ফাইল দিন।');
                }
            };
            reader.readAsText(file);
        };
    }

    const resetBtn = document.getElementById('reset');
    if (resetBtn) {
        resetBtn.onclick = async () => {
            if (confirm('আপনি কি নিশ্চিতভাবে সব ডেটা রিসেট করে ডিফল্টে ফিরিয়ে নিতে চান?')) {
                await put(clone(base));
                draw();
                alert('ডেমো ডেটা রিসেট করা হয়েছে!');
            }
        };
    }

    document.addEventListener('click', async e => {
        const t = e.target.closest('button') || e.target;
        const d = get();

        if (t.dataset && t.dataset.editPackage) {
            const p = d.packages.find(x => x.id == t.dataset.editPackage);
            if (!p || !pf) return;
            switchAdminTab('packages');
            pf.elements.id.value = p.id;
            pf.elements.title.value = p.title;
            pf.elements.speed.value = p.speed;
            pf.elements.price.value = p.price;
            pf.elements.desc.value = p.desc || '';
            const pTitle = document.getElementById('packageFormTitle');
            if (pTitle) pTitle.textContent = 'প্যাকেজ সম্পাদনা করুন';
            const pSave = document.getElementById('packageSave');
            if (pSave) pSave.textContent = 'পরিবর্তন সংরক্ষণ';
            const cancelBtn = document.getElementById('cancelEdit');
            if (cancelBtn) cancelBtn.hidden = false;
            window.scrollTo({ top: pf.offsetTop - 50, behavior: 'smooth' });
        }

        if (t.dataset && t.dataset.delPackage) {
            if (confirm('প্যাকেজটি মুছে ফেলতে চান?')) {
                d.packages = d.packages.filter(p => p.id != t.dataset.delPackage);
                await put(d);
                draw();
            }
        }

        if (t.dataset && t.dataset.editCoverage) {
            const loc = (d.coverageLocations || []).find(x => String(x.id) === String(t.dataset.editCoverage));
            if (!loc || !cf) return;
            switchAdminTab('coverage');
            cf.elements.id.value = loc.id;
            cf.elements.name.value = loc.name;
            const cSave = document.getElementById('coverageSave');
            if (cSave) cSave.textContent = 'Update Location';
            const cancelBtn = document.getElementById('coverageCancel');
            if (cancelBtn) cancelBtn.hidden = false;
            window.scrollTo({ top: cf.offsetTop - 50, behavior: 'smooth' });
        }

        if (t.dataset && t.dataset.delCoverage) {
            if (confirm('এলাকাটি মুছে ফেলতে চান?')) {
                d.coverageLocations = (d.coverageLocations || []).filter(x => String(x.id) !== String(t.dataset.delCoverage));
                await put(d);
                draw();
            }
        }

        if (t.dataset && t.dataset.editUpcoming) {
            const item = (d.upcomingCoverage || []).find(x => String(x.id) === String(t.dataset.editUpcoming));
            if (!item || !uf) return;
            switchAdminTab('upcoming');
            uf.elements.id.value = item.id;
            uf.elements.name.value = item.name;
            if (uf.elements.eta) uf.elements.eta.value = item.eta || '';
            const uSave = document.getElementById('upcomingSave');
            if (uSave) uSave.textContent = 'Update Upcoming Area';
            const cancelBtn = document.getElementById('upcomingCancel');
            if (cancelBtn) cancelBtn.hidden = false;
            window.scrollTo({ top: uf.offsetTop - 50, behavior: 'smooth' });
        }

        if (t.dataset && t.dataset.delUpcoming) {
            if (confirm('আপকামিং এলাকাটি মুছে ফেলতে চান?')) {
                d.upcomingCoverage = (d.upcomingCoverage || []).filter(x => String(x.id) !== String(t.dataset.delUpcoming));
                await put(d);
                draw();
            }
        }

        if (t.dataset && t.dataset.editFaq) {
            const item = (d.faqs || []).find(x => String(x.id) === String(t.dataset.editFaq));
            if (!item || !fqf) return;
            switchAdminTab('faq');
            fqf.elements.id.value = item.id;
            if (fqf.elements.category) fqf.elements.category.value = item.category || '';
            fqf.elements.question.value = item.question;
            fqf.elements.answer.value = item.answer;
            const fqSave = document.getElementById('faqSave');
            if (fqSave) fqSave.textContent = 'FAQ আপডেট করুন';
            const cancelBtn = document.getElementById('faqCancel');
            if (cancelBtn) cancelBtn.hidden = false;
            window.scrollTo({ top: fqf.offsetTop - 50, behavior: 'smooth' });
        }

        if (t.dataset && t.dataset.delFaq) {
            if (confirm('FAQ টি মুছে ফেলতে চান?')) {
                d.faqs = (d.faqs || []).filter(x => String(x.id) !== String(t.dataset.delFaq));
                await put(d);
                draw();
            }
        }

        if (t.dataset && t.dataset.delGallery) {
            if (confirm('ছবিটি মুছে ফেলতে চান?')) {
                d.gallery = d.gallery.filter(g => g.id != t.dataset.delGallery);
                await put(d);
                draw();
            }
        }
    });
});
