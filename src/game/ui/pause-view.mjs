import { foWriteMatchScoreSummary } from './ui-helpers.mjs';
      function createPauseView({document,state,mapName,singleLife}){
        function hidden(id){return document.getElementById(id).classList.contains('hidden');}
        function hide(id){document.getElementById(id).classList.add('hidden');}
        function show(id){document.getElementById(id).classList.remove('hidden');}
        function renderPauseSummary() {
          document.getElementById('fo-pause-map-name').textContent='FRONT OPERATION · '+mapName(state.mode);
          document.getElementById('btn-pause-class').disabled=singleLife();
          foWriteMatchScoreSummary(document,state,'pause');
        }
        return Object.freeze({hidden,hide,show,renderPauseSummary});
      }

export { createPauseView };
