import { isNewMatchRequested } from '../core/match-state.mjs';
import { CLASS_MENU_DESCRIPTIONS, CLASS_MENU_WEAPON_LABELS, foFactionRoleText, foClassModeText, foPreviewRoleCount, foFactionLoadoutNote } from './class-menu-presentation.mjs';
import { foG320Write } from '../ui/ui-helpers.mjs';
      function createClassMenuController({document,player,matchState,foMenuState,foFactionSlots,WEAPONS,CLASS_ORDER,foMapName,foRefreshRematchLabel}){
      function renderPreview() {
        const description = CLASS_MENU_DESCRIPTIONS[foMenuState.selectedClass];
        const previewTeam=document.querySelector('input[name="fo-faction"]:checked')?.value||player.team;
        const slotsByTeam=foFactionSlots(previewTeam,foMenuState.selectedClass);
        if (!description || !slotsByTeam) return;
        document.getElementById('selected-class-title').textContent = description[0];
        const mode=document.getElementById('fo-game-mode').value;
        const newMatch=isNewMatchRequested(matchState,foMenuState);
        const activeMode=newMatch?mode:matchState.mode;
        document.getElementById('selected-class-description').textContent=foClassModeText(foMenuState.selectedClass,activeMode)+(newMatch?' · BAŞLANGIÇTA '+foPreviewRoleCount(foMenuState.selectedClass,CLASS_ORDER,5)+' '+description[0].toLocaleUpperCase('tr-TR'):'');
        const slots = document.getElementById('selected-class-loadout');
        const factionNote=foFactionLoadoutNote(foMenuState.selectedClass,previewTeam,foFactionSlots,WEAPONS);
        slots.title=factionNote;
        foG320Write(document.getElementById('fo-class-faction-note'),'textContent',factionNote);
        slots.replaceChildren();
        for (const slot of [1, 2, 3, 4]) {
          const item = document.createElement('span');
          const key = document.createElement('b');
          key.textContent = slot + '.';
          const weaponId = slotsByTeam[slot];
          const weapon = weaponId && WEAPONS[weaponId];
          if(!weaponId){item.dataset.empty='1';item.title='Bu yuvada ekipman yok';}
          const weaponName = !weaponId ? '—'
            : (CLASS_MENU_WEAPON_LABELS[weaponId] || (weapon ? weapon.slotName : weaponId.toUpperCase()));
          item.append(key, document.createTextNode(weaponName));
          slots.appendChild(item);
        }
      }
      function select(card) {
        if (!card || !CLASS_MENU_DESCRIPTIONS[card.dataset.class]) return;
        document.querySelectorAll('.class-card').forEach((other) => {
          const active = other === card;
          other.classList.toggle('selected', active);
          other.setAttribute('aria-selected', active ? 'true' : 'false');
          other.tabIndex = active ? 0 : -1;
        });
        foMenuState.selectedClass = card.dataset.class;
        document.getElementById('class-detail').setAttribute('aria-labelledby', card.id);
        renderPreview();
      }

      const classTabs = Array.from(document.querySelectorAll('.class-card'));
      classTabs.forEach((card, index) => {
        card.addEventListener('click', () => select(card));
        card.addEventListener('keydown', (e) => {
          if (e.code === 'Enter' || e.code === 'Space') {
            e.preventDefault();
            select(card);
          } else if (['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.code)) {
            e.preventDefault();
            const nextIndex = e.code === 'Home' ? 0 : e.code === 'End' ? classTabs.length - 1
              : (index + (e.code === 'ArrowRight' ? 1 : -1) + classTabs.length) % classTabs.length;
            select(classTabs[nextIndex]);
            classTabs[nextIndex].focus();
          }
        });
      });
      renderPreview();

      // FO_FACTION01 team preview; changing factions is allowed only before a new round.
      const foFactionPicker=document.getElementById('fo-faction-picker');
      function showFactionPicker(show){
        foFactionPicker.style.display=show?'flex':'none';
        const current=document.querySelector('input[name="fo-faction"]:checked')?.value;
        document.getElementById('fo-faction-blue-label').style.borderColor=current==='blue'?'#81b8d3':'#4e5961';
        document.getElementById('fo-faction-red-label').style.borderColor=current==='red'?'#dba17f':'#4e4944';
      }
      document.querySelectorAll('input[name="fo-faction"]').forEach(input=>
        input.addEventListener('change',()=>{showFactionPicker(true);renderPreview();if(matchState.ended)foRefreshRematchLabel();}));
      showFactionPicker(true);
      const foModeSelect=document.getElementById('fo-game-mode');
      function refreshCaption(){
        document.querySelector('.fo-map-caption').textContent=foMapName(foModeSelect.value)+' • 6V6';
        for(const team of ['blue','red'])foG320Write(document.getElementById('fo-role-'+team),'textContent',foFactionRoleText(foModeSelect.value,team));
        renderPreview();
        if(matchState.ended)foRefreshRematchLabel();
      }
      foModeSelect.addEventListener('change',refreshCaption);
      refreshCaption();
        return Object.freeze({renderPreview,select,showFactionPicker,refreshCaption,modeSelect:foModeSelect});
      }

export { createClassMenuController };
