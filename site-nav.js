/* 룩북 공통 고정 헤더 — 사진 룩북 · 영상 룩북 · 유튜브 예시 · SNS (12/29 영상 룩북 하나로 통합, SNS 탭 추가) */
(function(){
 var B=/^\/lookbook-checkin(\/|$)/.test(location.pathname)?'/lookbook-checkin':'';   // 온라인 게시본(dksequence.com/lookbook-checkin/) 하위 경로
 var H=58, P=location.pathname.replace(/index\.html$/,'').slice(B.length)||'/';
 var items=[['/','사진 룩북'],['/video/','영상 룩북'],['/sns/','SNS 운영 안내']];   // 12/29 유튜브 예시 탭 뺌
 var css='.gnav{position:fixed;top:0;left:0;right:0;height:'+H+'px;z-index:40;background:#11110f;border-bottom:1px solid rgba(219,182,95,.4);display:flex;align-items:center;gap:20px;padding:0 max(16px,calc((100% - 1280px)/2));box-sizing:border-box;font-family:Pretendard,P,"Malgun Gothic",sans-serif}'
 +'.gnav .gb{font:600 12px/1 Pretendard,P,"Malgun Gothic",sans-serif;letter-spacing:.42em;color:#DBB65F;white-space:nowrap;text-decoration:none}'
 +'.gnav .gb{display:flex;align-items:center;gap:10px}.gnav .gb .gm{height:40px}.gnav .gb .gw{height:30px}.gnav .gb small{display:block;font-size:8.5px;line-height:1.5;letter-spacing:.28em;color:#9b8b68;border-left:1px solid rgba(219,182,95,.35);padding-left:10px;margin-left:4px}'
 +'.gnav .gl{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin-left:auto}.gnav .gl::-webkit-scrollbar{display:none}'
 +'.gnav .gi{color:#e9dcb9;border:1px solid rgba(228,210,166,.28);padding:8px 15px;border-radius:2px;font:500 14px/1.2 Pretendard,P,"Malgun Gothic",sans-serif;text-decoration:none;white-space:nowrap;transition:background .15s,border-color .15s}'
 +'.gnav .gi:hover{border-color:#DBB65F}.gnav .gi.on{background:#DBB65F;color:#1b1a18;border-color:#DBB65F;font-weight:600}'
 +'.gnav .gi.yt::before{content:"▶";color:#ff3b4f;font-size:10px;margin-right:6px;vertical-align:1px}.gnav .gi.yt.on::before{color:#c4001a}'
 +'body{padding-top:'+H+'px!important}html{scroll-padding-top:'+(H+64)+'px}[id]{scroll-margin-top:0!important}'
 +'body>nav,body>.bar,body nav:not(.gnav){top:'+H+'px!important}'
 +'@media (max-width:760px){.gnav .gb{display:none}.gnav .gl{margin-left:0}.gnav .gi{padding:7px 11px;font-size:13px}}';
 var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 var n=document.createElement('header');n.className='gnav';n.setAttribute('aria-label','룩북 메뉴');
 n.innerHTML='<a class="gb" href="'+B+'/" aria-label="JINY HOTEL JEJU 룩북"><img class="gm" src="'+B+'/brand/jiny_mark.svg" alt=""><img class="gw" src="'+B+'/brand/jiny_word.svg" alt="JINY HOTEL JEJU"><small>LOOKBOOK<br>BY DKSEQUENCE</small></a><div class="gl">'+items.map(function(x,i){return '<a class="gi" data-i="'+i+'" href="'+B+x[0]+'">'+x[1]+'</a>';}).join('')+'</div>';
 function set(k){[].forEach.call(n.querySelectorAll('.gi'),function(a){a.classList.toggle('on',+a.dataset.i===k);});}
 function mark(){var k=P==='/'?0:(P==='/video/'?1:(P==='/sns/'?2:-1)); set(k);
  var on=n.querySelector('.gi.on'); if(on&&on.scrollIntoView&&window.innerWidth<760)on.scrollIntoView({inline:'center',block:'nearest'});}
 (document.body||document.documentElement).insertBefore(n,(document.body||document.documentElement).firstChild);
 mark(); window.addEventListener('hashchange',mark);
})();
