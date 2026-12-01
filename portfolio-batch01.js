// Batch 01: original user-selected assets. Files are expected in assets/ and videos/.
// Cards are only rendered after the original media is available; no substitutes or broken placeholders.
const batch01Images = [
  {name:"MELTÉA",subtitle:"Fine Chocolate · Conceptual Product Photography",file:"meltea-chocolate.webp",category:"Food & Beverage"},
  {name:"VELORA",subtitle:"Luxury Lipstick · Beauty Photography",file:"velora-lipstick.webp",category:"Beauty"},
  {name:"AURENCE",subtitle:"Barrier Repair Serum · Skincare Photography",file:"aurence-barrier-repair.webp",category:"Beauty"},
  {name:"BLAZE",subtitle:"Spicy Fried Chicken · Brand Campaign",file:"blaze-brand-campaign.webp",category:"Food & Beverage"},
  {name:"LUMÉRA",subtitle:"Radiance Serum · Beauty Photography",file:"lumera-radiance-serum.webp",category:"Beauty"},
  {name:"GLACIQ",subtitle:"Sparkling Citrus · Conceptual Advertisement",file:"glaciq-citrus.webp",category:"Beverage"},
  {name:"Brewelle",subtitle:"Choose Your Brew · Menu Campaign",file:"brewelle-choose-your-brew.webp",category:"Beverage"},
  {name:"Brewelle",subtitle:"Premium Cold Coffee · Launch Poster",file:"brewelle-cold-coffee.webp",category:"Beverage"},
  {name:"CRUNOVA",subtitle:"Extra-Crunchy Potato Chips · Conceptual Advertising",file:"crunova-chips.webp",category:"Food & Beverage"}
];
const extraImages = [
  {
    "name": "Creative Exploration",
    "subtitle": "Independent concept campaign",
    "file": "ChatGPT Image Dec 1, 2026, 02_11_33 PM.png",
    "category": "Campaign imagery"
  },
  {
    "name": "Creative Exploration",
    "subtitle": "Independent concept campaign",
    "file": "ChatGPT Image Dec 1, 2026, 02_12_17 PM.png",
    "category": "Campaign imagery"
  },
  {
    "name": "Creative Exploration",
    "subtitle": "Independent concept campaign",
    "file": "ChatGPT Image Dec 1, 2026, 02_13_31 PM.png",
    "category": "Campaign imagery"
  },
  {
    "name": "Creative Exploration",
    "subtitle": "Independent concept campaign",
    "file": "ChatGPT Image Dec 1, 2026, 02_13_47 PM.png",
    "category": "Campaign imagery"
  },
  {
    "name": "Creative Exploration",
    "subtitle": "Independent concept campaign",
    "file": "ChatGPT Image Dec 1, 2026, 02_14_18 PM.png",
    "category": "Campaign imagery"
  },
  {
    "name": "Creative Exploration",
    "subtitle": "Independent concept campaign",
    "file": "ChatGPT Image Dec 1, 2026, 02_14_53 PM.png",
    "category": "Campaign imagery"
  },
  {
    "name": "Creative Exploration",
    "subtitle": "Independent concept campaign",
    "file": "ChatGPT Image Dec 1, 2026, 02_15_11 PM.png",
    "category": "Campaign imagery"
  },
  {
    "name": "Creative Exploration",
    "subtitle": "Independent concept campaign",
    "file": "ChatGPT Image Dec 1, 2026, 02_15_37 PM.png",
    "category": "Campaign imagery"
  },
  {
    "name": "Creative Exploration",
    "subtitle": "Independent concept campaign",
    "file": "ChatGPT Image Dec 1, 2026, 02_15_45 PM.png",
    "category": "Campaign imagery"
  },
  {
    "name": "Creative Exploration",
    "subtitle": "Independent concept campaign",
    "file": "ChatGPT Image Dec 1, 2026, 02_15_55 PM.png",
    "category": "Campaign imagery"
  },
  {
    "name": "Creative Exploration",
    "subtitle": "Independent concept campaign",
    "file": "ChatGPT Image Dec 1, 2026, 02_16_17 PM.png",
    "category": "Campaign imagery"
  },
  {
    "name": "Creative Exploration",
    "subtitle": "Independent concept campaign",
    "file": "ChatGPT Image Dec 1, 2026, 02_16_32 PM.png",
    "category": "Campaign imagery"
  },
  {
    "name": "Creative Exploration",
    "subtitle": "Independent concept campaign",
    "file": "ChatGPT Image Dec 1, 2026, 02_17_01 PM.png",
    "category": "Campaign imagery"
  },
  {
    "name": "Creative Exploration",
    "subtitle": "Independent concept campaign",
    "file": "ChatGPT Image Dec 1, 2026, 02_17_14 PM.png",
    "category": "Campaign imagery"
  },
  {
    "name": "Creative Exploration",
    "subtitle": "Independent concept campaign",
    "file": "ChatGPT Image Dec 1, 2026, 02_17_30 PM.png",
    "category": "Campaign imagery"
  },
  {
    "name": "Creative Exploration",
    "subtitle": "Independent concept campaign",
    "file": "ChatGPT Image Dec 1, 2026, 02_18_05 PM.png",
    "category": "Campaign imagery"
  }
];
const batch01Videos = [
  {name:"VELORA — A Masterpiece in Every Stroke",subtitle:"Luxury beauty commercial · 20 seconds · 9:16",file:"velora-beauty.mp4",poster:"assets/velora-lipstick.webp"}
];
const extraVideos = [{"file":"Create_luxury_product_ads_video_120f064d.mp4","name":"Commercial Film 02","subtitle":"Product commercial"},{"file":"Create_product_ad_video_fe5a274b.mp4","name":"Commercial Film 03","subtitle":"Product commercial"},{"file":"Creating_luxury_product_ad_story…_85768222.mp4","name":"Commercial Film 04","subtitle":"Product commercial"},{"file":"Creating_product_ad_video_92468c96.mp4","name":"Commercial Film 05","subtitle":"Product commercial"}];
const imageHost=document.getElementById("batch-images");
const videoHost=document.getElementById("batch-videos");
const loopHost=document.getElementById("image-marquee-track");
const filmMissing=document.getElementById("film-note");
const galleryMissing=document.getElementById("image-note");
function batchImage(item,src){
  const article=document.createElement("article");article.className="batch-card";
  const figure=document.createElement("button");figure.type="button";figure.className="batch-cover";figure.setAttribute("aria-label","View "+item.name+" photograph");
  const image=document.createElement("img");image.src=src;image.alt=item.name+" — "+item.subtitle;image.loading="lazy";
  const tag=document.createElement("span");tag.className="batch-tag";tag.textContent=item.category;
  figure.append(image,tag);article.append(figure);
  const caption=document.createElement("div");caption.className="batch-caption";
  const heading=document.createElement("h4");heading.textContent=item.name;
  const para=document.createElement("p");para.textContent=item.subtitle;
  caption.append(heading,para);article.append(caption);
  figure.addEventListener("click",()=>{const d=document.getElementById("detail"),body=document.getElementById("detail-content");if(!d||!body)return;body.replaceChildren();const title=document.createElement("h2");title.className="dialog-title";title.textContent=item.name;const full=image.cloneNode();full.className="dialog-media";full.loading="eager";body.append(title,full);const p=document.createElement("p");p.className="dialog-copy";p.textContent=item.subtitle+" · Independent concept campaign";body.append(p);d.showModal();});
  return article;
}
function updateMarquee(items){
  if(!loopHost||items.length<2)return;
  loopHost.replaceChildren();
  for(let repeat=0;repeat<2;repeat++){const group=document.createElement("div");group.className="marquee-group";if(repeat===1)group.setAttribute("aria-hidden","true");
    for(const item of items){const img=document.createElement("img");img.src=item.src;img.alt=repeat===0?item.name+" — "+item.subtitle:"";img.loading="lazy";group.append(img);}loopHost.append(group);}
  loopHost.parentElement.hidden=false;
}
if(imageHost){
  const loaded=[];
  const allImages=[...batch01Images,...extraImages];
  allImages.forEach(item=>{
    const src="assets/"+encodeURIComponent(item.file);
    const probe=new Image();
    probe.onload=()=>{const card=batchImage(item,src);card.dataset.rank=String(allImages.indexOf(item));imageHost.append(card);imageHost.replaceChildren(...Array.from(imageHost.children).sort((a,b)=>Number(a.dataset.rank)-Number(b.dataset.rank)));loaded.push({...item,src});loaded.sort((a,b)=>allImages.findIndex(x=>x.file===a.file)-allImages.findIndex(x=>x.file===b.file));if(galleryMissing)galleryMissing.hidden=true;updateMarquee(loaded);};
    probe.onerror=()=>{}; // Never show broken images or substitute another brand.
    probe.src=src;
  });
}
if(videoHost){
  [...batch01Videos,...extraVideos.filter(x=>!batch01Videos.some(y=>y.file===x.file))].forEach(item=>{
    const v=document.createElement("video");v.preload="metadata";v.muted=true;v.defaultMuted=true;v.autoplay=true;v.loop=true;v.playsInline=true;v.setAttribute("muted","");v.setAttribute("playsinline","");v.src="videos/"+encodeURIComponent(item.file);
    v.onloadedmetadata=()=>{
      const card=document.createElement("article");card.className="batch-card batch-video";
      v.controls=true;v.preload="auto";if(item.poster)v.poster=item.poster;v.setAttribute("aria-label",item.name);
      const cap=document.createElement("div");cap.className="batch-caption";
      const h=document.createElement("h4");h.textContent=item.name;
      const p=document.createElement("p");p.textContent=item.subtitle+" · Independent concept campaign";
      cap.append(h,p);card.append(v,cap);videoHost.append(card);const visibility=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){v.play().catch(()=>{});}else{v.pause();}}},{threshold:0.25});visibility.observe(v);if(filmMissing)filmMissing.hidden=true;
    };
    v.onerror=()=>{};
  });
}
