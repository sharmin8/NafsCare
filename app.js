'use strict';
const $ = id => document.getElementById(id);
const P = location.pathname.split('/').pop().replace('.html', '');

// সার্ভারে ডাটা পাঠানোর কমন ফাংশন
const post = async (url, data) => {
    const f = new FormData();
    Object.entries(data).forEach(([k, v]) => f.append(k, v));
    try {
        const res = await fetch(url, { method: 'POST', body: f });
        return await res.json();
    } catch (e) {
        return { ok: false, msg: 'সার্ভার সংযোগে সমস্যা!' };
    }
};
// রেজিস্ট্রেশন পেজের লজিক
if (P === 'register') {
    let gender = '';
    window.sg = v => { 
        gender = v; 
        $('bm').classList.toggle('on', v === 'male'); 
        $('bf').classList.toggle('on', v === 'female'); 
    };
    window.reg = async () => {
        const n = $('name').value.trim(), e = $('email').value.trim(), p = $('pass').value;
        if (!n || !e || !p || !gender) return err('সব তথ্য সঠিকভাবে দিন।');      
        const d = await post('auth.php', { action: 'register', name: n, email: e, pass: p, gender: gender });
        d.ok ? location.href = 'namaz.html' : err(d.msg);
    };
}
if (P === 'login' || P === '') {
    window.login = async () => {
        const e = $('email').value.trim(), p = $('pass').value;
        if (!e || !p) return err('ইমেইল ও পাসওয়ার্ড দিন।');      
        const d = await post('auth.php', { action: 'login', email: e, pass: p });
        d.ok ? location.href = 'namaz.html' : err(d.msg);
    };
}
if (P === 'namaz') {
    const NM = { fajr: 'ফজর', dhuhr: 'জোহর', asr: 'আসর', maghrib: 'মাগরিব', isha: 'ইশা' };
    const TM = { fajr: '৫:১৫ AM', dhuhr: '১২:৩০ PM', asr: '৪:১৫ PM', maghrib: '৬:৪৫ PM', isha: '৮:১৫ PM' };
    const TICK = '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/></svg>';   
    let st = {}, pon = false, pdays = 0;
    const init = async () => {
        const u = await post('auth.php', { action: 'check' });
        if (!u.ok) return location.href = 'login.html';       
        $('gname').textContent = `আস-সালামু আলাইকুম, ${u.name}`;
        if (u.gender === 'female') $('pbox').classList.add('show');     
        const d = await post('prayer.php', { action: 'get' });
        if (d.ok) st = d.prayers;
        render();
    };
    window.toggleP = () => {
        pon = !pon; $('ptog').classList.toggle('on', pon); $('ddays').classList.toggle('show', pon);
        if (!pon) pdays = 0;
        render();
    };
    window.updatePeriod = async (d) => {
        pdays = d;
        await post('prayer.php', { action: 'period', days: d });
        const res = await post('prayer.php', { action: 'get' });
        if (res.ok) st = res.prayers;
        render();
    };
    window.tap = async (id) => {
        if (pon && pdays > 0) return;
        st[id] = st[id] === 'done' ? '' : 'done'; 
        render();
        post('prayer.php', { action: 'update', prayer: id, status: st[id] });
    };
    function render() {
        if (pon) {
            $('ddays').innerHTML = Array.from({ length: 10 }, (_, i) => 
                `<button class="dc ${pdays === i + 1 ? 'on' : ''}" onclick="updatePeriod(${i + 1})">${i + 1} দিন</button>`
            ).join('');
        }
        let done = 0;
        $('plist').innerHTML = Object.keys(NM).map(id => {
            const isP = pon && pdays > 0;
            const isDone = st[id] === 'done';
            if (!isP && isDone) done++;          
            return `
                <div class="pi ${isP ? 'nm' : ''}" onclick="tap('${id}')">
                    <div style="flex:1">
                        <div class="pi-n">${NM[id]}</div>
                        <div class="pi-t">${TM[id]}</div>
                    </div>
                    <div class="dot ${isP ? 'period' : (isDone ? 'done' : '')}">${isP || isDone ? TICK : ''}</div>
                </div>`;
        }).join('');
        const p = Math.round(done / 5 * 100);
        $('pct').textContent = p + '%';
        $('pgfill').style.width = p + '%';
        $('pglbl').textContent = `${done} / 5 নামাজ আদায়`;
    }
    init();
}

window.logout = async () => {
    // সার্ভারে লগআউট করার জন্য রিকোয়েস্ট পাঠানো
    const d = await post('auth.php', { action: 'logout' });
    
    // সেশন ডিলিট হয়ে গেলে লগইন পেজে পাঠিয়ে দেওয়া
    location.href = 'login.html';
};