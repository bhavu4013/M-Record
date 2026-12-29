(function(){
  const pages = [
    {id:'index.html', label:'Home', icon:'🏠'},
    {id:'play.html', label:'Play', icon:'🎯'},
    {id:'jodi.html', label:'Jodi', icon:'🎲'},
    {id:'ledger.html', label:'Ledger', icon:'📝'},
    {id:'fetch.html', label:'Fetch', icon:'🌐'},
    {id:'matrix.html', label:'Matrix', icon:'📊'},
    {id:'data.html', label:'Data', icon:'🔄'}
  ];
  const cur = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const nav = document.createElement('nav');
  nav.style.cssText = 'position:fixed;bottom:0;left:0;right:0;height:64px;background:#fff;border-top:1px solid #e2e8f0;display:grid;grid-template-columns:repeat(7,1fr);padding:4px 2px;gap:2px;z-index:30';
  nav.innerHTML = pages.map(p => {
    const active = cur === p.id;
    return `<a href="${p.id}" style="text-decoration:none;display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:9px;font-size:8.5px;font-weight:800;color:${active?'#4338ca':'#64748b'};background:${active?'#eef2ff':'transparent'}"><span style="font-size:14px">${p.icon}</span><span>${p.label}</span></a>`;
  }).join('');
  document.body.appendChild(nav);
})();
