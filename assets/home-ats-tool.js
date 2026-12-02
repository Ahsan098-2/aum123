/* Daily Toolkit — ATS Resume Score Checker home-page quick tool */
(function(){
  'use strict';

  function addATSQuickTool(){
    var quickTools=document.querySelector('.quick-tools');
    if(!quickTools || quickTools.querySelector('[data-home-tool="ats-resume-score-checker"]')) return;

    var ageTool=quickTools.querySelector('a[href*="/tools/age-calculator"]');
    var card=document.createElement('a');
    card.href='/tools/ats-resume-score-checker.html';
    card.className='quick-tool';
    card.setAttribute('data-home-tool','ats-resume-score-checker');
    card.innerHTML='<div class="tool-icon"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 2.75h8l4 4V21a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3.75a1 1 0 0 1 1-1Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M14 2.75v4h4M8 12h8M8 15.5h4M8 8.5h2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path d="m14.5 18 1.5 1.5 3-3" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></div><div class="tool-name">ATS Resume Score Checker</div><div class="tool-desc">Check resume compatibility</div>';

    if(ageTool && ageTool.parentNode){
      ageTool.parentNode.insertBefore(card, ageTool.nextSibling);
    }else{
      quickTools.prepend(card);
    }
  }

  if(document.readyState==='loading'){
    document.addEventListener('DOMContentLoaded',addATSQuickTool,{once:true});
  }else{
    addATSQuickTool();
  }
})();
