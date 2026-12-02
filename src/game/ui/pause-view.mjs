      function createPauseView({document,state,mapName,singleLife}){
        function hidden(id){return document.getElementById(id).classList.contains('hidden');}
        function hide(id){document.getElementById(id).classList.add('hidden');}
        function show(id){document.getElementById(id).classList.remove('hidden');}
        function renderPauseSummary() {
          document.getElementById('fo-pause-map-name').textContent='FRONT OPERATION · '+mapName(state.mode);
          document.getElementById('btn-pause-class').disabled=singleLife();
          document.getElementById('pause-blue-score').textContent = state.scoreBlue;
          document.getElementById('pause-red-score').textContent = state.scoreRed;
          document.getElementById('pause-timer').textContent =
            document.getElementById('match-timer').textContent;
        }
        return Object.freeze({hidden,hide,show,renderPauseSummary});
      }

export { createPauseView };
