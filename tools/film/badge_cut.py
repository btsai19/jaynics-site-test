# same repair for the straight-on TV of the living room
import numpy as np, cv2
S='/tmp/claude-0/s/286834798707/scratchpad/film/'; im=cv2.imread(S+'raw/cut.png',-1).astype(np.float32); L=cv2.imread(S+'logo-mono.png',-1)[...,3].astype(np.float32)/255; h,w=im.shape[:2]; k=w/123.4
def at(W,H,z): return int(round(w/2-W*k/2)),int(round(h-(z+H/2)*k)),int(round(W*k)),int(round(H*k))
x,y,a,b=at(5.6,1.74,.98); A=cv2.resize(L,(a,b),interpolation=cv2.INTER_AREA); m=np.zeros((h,w),np.uint8); m[y:y+b,x:x+a][:h-y]=(A[:h-y]>.03); m=cv2.dilate(m,np.ones((5,5)))>0; m[int(h-.42*k)+1:]=False
for r in np.where(m.any(1))[0]:
    g=~m[r]; xs=np.arange(w)
    for c in range(3): im[r,m[r],c]=np.interp(xs[m[r]],xs[g],im[r,g,c])
x,y,a,b=at(3.22,1.0,.985); A=cv2.resize(L,(a,b),interpolation=cv2.INTER_AREA)[...,None]*.95; im[y:y+b,x:x+a,:3]=im[y:y+b,x:x+a,:3]*(1-A)+188*A; cv2.imwrite(S+'out/cut.png',np.clip(im+.5,0,255).astype(np.uint8)); cv2.imwrite('t/h.png',cv2.resize(im[h-60:,w//2-120:w//2+120,:3],(1200,300),interpolation=cv2.INTER_CUBIC))
