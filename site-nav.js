/* 룩북 공통 고정 헤더 — 사진 룩북 · 영상 룩북 · 유튜브 예시 · SNS (12/29 영상 룩북 하나로 통합, SNS 탭 추가) */
(function(){
 var B=/^\/lookbook-checkin(\/|$)/.test(location.pathname)?'/lookbook-checkin':'';   // 온라인 게시본(dksequence.com/lookbook-checkin/) 하위 경로
 var H=58, P=location.pathname.replace(/index\.html$/,'').slice(B.length)||'/';
 var items=[['/','사진 룩북'],['/video/','영상 룩북'],['/sns/#youtube','유튜브 예시'],['/sns/','SNS']];
 var css='.gnav{position:fixed;top:0;left:0;right:0;height:'+H+'px;z-index:40;background:#11110f;border-bottom:1px solid rgba(179,150,96,.4);display:flex;align-items:center;gap:20px;padding:0 max(16px,calc((100% - 1280px)/2));box-sizing:border-box;font-family:Pretendard,P,"Malgun Gothic",sans-serif}'
 +'.gnav .gb{font:600 12px/1 Pretendard,P,"Malgun Gothic",sans-serif;letter-spacing:.42em;color:#e4d2a6;white-space:nowrap;text-decoration:none}'
 +'.gnav .gb small{display:block;font-size:9px;letter-spacing:.3em;color:#9b8b68;margin-top:5px}'
 +'.gnav .gl{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin-left:auto}.gnav .gl::-webkit-scrollbar{display:none}'
 +'.gnav .gi{color:#e9dcb9;border:1px solid rgba(228,210,166,.28);padding:8px 15px;border-radius:2px;font:500 14px/1.2 Pretendard,P,"Malgun Gothic",sans-serif;text-decoration:none;white-space:nowrap;transition:background .15s,border-color .15s}'
 +'.gnav .gi:hover{border-color:#e4d2a6}.gnav .gi.on{background:#e4d2a6;color:#1b1a18;border-color:#e4d2a6;font-weight:600}'
 +'.gnav .gi.yt::before{content:"▶";color:#ff3b4f;font-size:10px;margin-right:6px;vertical-align:1px}.gnav .gi.yt.on::before{color:#c4001a}'
 +'body{padding-top:'+H+'px!important}html{scroll-padding-top:'+(H+64)+'px}[id]{scroll-margin-top:0!important}'
 +'body>nav,body>.bar,body nav:not(.gnav){top:'+H+'px!important}'
 +'@media (max-width:760px){.gnav .gb{display:none}.gnav .gl{margin-left:0}.gnav .gi{padding:7px 11px;font-size:13px}}';
 var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 var n=document.createElement('header');n.className='gnav';n.setAttribute('aria-label','룩북 메뉴');
 n.innerHTML='<a class="gb" href="'+B+'/">DKSEQUENCE<small>CHECK-IN HOTEL LOOKBOOK</small></a><div class="gl">'+items.map(function(x,i){return '<a class="gi'+(i==2?' yt':'')+'" data-i="'+i+'" href="'+B+x[0]+'">'+x[1]+'</a>';}).join('')+'</div>';
 function set(k){[].forEach.call(n.querySelectorAll('.gi'),function(a){a.classList.toggle('on',+a.dataset.i===k);});}
 function mark(){var k=P==='/'?0:(P==='/video/'?1:(P==='/sns/'?(location.hash==='#youtube'?2:3):-1)); set(k);
  var on=n.querySelector('.gi.on'); if(on&&on.scrollIntoView&&window.innerWidth<760)on.scrollIntoView({inline:'center',block:'nearest'});}
 (document.body||document.documentElement).insertBefore(n,(document.body||document.documentElement).firstChild);
 mark(); window.addEventListener('hashchange',mark);
 function watch(){var yt=document.getElementById('youtube');   // 12/29 유튜브 예시 = SNS 페이지 · 본문을 다 읽은 뒤 감시(헤더 스크립트가 본문보다 먼저 실행됨)
  if(yt&&'IntersectionObserver' in window)new IntersectionObserver(function(e){set(e[0].isIntersecting?2:3);},{rootMargin:'-40% 0px -50% 0px'}).observe(yt);}
 if(P==='/sns/'){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',watch);else watch();}
})();
