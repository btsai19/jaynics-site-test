# finished renders → site/img/film: pure white background, two sizes; plus film.json for the page. Can run while rendering.
import os,json,sys,re; import numpy as np; from PIL import Image; from concurrent.futures import ProcessPoolExecutor as PP
S='/tmp/claude-0/s/286834798707/scratchpad/'; HI=S+'film/hi/'; O='/home/user/jaynics-site-test/site/img/film/'; os.makedirs(O+'s',exist_ok=True)
src=open(S+'film/shots.py').read(); N={m[0].strip('_'):int(m[1]) for m in re.findall(r'class (\w+):\n    n=(\d+)',src)}
x=np.arange(256)/255; k=np.clip((x-.62)/(.935-.62),0,1); k=k*k*(3-2*k); LUT=np.clip(x*(1-k)+(x/.935)*k,0,1); LUT=(np.maximum.accumulate(LUT)*255+.5).astype(np.uint8)
def one(f):
    o=O+f[:-4]+'.webp'; p=HI+f
    if os.path.exists(o) and os.path.getmtime(o)>os.path.getmtime(p): return
    im=Image.fromarray(LUT[np.asarray(Image.open(p).convert('RGB'))]); im.save(o,quality=80,method=5); im.resize((1120,630),Image.LANCZOS).save(O+'s/'+f[:-4]+'.webp',quality=74,method=5)
def big():
    C=S+'pano/cut/'
    for k,w in (('dawn',2560),('bay2',1920),('sun',1920),('pines',1920)): im=Image.open(C+k+'.png').convert('RGB'); im.resize((w,w*9//16),Image.LANCZOS).save(O+f'tv-{k}.webp',quality=80,method=6); im.resize((1280,720),Image.LANCZOS).save(O+f's/tv-{k}.webp',quality=76,method=6)
    for n in ('room','cut'):
        p=S+f'film/out/{n}.png'
        if os.path.exists(p): im=Image.open(p).convert('RGB' if n=='room' else 'RGBA'); im.save(O+n+'.webp',quality=84,method=6); W=1600 if n=='room' else 1000; im.resize((W,round(im.height*W/im.width)),Image.LANCZOS).save(O+f's/{n}.webp',quality=80,method=6)
LO={}
if __name__=='__main__':
    L=[f for f in sorted(os.listdir(HI)) if re.fullmatch(r'[a-z]+-\d{3}\.png',f)]
    with PP(2) as e: list(e.map(one,L))
    if 'big' in sys.argv: big()
    if 'lo' in sys.argv: # stand-ins until the real ones are ready
        for d in os.listdir(S+'film/lo'):
            for f in os.listdir(S+'film/lo/'+d):
                if f.endswith('.png') and not os.path.exists(HI+f): im=Image.fromarray(LUT[np.asarray(Image.open(S+f'film/lo/{d}/{f}').convert('RGB'))]); im.resize((1600,900)).save(O+f[:-4]+'.webp',quality=60); im.save(O+'s/'+f[:-4]+'.webp',quality=60)
                if f.endswith('.json') and not os.path.exists(HI+f): LO[f]=S+f'film/lo/{d}/{f}'
    J={}
    for s in 'dive open tab wat aud hom brand pack line load'.split():
        J[s]=dict(n=N[s])
        if s in('dive','open','pack','brand'): J[s]['q']=[(json.load(open(f)).get('q') if os.path.exists(f:=LO.get(f'{s}-{i:03d}.json',HI+f'{s}-{i:03d}.json')) else None) for i in range(N[s])]
    json.dump(J,open('/home/user/jaynics-site-test/src/film.json','w'),separators=(',',':')); print(len(L),'frames',N,round(sum(os.path.getsize(os.path.join(O,f)) for f in os.listdir(O) if f.endswith('webp'))/1e6,1),'MB +',round(sum(os.path.getsize(O+'s/'+f) for f in os.listdir(O+'s'))/1e6,1),'MB small')
