      function renderScoreboard(document,matchState,player,bots) {
        document.getElementById('sb-blue-score').textContent = matchState.scoreBlue;
        document.getElementById('sb-red-score').textContent = matchState.scoreRed;
        document.getElementById('sb-timer').textContent = document.getElementById('match-timer').textContent;

        const playerRow={name:player.name,classId:player.classId,kills:player.kills,deaths:player.deaths,isPlayer:true};
        const blueRows = player.team==='blue'?[playerRow]:[];
        const redRows = player.team==='red'?[playerRow]:[];

        bots.forEach((b) => {
          const row = { name: b.name, classId: b.classId, kills: b.kills, deaths: b.deaths, isPlayer: false };
          if (b.team === 'blue') blueRows.push(row);
          else redRows.push(row);
        });

        blueRows.sort((a, b) => b.kills - a.kills);
        redRows.sort((a, b) => b.kills - a.kills);

        const renderRows = (list) => list.map((r) => `
          <div class="fo-sb-row ${r.isPlayer ? 'fo-sb-self' : ''}">
            <div class="flex items-center gap-2 min-w-0">
              <span class="fo-sb-class">${r.classId === 'engineer' ? 'DRN' : r.classId.slice(0, 3).toUpperCase()}</span>
              <span class="fo-sb-name">${r.name}</span>
            </div>
            <span class="fo-sb-kd">${r.kills} / ${r.deaths}</span>
          </div>
        `).join('');

        document.getElementById('sb-blue-list').innerHTML = renderRows(blueRows);
        document.getElementById('sb-red-list').innerHTML = renderRows(redRows);
      }

export { renderScoreboard };
