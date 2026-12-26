
import sys,random; from PIL import Image,ImageDraw,ImageFilter
o,w,h,seed,r,g,b=sys.argv[1],*map(int,sys.argv[2:8]); random.seed(seed); im=Image.new('RGB',(w,h),(r,g,b)); d=ImageDraw.Draw(im); lt=tuple(min(255,int(c*1.45+8)) for c in (r,g,b)); dk=tuple(int(c*.72) for c in (r,g,b))
for i in range(int(w*h/9000)):
    x,y=random.randrange(w),random.randrange(h); c=random.choice((lt,lt,dk)); n=random.choice((1,1,3,6,9)); s=random.randint(60,260); a=random.choice(((1,0),(0,1),(1,0),(0,1))); e=random.randint(20,120)*random.choice((-1,1)); f=random.randint(40,200)
    for k in range(n):
        p=k*7; pts=[(x+p*a[1],y+p*a[0]),(x+p*a[1]+s*a[0],y+p*a[0]+s*a[1])]; q=pts[-1]; pts.append((q[0]+(abs(e) if a[0] else e),q[1]+(e if a[0] else abs(e)))); q=pts[-1]; pts.append((q[0]+f*a[0],q[1]+f*a[1])); d.line(pts,fill=c,width=3)
        x2,y2=pts[-1]; d.ellipse((x2-5,y2-5,x2+5,y2+5),fill=(190,170,110)); d.ellipse((x2-2,y2-2,x2+2,y2+2),fill=(20,20,20))
for i in range(int(w*h/14000)):
    x,y=random.randrange(w),random.randrange(h); n=random.randint(2,10); v=random.random()<.5
    for k in range(n): X,Y=(x+(0 if v else k*14),y+(k*14 if v else 0)); d.rectangle((X,Y,X+8,Y+8),fill=(200,196,180))
    d.rectangle((x-12,y-12,x+(8 if v else n*14)+8,y+(n*14 if v else 8)+8),outline=(225,228,222),width=2)
im.filter(ImageFilter.GaussianBlur(.6)).save(o)
