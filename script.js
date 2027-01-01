const translations={ru:{nav_features:"Возможности",nav_system:"Система",nav_security:"Безопасность",nav_download:"Загрузка",nav_plugin_guide:"Инструкция",supported_title:"Поддерживаемые <em>сайты и сервисы.</em>",supported_intro:"J.A.R.V.I.S. умеет открывать веб-адреса в выбранном браузере. Для отдельных сервисов доступны специальные интеграции.",github_service:"Репозитории и подключение аккаунта",gmail_service:"Просмотр писем и отправка после подтверждения",calendar_service:"Просмотр событий и создание после подтверждения",browser_support_label:"ПОДДЕРЖИВАЕМЫЕ БРАУЗЕРЫ",support_note:"Другие сайты можно открывать по HTTP/HTTPS-адресу в выбранном браузере. Специальные действия внутри сайтов доступны только там, где реализована отдельная интеграция.",eyebrow:"ПЕРСОНАЛЬНЫЙ DESKTOP-АССИСТЕНТ",hero_title:"Ваш компьютер.<br><em>Ваши правила.</em>",hero_lead:"J.A.R.V.I.S. объединяет голосовое взаимодействие и инструменты Windows в одном рабочем пространстве.",get_started:"Открыть загрузки",view_source:"Исходный код",project_status:"Проект в активной разработке",cap_title:"Инструменты, <em>собранные вместе.</em>",cap_intro:"Один интерфейс для взаимодействия с компьютером — без лишней сложности.",voice_title:"Голосовое взаимодействие",voice_text:"Общайтесь с ассистентом голосом и используйте поддерживаемые голосовые команды.",browser_title:"Управление браузером",browser_text:"Работа с поддерживаемыми браузерами и поиском из единого интерфейса.",plugins_title:"Система плагинов",plugins_text:"Расширяемая архитектура для дополнительных возможностей. Выполнение плагинов ограничено защитными проверками.",plugin_guide_toggle:"Инструкция по созданию плагина",plugin_guide_intro:"Создайте два файла в одной папке. Плагин версии 1 использует Python и обрабатывает точные текстовые или голосовые команды.",plugin_step_manifest:"Создайте manifest.json с ID, названием, версией, описанием и командами.",plugin_step_code:"В plugin.py реализуйте функцию handle(command), возвращающую текстовый ответ.",plugin_step_pack:"Поместите только manifest.json и plugin.py в корень ZIP-архива, затем переименуйте архив в .jarvisplugin.",plugin_step_install:"В J.A.R.V.I.S откройте «Управление плагинами», выберите файл и подтвердите установку.",plugin_guide_limits:"Команды должны быть уникальными и не совпадать со встроенными. Разрешения, сетевой доступ и дополнительные зависимости пока не поддерживаются. Лимит архива — 4 МБ. Код запускается в изолированной среде Windows AppContainer; если защитные проверки не проходят, запуск блокируется.",control_title:"Настройки под ваш сценарий",control_text:"Выбирайте доступные устройства ввода и параметры взаимодействия в настройках приложения.",architecture_title:"Не просто интерфейс.<br><em>Основа для развития.</em>",architecture_text:"J.A.R.V.I.S. развивается итеративно: сначала надёжность базовых сценариев, затем новые возможности и дальнейшее усиление защиты.",follow_dev:"Следить за разработкой",security_title:"Безопасность —<br><em>часть разработки.</em>",security_text:"Мы уделяем внимание стабильности, проверке изменений и ограничению потенциально опасных операций. Проект находится в разработке: не рассматривайте текущую beta-версию как сертифицированное или полностью защищённое ПО.",security_details:"Код и история изменений",download_title:"Готовы познакомиться?",download_text:"Откройте страницу релизов проекта, чтобы проверить наличие актуальной сборки и заметки к версии.",open_releases:"Открыть релизы",download_note:"Если релизов пока нет, следите за обновлениями в репозитории.",footer_note:"Независимый программный проект. Название и визуальный стиль не подразумевают аффилированности с другими брендами.",back_top:"Наверх ↑",counter_title:"J.A.R.V.I.S. уже с вами.",counter_text:"Количество зарегистрированных первых запусков Windows-приложения.",counter_caption:"ПЕРВЫЕ ЗАПУСКИ"},en:{nav_features:"Features",nav_system:"Architecture",nav_security:"Security",nav_download:"Download",nav_plugin_guide:"Plugin guide",supported_title:"Supported <em>sites and services.</em>",supported_intro:"J.A.R.V.I.S. can open web addresses in your selected browser. Dedicated integrations are available for selected services.",github_service:"Repositories and account connection",gmail_service:"Read messages and send after confirmation",calendar_service:"View events and create after confirmation",browser_support_label:"SUPPORTED BROWSERS",support_note:"Other websites can be opened using an HTTP/HTTPS address in your selected browser. Dedicated actions within a site are available only where a specific integration has been implemented.",eyebrow:"PERSONAL DESKTOP ASSISTANT",hero_title:"Your desktop.<br><em>Your command.</em>",hero_lead:"J.A.R.V.I.S. brings voice interaction and Windows tools together in one workspace.",get_started:"Explore downloads",view_source:"Source code",project_status:"Actively in development",cap_title:"Tools, <em>working together.</em>",cap_intro:"One interface for interacting with your computer — without unnecessary complexity.",voice_title:"Voice interaction",voice_text:"Talk to the assistant and use supported voice commands.",browser_title:"Browser control",browser_text:"Work with supported browsers and search from a single interface.",plugins_title:"Plugin system",plugins_text:"An extensible architecture for additional capabilities. Plugin execution is restricted by security checks.",plugin_guide_toggle:"How to create a plugin",plugin_guide_intro:"Create two files in one folder. Version 1 plugins use Python and handle exact text or voice command phrases.",plugin_step_manifest:"Create manifest.json with the plugin ID, name, version, description, and commands.",plugin_step_code:"In plugin.py, implement handle(command) and return a text response.",plugin_step_pack:"Put only manifest.json and plugin.py at the root of a ZIP archive, then rename the archive to .jarvisplugin.",plugin_step_install:"In J.A.R.V.I.S, open Plugin Management, select the file, and confirm installation.",plugin_guide_limits:"Commands must be unique and must not override built-in commands. Permissions, network access, and extra dependencies are not supported yet. Archive limit: 4 MB. Code runs in the Windows AppContainer isolation environment; execution is blocked if security checks fail.",control_title:"Settings for your workflow",control_text:"Choose available input devices and interaction preferences in the application settings.",architecture_title:"More than an interface.<br><em>Built to evolve.</em>",architecture_text:"J.A.R.V.I.S. is developed iteratively: reliability of core workflows first, followed by new capabilities and stronger safeguards.",follow_dev:"Follow development",security_title:"Security is<br><em>part of the process.</em>",security_text:"We focus on stability, change validation, and limiting potentially dangerous operations. This project is in development: do not treat the current beta as certified or fully secure software.",security_details:"Source and change history",download_title:"Ready to take a look?",download_text:"Visit the project releases page to check for the latest available build and version notes.",open_releases:"View releases",download_note:"If no release is available yet, follow updates in the repository.",footer_note:"An independent software project. Its name and visual identity do not imply affiliation with other brands.",back_top:"Back to top ↑",counter_title:"J.A.R.V.I.S. is growing with you.",counter_text:"Number of registered first launches of the Windows application.",counter_caption:"FIRST LAUNCHES"}};let language="ru";const languageToggle=document.getElementById("languageToggle");languageToggle.addEventListener("click",()=>{language=language==="ru"?"en":"ru";document.documentElement.lang=language;document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(translations[language][key])el.innerHTML=translations[language][key]});languageToggle.textContent=language==="ru"?"EN":"RU"});const menuToggle=document.getElementById("menuToggle");const nav=document.querySelector(".nav");menuToggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));menuToggle.textContent=open?"×":"☰"});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");menuToggle.textContent="☰"}));document.getElementById("year").textContent=new Date().getFullYear();
/* True rotating point-cloud reactor */
(()=>{
 const canvas=document.querySelector(".core-points");
 if(!canvas) return;
 const ctx=canvas.getContext("2d",{alpha:true});
 const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 const count=1850, points=[];
 for(let i=0;i<count;i++){
   const y=1-(i/(count-1))*2;
   const r=Math.sqrt(Math.max(0,1-y*y));
   const a=i*2.399963229728653;
   points.push({x:Math.cos(a)*r,y,z:Math.sin(a)*r,size:.35+((i*37)%11)/15,phase:(i*17)%100});
 }
 let w=0,h=0,raf=0,last=0,angle=0;
 function resize(){
   const rect=canvas.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,2);
   w=Math.max(1,rect.width);h=Math.max(1,rect.height);
   canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
   ctx.setTransform(dpr,0,0,dpr,0,0);
 }
 function draw(now){
   if(!w||!h) resize();
   if(!reduce&&now-last>28){angle+=.0042;last=now;}
   ctx.clearRect(0,0,w,h);
   const cx=w/2,cy=h/2,rad=Math.min(w,h)*.465;
   const ca=Math.cos(angle),sa=Math.sin(angle),tilt=.20,ct=Math.cos(tilt),st=Math.sin(tilt);
   const projected=[];
   for(const p of points){
     const x=p.x*ca-p.z*sa,z0=p.x*sa+p.z*ca;
     const yy=p.y*ct-z0*st,z=p.y*st+z0*ct;
     const depth=(z+1)/2;
     projected.push({x:cx+x*rad,y:cy-yy*rad,z,size:p.size,depth});
   }
   projected.sort((a,b)=>a.z-b.z);
   for(const p of projected){
     const alpha=.10+p.depth*.78;
     ctx.beginPath();ctx.fillStyle="rgba(174,225,255,"+alpha+")";
     ctx.arc(p.x,p.y,p.size*(.55+p.depth*.65),0,Math.PI*2);ctx.fill();
   }
   const glow=ctx.createRadialGradient(cx,cy,0,cx,cy,rad*.48);
   glow.addColorStop(0,"rgba(150,211,255,.25)");
   glow.addColorStop(.24,"rgba(69,157,205,.10)");
   glow.addColorStop(1,"rgba(25,92,130,0)");
   ctx.fillStyle=glow;ctx.beginPath();ctx.arc(cx,cy,rad*.48,0,Math.PI*2);ctx.fill();
   const core=ctx.createRadialGradient(cx-rad*.035,cy-rad*.035,0,cx,cy,rad*.14);
   core.addColorStop(0,"rgba(255,255,255,.98)");
   core.addColorStop(.15,"rgba(183,231,255,.95)");
   core.addColorStop(.42,"rgba(87,173,222,.42)");
   core.addColorStop(1,"rgba(87,173,222,0)");
   ctx.fillStyle=core;ctx.beginPath();ctx.arc(cx,cy,rad*.14,0,Math.PI*2);ctx.fill();
   if(!reduce) raf=requestAnimationFrame(draw);
 }
 resize();draw(0);
 if(!reduce) raf=requestAnimationFrame(draw);
 window.addEventListener("resize",resize,{passive:true});
})();

/* Public installation counter: keep the section visible even if the API is temporarily unavailable. */
(()=>{
 const API_BASE_URL="https://jarvis-install-counter.outmonlaws-jarvis.workers.dev";
 const panel=document.getElementById("install-counter");
 const value=document.getElementById("install-count");
 const caption=panel?.querySelector(".counter-caption");
 if(!panel||!value) return;
 panel.hidden=false;
 value.textContent="—";
 const language=document.documentElement.lang==="en"?"en":"ru";
 const unavailable={ru:"СЧЁТЧИК ВРЕМЕННО НЕДОСТУПЕН",en:"COUNTER TEMPORARILY UNAVAILABLE"};
 if(caption) caption.textContent=unavailable[language];
 fetch(API_BASE_URL.replace(/\/$/,"")+"/count",{method:"GET",headers:{Accept:"application/json"},cache:"no-store"})
  .then(response=>{if(!response.ok)throw new Error("counter unavailable");return response.json()})
  .then(data=>{
   if(!Number.isSafeInteger(data.count)||data.count<0)throw new Error("invalid counter response");
   value.textContent=new Intl.NumberFormat(document.documentElement.lang||"ru").format(data.count);
   if(caption)caption.textContent=translations[language].counter_caption;
  })
  .catch(error=>{console.warn("Installation counter unavailable:",error)});
})();