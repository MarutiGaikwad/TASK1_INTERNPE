(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function i(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(a){if(a.ep)return;a.ep=!0;const s=i(a);fetch(a.href,s)}})();const K=[{id:"starter_paneer_tikka",name:"Paneer Tikka Angara",description:"Plump cubes of fresh cottage cheese marinated in high-grade Kashmiri red chili paste, hung curd, and stone-ground spices, clay-oven roasted to perfection.",price:390,image:"images/paneer_tikka.png",category:"starters",dietType:"veg",chefSpecial:!0,rating:4.8,reviewsCount:142,prepTime:"20 min",calories:340,ingredients:["Paneer","Bell Peppers","Kashmiri Chili","Hung Curd","Mustard Oil","Garam Masala"],customizable:!0},{id:"starter_murgh_malai",name:"Murgh Malai Tikka",description:"Boneless chicken chunks marinated in cream cheese, green cardamom, and fresh coriander root, slow-baked in the tandoor till meltingly tender.",price:450,image:"https://images.unsplash.com/photo-1601050690597-df056fb4ce78?q=80&w=800&auto=format&fit=crop",category:"starters",dietType:"non-veg",chefSpecial:!1,rating:4.7,reviewsCount:95,prepTime:"22 min",calories:420,ingredients:["Chicken Boneless","Amul Cream","Cream Cheese","Green Cardamom","White Pepper"],customizable:!0},{id:"starter_beetroot_galouti",name:"Beetroot Galouti Kebab",description:"Melt-in-mouth pan-seared beetroot patties infused with rose water, mace, and royal saffron, served on a mini ghee-toasted paratha.",price:360,image:"https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=800&auto=format&fit=crop",category:"starters",dietType:"veg",chefSpecial:!0,rating:4.9,reviewsCount:78,prepTime:"18 min",calories:280,ingredients:["Beetroot","Cashew Paste","Mace","Saffron","Rose Water","Ghee"],customizable:!1},{id:"starter_lamb_seekh",name:"Mughlai Lamb Seekh Kebab",description:"Skewered minced lamb spiced with fresh mint, green chilies, and a royal spice blend, roasted in the tandoor.",price:490,image:"https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?q=80&w=800&auto=format&fit=crop",category:"starters",dietType:"non-veg",chefSpecial:!1,rating:4.8,reviewsCount:165,prepTime:"20 min",calories:460,ingredients:["Minced Lamb","Raw Papaya Paste","Mint","Garlic","Garam Masala"],customizable:!0},{id:"biryani_mutton",name:"Royal Zaffrani Mutton Biryani",description:"Our signature delicacy. Fragrant long-grain Basmati rice and tender baby mutton shoulder dum-cooked overnight in a brass pot with pure Kashmiri saffron, milk, and ghee.",price:680,image:"images/zaffrani_biryani.png",category:"biryani",dietType:"non-veg",chefSpecial:!0,rating:4.95,reviewsCount:384,prepTime:"35 min",calories:820,ingredients:["Mutton Shoulder","Basmati Rice","Kashmiri Saffron","Ghee","Kewra Water","Fried Onions","Cardamom"],customizable:!0},{id:"biryani_jackfruit",name:"Dum Pukht Jackfruit Biryani",description:"A vegetarian masterpiece. Tender raw jackfruit (Kathal) marinated in a spicy yogurt mixture, layered with saffron rice, mint, and slow-cooked in sealed clay pots.",price:520,image:"https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800&auto=format&fit=crop",category:"biryani",dietType:"veg",chefSpecial:!0,rating:4.8,reviewsCount:192,prepTime:"30 min",calories:620,ingredients:["Raw Jackfruit","Basmati Rice","Saffron","Yogurt","Mint","Rose Water","Cardamom"],customizable:!0},{id:"biryani_chicken",name:"Lucknowi Dum Murgh Biryani",description:"Traditional Awadhi style. Saffron rice layered with marinated chicken, cardamoms, and caramelized onions, steamed under sealed wheat dough.",price:590,image:"https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=800&auto=format&fit=crop",category:"biryani",dietType:"non-veg",chefSpecial:!1,rating:4.85,reviewsCount:228,prepTime:"30 min",calories:740,ingredients:["Chicken Bone-in","Basmati Rice","Mace","Cardamom","Rose Water","Ghee"],customizable:!0},{id:"curry_paneer",name:"Paneer Butter Masala Angara",description:"Charcoal-smoked cottage cheese cubes drowned in a smooth, velvety cashew and vine-ripened tomato gravy, enriched with butter and dried fenugreek leaves.",price:420,image:"https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=800&auto=format&fit=crop",category:"curries",dietType:"veg",chefSpecial:!1,rating:4.7,reviewsCount:185,prepTime:"20 min",calories:510,ingredients:["Paneer","Tomatoes","Cashew Paste","Butter","Kasturi Methi","Fresh Cream"],customizable:!0},{id:"curry_nihari",name:"Nalli Nihari Shahi",description:"A royal recipe. Mutton shanks slow-roasted with marrow, cooked in a rich, velvety wheat flour flour-thickened gravy spiced with fennel and dry ginger.",price:690,image:"https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop",category:"curries",dietType:"non-veg",chefSpecial:!0,rating:4.9,reviewsCount:154,prepTime:"35 min",calories:890,ingredients:["Lamb Shanks","Nihari Spice Blend","Fennel","Dry Ginger","Wheat Flour","Ghee"],customizable:!0},{id:"curry_dal_makhani",name:"Zaffran Overnight Dal Makhani",description:"Black lentils and kidney beans slow-cooked on live charcoal ember for 24 hours, finished with butter, cream, and a splash of smoky single malt extraction.",price:380,image:"https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=800&auto=format&fit=crop",category:"curries",dietType:"veg",chefSpecial:!1,rating:4.85,reviewsCount:260,prepTime:"20 min",calories:440,ingredients:["Black Lentils","Kidney Beans","Cream","White Butter","Smoked Garlic","Kasturi Methi"],customizable:!1},{id:"bread_garlic_naan",name:"Butter Garlic Naan",description:"Fine leavened flour bread baked in clay tandoor, topped with roasted garlic flakes and brushed generously with salted butter.",price:90,image:"https://images.unsplash.com/photo-1601050690597-df056fb4ce78?q=80&w=800&auto=format&fit=crop",category:"breads",dietType:"veg",chefSpecial:!1,rating:4.75,reviewsCount:520,prepTime:"10 min",calories:220,ingredients:["Refined Flour","Yogurt","Garlic","Butter"],customizable:!1},{id:"bread_laccha",name:"Laccha Paratha Pudina",description:"Multi-layered flaky whole wheat bread baked in the clay tandoor, topped with dried mint leaves and butter.",price:85,image:"https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=800&auto=format&fit=crop",category:"breads",dietType:"veg",chefSpecial:!1,rating:4.6,reviewsCount:110,prepTime:"10 min",calories:190,ingredients:["Whole Wheat Flour","Butter","Mint Powder"],customizable:!1},{id:"dessert_shahi_tukda",name:"Kashmiri Shahi Tukda",description:"Crispy ghee-fried bread triangles soaked in wild honey and cardamom syrup, topped with rich simmered milk Rabdi and flakes of pistachio and silver leaf.",price:280,image:"images/shahi_tukda.png",category:"desserts",dietType:"veg",chefSpecial:!0,rating:4.9,reviewsCount:178,prepTime:"15 min",calories:480,ingredients:["Artisanal Bread","Desi Ghee","Condensed Milk","Honey","Pistachios","Edible Silver"],customizable:!1},{id:"dessert_kulfi",name:"Kesar Pista Matka Kulfi",description:"Traditional slow-reduced frozen milk ice cream flavored with saffron, pistachios, and green cardamom, set in individual clay pots (matkas).",price:220,image:"https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=800&auto=format&fit=crop",category:"desserts",dietType:"veg",chefSpecial:!1,rating:4.8,reviewsCount:94,prepTime:"12 min",calories:320,ingredients:["Whole Milk","Kashmiri Saffron","Pistachios","Cardamom"],customizable:!1},{id:"drink_mango_lassi",name:"Royal Mango Lassi Elixir",description:"Velvety whipped Alphonso mango pulp and premium yogurt, scented with cardamom and saffron strands, served chilled in a traditional terracotta cup.",price:180,image:"images/mango_lassi.png",category:"drinks",dietType:"veg",chefSpecial:!0,rating:4.85,reviewsCount:138,prepTime:"10 min",calories:250,ingredients:["Alphonso Mango","Thick Curd","Kewra Water","Saffron","Cardamom"],customizable:!1},{id:"drink_old_fashioned",name:"Smoked Cardamom Old Fashioned",description:"A non-alcoholic aromatic wood-smoked mocktail featuring orange peel bitters, cardamom cordial, and sparkling spring water.",price:240,image:"https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=800&auto=format&fit=crop",category:"drinks",dietType:"veg",chefSpecial:!1,rating:4.7,reviewsCount:72,prepTime:"8 min",calories:120,ingredients:["Cardamom Syrup","Orange Bitters (Non-alc)","Wood Smoke","Sparkling Water"],customizable:!1}];let r=[],k="all",h="all",m=!1,u="",l=null;const B=document.getElementById("menuGrid"),W=document.getElementById("resultsCount"),F=document.getElementById("emptyState"),S=document.getElementById("menuSearchInput"),E=document.getElementById("clearSearchBtn"),j=document.getElementById("resetFiltersBtn"),w=document.querySelectorAll(".category-tab"),I=document.getElementById("dietAllBtn"),A=document.getElementById("dietVegBtn"),_=document.getElementById("dietNonVegBtn"),L=document.getElementById("dietChefSpecialBtn"),V=document.getElementById("cartToggleBtn"),J=document.getElementById("closeCartBtn"),x=document.getElementById("cartOverlay"),O=document.getElementById("cartSidebar"),q=document.getElementById("cartItemsContainer"),z=document.getElementById("cartEmptyState"),G=document.getElementById("cartFooter"),T=document.getElementById("cartBadgeCount"),Q=document.getElementById("cartStartOrderingBtn"),Z=document.getElementById("cartSubtotal"),U=document.getElementById("cartGST"),Y=document.getElementById("cartServiceCharge"),X=document.getElementById("cartTotal"),ee=document.getElementById("checkoutBtn"),$=document.getElementById("itemDetailModalOverlay"),te=document.getElementById("modalCloseBtn"),b=document.getElementById("modalContentGrid"),R=document.getElementById("successOverlay"),ae=document.getElementById("successOrderId"),ie=document.getElementById("btnSuccessClose");document.getElementById("btnExploreMenu");const N=document.getElementById("btnSignatureSpotlight");document.addEventListener("DOMContentLoaded",()=>{ne(),d(),y(),se(),ce(),oe()});function C(){localStorage.setItem("zaffran_cart",JSON.stringify(r))}function ne(){const e=localStorage.getItem("zaffran_cart");if(e)try{r=JSON.parse(e)}catch{r=[]}}function se(){S.addEventListener("input",e=>{u=e.target.value.toLowerCase().trim(),E.style.display=u.length>0?"block":"none",d()}),E.addEventListener("click",()=>{S.value="",u="",E.style.display="none",S.focus(),d()}),w.forEach(e=>{e.addEventListener("click",()=>{w.forEach(t=>t.classList.remove("active")),e.classList.add("active"),k=e.dataset.category,d()})}),I.addEventListener("click",()=>{g(I),h="all",m=!1,d()}),A.addEventListener("click",()=>{g(A),h="veg",m=!1,d()}),_.addEventListener("click",()=>{g(_),h="non-veg",m=!1,d()}),L.addEventListener("click",()=>{g(L),m=!0,d()}),j.addEventListener("click",re),N&&N.addEventListener("click",()=>{g(L),m=!0,k="all",w.forEach(e=>e.classList.remove("active")),document.querySelector('.category-tab[data-category="all"]').classList.add("active"),d(),document.getElementById("menu-section").scrollIntoView({behavior:"smooth"})})}function g(e){[I,A,_,L].forEach(t=>{t.classList.remove("active")}),e.classList.add("active")}function re(){S.value="",u="",E.style.display="none",k="all",h="all",m=!1,w.forEach(e=>e.classList.remove("active")),document.querySelector('.category-tab[data-category="all"]').classList.add("active"),g(I),d()}function ce(){V.addEventListener("click",()=>f(!0)),J.addEventListener("click",()=>f(!1)),x.addEventListener("click",()=>f(!1)),Q.addEventListener("click",()=>{f(!1),document.getElementById("menu-section").scrollIntoView({behavior:"smooth"})}),ee.addEventListener("click",he),ie.addEventListener("click",()=>{R.classList.remove("active")})}function f(e){e?(O.classList.add("active"),x.classList.add("active"),document.body.style.overflow="hidden"):(O.classList.remove("active"),x.classList.remove("active"),document.body.style.overflow="")}function oe(){te.addEventListener("click",M),$.addEventListener("click",e=>{e.target===$&&M()}),document.addEventListener("keydown",e=>{e.key==="Escape"&&(M(),f(!1))})}function M(){$.classList.remove("active"),l=null,document.body.style.overflow=""}function d(){let e=K.filter(i=>{if(k!=="all"&&i.category!==k||h!=="all"&&i.dietType!==h||m&&!i.chefSpecial)return!1;if(u){const n=i.name.toLowerCase().includes(u),a=i.description.toLowerCase().includes(u),s=i.ingredients.some(o=>o.toLowerCase().includes(u));if(!n&&!a&&!s)return!1}return!0});B.innerHTML="";const t=e.length===1?"1 exquisite dish found":`${e.length} exquisite dishes found`;W.textContent=t,e.length===0?(F.style.display="block",B.style.display="none"):(F.style.display="none",B.style.display="grid",e.forEach(i=>{const n=de(i);B.appendChild(n)}))}function de(e){const t=document.createElement("div");t.className="menu-card",t.dataset.id=e.id;const i=e.dietType==="veg"?"veg-badge":"nonveg-badge",n=e.chefSpecial?`<span class="signature-tag"><i class="fa-solid fa-crown"></i> Chef's Signature</span>`:"";let a="🌶️";return(e.id.includes("angara")||e.id.includes("mutton")||e.id.includes("nihari"))&&(a="🌶️🌶️"),e.id.includes("nihari")&&(a="🌶️🌶️🌶️"),t.innerHTML=`
        <div class="card-image-wrapper">
            <img src="${e.image}" alt="${e.name}" loading="lazy">
            <div class="card-overlay-tags">
                <span class="diet-type-indicator">
                    <span class="${i}"></span>
                </span>
                ${n}
            </div>
        </div>
        <div class="card-body">
            <div class="card-header-row">
                <h3 class="card-title">${e.name}</h3>
                <span class="card-price">₹${e.price}</span>
            </div>
            <p class="card-description">${e.description}</p>
            <div class="card-metadata">
                <span class="rating-badge"><i class="fa-solid fa-star"></i> ${e.rating} (${e.reviewsCount})</span>
                <span class="prep-time"><i class="fa-regular fa-clock"></i> ${e.prepTime}</span>
                <span class="spice-level">${a}</span>
            </div>
            <div class="card-action-row">
                <button class="add-to-cart-btn" data-id="${e.id}">
                    <i class="fa-solid fa-plus"></i> Add to Feast
                </button>
            </div>
        </div>
    `,t.querySelectorAll(".card-image-wrapper, .card-title").forEach(c=>{c.addEventListener("click",()=>le(e))}),t.querySelector(".add-to-cart-btn").addEventListener("click",c=>{c.stopPropagation(),me(e.id),H()}),t}function le(e){l={...e,selectedSpice:"Medium",selectedAddons:[]};const t=e.dietType==="veg"?"veg-badge":"nonveg-badge",i=e.chefSpecial?`<span class="badge-gold"><i class="fa-solid fa-crown"></i> Chef's Specialty</span>`:"",n=e.ingredients.map(c=>`<span class="ingredient-tag">${c}</span>`).join("");let a="";if(e.category==="biryani"?a=`
            <div class="modal-section">
                <h4 class="modal-section-title">Enhance your Biryani</h4>
                <div class="addon-options">
                    <label class="addon-checkbox">
                        <div>
                            <input type="checkbox" name="addon" value="Extra Saffron Raita" data-price="40">
                            <span>Extra Saffron Raita</span>
                        </div>
                        <span class="addon-price">+₹40</span>
                    </label>
                    <label class="addon-checkbox">
                        <div>
                            <input type="checkbox" name="addon" value="Double Masala Salan" data-price="50">
                            <span>Double Masala Salan</span>
                        </div>
                        <span class="addon-price">+₹50</span>
                    </label>
                </div>
            </div>
        `:e.category==="curries"&&(a=`
            <div class="modal-section">
                <h4 class="modal-section-title">Addons</h4>
                <div class="addon-options">
                    <label class="addon-checkbox">
                        <div>
                            <input type="checkbox" name="addon" value="Extra Ghee Butter" data-price="30">
                            <span>Extra Ghee Butter</span>
                        </div>
                        <span class="addon-price">+₹30</span>
                    </label>
                </div>
            </div>
        `),b.innerHTML=`
        <div class="modal-image-panel">
            <img src="${e.image}" alt="${e.name}">
        </div>
        <div class="modal-info-panel">
            <div class="modal-dietary-header">
                <span class="${t}"></span>
                ${i}
            </div>
            <h2 class="modal-item-name" id="modalItemName">${e.name}</h2>
            
            <div class="modal-meta-bar">
                <span class="rating-badge"><i class="fa-solid fa-star"></i> ${e.rating} (${e.reviewsCount} Reviews)</span>
                <span><i class="fa-regular fa-clock"></i> ${e.prepTime}</span>
                <span>🔥 ${e.calories} Kcal</span>
            </div>

            <p class="modal-description">${e.description}</p>

            <div class="modal-section">
                <h4 class="modal-section-title">Main Ingredients</h4>
                <div class="ingredients-list">
                    ${n}
                </div>
            </div>

            ${e.customizable?`
            <div class="modal-section">
                <h4 class="modal-section-title">Select Spice Level</h4>
                <div class="spice-selector-options" id="modalSpiceOptions">
                    <button type="button" class="spice-opt-btn" data-spice="Mild">Mild 🌶️</button>
                    <button type="button" class="spice-opt-btn active" data-spice="Medium">Medium 🌶️🌶️</button>
                    <button type="button" class="spice-opt-btn" data-spice="Royal Hot">Royal Hot 🌶️🌶️🌶️</button>
                </div>
            </div>
            `:""}

            ${a}

            <div class="modal-footer-row">
                <div class="modal-price-display">
                    <span class="price-label">Price</span>
                    <span class="price-val" id="modalCalculatedPrice">₹${e.price}</span>
                </div>
                <button class="modal-add-btn" id="modalAddToCartBtn">
                    <i class="fa-solid fa-bowl-food"></i> Add to Feast
                </button>
            </div>
        </div>
    `,e.customizable){const c=b.querySelectorAll(".spice-opt-btn");c.forEach(p=>{p.addEventListener("click",()=>{c.forEach(v=>v.classList.remove("active")),p.classList.add("active"),l.selectedSpice=p.dataset.spice})})}const s=b.querySelectorAll("input[name='addon']");s.forEach(c=>{c.addEventListener("change",()=>{ue()})}),b.querySelector("#modalAddToCartBtn").addEventListener("click",()=>{const c=[];let p=0;s.forEach(v=>{if(v.checked){const P=parseFloat(v.dataset.price);c.push({name:v.value,price:P}),p+=P}}),l.selectedAddons=c,l.calculatedPrice=l.price+p,pe(l),H(),M()}),$.classList.add("active"),document.body.style.overflow="hidden"}function ue(){if(!l)return;const e=document.getElementById("modalCalculatedPrice"),t=b.querySelectorAll("input[name='addon']:checked");let i=0;t.forEach(a=>{i+=parseFloat(a.dataset.price)});const n=l.price+i;e.textContent=`₹${n}`}function me(e,t=1){const i=K.find(a=>a.id===e);if(!i)return;const n=r.find(a=>a.id===e&&(!a.customs||a.customs.length===0));n?n.quantity+=t:r.push({id:i.id,name:i.name,price:i.price,image:i.image,quantity:t,customs:[]}),C(),y()}function pe(e){const t=e.selectedAddons.map(n=>n.name).sort().join(","),i=r.find(n=>{if(n.id!==e.id||n.spice!==e.selectedSpice)return!1;const a=n.customs?n.customs.map(s=>s.name).sort().join(","):"";return t===a});i?i.quantity+=1:r.push({id:e.id,name:e.name,price:e.calculatedPrice||e.price,image:e.image,quantity:1,spice:e.selectedSpice,customs:e.selectedAddons}),C(),y()}function D(e,t){e<0||e>=r.length||(r[e].quantity+=t,r[e].quantity<=0&&r.splice(e,1),C(),y())}function ge(e){e<0||e>=r.length||(r.splice(e,1),C(),y())}function y(){const e=r.reduce((t,i)=>t+i.quantity,0);if(T.textContent=e,r.length===0)z.style.display="flex",G.style.display="none",q.innerHTML="";else{z.style.display="none",G.style.display="block",q.innerHTML="",r.forEach((s,o)=>{const c=fe(s,o);q.appendChild(c)});const t=r.reduce((s,o)=>s+o.price*o.quantity,0),i=t*.05,n=t*.1,a=t+i+n;Z.textContent=`₹${t.toFixed(2)}`,U.textContent=`₹${i.toFixed(2)}`,Y.textContent=`₹${n.toFixed(2)}`,X.textContent=`₹${a.toFixed(2)}`}}function fe(e,t){const i=document.createElement("div");i.className="cart-item";let n="";const a=[];return e.spice&&a.push(`Spice: ${e.spice}`),e.customs&&e.customs.length>0&&e.customs.forEach(s=>{a.push(s.name)}),a.length>0&&(n=`<p class="cart-item-customs">${a.join(" | ")}</p>`),i.innerHTML=`
        <img src="${e.image}" alt="${e.name}" class="cart-item-img">
        <div class="cart-item-details">
            <div class="cart-item-name-row">
                <div>
                    <h4 class="cart-item-name">${e.name}</h4>
                    ${n}
                </div>
                <button class="delete-cart-item-btn" data-index="${t}" aria-label="Remove item">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </div>
            <div class="cart-item-actions">
                <div class="quantity-controller">
                    <button class="qty-btn dec-btn" data-index="${t}"><i class="fa-solid fa-minus"></i></button>
                    <span class="qty-val">${e.quantity}</span>
                    <button class="qty-btn inc-btn" data-index="${t}"><i class="fa-solid fa-plus"></i></button>
                </div>
                <span class="cart-item-price">₹${(e.price*e.quantity).toFixed(2)}</span>
            </div>
        </div>
    `,i.querySelector(".dec-btn").addEventListener("click",()=>D(t,-1)),i.querySelector(".inc-btn").addEventListener("click",()=>D(t,1)),i.querySelector(".delete-cart-item-btn").addEventListener("click",()=>ge(t)),i}function H(){T.classList.remove("shake-animation"),T.offsetWidth,T.classList.add("shake-animation")}function he(){if(r.length===0)return;const e=Math.floor(1e4+Math.random()*9e4);ae.textContent=`ZF-${e}`,f(!1),r=[],C(),y(),R.classList.add("active")}
