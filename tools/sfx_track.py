import soundfile as sf, numpy as np, subprocess
S='/tmp/claude-0/s/870219760820/scratchpad'; SR=48000; END=29.4
def load(name, start=0, dur=None, fade=0.15):
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'{S}/sfx18/{name}.wav','-ar',str(SR),'-ac','1','/tmp/claude-0/s/870219760820/scratchpad/sfx18/_t.wav'],check=True)
    x,_=sf.read(f'{S}/sfx18/_t.wav'); x=x[int(start*SR):]
    if dur: x=x[:int(dur*SR)]
    f=int(min(fade,len(x)/SR/2)*SR)
    if f>0: x[-f:]*=np.linspace(1,0,f)
    return x/(np.abs(x).max()+1e-9)
EV=[ # (time, name, gain, kw)
 (0.00,'boom-dramatic-reveal-01',1.0,{}),
 (0.00,'click-camera-shutter-and-flash-whoosh-1131',0.8,{}),
 (0.50,'pop-final-word-tile-slam-1019',0.7,{}),
 (1.20,'whoosh-reverse-air-intake-0105',0.7,{}),
 (1.58,'whoosh-rising-reveal-whoosh-1024',0.7,{}),
 (2.15,'ding-correct-answer-ding-1071',0.55,{}),
 (3.22,'whoosh-paper-fan-transition-0120',0.55,{}),
 (4.11,'pop-comment-bubble-burst-0090',0.7,{}),
 (5.72,'whoosh-air-swish-compact-01',0.6,{}),
 (6.20,'foley-flip-clock-change-0218',0.6,{}),
 (6.77,'fun-abrupt-vinyl-brake-squeak-1183',0.75,{}),
 (6.05,'whoosh-reverse-cymbal-swell-0008',0.55,{}),
 (7.97,'boom-sub-bass-drop-0171',1.0,{}),
 (9.59,'pop-liquid-text-plop-1014',0.75,{}),
 (11.69,'pop-subtitle-bubble-inflate-0082',0.7,{}),
 (13.15,'horror-tension-riser-with-rapid-pulses-0003',0.5,{}),
 (14.50,'pop-message-send-bubble-0059',0.75,{}),
 (15.97,'glitch-data-corruption-warning-burst-1169',0.6,{}),
 (15.97,'boom-hollow-cinematic-tom-hit-1178',0.9,{}),
 (19.48,'whoosh-air-swish-compact-01',0.55,{}),
 (19.55,'foley-desk-clock-ticking-bed-0897',0.45,{'dur':1.4,'fade':0.3}),
 (19.61,'whoosh-swipe-up-catch-1214',0.7,{}),
 (20.24,'ding-all-answers-correct-flourish-1077',0.6,{}),
 (21.60,'whoosh-air-swish-compact-01',0.5,{}),
 (21.69,'pop-elastic-caption-overshoot-1017',0.75,{}),
 (22.73,'pop-elastic-caption-overshoot-1017',0.75,{}),
 (24.01,'fun-wrong-buzzer-01',0.65,{}),
 (25.75,'pop-comment-bubble-burst-0090',0.65,{}),
 (25.80,'ding-crystal-twinkle-0013',0.4,{}),
 (27.88,'ding-appearance-sparkle-0012',0.5,{}),
 (28.40,'pop-message-send-bubble-0059',0.6,{}),
 (28.55,'typewriter-mechanical-keyboard-typing-0221',0.4,{'dur':0.65,'fade':0.1}),
]
out=np.zeros(int((END+1)*SR))
for t,n,g,kw in EV:
    x=load(n,**kw)*g; o=int(t*SR); L=min(len(x),len(out)-o); out[o:o+L]+=x[:L]
out=out[:int(END*SR)]
sf.write(f'{S}/m17/sfx18.wav',out*0.5,SR); print('peak',np.abs(out).max())
