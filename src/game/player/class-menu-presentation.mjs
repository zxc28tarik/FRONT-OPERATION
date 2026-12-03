      // V28 KISS: one shared class description, driven by the REAL game loadout.
      // Visual labels only; weapon IDs and gameplay stats stay unchanged.
      const CLASS_MENU_DESCRIPTIONS = Object.freeze({
        assault: ['Hücum Piyadesi', 'ÇOK YÖNLÜ'],
        medic: ['Sıhhiye', 'DESTEK'],
        engineer: ['Drone Operatörü', 'KEŞİF / FPV'],
        sniper: ['Keskin Nişancı', 'UZAK MESAFE'],
        heavy: ['Ağır Piyade', 'AĞIR ATEŞ']
      });
      const CLASS_MENU_WEAPON_LABELS = Object.freeze({
        hk416: 'HK416A5', p320: 'P320', knife: 'Bıçak', m67: 'M67',
        mp7: 'MP7A1', medkit: 'Medkit', drone: 'FPV Drone',
        mrad: 'MRAD', glock18c: 'Glock 18C',
        minimi: 'Minimi', carlgustaf: 'Carl Gustaf',
        akm:'AKM',uzi:'Uzi',svd:'SVD Dragunov',pkm:'PKM',tt33:'TT-33',
        rpg7:'RPG-7',molotov:'Molotof Kokteyli'
      });
      function foFactionRoleText(mode,team){
        if(mode==='bomb')return team==='blue'?'Bombayı kur ve koru':'Bölgeleri savun / bombayı çöz';
        if(mode==='rescue')return team==='blue'?'Esirleri tahliye et':'Esirleri koru';
        return 'Rakibi yen';
      }
      function foClassModeText(classId,mode){
        const roles={
          deathmatch:{assault:'ÇOK YÖNLÜ',medic:'YAKIN TAKIM DESTEĞİ',engineer:'KEŞİF · CAN BAŞINA 1 DRONE',sniper:'UZAK MESAFE',heavy:'AĞIR ATEŞ'},
          bomb:{assault:'BÖLGE ÇATIŞMASI',medic:'TEK CAN · TAKIM DESTEĞİ',engineer:'KEŞİF · TUR BAŞINA 1 DRONE',sniper:'UZAK MESAFE DESTEĞİ',heavy:'AĞIR ATEŞ DESTEĞİ'},
          rescue:{assault:'GÖREV EKİBİ DESTEĞİ',medic:'TEK CAN · TAKIM DESTEĞİ',engineer:'KEŞİF · TUR BAŞINA 1 DRONE',sniper:'UZAK MESAFE DESTEĞİ',heavy:'AĞIR ATEŞ DESTEĞİ'}
        };
        return (roles[mode]||roles.deathmatch)[classId]||'';
      }
      function foPreviewRoleCount(classId,order,botCount){
        if(!order.length)return 1;
        let count=1;for(let i=0;i<botCount;i++)if(order[i%order.length]===classId)count++;
        return count;
      }
      function foDroneUsedHint(mode){return mode==='deathmatch'?'YENİ CANDA HAZIR':'BU TUR TÜKENDİ';}
      function foFactionLoadoutNote(classId,team,slotsFor,weapons){
        const own=slotsFor(team,classId),other=slotsFor(team==='blue'?'red':'blue',classId);
        if(!own||!other)return '';
        const a=own[1],b=other[1],special=own[4],alt=other[4];
        return [a!==b&&weapons[a]&&weapons[b]?'ANA SİLAH TAKIMA ÖZEL':'',special!==alt?'ÖZEL EKİPMAN FARKLI':''].filter(Boolean).join(' · ');
      }
export { CLASS_MENU_DESCRIPTIONS, CLASS_MENU_WEAPON_LABELS, foFactionRoleText, foClassModeText, foPreviewRoleCount, foDroneUsedHint, foFactionLoadoutNote };
