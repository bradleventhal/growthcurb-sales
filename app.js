const STAGES=['Prospect Contacted','Demo Scheduled','Proposal Sent','Deal Closed'];
const rowsEl=document.getElementById('rows');
const kpisEl=document.getElementById('kpis');
const stageFilter=document.getElementById('stageFilter');
const searchFilter=document.getElementById('searchFilter');
let data=[];
const fmt=n=>`$${Number(n||0).toLocaleString()}`;

function renderKpis(items){
  const contacted=items.filter(x=>x.stage==='Prospect Contacted').length;
  const demos=items.filter(x=>x.stage==='Demo Scheduled').length;
  const props=items.filter(x=>x.stage==='Proposal Sent').length;
  const closed=items.filter(x=>x.stage==='Deal Closed').length;
  const revenue=items.reduce((s,x)=>s+Number(x.projectedRevenue||0),0);
  const arr=[
    ['Prospects Contacted',contacted],
    ['Demos Scheduled',demos],
    ['Proposals Sent',props],
    ['Deals Closed',closed],
    ['Revenue',fmt(revenue)]
  ];
  kpisEl.innerHTML=arr.map(([k,v])=>`<article class="kpi"><div class="k">${k}</div><div class="v">${v}</div></article>`).join('');
}

function renderRows(items){
  rowsEl.innerHTML=items.map(r=>`<tr>
    <td><strong>${r.name}</strong></td>
    <td>${r.category}</td>
    <td>${r.location}</td>
    <td>${r.websiteStatus||''}</td>
    <td><span class="badge">${r.stage}</span></td>
    <td>${fmt(r.projectedRevenue)}</td>
  </tr>`).join('');
}

function apply(){
  const s=stageFilter.value;
  const q=searchFilter.value.trim().toLowerCase();
  const items=data.filter(r=>{
    const okS=!s||r.stage===s;
    const blob=`${r.name} ${r.category} ${r.location} ${r.websiteStatus}`.toLowerCase();
    const okQ=!q||blob.includes(q);
    return okS&&okQ;
  });
  renderKpis(items); renderRows(items);
}

async function init(){
  data=await (await fetch('data.json')).json();
  stageFilter.innerHTML='<option value="">All</option>'+STAGES.map(s=>`<option>${s}</option>`).join('');
  stageFilter.addEventListener('change',apply);
  searchFilter.addEventListener('input',apply);
  apply();
}
init();
