const merchantsUrl = 'merchants.json';
let merchants = [];

async function loadMerchants(){
  const res = await fetch(merchantsUrl);
  merchants = await res.json();
  renderMerchantList();
}

function renderMerchantList(filter=''){
  const list = document.getElementById('merchantList');
  list.innerHTML = '';
  const filtered = merchants.filter(m => {
    if(!filter) return true;
    const f = filter.toLowerCase();
    return m.name.toLowerCase().includes(f) || m.category.toLowerCase().includes(f) || m.description.toLowerCase().includes(f) || (m.tags && m.tags.join(' ').toLowerCase().includes(f));
  });
  filtered.forEach(m => {
    const tpl = document.getElementById('cardTpl');
    const node = tpl.content.cloneNode(true);
    node.querySelector('.thumb').src = m.image || 'images/placeholder.jpg';
    node.querySelector('.m-name').textContent = m.name;
    node.querySelector('.m-desc').textContent = m.description;
    node.querySelector('.m-meta').textContent = m.category + ' · ' + m.address;
    node.querySelector('.viewBtn').addEventListener('click', ()=> openDetail(m));
    node.querySelector('.callBtn').addEventListener('click', ()=> alert('拨号：' + (m.phone || '无')));
    list.appendChild(node);
  });
}

function openDetail(m){
  document.getElementById('detailName').textContent = m.name;
  document.getElementById('detailCategory').textContent = '类别：' + m.category;
  document.getElementById('detailAddress').textContent = '地址：' + m.address;
  document.getElementById('detailDesc').textContent = m.description;
  document.getElementById('detailPhone').textContent = '电话：' + (m.phone || '无');
  document.getElementById('detailModal').classList.remove('hidden');
}

document.getElementById('closeModal').addEventListener('click', ()=> {
  document.getElementById('detailModal').classList.add('hidden');
});

// Tabs
document.querySelectorAll('.tab').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.tab').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.cat;
    renderMerchantList(cat);
  });
});

// Search / Ask AI
document.getElementById('askAiBtn').addEventListener('click', ()=>{
  const q = document.getElementById('searchInput').value.trim();
  if(!q) return alert('请输入问题或关键词');
  chatAsk(q);
});

document.getElementById('sendChat').addEventListener('click', ()=>{
  const q = document.getElementById('chatInput').value.trim();
  if(!q) return;
  addChatMessage(q,'user');
  setTimeout(()=> chatAsk(q), 600);
  document.getElementById('chatInput').value = '';
});

function addChatMessage(text, who='ai'){
  const box = document.getElementById('chatBox');
  const el = document.createElement('div');
  el.classList.add('msg', who==='user' ? 'user' : 'ai');
  el.textContent = text;
  box.appendChild(el);
  box.scrollTop = box.scrollHeight;
}

// Simulated AI: keyword matching + local merchants
function chatAsk(query){
  addChatMessage('正在为您搜索和生成推荐...', 'ai');
  const q = query.toLowerCase();

  // simple rules
  const keywords = {
    '水果': ['农产品','水果'],
    '修车': ['修车','电动车','维修'],
    '饭': ['餐饮','吃','小吃','饭店'],
    '菜': ['餐饮','菜','饭']
  };

  // find merchants by keyword match
  let matches = [];
  Object.keys(keywords).forEach(k=>{
    if(q.includes(k)){
      const cats = keywords[k];
      matches = merchants.filter(m => cats.some(c => m.category.includes(c) || (m.tags && m.tags.join(' ').includes(c))));
    }
  });

  // fallback: search by name or general term
  if(matches.length === 0){
    matches = merchants.filter(m => m.name.toLowerCase().includes(q) || m.description.toLowerCase().includes(q) || m.category.toLowerCase().includes(q));
  }

  // if still none, recommend top 2
  if(matches.length === 0) matches = merchants.slice(0,2);

  // compose reply
  const names = matches.map(m=>m.name + '（' + m.address + '）').join('，');
  const reply = `我为你找到了：${names}。你可以点击查看详情或拨打电话联系。`;
  setTimeout(()=>{
    addChatMessage(reply,'ai');
  }, 900);
}

// Add merchant form (writes to localStorage for demo)
document.getElementById('addMerchantForm').addEventListener('submit', (e)=>{
  e.preventDefault();
  const fd = new FormData(e.target);
  const obj = {};
  for(const [k,v] of fd.entries()) obj[k]=v;
  obj.id = Date.now();
  obj.image = 'images/placeholder.jpg';
  merchants.unshift(obj);
  // store in localStorage to persist across reloads
  localStorage.setItem('ai_maple_merchants', JSON.stringify(merchants));
  renderMerchantList();
  alert('已提交（演示用，本地保存）');
  e.target.reset();
});

// Load merchants: check localStorage first
async function init(){
  const stored = localStorage.getItem('ai_maple_merchants');
  if(stored){
    merchants = JSON.parse(stored);
    renderMerchantList();
  } else {
    await loadMerchants();
  }
}

init();
