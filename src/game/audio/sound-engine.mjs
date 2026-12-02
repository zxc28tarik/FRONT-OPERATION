      // =========================================================================
      // 2. PROCEDURAL WEB AUDIO SOUND ENGINE 3.0 (2C + DRONE TELEMETRY AUDIO)
      // =========================================================================
      function createSoundEngine(window,getPlayer){
      class SoundEngine {
        constructor() {
          this.ctx = null;
          this.master = null;
          this.comp = null;
          this.limiter = null;
          this.dryBus = null;
          this.reverbNode = null;
          this.reverbGain = null;
          this.indoorWet = null;
          this.outdoorWet = null;
          this.indoorIR = null;
          this.outdoorIR = null;
          this.noiseBuffers = {};
          this.isIndoor = false;
          this.activeVoices = 0;
          this.maxVoices = 22;
          this.audibleVoices = 0;
          this.maxAudibleVoices = 32;
          this.remoteAudibleLimit = 24;
          this.droneHumNodes = null;
        }

        init() {
          if (!this.ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return;
            this.ctx = new AudioCtx();

            this._initializeGraph();
          }
          if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume().catch(() => {});
          }
        }

        // Build the shared audio graph once, after the context has been created.
        _initializeGraph() {
          this.master = this.ctx.createGain();
          this.master.gain.value = 0.42;

          this.comp = this.ctx.createDynamicsCompressor();
          this.comp.threshold.value = -18;
          this.comp.knee.value = 14;
          this.comp.ratio.value = 4;
          this.comp.attack.value = 0.002;
          this.comp.release.value = 0.14;

          this.limiter = this.ctx.createDynamicsCompressor();
          this.limiter.threshold.value = -3;
          this.limiter.knee.value = 0;
          this.limiter.ratio.value = 20;
          this.limiter.attack.value = 0.001;
          this.limiter.release.value = 0.05;

          this.dryBus = this.ctx.createGain();
          this.dryBus.gain.value = 0.86;

          this.reverbNode = this.ctx.createGain();
          this.reverbGain = this.ctx.createGain();
          this.reverbGain.gain.value = 0.16;

          this.indoorIR = this._buildImpulseResponse(true);
          this.outdoorIR = this._buildImpulseResponse(false);
          const indoorConvolver = this.ctx.createConvolver();
          const outdoorConvolver = this.ctx.createConvolver();
          indoorConvolver.buffer = this.indoorIR;
          outdoorConvolver.buffer = this.outdoorIR;
          this.indoorWet = this.ctx.createGain();
          this.outdoorWet = this.ctx.createGain();
          this.indoorWet.gain.value = 0;
          this.outdoorWet.gain.value = 1;
          this.reverbNode.connect(indoorConvolver);
          this.reverbNode.connect(outdoorConvolver);
          indoorConvolver.connect(this.indoorWet);
          outdoorConvolver.connect(this.outdoorWet);
          this.indoorWet.connect(this.reverbGain);
          this.outdoorWet.connect(this.reverbGain);

          this.dryBus.connect(this.comp);
          this.reverbGain.connect(this.comp);
          this.comp.connect(this.limiter);
          this.limiter.connect(this.master);
          this.master.connect(this.ctx.destination);

          this.createNoiseBuffers();
        }

        _buildImpulseResponse(indoor) {
          const sr = this.ctx.sampleRate;
          const dur = indoor ? 0.56 : 0.92;
          const len = Math.floor(sr * dur);
          const buf = this.ctx.createBuffer(2, len, sr);
          const L = buf.getChannelData(0);
          const R = buf.getChannelData(1);

          const reflections = indoor
            ? [0.009, 0.017, 0.026, 0.039, 0.054, 0.072, 0.095, 0.122]
            : [0.028, 0.055, 0.092, 0.145, 0.210, 0.295];

          for (let i = 0; i < len; i++) {
            const t = i / sr;
            const decay = Math.pow(1 - t / dur, indoor ? 2.5 : 3.2);
            const diffuse = (Math.random() * 2 - 1) * decay * (indoor ? 0.34 : 0.22);
            L[i] = diffuse;
            R[i] = (Math.random() * 2 - 1) * decay * (indoor ? 0.34 : 0.22);
          }

          for (let r = 0; r < reflections.length; r++) {
            const idx = Math.min(len - 1, Math.floor(reflections[r] * sr));
            const amp = (indoor ? 0.55 : 0.36) * Math.pow(0.76, r);
            L[idx] += amp * (r % 2 === 0 ? 1 : 0.72);
            R[idx] += amp * (r % 2 === 0 ? 0.72 : 1);
            if (idx + 3 < len) {
              L[idx + 3] -= amp * 0.35;
              R[idx + 2] -= amp * 0.35;
            }
          }
          return buf;
        }

        setAcousticEnvironment(isIndoor) {
          if (!this.ctx || !this.reverbGain || !this.reverbNode) return;
          if (this.isIndoor === isIndoor) return;
          this.isIndoor = isIndoor;
          const now = this.ctx.currentTime;
          for (const [param, target] of [[this.indoorWet.gain, isIndoor ? 1 : 0], [this.outdoorWet.gain, isIndoor ? 0 : 1], [this.reverbGain.gain, isIndoor ? 0.28 : 0.14]]) {
            param.cancelScheduledValues(now);
            param.setTargetAtTime(target, now, 0.075);
          }
        }

        createNoiseBuffers() {
          const sr = this.ctx.sampleRate;
          const makeBuf = (sec, fn) => {
            const len = Math.floor(sr * sec);
            const b = this.ctx.createBuffer(1, len, sr);
            const d = b.getChannelData(0);
            fn(d, len, sr);
            return b;
          };

          this.noiseBuffers.white = makeBuf(1.0, (d, len) => {
            for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
          });

          this.noiseBuffers.pink = makeBuf(1.0, (d, len) => {
            let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
            for (let i = 0; i < len; i++) {
              const white = Math.random() * 2 - 1;
              b0 = 0.99886 * b0 + white * 0.0555179;
              b1 = 0.99332 * b1 + white * 0.0750759;
              b2 = 0.96900 * b2 + white * 0.1538520;
              b3 = 0.86650 * b3 + white * 0.3104856;
              b4 = 0.55000 * b4 + white * 0.5329522;
              b5 = -0.7616 * b5 - white * 0.0168980;
              d[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.09;
              b6 = white * 0.115926;
            }
          });

          this.noiseBuffers.crack = makeBuf(0.14, (d, len, rate) => {
            for (let i = 0; i < len; i++) {
              const t = i / rate;
              const env = Math.exp(-t * 68);
              const nWave = t < 0.0018 ? Math.sin((t / 0.0018) * Math.PI) : 0;
              d[i] = (nWave * 0.85 + (Math.random() * 2 - 1) * env * 0.65);
            }
          });
        }

        _canSpawnVoice(priority) {
          if (!this.ctx) return false;
          if (this.activeVoices >= this.maxVoices && !priority) return false;
          return true;
        }

        _disconnectNodes(nodes) {
          for (let i = 0; i < nodes.length; i++) {
            try { nodes[i].disconnect(); } catch (e) {}
          }
        }

        _autoCleanup(sourceNode, nodesToDisconnect, priority = true, onFinished = null) {
          // Preserve legacy activeVoices and source stop times for the existing shared-RNG gate.
          this.activeVoices++;
          const audible = this.audibleVoices < (priority ? this.maxAudibleVoices : this.remoteAudibleLimit);
          if (audible) this.audibleVoices++;
          else this._disconnectNodes([sourceNode]);
          let ended = false;
          sourceNode.onended = () => {
            if (ended) return;
            ended = true;
            this.activeVoices = Math.max(0, this.activeVoices - 1);
            if (audible) this.audibleVoices = Math.max(0, this.audibleVoices - 1);
            this._disconnectNodes(nodesToDisconnect);
            if (onFinished) onFinished();
          };
        }

        _resolveWeaponProfile(category, weaponId) {
          const base = this._legacyWeaponProfile(category, weaponId);
          const styles = {
            hk416:      { crackFreq: 3150, crackQ: 0.88, crackGain: 0.57, bodyFreq: 1080, bodyQ: 0.78, bodyGain: 0.76, subGain: 0.72, mechFreq: 2150, mechGain: 0.19, reverbSend: 0.69 },
            mp7:        { crackFreq: 4450, crackQ: 1.05, crackGain: 0.41, bodyFreq: 2350, bodyQ: 0.98, bodyGain: 0.50, subGain: 0.39, mechFreq: 3400, mechGain: 0.17, reverbSend: 0.39 },
            mrad:       { crackFreq: 2250, crackQ: 0.72, crackGain: 0.68, bodyFreq: 570, bodyQ: 0.62, bodyGain: 0.91, subGain: 1.02, mechFreq: 1280, mechGain: 0.21, reverbSend: 1.32 },
            minimi:     { crackFreq: 2550, crackQ: 0.82, crackGain: 0.51, bodyFreq: 790, bodyQ: 0.76, bodyGain: 0.76, subGain: 0.80, mechFreq: 1690, mechGain: 0.30, reverbSend: 0.78 },
            p320:       { crackFreq: 3450, crackQ: 1.05, crackGain: 0.47, bodyFreq: 1460, bodyQ: 0.92, bodyGain: 0.60, subGain: 0.53, mechFreq: 2460, mechGain: 0.22, reverbSend: 0.47 },
            glock18c:   { crackFreq: 4800, crackQ: 1.13, crackGain: 0.38, bodyFreq: 1740, bodyQ: 1.13, bodyGain: 0.47, subGain: 0.40, mechFreq: 3750, mechGain: 0.17, reverbSend: 0.36 },
            carlgustaf: { crackFreq: 980, crackQ: 0.65, crackGain: 0.45, bodyFreq: 350, bodyQ: 0.58, bodyGain: 0.89, subGain: 1.01, mechFreq: 640, mechGain: 0.23, reverbSend: 1.20 }
          };
          // FO_V336_BEGIN audio-profiles
          // Stronger transient, shorter perceived tail; preserve every voice lifetime.
          Object.assign(styles.mrad,{crackFreq:3100,crackQ:.82,crackGain:1.14,bodyFreq:1020,bodyQ:.76,bodyGain:1.20,subStart:142,subEnd:43,subGain:.62,mechFreq:1550,mechGain:.065,reverbSend:.86,bodyEarly:.16,bodyEarlyGain:.09});
          Object.assign(styles.p320,{crackFreq:2850,crackQ:.92,crackGain:.77,bodyFreq:1120,bodyQ:.84,bodyGain:.83,subStart:174,subEnd:64,subGain:.37,mechFreq:2100,mechGain:.085,reverbSend:.40,bodyEarly:.28,bodyEarlyGain:.35});
          Object.assign(styles.glock18c,{crackFreq:5300,crackQ:1.04,crackGain:.95,bodyFreq:2250,bodyQ:.90,bodyGain:.80,subStart:235,subEnd:82,subGain:.30,mechFreq:3650,mechGain:.065,reverbSend:.29,bodyEarly:.23,bodyEarlyGain:.27});
          // FO_V336_END audio-profiles
          // FO_V340_BEGIN mrad-profile
          // Dry, noise-led punch instead of a prolonged synthetic bass sweep.
          Object.assign(styles.mrad,{crackFreq:2450,crackQ:.65,crackGain:.98,bodyFreq:760,bodyQ:.58,bodyGain:1.32,subStart:112,subEnd:48,subGain:.46,mechGain:.035,reverbSend:.58,bodyEarly:.24,bodyEarlyGain:.075,subEarly:.15,subEarlyGain:.08});
          // FO_V340_END mrad-profile
          // FO_V342_BEGIN audio-profiles
          // Fictional game sound design: short MP7 snap and broad Carl Gustaf pressure burst.
          Object.assign(styles.mp7,{crackFreq:3650,crackQ:.78,crackGain:.79,bodyFreq:1850,bodyQ:.72,bodyGain:.94,subStart:180,subEnd:95,subGain:.36,subEarly:.30,subEarlyGain:.18,bodyEarly:.34,bodyEarlyGain:.23,mechFreq:2900,mechGain:.105,reverbSend:.36});
          Object.assign(styles.carlgustaf,{crackFreq:1600,crackQ:.55,crackGain:1.05,bodyFreq:690,bodyQ:.48,bodyGain:2.05,subStart:88,subEnd:43,subGain:.58,subEarly:.20,subEarlyGain:.075,bodyEarly:.36,bodyEarlyGain:.21,mechFreq:980,mechGain:.075,reverbSend:.95});
          // FO_V342_END audio-profiles
          // FO_MILIS03_BEGIN shot-signatures: separate militia timbres, same audio engine.
          Object.assign(styles,{
            akm: {crackFreq:2740,crackQ:.83,crackGain:.73,bodyFreq:790,bodyQ:.66,bodyGain:1.02,subStart:143,subEnd:66,subGain:.68,mechFreq:1840,mechGain:.14,reverbSend:.67},
            uzi: {crackFreq:3840,crackQ:.95,crackGain:.54,bodyFreq:1690,bodyQ:.89,bodyGain:.72,subStart:197,subEnd:98,subGain:.38,mechFreq:3050,mechGain:.20,reverbSend:.37},
            svd: {crackFreq:2400,crackQ:.7,crackGain:1.02,bodyFreq:650,bodyQ:.56,bodyGain:1.31,subStart:116,subEnd:43,subGain:.50,mechFreq:1220,mechGain:.07,reverbSend:.93},
            pkm: {crackFreq:2370,crackQ:.84,crackGain:.61,bodyFreq:685,bodyQ:.69,bodyGain:.95,subStart:125,subEnd:59,subGain:.72,mechFreq:1490,mechGain:.21,reverbSend:.81},
            tt33:{crackFreq:3260,crackQ:.96,crackGain:.66,bodyFreq:1380,bodyQ:.8,bodyGain:.78,subStart:181,subEnd:73,subGain:.34,mechFreq:2510,mechGain:.14,reverbSend:.43},
            rpg7:{crackFreq:1280,crackQ:.58,crackGain:.94,bodyFreq:460,bodyQ:.5,bodyGain:1.60,subStart:79,subEnd:42,subGain:.54,mechFreq:790,mechGain:.09,reverbSend:1.07}
          });
          // FO_MILIS03_END shot-signatures
          return Object.assign(base, Object.prototype.hasOwnProperty.call(styles, weaponId) ? styles[weaponId] : {});
        }

        // Preserve the V296 event lengths and fallback profile.
        _legacyWeaponProfile(category, weaponId) {
          if (weaponId === 'glock18c') {
            return {
              crackFreq: 4200, crackQ: 1.3, crackGain: 0.42,
              bodyFreq: 1350, bodyQ: 1.0, bodyDur: 0.078, bodyGain: 0.52,
              subStart: 210, subEnd: 66, subDur: 0.055, subGain: 0.48,
              mechFreq: 3100, mechDelay: 0.014, mechGain: 0.22,
              reverbSend: 0.42
            };
          }
          switch (category) {
            case 'sniper':
              return {
                crackFreq: 2600, crackQ: 0.9, crackGain: 0.72,
                bodyFreq: 680, bodyQ: 0.65, bodyDur: 0.56, bodyGain: 1.05,
                subStart: 158, subEnd: 28, subDur: 0.34, subGain: 1.15,
                mechFreq: 1450, mechDelay: 0.024, mechGain: 0.26,
                reverbSend: 1.65
              };
            case 'lmg':
              return {
                crackFreq: 2850, crackQ: 1.05, crackGain: 0.56,
                bodyFreq: 920, bodyQ: 0.80, bodyDur: 0.215, bodyGain: 0.82,
                subStart: 142, subEnd: 40, subDur: 0.14, subGain: 0.86,
                mechFreq: 1950, mechDelay: 0.020, mechGain: 0.34,
                reverbSend: 0.85
              };
            case 'smg':
              return {
                crackFreq: 3900, crackQ: 1.25, crackGain: 0.44,
                bodyFreq: 2100, bodyQ: 1.15, bodyDur: 0.088, bodyGain: 0.54,
                subStart: 195, subEnd: 62, subDur: 0.062, subGain: 0.46,
                mechFreq: 2850, mechDelay: 0.015, mechGain: 0.20,
                reverbSend: 0.45
              };
            case 'pistol':
              return {
                crackFreq: 3750, crackQ: 1.20, crackGain: 0.48,
                bodyFreq: 1520, bodyQ: 1.05, bodyDur: 0.108, bodyGain: 0.60,
                subStart: 185, subEnd: 56, subDur: 0.072, subGain: 0.56,
                mechFreq: 2600, mechDelay: 0.018, mechGain: 0.24,
                reverbSend: 0.50
              };
            case 'rocket':
              return {
                crackFreq: 1200, crackQ: 0.75, crackGain: 0.52,
                bodyFreq: 420, bodyQ: 0.55, bodyDur: 0.62, bodyGain: 0.96,
                subStart: 102, subEnd: 28, subDur: 0.48, subGain: 1.12,
                mechFreq: 760, mechDelay: 0.030, mechGain: 0.28,
                reverbSend: 1.35
              };
            default:
              return {
                crackFreq: 3400, crackQ: 1.10, crackGain: 0.54,
                bodyFreq: 1240, bodyQ: 0.85, bodyDur: 0.165, bodyGain: 0.72,
                subStart: 185, subEnd: 52, subDur: 0.115, subGain: 0.74,
                mechFreq: 2350, mechDelay: 0.018, mechGain: 0.22,
                reverbSend: 0.72
              };
          }
        }

        _audioDistance(dist, range = 65) {
          const d = Math.max(0, Number.isFinite(dist) ? dist : range);
          const ratio = Math.min(1, d / range);
          const fade = (start, end) => {
            const t = Math.max(0, Math.min(1, (d - start) / (end - start)));
            return 1 - t * t * (3 - 2 * t);
          };
          return {
            ratio,
            attenuation: 1 / (1 + Math.pow(d / (range * 0.37), 1.78)),
            airCutHz: 650 + 17350 / (1 + Math.pow(d / 19, 1.9)),
            crack: fade(26, 42),
            sub: fade(33, 48)
          };
        }

        playGunshot(category, dist = 0, weaponId = '') {
          if (!this._canSpawnVoice(dist === 0)) return;
          const now = this.ctx.currentTime;
          const distance = this._audioDistance(dist);
          const distRatio = distance.ratio;
          const atten = distance.attenuation;
          const prof = this._resolveWeaponProfile(category, weaponId);
          const pitchJitter = 0.965 + Math.random() * 0.07;

          const airCutHz = distance.airCutHz;
          const distFilter = this.ctx.createBiquadFilter();
          distFilter.type = 'lowpass';
          distFilter.frequency.value = dist === 0 ? 18000 : airCutHz;

          const wetSend = this.ctx.createGain();
          wetSend.gain.value = (0.52 + distRatio * 0.46) * prof.reverbSend;

          distFilter.connect(this.dryBus);
          distFilter.connect(wetSend);
          wetSend.connect(this.reverbNode);

          // Shared routing must outlive every connected layer, not just the body.
          let remaining = 1 + (dist < 42 ? 1 : 0) + (dist < 48 ? 1 : 0);
          const releaseRoute = () => {
            if (--remaining === 0) {
              try { distFilter.disconnect(); } catch (e) {}
              try { wetSend.disconnect(); } catch (e) {}
            }
          };
          if (dist < 42) {
            const crackSrc = this.ctx.createBufferSource();
            crackSrc.buffer = this.noiseBuffers.crack;
            crackSrc.playbackRate.value = pitchJitter;
            const crackFlt = this.ctx.createBiquadFilter();
            crackFlt.type = 'bandpass';
            crackFlt.frequency.value = prof.crackFreq * pitchJitter;
            crackFlt.Q.value = prof.crackQ;
            const crackGain = this.ctx.createGain();
            const cg = prof.crackGain * atten * distance.crack;
            crackGain.gain.setValueAtTime(Math.max(0.00001, cg), now);
            crackGain.gain.exponentialRampToValueAtTime(Math.max(0.000001, Math.min(0.001, cg * 0.02)), now + 0.042);

            crackSrc.connect(crackFlt);
            crackFlt.connect(crackGain);
            crackGain.connect(distFilter);
            crackSrc.start(now);
            crackSrc.stop(now + 0.05);
            this._autoCleanup(crackSrc, [crackSrc, crackFlt, crackGain], dist === 0, releaseRoute);
          }

          const bodySrc = this.ctx.createBufferSource();
          // FO_V340_BEGIN mrad-noise
          if(weaponId==='mrad')bodySrc.buffer=this.noiseBuffers.pink;
          else
          // FO_V340_END mrad-noise
          // FO_V336_BEGIN audio-transient
          if(weaponId==='mrad')bodySrc.buffer=this.noiseBuffers.white;
          else
          // FO_V336_END audio-transient
          bodySrc.buffer = category === 'sniper' || category === 'rocket' ? this.noiseBuffers.pink : this.noiseBuffers.white;
          bodySrc.playbackRate.value = pitchJitter;
          const bodyFlt = this.ctx.createBiquadFilter();
          bodyFlt.type = 'bandpass';
          bodyFlt.frequency.setValueAtTime(prof.bodyFreq * pitchJitter, now);
          bodyFlt.frequency.exponentialRampToValueAtTime(Math.max(180, prof.bodyFreq * 0.42), now + prof.bodyDur);
          bodyFlt.Q.value = prof.bodyQ;

          const bodyGain = this.ctx.createGain();
          bodyGain.gain.setValueAtTime(Math.max(0.001, prof.bodyGain * atten), now);
          // FO_V336_BEGIN audio-envelope
          if(prof.bodyEarly)bodyGain.gain.exponentialRampToValueAtTime(Math.max(.001,prof.bodyGain*atten*prof.bodyEarlyGain),now+prof.bodyDur*prof.bodyEarly);
          // FO_V336_END audio-envelope
          bodyGain.gain.exponentialRampToValueAtTime(0.001, now + prof.bodyDur);

          bodySrc.connect(bodyFlt);
          bodyFlt.connect(bodyGain);
          bodyGain.connect(distFilter);
          bodySrc.start(now);
          bodySrc.stop(now + prof.bodyDur + 0.02);
          this._autoCleanup(bodySrc, [bodySrc, bodyFlt, bodyGain], dist === 0, releaseRoute);

          if (dist < 48) {
            const osc = this.ctx.createOscillator();
            osc.type = category === 'sniper' || category === 'lmg' ? 'triangle' : 'sine';
            osc.frequency.setValueAtTime(prof.subStart * pitchJitter, now);
            osc.frequency.exponentialRampToValueAtTime(prof.subEnd, now + prof.subDur);

            const oscGain = this.ctx.createGain();
            const subLevel = prof.subGain * atten * distance.sub;
            oscGain.gain.setValueAtTime(Math.max(0.00001, subLevel), now);
            // FO_V340_BEGIN mrad-sub
            if(prof.subEarly)oscGain.gain.exponentialRampToValueAtTime(Math.max(.000001,subLevel*prof.subEarlyGain),now+prof.subDur*prof.subEarly);
            // FO_V340_END mrad-sub
            oscGain.gain.exponentialRampToValueAtTime(Math.max(0.000001, Math.min(0.001, subLevel * 0.02)), now + prof.subDur + 0.01);

            osc.connect(oscGain);
            oscGain.connect(distFilter);
            osc.start(now);
            osc.stop(now + prof.subDur + 0.02);
            this._autoCleanup(osc, [osc, oscGain], dist === 0, releaseRoute);
          }

          if (dist === 0) {
            // FO_V342_BEGIN mechanical-noise
            if((weaponId==='mp7'||weaponId==='carlgustaf')&&this.noiseBuffers.white){
              const source=this.ctx.createBufferSource(),filter=this.ctx.createBiquadFilter(),gain=this.ctx.createGain();
              const start=now+prof.mechDelay;
              source.buffer=this.noiseBuffers.white;
              filter.type='bandpass';filter.frequency.value=prof.mechFreq*pitchJitter;filter.Q.value=.65;
              gain.gain.setValueAtTime(.00001,start);
              gain.gain.linearRampToValueAtTime(prof.mechGain,start+.0015);
              gain.gain.exponentialRampToValueAtTime(.00001,start+.023);
              source.connect(filter);filter.connect(gain);gain.connect(this.dryBus);
              source.start(start,weaponId==='mp7'?.36:.64);source.stop(start+.036);
              this._autoCleanup(source,[source,filter,gain]);
              return;
            }
            // FO_V342_END mechanical-noise
            const mechOsc = this.ctx.createOscillator();
            mechOsc.type = 'square';
            mechOsc.frequency.setValueAtTime(prof.mechFreq * pitchJitter, now + prof.mechDelay);
            mechOsc.frequency.exponentialRampToValueAtTime(prof.mechFreq * 0.55, now + prof.mechDelay + 0.026);
            const mechGain = this.ctx.createGain();
            mechGain.gain.setValueAtTime(0.001, now);
            mechGain.gain.setValueAtTime(prof.mechGain, now + prof.mechDelay);
            mechGain.gain.exponentialRampToValueAtTime(0.001, now + prof.mechDelay + 0.032);

            mechOsc.connect(mechGain);
            mechGain.connect(this.dryBus);
            mechOsc.start(now + prof.mechDelay);
            mechOsc.stop(now + prof.mechDelay + 0.036);
            this._autoCleanup(mechOsc, [mechOsc, mechGain]);
          }
        }

        // FO_V343_BEGIN drone-audio
        // Drone-specific presentation; same two voice lifetimes as the legacy explosion.
        playV343DroneExplosion(dist=0){
          if(!this._canSpawnVoice(true))return;
          const now=this.ctx.currentTime,d=this._audioDistance(dist,75),a=d.attenuation;
          for(const [name,hz,q,level,early,tail,stop,wet] of [['pink',840,.58,3.5,.095,.52,1,1.05],['white',2550,.62,1.8,.018,.10,.75,.42]]){
            const src=this.ctx.createBufferSource(),f=this.ctx.createBiquadFilter(),g=this.ctx.createGain(),w=this.ctx.createGain();
            src.buffer=this.noiseBuffers[name];f.type='lowpass';f.Q.value=q;
            f.frequency.setValueAtTime(Math.max(350,hz*(1-d.ratio*.65)),now);
            f.frequency.exponentialRampToValueAtTime(name==='pink'?105:230,now+tail);
            g.gain.setValueAtTime(Math.max(.0001,level*a),now);
            g.gain.exponentialRampToValueAtTime(Math.max(.0001,level*a*.22),now+early);
            g.gain.exponentialRampToValueAtTime(.0001,now+tail);
            w.gain.value=wet;src.connect(f);f.connect(g);g.connect(this.dryBus);g.connect(w);w.connect(this.reverbNode);
            src.start(now);src.stop(now+stop);this._autoCleanup(src,[src,f,g,w]);
          }
        }

        // FO_V343_END drone-audio
        playExplosion(dist = 0) {
          if (!this._canSpawnVoice(true)) return;
          const now = this.ctx.currentTime;
          const distance = this._audioDistance(dist, 75);
          const distRatio = distance.ratio;
          const atten = distance.attenuation;

          const wetSend = this.ctx.createGain();
          wetSend.gain.value = 1.45;
          wetSend.connect(this.reverbNode);

          const src = this.ctx.createBufferSource();
          src.buffer = this.noiseBuffers.pink;
          const flt = this.ctx.createBiquadFilter();
          flt.type = 'lowpass';
          flt.frequency.setValueAtTime(Math.max(450, 1450 * (1 - distRatio * 0.6)), now);
          flt.frequency.exponentialRampToValueAtTime(75, now + 0.92);

          const g = this.ctx.createGain();
          g.gain.setValueAtTime(Math.max(0.001, 1.25 * atten), now);
          g.gain.exponentialRampToValueAtTime(0.001, now + 0.96);

          src.connect(flt);
          flt.connect(g);
          g.connect(this.dryBus);
          g.connect(wetSend);
          src.start(now);
          src.stop(now + 1.0);
          this._autoCleanup(src, [src, flt, g, wetSend]);

          const sub = this.ctx.createOscillator();
          sub.type = 'sine';
          sub.frequency.setValueAtTime(98, now);
          sub.frequency.exponentialRampToValueAtTime(22, now + 0.68);
          const sg = this.ctx.createGain();
          sg.gain.setValueAtTime(Math.max(0.001, 1.15 * atten), now);
          sg.gain.exponentialRampToValueAtTime(0.001, now + 0.72);
          sub.connect(sg);
          sg.connect(this.dryBus);
          sub.start(now);
          sub.stop(now + 0.75);
          this._autoCleanup(sub, [sub, sg]);
        }

        playHitmarker(isHeadshot = false, isKill = false) {
          if (!this._canSpawnVoice(true)) return;
          const now = this.ctx.currentTime;
          const osc = this.ctx.createOscillator();
          const g = this.ctx.createGain();

          if (isKill) {
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(1050, now);
            osc.frequency.setValueAtTime(1520, now + 0.042);
            g.gain.setValueAtTime(0.32, now);
            g.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
            osc.connect(g);
            g.connect(this.dryBus);
            osc.start(now);
            osc.stop(now + 0.14);
            this._autoCleanup(osc, [osc, g]);
          } else if (isHeadshot) {
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(1920, now);
            osc.frequency.exponentialRampToValueAtTime(1180, now + 0.085);
            g.gain.setValueAtTime(0.32, now);
            g.gain.exponentialRampToValueAtTime(0.001, now + 0.095);
            osc.connect(g);
            g.connect(this.dryBus);
            osc.start(now);
            osc.stop(now + 0.10);
            this._autoCleanup(osc, [osc, g]);
          } else {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(1250, now);
            osc.frequency.exponentialRampToValueAtTime(720, now + 0.045);
            g.gain.setValueAtTime(0.22, now);
            g.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
            osc.connect(g);
            g.connect(this.dryBus);
            osc.start(now);
            osc.stop(now + 0.055);
            this._autoCleanup(osc, [osc, g]);
          }
        }

        playBoltCycle() {
          if (!this._canSpawnVoice(true)) return;
          const now = this.ctx.currentTime;
          const steps = [
            { t: 0.00, f1: 2100, f2: 1450, dur: 0.032, g: 0.18 },
            { t: 0.07, f1: 1180, f2: 760,  dur: 0.055, g: 0.22 },
            { t: 0.24, f1: 880,  f2: 1320, dur: 0.050, g: 0.22 },
            { t: 0.31, f1: 2450, f2: 1680, dur: 0.036, g: 0.24 }
          ];
          // FO_V341_BEGIN bolt-noise
          // Use existing noise buffers for dry metal clicks and short sliding sounds.
          // Preserve the four original event starts, stops, and voice admissions.
          if (this.noiseBuffers.white && this.noiseBuffers.pink) {
            const finish = [
              {buffer:'white', hz:2700, q:.60, gain:.105, attack:.001, hold:.003, release:.012, offset:.12},
              {buffer:'pink', hz:1550, q:.65, gain:.16, attack:.007, hold:.018, release:.045, offset:.31},
              {buffer:'white', hz:1250, q:.50, gain:.085, attack:.004, hold:.011, release:.031, offset:.52},
              {buffer:'white', hz:2200, q:.63, gain:.155, attack:.001, hold:.004, release:.016, offset:.71}
            ];
            steps.forEach((step, i) => {
              const f = finish[i], start = now + step.t;
              const source = this.ctx.createBufferSource();
              source.buffer = this.noiseBuffers[f.buffer];
              const filter = this.ctx.createBiquadFilter();
              filter.type = 'bandpass';
              filter.frequency.value = f.hz;
              filter.Q.value = f.q;
              const gain = this.ctx.createGain();
              gain.gain.setValueAtTime(.00001, start);
              gain.gain.linearRampToValueAtTime(f.gain, start + f.attack);
              gain.gain.setValueAtTime(f.gain * .78, start + f.hold);
              gain.gain.exponentialRampToValueAtTime(.00001, start + f.release);
              source.connect(filter);
              filter.connect(gain);
              gain.connect(this.dryBus);
              source.start(start, f.offset);
              source.stop(start + step.dur + .01);
              this._autoCleanup(source, [source, filter, gain]);
            });
            return;
          }
          // FO_V341_END bolt-noise
          steps.forEach((s) => {
            const osc = this.ctx.createOscillator();
            osc.type = 'square';
            osc.frequency.setValueAtTime(s.f1, now + s.t);
            osc.frequency.exponentialRampToValueAtTime(s.f2, now + s.t + s.dur);
            const g = this.ctx.createGain();
            g.gain.setValueAtTime(0.001, now);
            g.gain.setValueAtTime(s.g, now + s.t);
            g.gain.exponentialRampToValueAtTime(0.001, now + s.t + s.dur);
            osc.connect(g);
            g.connect(this.dryBus);
            osc.start(now + s.t);
            osc.stop(now + s.t + s.dur + 0.01);
            this._autoCleanup(osc, [osc, g]);
          });
        }

        playReloadStage(stage = 'out') {
          if (!this._canSpawnVoice(true)) return;
          const now = this.ctx.currentTime;

          const scrape = this.ctx.createBufferSource();
          scrape.buffer = this.noiseBuffers.white;
          const scrapeFlt = this.ctx.createBiquadFilter();
          scrapeFlt.type = 'bandpass';
          scrapeFlt.frequency.value = stage === 'out' ? 2050 : stage === 'in' ? 1520 : 2850;
          scrapeFlt.Q.value = 2.1;
          const scrapeGain = this.ctx.createGain();
          const sDur = stage === 'bolt' ? 0.045 : 0.075;
          scrapeGain.gain.setValueAtTime(0.12, now);
          scrapeGain.gain.exponentialRampToValueAtTime(0.001, now + sDur);
          scrape.connect(scrapeFlt);
          scrapeFlt.connect(scrapeGain);
          scrapeGain.connect(this.dryBus);
          scrape.start(now);
          scrape.stop(now + sDur + 0.01);
          this._autoCleanup(scrape, [scrape, scrapeFlt, scrapeGain]);

          const osc = this.ctx.createOscillator();
          osc.type = stage === 'bolt' ? 'square' : 'triangle';
          const g = this.ctx.createGain();
          if (stage === 'out') {
            osc.frequency.setValueAtTime(1120, now);
            osc.frequency.exponentialRampToValueAtTime(520, now + 0.065);
            g.gain.setValueAtTime(0.22, now);
            g.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
          } else if (stage === 'in') {
            osc.frequency.setValueAtTime(560, now);
            osc.frequency.setValueAtTime(1480, now + 0.025);
            osc.frequency.exponentialRampToValueAtTime(920, now + 0.085);
            g.gain.setValueAtTime(0.26, now);
            g.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
          } else {
            osc.frequency.setValueAtTime(1650, now);
            osc.frequency.setValueAtTime(2480, now + 0.032);
            osc.frequency.exponentialRampToValueAtTime(1250, now + 0.095);
            g.gain.setValueAtTime(0.28, now);
            g.gain.exponentialRampToValueAtTime(0.001, now + 0.10);
          }
          osc.connect(g);
          g.connect(this.dryBus);
          osc.start(now);
          osc.stop(now + 0.11);
          this._autoCleanup(osc, [osc, g]);
        }

        playKnife() {
          if (!this._canSpawnVoice(true)) return;
          const now = this.ctx.currentTime;
          const src = this.ctx.createBufferSource();
          src.buffer = this.noiseBuffers.white;
          const flt = this.ctx.createBiquadFilter();
          flt.type = 'bandpass';
          flt.frequency.setValueAtTime(620, now);
          flt.frequency.exponentialRampToValueAtTime(2650, now + 0.12);
          flt.Q.value = 1.8;
          const g = this.ctx.createGain();
          g.gain.setValueAtTime(0.32, now);
          g.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
          src.connect(flt);
          flt.connect(g);
          g.connect(this.dryBus);
          src.start(now);
          src.stop(now + 0.15);
          this._autoCleanup(src, [src, flt, g]);
        }

        playRoll() {
          if (!this._canSpawnVoice(true)) return;
          const now = this.ctx.currentTime;
          const src = this.ctx.createBufferSource();
          src.buffer = this.noiseBuffers.pink;
          const flt = this.ctx.createBiquadFilter();
          flt.type = 'lowpass';
          flt.frequency.setValueAtTime(420, now);
          flt.frequency.linearRampToValueAtTime(760, now + 0.12);
          flt.frequency.exponentialRampToValueAtTime(220, now + 0.28);
          const g = this.ctx.createGain();
          g.gain.setValueAtTime(0.36, now);
          g.gain.exponentialRampToValueAtTime(0.001, now + 0.30);
          src.connect(flt);
          flt.connect(g);
          g.connect(this.dryBus);
          src.start(now);
          src.stop(now + 0.31);
          this._autoCleanup(src, [src, flt, g]);
        }

        playHeal() {
          if (!this._canSpawnVoice(true)) return;
          const now = this.ctx.currentTime;
          const osc = this.ctx.createOscillator();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(523.25, now);
          osc.frequency.setValueAtTime(659.25, now + 0.08);
          const g = this.ctx.createGain();
          g.gain.setValueAtTime(0.18, now);
          g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
          osc.connect(g);
          g.connect(this.dryBus);
          osc.start(now);
          osc.stop(now + 0.24);
          this._autoCleanup(osc, [osc, g]);
        }

        playDroneBeep(mode = 'spot', dist = 0) {
          if (!this._canSpawnVoice(dist === 0)) return;
          const now = this.ctx.currentTime;
          const atten = this._audioDistance(dist, 35).attenuation;
          const osc = this.ctx.createOscillator();
          const g = this.ctx.createGain();
          osc.type = mode === 'armed' ? 'sawtooth' : 'sine';
          if (mode === 'armed') {
            osc.frequency.setValueAtTime(1480, now);
            osc.frequency.setValueAtTime(1860, now + 0.045);
            g.gain.setValueAtTime(0.14 * atten, now);
            g.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
            osc.connect(g);
            g.connect(this.dryBus);
            osc.start(now);
            osc.stop(now + 0.12);
          } else if (mode === 'deploy') {
            osc.frequency.setValueAtTime(620, now);
            osc.frequency.exponentialRampToValueAtTime(1180, now + 0.14);
            g.gain.setValueAtTime(0.18 * atten, now);
            g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
            osc.connect(g);
            g.connect(this.dryBus);
            osc.start(now);
            osc.stop(now + 0.17);
          } else {
            osc.frequency.setValueAtTime(1320, now);
            osc.frequency.setValueAtTime(1580, now + 0.035);
            g.gain.setValueAtTime(0.16 * atten, now);
            g.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
            osc.connect(g);
            g.connect(this.dryBus);
            osc.start(now);
            osc.stop(now + 0.10);
          }
          this._autoCleanup(osc, [osc, g], dist === 0);
        }

        startDroneHum() {
          if (!this.ctx || this.droneHumNodes) return;
          const now = this.ctx.currentTime;
          const osc = this.ctx.createOscillator();
          const flt = this.ctx.createBiquadFilter();
          const g = this.ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(138, now);
          flt.type = 'bandpass';
          flt.frequency.setValueAtTime(310, now);
          flt.Q.value = 1.6;
          g.gain.setValueAtTime(0.001, now);
          g.gain.linearRampToValueAtTime(0.055, now + 0.12);

          osc.connect(flt);
          flt.connect(g);
          g.connect(this.dryBus);
          osc.start(now);
          this.droneHumNodes = { osc, flt, g };
        }

        updateDroneHum(speedRatio = 0, isArmed = false) {
          if (!this.ctx || !this.droneHumNodes) return;
          const now = this.ctx.currentTime;
          const targetFreq = (isArmed ? 195 : 138) + speedRatio * 58;
          this.droneHumNodes.osc.frequency.setTargetAtTime(targetFreq, now, 0.06);
          this.droneHumNodes.g.gain.setTargetAtTime(isArmed ? 0.075 : 0.052, now, 0.06);
        }

        stopDroneHum() {
          if (!this.droneHumNodes) return;
          const nodes = this.droneHumNodes;
          this.droneHumNodes = null;
          try { nodes.osc.stop(); } catch (e) {}
          this._disconnectNodes([nodes.osc, nodes.flt, nodes.g]);
        }

        playStep(isSprinting = false, surfaceType = 'concrete') {
          if (!this._canSpawnVoice(false)) return;
          const now = this.ctx.currentTime;
          const player = getPlayer();
          const sprint = isSprinting || (typeof player !== 'undefined' && player.sprinting);
          const crouch = typeof player !== 'undefined' && player.crouching;
          let surf = surfaceType;
          if (surf === 'concrete' && typeof player !== 'undefined' && player.pos) {
            const onSecondFloor = player.pos.y > 2.2;
            const onMetalBridge = Math.abs(player.pos.x) < 11 && Math.abs(player.pos.z) < 6;
            if (onSecondFloor || onMetalBridge) surf = 'metal';
          }

          const pitchVar = 0.90 + Math.random() * 0.20;
          const volMult = crouch ? 0.39 : (sprint ? 1.16 : 0.82);

          const src = this.ctx.createBufferSource();
          src.buffer = this.noiseBuffers.pink;
          const flt = this.ctx.createBiquadFilter();
          flt.type = surf === 'metal' ? 'bandpass' : 'lowpass';
          flt.frequency.value = (surf === 'metal' ? 980 : 510) * pitchVar;
          if (surf === 'metal') flt.Q.value = 2.6;

          const g = this.ctx.createGain();
          g.gain.setValueAtTime(0.14 * volMult, now);
          g.gain.exponentialRampToValueAtTime(0.001, now + (surf === 'metal' ? 0.075 : 0.055));

          src.connect(flt);
          flt.connect(g);
          g.connect(this.dryBus);
          if (this.isIndoor) g.connect(this.reverbNode);
          src.start(now);
          src.stop(now + 0.085);
          this._autoCleanup(src, [src, flt, g], false);

          if (surf === 'metal') {
            const ring = this.ctx.createOscillator();
            ring.type = 'triangle';
            ring.frequency.setValueAtTime(240 * pitchVar, now);
            ring.frequency.exponentialRampToValueAtTime(145 * pitchVar, now + 0.065);
            const rg = this.ctx.createGain();
            rg.gain.setValueAtTime(0.055 * volMult, now);
            rg.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
            ring.connect(rg);
            rg.connect(this.dryBus);
            ring.start(now);
            ring.stop(now + 0.075);
            this._autoCleanup(ring, [ring, rg], false);
          }
        }
      }

      const sound = new SoundEngine();
      return sound;
      }

export { createSoundEngine };
