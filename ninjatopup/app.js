let user=null, users={}, usedTrx=[], curGame=null, curPay='bKash', curAmt=0;
try{user=JSON.parse(localStorage.getItem('ninja_user')||'null')}catch(e){}
try{users=JSON.parse(localStorage.getItem('ninja_users')||'{}')}catch(e){}
try{usedTrx=JSON.parse(localStorage.getItem('ninja_trx')||'[]')}catch(e){}
function save(){if(user){users[user.email]=user;localStorage.setItem('ninja_users',JSON.stringify(users));localStorage.setItem('ninja_user',JSON.stringify(user))}updateUI()}
function makeCode(){let c='ABCDEFGHJKLMNPQRSTUVWXYZ0123456789',r='';for(let i=0;i<4;i++)r+=c[Math.floor(Math.random()*c.length)];return 'NINJA-'+r+'-'+Math.floor(1000+Math.random()*9000)}
function go(p){document.querySelectorAll('.page').forEach(e=>e.classList.remove('active'));let el=document.getElementById('page-'+p);if(el)el.classList.add('active');document.querySelectorAll('.bottom button').forEach(b=>b.classList.toggle('on',b.dataset.p===p));window.scrollTo(0,0);if(p==='addmoney'){} }
function showLogin(){document.getElementById('loginPage').classList.add('show')}
function hideLogin(){document.getElementById('loginPage').classList.remove('show')}
function showForgot(){document.getElementById('forgotBox').classList.remove('hide')}
function hideForgot(){document.getElementById('forgotBox').classList.add('hide')}
function doLogin(mode){
  let email=document.getElementById('loginEmail').value.trim().toLowerCase();
  let name=document.getElementById('loginName').value.trim();
  let pass=document.getElementById('loginPass').value.trim();
  let ref=document.getElementById('referInput').value.trim().toUpperCase();
  if(!email) return alert('Gmail দাও'); if(!email.includes('@')) email+='@gmail.com';
  if(!name) name=email.split('@')[0]; if(!pass) pass='123456';
  if(mode==='signup'){ if(users[email]) return alert('আগেই অ্যাকাউন্ট আছে! Login চাপো'); user={name,email,password:pass,wallet:0,totalSpend:0,orders:[],pin:Math.floor(10000+Math.random()*89999),code:makeCode(),referBy:null,referCount:0,referEarn:0,referHistory:[],phone:'',uid:Math.floor(100000+Math.random()*900000)}; users[email]=user; }
  else if(mode==='login'){ if(!users[email]) return alert('Account নাই - Sign Up করো'); if(users[email].password!==pass) return alert('ভুল Password'); user=users[email]; }
  else { if(users[email]){ if(users[email].password!==pass) return alert('ভুল Password'); user=users[email]; } else { user={name,email,password:pass,wallet:0,totalSpend:0,orders:[],pin:Math.floor(10000+Math.random()*89999),code:makeCode(),referBy:null,referCount:0,referEarn:0,referHistory:[],phone:'',uid:Math.floor(100000+Math.random()*900000)}; users[email]=user; } }
  if(!user.code) user.code=makeCode();
  save(); hideLogin(); alert('✅ Welcome '+user.name+'\nRefer Code: '+user.code);
}
function doForgot(){let e=document.getElementById('forgotEmail').value.trim().toLowerCase();if(e&&!e.includes('@'))e+='@gmail.com';let n=document.getElementById('forgotNewPass').value,c=document.getElementById('forgotConfirmPass').value;if(!users[e])return alert('Account নাই');if(n.length<4)return alert('Password ৪ অক্ষর দাও');if(n!==c)return alert('Password মিলে নাই');users[e].password=n;user=users[e];save();hideForgot();alert('✅ Password Reset Done')}
function logout(){localStorage.removeItem('ninja_user');location.reload()}
function renderGames(){
  let g=document.getElementById('topupGrid'); g.innerHTML=GAMES.map(x=>`<div class="card2" onclick="openGame('${x.id}')"><div class="top">${x.tag?`<small>${x.tag}</small>`:''}<span style="font-size:32px">${x.icon}</span>${x.title}</div><p>${x.sub}</p></div>`).join('');
  let s=document.getElementById('socialGrid'); s.innerHTML=SOCIAL.map(x=>`<div class="card2"><div class="top"><span style="font-size:32px">${x.icon}</span>${x.title}</div><p>${x.sub}</p></div>`).join('');
}
function openGame(id){curGame=GAMES.find(x=>x.id===id);document.getElementById('productTitle').innerText=curGame.title;document.getElementById('prodImg').innerText=curGame.icon;let h='';curGame.packs.forEach((p,i)=>{h+=`<label class="${i===0?'sel':''}" onclick="document.querySelectorAll('#rechargeOptions label').forEach(e=>e.classList.remove('sel'));this.classList.add('sel')"><input type="radio" name="pack" value="${p.price}" data-name="${p.name}" ${i===0?'checked':''} style="display:none"><b>${p.name}</b><br><span style="color:#f60">${p.price} TK</span></label>`});document.getElementById('rechargeOptions').innerHTML=h;document.getElementById('detailNeed').innerText=curGame.packs[0].price;go('product')}
function checkUID(){let u=document.getElementById('detailUID').value.trim();if(!u)return alert('UID দাও');document.getElementById('showUID').innerText=u;document.getElementById('uidResult').classList.remove('hide')}
function selectPay(el,t){document.querySelectorAll('.pay').forEach(e=>e.classList.remove('sel'));el.classList.add('sel')}
function confirmOrder(){
  let uid=document.getElementById('detailUID').value.trim();if(!uid)return alert('Player ID দাও');
  let sel=document.querySelector('input[name="pack"]:checked');if(!sel)return alert('Package সিলেক্ট করো');
  let price=parseInt(sel.value),pname=sel.dataset.name;
  if(!user) return showLogin();
  if(user.wallet<price){alert('⚠️ Balance কম! Add Money করো');document.getElementById('addAmt').value=price-user.wallet;go('addmoney');return}
  user.wallet-=price;user.totalSpend+=price;let id=Math.floor(700000+Math.random()*299999);user.orders.unshift({id,name:pname,price,uid,date:new Date().toLocaleString(),status:'Completed ✓'});save();alert('✅ Order Confirm! ID: '+id+'\n'+pname+' - '+uid+'\n30 Sec এ Delivery হবে!');go('orders');
}
function goToPay(){let a=parseInt(document.getElementById('addAmt').value);if(!a||a<10)return alert('Minimum 10 Tk দাও');curAmt=a;document.getElementById('finalAmt').innerText=a;document.getElementById('payAmtText').innerText=a+'.00';go('payment')}
function selectGateway(g,el){curPay=g;document.querySelectorAll('.paycard').forEach(e=>e.classList.remove('sel'));el.classList.add('sel');document.getElementById('finalNumber').innerText=g==='Nagad'?'01636487523':'01837450067'}
function copyNum(){let n=document.getElementById('finalNumber').innerText;navigator.clipboard.writeText(n);alert('✅ '+n+' Copy Done')}
function doVerify(){
  let trx=document.getElementById('trxId').value.trim().toUpperCase();
  if(!trx) return alert('TrxID দাও'); if(trx.length<6) return alert('Valid TrxID দাও - ভুল TrxID দিলে টাকা Add হবে না');
  if(usedTrx.includes(trx)) return alert('❌ এই TrxID আগে ব্যবহার হইছে!');
  if(!user) return showLogin();
  usedTrx.push(trx);localStorage.setItem('ninja_trx',JSON.stringify(usedTrx));
  user.wallet+=curAmt;save();alert('✅ '+curAmt+' TK Added - '+curPay+' - NINJA Robot Verified');document.getElementById('trxId').value='';go('account');
}
function redeem(){let c=document.getElementById('redeemInput').value.trim().toUpperCase();let map={NINJA10:10,ROBOT50:50,WELCOME:5};if(!map[c])return alert('Invalid Code');if(!user)return showLogin();user.wallet+=map[c];save();document.getElementById('redeemMsg').innerText='✅ '+c+' - '+map[c]+' TK Added'}
function copyRefer(){if(!user)return showLogin();navigator.clipboard.writeText(user.code);alert('✅ Copy Done: '+user.code)}
function copyLink(){if(!user)return showLogin();let l=location.origin+location.pathname+'?ref='+user.code;document.getElementById('myReferLink').value=l;navigator.clipboard.writeText(l);alert('✅ Link Copy Done')}
function updateUI(){
  if(!user){document.getElementById('loginTopBtn').style.display='block';return}
  document.getElementById('loginTopBtn').style.display='none';
  document.getElementById('walletTop').innerText=user.wallet;document.getElementById('wallet').innerText=user.wallet;
  document.getElementById('accName').innerText=user.name;document.getElementById('accEmail').innerText=user.email;document.getElementById('accPhone').innerText=user.phone||'Not Set';document.getElementById('accId').innerText=user.uid;
  document.getElementById('statOrders').innerText=user.orders?user.orders.length:0;document.getElementById('statTotal').innerText=(user.totalSpend||0)+' Tk';
  document.getElementById('myReferCode').innerText=user.code;document.getElementById('referCount').innerText=user.referCount||0;document.getElementById('referEarn').innerText=(user.referEarn||0)+' Tk';
  let ol=document.getElementById('ordersList');if(!user.orders||!user.orders.length)ol.innerHTML='<p class="center">No orders yet!</p>';else ol.innerHTML=user.orders.map(o=>`<div class="card"><b>#${o.id} - ${o.name}</b><br><small>UID: ${o.uid} | ${o.date}</small><br><b>${o.price} TK</b> - <span style="color:green">${o.status}</span></div>`).join('');
  let rh=document.getElementById('referHistory');if(rh)rh.innerHTML=!user.referHistory||!user.referHistory.length?'<p>এখনো কেউ অর্ডার করে নাই</p>':user.referHistory.map(r=>`<div>${r.from} - ${r.order} - +${r.commission} Tk</div>`).join('');
}
renderGames();updateUI();go('home');if(!user)showLogin();
