const COLORS = ['#1a4a6b','#2d7a9e','#3da069','#c0792b','#7a4a9e'];
const CLINIC_COLORS = {'North Side':'#1a4a6b','Westfield':'#2d7a9e','Downtown':'#3da069','East End':'#c0792b'};

const PATIENTS = [
  {id:'p1',first:'Marcus',last:'Johnson',dob:'1978-03-14',gender:'Male',clinic:'North Side',status:'active',condition:'Allergic Rhinitis',insurance:'INS-004521',phone:'(614) 555-0142',email:'m.johnson@email.com',physician:'Dr. Park',lastVisit:'Dec 2, 2024',
   history:{conditions:['Allergic Rhinitis','Mild Asthma','Seasonal Allergies'],medications:['Cetirizine 10mg','Fluticasone nasal spray','Albuterol PRN'],surgeries:'None',familyHistory:'Mother: Asthma. Father: Hypertension.',notes:'Patient reports significant improvement in nasal symptoms. Asthma well-controlled.'},
   allergies:[{name:'Tree Pollen',grade:3,type:'Environmental',date:'Jan 2024',result:'Positive'},{name:'Dust Mites',grade:2,type:'Environmental',date:'Jan 2024',result:'Positive'},{name:'Cat Dander',grade:4,type:'Environmental',date:'Jan 2024',result:'Positive'},{name:'Penicillin',grade:0,type:'Drug',date:'Mar 2024',result:'Negative'}],
   protocols:[{name:'Subcutaneous Immunotherapy',type:'SCIT',start:'Feb 2024',steps:['Build-up phase 1 (wks 1-4)','Build-up phase 2 (wks 5-12)','Build-up phase 3 (wks 13-20)','Maintenance phase','Annual review'],current:3,note:'Currently in build-up phase 3. Good tolerance.'}],
   visits:[{date:'Dec 2, 2024',title:'Immunotherapy injection #18',note:'No adverse reactions. Next injection in 2 weeks.',tags:['Injection','Routine']},{date:'Nov 18, 2024',title:'Follow-up visit',note:'Symptom review. Patient reports 70% improvement in rhinitis symptoms.',tags:['Follow-up']},{date:'Nov 4, 2024',title:'Immunotherapy injection #17',note:'Mild local reaction, resolved within 30 minutes.',tags:['Injection','Mild reaction']}]},
   
  {id:'p2',first:'Elena',last:'Rodriguez',dob:'1992-07-22',gender:'Female',clinic:'Westfield',status:'active',condition:'Food Allergy',insurance:'INS-007834',phone:'(614) 555-0287',email:'e.rodriguez@email.com',physician:'Dr. Chen',lastVisit:'Dec 5, 2024',
   history:{conditions:['Peanut Allergy (Grade 4)','Tree Nut Allergy','Urticaria'],medications:['Epinephrine auto-injector x2','Loratadine 10mg','Hydroxyzine PRN'],surgeries:'Appendectomy 2018',familyHistory:'Sister: Peanut allergy. Mother: Atopic dermatitis.',notes:'Patient carries EpiPen at all times. Has received emergency treatment once.'},
   allergies:[{name:'Peanuts',grade:4,type:'Food',date:'Aug 2023',result:'Positive'},{name:'Tree Nuts',grade:3,type:'Food',date:'Aug 2023',result:'Positive'},{name:'Dust Mites',grade:2,type:'Environmental',date:'Nov 2024',result:'Positive'},{name:'Shellfish',grade:1,type:'Food',date:'Aug 2023',result:'Weak Positive'}],
   protocols:[{name:'Oral Immunotherapy - Peanut',type:'OIT',start:'Oct 2024',steps:['Initial dose escalation','Up-dosing phase 1','Up-dosing phase 2','Maintenance dose','Long-term maintenance'],current:2,note:'Grade 2 reaction at last dose. Protocol paused for evaluation.'}],
   visits:[{date:'Dec 5, 2024',title:'Adverse reaction assessment',note:'Grade 2 reaction to 12mg peanut protein. Managed with antihistamine. Protocol dose reduced.',tags:['Adverse event','Protocol adjustment']},{date:'Nov 20, 2024',title:'OIT dose escalation',note:'12mg dose tolerated with mild pruritus.',tags:['OIT','Escalation']},{date:'Nov 6, 2024',title:'OIT dose escalation',note:'6mg dose well tolerated. No adverse effects.',tags:['OIT','Escalation']}]},
   
  {id:'p3',first:'Sarah',last:'Chen',dob:'1985-11-05',gender:'Female',clinic:'Downtown',status:'active',condition:'Atopic Dermatitis',insurance:'INS-002967',phone:'(614) 555-0398',email:'s.chen@email.com',physician:'Dr. Williams',lastVisit:'Nov 28, 2024',
   history:{conditions:['Moderate Atopic Dermatitis','Allergic Rhinitis','Contact Dermatitis'],medications:['Dupilumab 300mg q2wks','Triamcinolone 0.1% cream PRN','Cetirizine 10mg daily'],surgeries:'None',familyHistory:'Father: Psoriasis. No known allergies in immediate family.',notes:'On dupilumab since Mar 2024 with significant improvement.'},
   allergies:[{name:'Nickel',grade:3,type:'Contact',date:'May 2024',result:'Positive'},{name:'Fragrance Mix',grade:2,type:'Contact',date:'May 2024',result:'Positive'},{name:'Latex',grade:1,type:'Contact',date:'May 2024',result:'Weak Positive'},{name:'Tree Pollen',grade:2,type:'Environmental',date:'May 2024',result:'Positive'}],
   protocols:[{name:'Dupilumab Biologic Therapy',type:'Biologic',start:'Mar 2024',steps:['Initial 600mg loading dose','300mg q2wks maintenance','3-month response assessment','Ongoing maintenance','Annual evaluation'],current:4,note:'Excellent response. EASI score improved from 28 to 9.'}],
   visits:[{date:'Nov 28, 2024',title:'Dupilumab injection & assessment',note:'EASI score 9. Patient very satisfied with response. Mild conjunctivitis managed with eye drops.',tags:['Biologic','Injection','Stable']},{date:'Oct 31, 2024',title:'Dupilumab injection',note:'Routine injection. No adverse effects.',tags:['Biologic','Injection']},{date:'Sep 26, 2024',title:'3-month assessment',note:'EASI score improved from 28 to 12. Excellent response. Continued on current protocol.',tags:['Assessment','Biologic']}]},
   
  {id:'p4',first:'David',last:'Park',dob:'1965-02-18',gender:'Male',clinic:'North Side',status:'active',condition:'Asthma',insurance:'INS-001145',phone:'(614) 555-0512',email:'d.park@email.com',physician:'Dr. Kim',lastVisit:'Nov 15, 2024',
   history:{conditions:['Moderate Persistent Asthma','Allergic Rhinitis','GERD'],medications:['Fluticasone/Salmeterol 250/50 BID','Montelukast 10mg daily','Albuterol PRN','Omeprazole 20mg'],surgeries:'Knee replacement 2022',familyHistory:'Mother: Asthma. Brother: COPD (smoker).',notes:'Well-controlled asthma. FEV1 82% predicted. GERD may contribute to asthma symptoms.'},
   allergies:[{name:'Aspirin',grade:3,type:'Drug',date:'Jun 2024',result:'Positive'},{name:'Mold Spores',grade:3,type:'Environmental',date:'Jun 2024',result:'Positive'},{name:'Cockroach',grade:2,type:'Environmental',date:'Jun 2024',result:'Positive'},{name:'Dog Dander',grade:2,type:'Environmental',date:'Jun 2024',result:'Positive'}],
   protocols:[{name:'SCIT - Mold & Cockroach',type:'SCIT',start:'Aug 2024',steps:['Initial build-up injections','Intermediate build-up','High-dose build-up','Maintenance injections','Annual reassessment'],current:2,note:'Currently in intermediate build-up. FEV1 improving.'}],
   visits:[{date:'Nov 15, 2024',title:'Immunotherapy injection #8',note:'Well tolerated. No systemic reactions. FEV1 84% at visit.',tags:['Injection','Spirometry']},{date:'Nov 1, 2024',title:'Immunotherapy injection #7',note:'Local reaction at injection site. Resolved with ice pack.',tags:['Injection','Local reaction']},{date:'Oct 18, 2024',title:'Pulmonary function test',note:'FEV1 improved from 79% to 84%. Good progress.',tags:['PFT','Stable']}]},
   
  {id:'p5',first:'Amy',last:'Thompson',dob:'2001-09-30',gender:'Female',clinic:'East End',status:'new',condition:'Urticaria',insurance:'INS-009312',phone:'(614) 555-0678',email:'a.thompson@email.com',physician:'Dr. Santos',lastVisit:'Dec 4, 2024',
   history:{conditions:['Chronic Spontaneous Urticaria','Angioedema (2 episodes)'],medications:['Bilastine 20mg daily','Fexofenadine 180mg PRN'],surgeries:'None',familyHistory:'No known allergies. Mother: Autoimmune thyroiditis.',notes:'New patient. Urticaria onset 8 months ago. Autoimmune workup pending.'},
   allergies:[{name:'Latex',grade:0,type:'Contact',date:'Dec 2024',result:'Negative'},{name:'NSAIDs',grade:2,type:'Drug',date:'Dec 2024',result:'Suspected - history'}],
   protocols:[{name:'Urticaria Management Plan',type:'Medical',start:'Dec 2024',steps:['Antihistamine optimization','Autoimmune workup','Consider omalizumab','Follow-up at 6 weeks'],current:1,note:'Initial workup in progress. Lab results pending.'}],
   visits:[{date:'Dec 4, 2024',title:'New patient consultation',note:'Full history taken. Urticaria activity score 28/40. Autoimmune panel ordered.',tags:['New patient','Consultation']}]},
   
  {id:'p6',first:'James',last:'Wilson',dob:'1970-06-11',gender:'Male',clinic:'Westfield',status:'inactive',condition:'Allergic Rhinitis',insurance:'INS-003456',phone:'(614) 555-0789',email:'j.wilson@email.com',physician:'Dr. Park',lastVisit:'Jun 20, 2024',
   history:{conditions:['Seasonal Allergic Rhinitis','Mild Intermittent Asthma'],medications:['Loratadine 10mg PRN','Budesonide nasal spray'],surgeries:'None',familyHistory:'Mother: Hay fever.',notes:'Patient moved out of state temporarily. Planned to return in spring 2025.'},
   allergies:[{name:'Grass Pollen',grade:3,type:'Environmental',date:'Mar 2024',result:'Positive'},{name:'Tree Pollen',grade:2,type:'Environmental',date:'Mar 2024',result:'Positive'}],
   protocols:[{name:'Seasonal Allergy Management',type:'Medical',start:'Mar 2024',steps:['Allergen identification','Avoidance counseling','Pharmacotherapy optimization','Consider immunotherapy'],current:3,note:'Patient on hold pending return.'}],
   visits:[{date:'Jun 20, 2024',title:'Follow-up',note:'Symptoms well controlled with current regimen. Patient notified of upcoming relocation.',tags:['Follow-up','Stable']}]}
];

let currentFilter = 'all';
let currentSearchQuery = '';
let activePatient = null;
let activeTab = 'overview';

function getInitials(p) { return p.first[0] + p.last[0]; }
function getAvatarColor(id) {
  const c = ['#1a4a6b','#2d7a9e','#3da069','#c0792b','#7a4a9e','#9e3a2d'];
  return c[PATIENTS.findIndex(p=>p.id===id) % c.length];
}
function getAge(dob) {
  const d = new Date(dob), now = new Date();
  let age = now.getFullYear() - d.getFullYear();
  if (now < new Date(now.getFullYear(), d.getMonth(), d.getDate())) age--;
  return age;
}
function statusBadge(s) {
  if(s==='active') return '<span class="badge badge-green">Active</span>';
  if(s==='inactive') return '<span class="badge badge-amber">Inactive</span>';
  if(s==='new') return '<span class="badge badge-blue">New</span>';
  return '';
}
function gradeBadge(g) {
  if(g===0) return '<span class="badge badge-teal">Grade 0</span>';
  if(g===1) return '<span class="badge badge-green">Grade 1</span>';
  if(g===2) return '<span class="badge badge-amber">Grade 2</span>';
  if(g===3||g===4) return '<span class="badge badge-red">Grade '+g+'</span>';
  return '';
}

function setView(name) {
  document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
  document.getElementById('view-'+name).classList.add('active');
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
  const titles = {dashboard:'Dashboard',patients:'All Patients',reporting:'Reporting','add-patient':'Add New Patient'};
  document.getElementById('topbar-title').textContent = titles[name]||'';
  if(name==='patients') renderPatients();
  if(name==='dashboard') renderRecent();
}

function filterClinic(name) {
  setView('patients');
  document.getElementById('clinic-filter').value = name;
  renderPatients();
}

function setStatusFilter(el, status) {
  document.querySelectorAll('.filter-chip').forEach(c=>c.classList.remove('active'));
  el.classList.add('active');
  currentFilter = status;
  renderPatients();
}

function handleSearch(q) {
  currentSearchQuery = q.toLowerCase();
  if(document.getElementById('view-patients').classList.contains('active')) renderPatients();
}

function renderPatients() {
  const clinicFilter = document.getElementById('clinic-filter').value;
  let data = PATIENTS.filter(p => {
    if(currentFilter!=='all' && p.status !== currentFilter) return false;
    if(clinicFilter && p.clinic !== clinicFilter) return false;
    if(currentSearchQuery && !(p.first+' '+p.last).toLowerCase().includes(currentSearchQuery) && !p.clinic.toLowerCase().includes(currentSearchQuery) && !p.condition.toLowerCase().includes(currentSearchQuery)) return false;
    return true;
  });
  
  const body = document.getElementById('patient-table-body');
  if(!data.length) { body.innerHTML = '<div class="empty-state"><div class="empty-title">No patients match this filter</div></div>'; return; }
  
  body.innerHTML = data.map(p => `
    <div class="pt-row" onclick="openPatient('${p.id}')">
      <div class="pt-cell pt-name-wrap">
        <div class="patient-avatar" style="background:${getAvatarColor(p.id)};color:white;font-size:11px;">${getInitials(p)}</div>
        <div><div style="font-weight:500;">${p.first} ${p.last}</div><div style="font-size:11px;color:var(--text2);">${p.condition}</div></div>
      </div>
      <div class="pt-cell"><div style="display:flex;align-items:center;gap:6px;"><div style="width:8px;height:8px;border-radius:50%;background:${CLINIC_COLORS[p.clinic]};flex-shrink:0;"></div>${p.clinic}</div></div>
      <div class="pt-cell">${getAge(p.dob)}</div>
      <div class="pt-cell" style="color:var(--text2);font-size:12px;">${p.lastVisit}</div>
      <div class="pt-cell">${statusBadge(p.status)}</div>
      <div class="pt-cell pt-actions">
        <div class="icon-btn" onclick="event.stopPropagation();openPatient('${p.id}')">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
        </div>
      </div>
    </div>
  `).join('');
}

function renderRecent() {
  const el = document.getElementById('recent-list');
  el.innerHTML = PATIENTS.slice(0,5).map(p=>`
    <div class="recent-item" onclick="openPatient('${p.id}')">
      <div class="patient-avatar" style="background:${getAvatarColor(p.id)};color:white;font-size:11px;">${getInitials(p)}</div>
      <div class="recent-info">
        <div class="recent-name">${p.first} ${p.last}</div>
        <div class="recent-meta">${p.clinic} · ${p.condition}</div>
      </div>
      ${statusBadge(p.status)}
    </div>
  `).join('');
}

function openPatient(id) {
  activePatient = PATIENTS.find(p=>p.id===id);
  if(!activePatient) return;
  const p = activePatient;
  
  document.getElementById('modal-avatar').style.background = getAvatarColor(id);
  document.getElementById('modal-avatar').style.color = 'white';
  document.getElementById('modal-avatar').textContent = getInitials(p);
  document.getElementById('modal-name').textContent = p.first + ' ' + p.last;
  document.getElementById('modal-tags').innerHTML = `
    ${statusBadge(p.status)}
    <span class="badge badge-blue">${p.clinic}</span>
    <span class="badge" style="background:var(--surface2);color:var(--text2);">${getAge(p.dob)} y/o · ${p.gender}</span>
    <span class="badge" style="background:var(--surface2);color:var(--text2);">${p.condition}</span>
  `;
  
  switchTabTo('overview');
  document.getElementById('patient-modal').classList.remove('hidden');
}

function switchTab(el, tab) {
  document.querySelectorAll('.modal-tab').forEach(t=>t.classList.remove('active'));
  el.classList.add('active');
  switchTabTo(tab);
}

function switchTabTo(tab) {
  activeTab = tab;
  const p = activePatient;
  if(!p) return;
  
  let html = '';
  if(tab==='overview') {
    html = `
      <div class="info-grid">
        <div class="info-field"><div class="info-label">Date of Birth</div><div class="info-value">${new Date(p.dob).toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'})} (age ${getAge(p.dob)})</div></div>
        <div class="info-field"><div class="info-label">Gender</div><div class="info-value">${p.gender}</div></div>
        <div class="info-field"><div class="info-label">Phone</div><div class="info-value">${p.phone}</div></div>
        <div class="info-field"><div class="info-label">Email</div><div class="info-value">${p.email}</div></div>
        <div class="info-field"><div class="info-label">Primary Clinic</div><div class="info-value">${p.clinic}</div></div>
        <div class="info-field"><div class="info-label">Referring Physician</div><div class="info-value">${p.physician}</div></div>
        <div class="info-field"><div class="info-label">Insurance ID</div><div class="info-value" style="font-family:var(--mono);font-size:13px;">${p.insurance}</div></div>
        <div class="info-field"><div class="info-label">Last Visit</div><div class="info-value">${p.lastVisit}</div></div>
      </div>
      <div class="divider"></div>
      <div class="section-title">Active Protocol</div>
      ${p.protocols.map(pr=>`
        <div class="protocol-card" style="border-color:var(--border);">
          <div class="protocol-header">
            <div><div class="protocol-name">${pr.name}</div><div class="protocol-meta">${pr.type} · Started ${pr.start}</div></div>
            <span class="badge badge-blue">Step ${pr.current} / ${pr.steps.length}</span>
          </div>
          <div class="progress-bar"><div class="progress-fill" style="width:${Math.round(pr.current/pr.steps.length*100)}%"></div></div>
          <div style="font-size:11px;color:var(--text2);margin-top:6px;">${pr.note}</div>
        </div>
      `).join('')}
      <div class="section-title" style="margin-top:20px;">Known Allergies</div>
      <div class="allergy-list">
        ${p.allergies.filter(a=>a.grade>0).map(a=>`
          <div class="allergy-tag ${a.grade>=3?'badge-red':a.grade>=2?'badge-amber':'badge-green'}">
            ${a.name} ${gradeBadge(a.grade)}
          </div>
        `).join('')}
        ${p.allergies.filter(a=>a.grade===0).length ? `<div class="allergy-tag badge-teal" style="font-size:11px;opacity:0.7;">+ ${p.allergies.filter(a=>a.grade===0).length} negative</div>`:''}
      </div>`;
  }
  
  if(tab==='history') {
    const h = p.history;
    html = `
      <div class="section-title">Diagnoses</div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px;">
        ${h.conditions.map(c=>`<span class="badge badge-blue" style="font-size:12px;padding:5px 10px;">${c}</span>`).join('')}
      </div>
      <div class="divider"></div>
      <div class="section-title">Current Medications</div>
      <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:16px;">
        ${h.medications.map(m=>`<div style="display:flex;align-items:center;gap:10px;padding:8px 12px;background:var(--surface2);border-radius:8px;font-size:13px;">${m}</div>`).join('')}
      </div>
      <div class="divider"></div>
      <div class="info-grid">
        <div class="info-field"><div class="info-label">Surgical History</div><div class="info-value">${h.surgeries}</div></div>
        <div class="info-field"><div class="info-label">Family History</div><div class="info-value">${h.familyHistory}</div></div>
        <div class="info-field" style="grid-column:1/-1;border-bottom:none;"><div class="info-label">Clinical Notes</div><div class="info-value" style="line-height:1.6;color:var(--text2);">${h.notes}</div></div>
      </div>`;
  }
  
  if(tab==='allergies') {
    html = `<div style="display:flex;flex-direction:column;gap:12px;">` +
      p.allergies.map(a=>`
        <div style="display:flex;align-items:center;gap:14px;padding:14px 16px;background:var(--surface2);border-radius:10px;">
          <div style="flex:1;">
            <div style="font-size:14px;font-weight:500;margin-bottom:3px;">${a.name}</div>
            <div style="font-size:12px;color:var(--text2);">${a.type} · Tested ${a.date}</div>
          </div>
          ${gradeBadge(a.grade)}
          <span class="badge ${a.result==='Positive'?'badge-red':a.result==='Negative'?'badge-teal':a.result.includes('Weak')?'badge-amber':'badge-blue'}">${a.result}</span>
        </div>
      `).join('') + '</div>';
  }
  
  if(tab==='protocols') {
    html = p.protocols.map(pr=>`
      <div class="protocol-card">
        <div class="protocol-header">
          <div><div class="protocol-name">${pr.name}</div><div class="protocol-meta">${pr.type} · Started ${pr.start}</div></div>
          ${statusBadge('active')}
        </div>
        <div class="progress-bar"><div class="progress-fill" style="width:${Math.round(pr.current/pr.steps.length*100)}%"></div></div>
        <div style="font-size:12px;color:var(--text2);margin-top:4px;">${Math.round(pr.current/pr.steps.length*100)}% complete</div>
        <div class="protocol-steps">
          ${pr.steps.map((s,i)=>`
            <div class="step-row">
              <div class="step-num ${i<pr.current-1?'done':i===pr.current-1?'current':''}">${i<pr.current-1?'✓':i+1}</div>
              <span style="${i<pr.current-1?'color:var(--text3);text-decoration:line-through;':i===pr.current-1?'font-weight:500;':'color:var(--text2);"'}${i===pr.current-1?'"':'"'}">${s}</span>
              ${i===pr.current-1?'<span class="badge badge-blue" style="margin-left:auto;">Current</span>':''}
            </div>
          `).join('')}
        </div>
        <div style="margin-top:14px;padding:10px 12px;background:var(--accent2);border-radius:8px;font-size:12px;color:var(--accent);">${pr.note}</div>
      </div>
    `).join('');
  }
  
  if(tab==='visits') {
    html = `<div class="visit-list">` +
      p.visits.map((v,i)=>`
        <div class="visit-item">
          <div class="visit-dot-col"><div class="visit-dot"></div>${i<p.visits.length-1?'<div class="visit-line"></div>':''}</div>
          <div style="flex:1;">
            <div class="visit-date">${v.date}</div>
            <div class="visit-title">${v.title}</div>
            <div class="visit-note">${v.note}</div>
            <div class="visit-tags">${v.tags.map(t=>`<span class="badge badge-blue">${t}</span>`).join('')}</div>
          </div>
        </div>
      `).join('') + '</div>';
  }
  
  document.getElementById('modal-body').innerHTML = `<div class="modal-tab-content active">${html}</div>`;
}

function closeModal(e) {
  if(e.target.id==='patient-modal') document.getElementById('patient-modal').classList.add('hidden');
}

function saveNewPatient() {
  const fname = document.getElementById('new-fname').value.trim();
  const lname = document.getElementById('new-lname').value.trim();
  const clinic = document.getElementById('new-clinic').value;
  if(!fname || !lname || !clinic) {
    alert('Please enter at least a name and clinic.');
    return;
  }
  const dob = document.getElementById('new-dob').value || '1990-01-01';
  const condition = document.getElementById('new-condition').value || 'Under Assessment';
  const insurance = 'INS-' + String(Math.floor(Math.random()*99999)).padStart(6,'0');
  
  const newP = {
    id:'p'+Date.now(), first:fname, last:lname, dob, gender:document.getElementById('new-gender').value||'Unknown',
    clinic, status:'new', condition, insurance,
    phone: document.getElementById('new-phone').value || 'Not provided',
    email: document.getElementById('new-email').value || 'Not provided',
    physician: document.getElementById('new-physician').value || 'Unassigned',
    lastVisit: 'Today',
    history:{conditions:[condition],medications:[],surgeries:'None recorded',familyHistory:'Not yet recorded',notes:document.getElementById('new-notes').value||'New patient. History to be recorded at first visit.'},
    allergies:[], protocols:[], visits:[{date:new Date().toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}),title:'Patient registered',note:'Patient record created in system.',tags:['Registration']}]
  };
  PATIENTS.unshift(newP);
  
  ['new-fname','new-lname','new-dob','new-gender','new-phone','new-email','new-clinic','new-physician','new-condition','new-insurance','new-notes'].forEach(id=>{ const el=document.getElementById(id); if(el) el.value=''; });
  
  setView('patients');
}

renderRecent();
