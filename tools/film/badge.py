# the small logo on the TV frame, put right in the finished pictures: the old one (too tall for the frame) is cleaned away along the frame, the new one is set in the same perspective
import sys,json,os,shutil; import numpy as np, cv2
from concurrent.futures import ThreadPoolExecutor
S='/tmp/claude-0/s/286834798707/scratchpad/film/'; logo=cv2.imread(S+'logo-mono.png',cv2.IMREAD_UNCHANGED).astype(np.float32); LA=logo[...,3]/255
def quad(a,w,h): return np.float32(a).reshape(4,2)*[w,h]
def one(j):
    n,i,o=j; f=f'{n}-{i:03d}.png'; raw=S+'raw/'+f; hi=S+'hi/'+f
    if not os.path.exists(raw): shutil.copy2(hi,raw)
    if o['f']<.03: return 0
    im=cv2.imread(raw).astype(np.float32); h,w=im.shape[:2]; W=quad(o['wide'],w,h)
    if W[:,0].max()<0 or W[:,0].min()>w or W[:,1].min()>h or W[:,1].max()<0: shutil.copy2(raw,hi); return 0
    ww=np.linalg.norm(W[1]-W[0]); rw=int(np.clip(ww*2,84,1500)); rh=int(rw*2.4/8.4); k=rw/8.4
    M=cv2.getPerspectiveTransform(np.float32([[0,0],[rw,0],[rw,rh],[0,rh]]),np.float32(W)); R=cv2.warpPerspective(im,np.linalg.inv(M),(rw,rh),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
    a=cv2.resize(LA,(max(2,int(5.6*k)),max(2,int(1.74*k))),interpolation=cv2.INTER_AREA); A=np.zeros((rh,rw),np.float32); x0=int((rw-a.shape[1])/2); y0=int((rh-a.shape[0])/2); A[y0:y0+a.shape[0],x0:x0+a.shape[1]]=a
    d=max(5,int(4.5*rw/ww))|1; m=cv2.dilate((A>.04).astype(np.uint8),np.ones((d,d)))>0; m[int((2.18-.36)*k):]=False   # below .36 cm the metal edge hides the old logo
    C=R.copy()
    for y in np.where(m.any(1))[0]:
        g=~m[y]; xs=np.arange(rw); b=cv2.blur(R[y:y+1],(5,1))[0]
        for c in range(3): C[y,m[y],c]=np.interp(xs[m[y]],xs[g],b[g,c])
    soft=cv2.GaussianBlur(cv2.dilate(m.astype(np.float32),np.ones((3,3))),(0,0),max(.6,.5*rw/ww))
    B=cv2.warpPerspective(C,M,(w,h),flags=cv2.INTER_AREA if 0 else cv2.INTER_LINEAR); K=cv2.warpPerspective(soft,M,(w,h))[...,None]; out=im*(1-K)+B*K
    N=quad(o['new'],w,h); nw=np.linalg.norm(N[1]-N[0]); 
    if nw>3:
        lw=int(np.clip(nw*3,30,logo.shape[1])); l=cv2.resize(LA,(lw,max(4,int(lw/3.22))),interpolation=cv2.INTER_AREA); s=3; r0=np.floor(N.min(0)).astype(int)-2; r1=np.ceil(N.max(0)).astype(int)+2; bw,bh=(r1-r0); P=cv2.getPerspectiveTransform(np.float32([[0,0],[l.shape[1],0],[l.shape[1],l.shape[0]],[0,l.shape[0]]]),np.float32((N-r0)*s)); t=cv2.resize(cv2.warpPerspective(l,P,(int(bw*s),int(bh*s))),(int(bw),int(bh)),interpolation=cv2.INTER_AREA)
        X0,Y0=max(0,r0[0]),max(0,r0[1]); X1,Y1=min(w,r1[0]),min(h,r1[1])
        if X1>X0 and Y1>Y0: t=t[Y0-r0[1]:Y1-r0[1],X0-r0[0]:X1-r0[0],None]*.95; out[Y0:Y1,X0:X1]=out[Y0:Y1,X0:X1]*(1-t)+np.float32([188,188,188])*t
    cv2.imwrite(hi+'.n.png',np.clip(out+.5,0,255).astype(np.uint8),[cv2.IMWRITE_PNG_COMPRESSION,3]); os.replace(hi+'.n.png',hi); return 1
J=[(n.strip('_'),i,o) for n in ('dive','open_','brand') for i,o in enumerate(json.load(open(S+f'badge-{n.strip("_")}.json')))]
with ThreadPoolExecutor(4) as E: print('fixed',sum(E.map(one,J)),'of',len(J))
