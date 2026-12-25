(function(){
  const KEYS = {orders:"freshfold_orders", customers:"freshfold_customers", settings:"freshfold_settings"};
  // Read saved data from the browser
  function load(key, fallback=[]){
    try { const raw=localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; }
    catch(error){ console.error("FreshFold storage read failed:", error); return fallback; }
  }
  // Save data for the other pages
  function save(key, value){
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch(error){ console.error("FreshFold storage write failed:", error); return false; }
  }
  window.FreshFoldStore = {
    keys:KEYS,
    getOrders:()=>load(KEYS.orders,[]), setOrders:(v)=>save(KEYS.orders,v),
    getCustomers:()=>load(KEYS.customers,[]), setCustomers:(v)=>save(KEYS.customers,v),
    getSettings:()=>load(KEYS.settings,{}), setSettings:(v)=>save(KEYS.settings,v),
    money:(n)=>new Intl.NumberFormat("en-MY",{style:"currency",currency:"MYR"}).format(Number(n)||0),
    escape:(value)=>String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))
  };
})();
