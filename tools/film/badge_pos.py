# where the small logo on the TV's frame is in every picture (no drawing): old place, new place, wide strip around it
import sys; sys.path.insert(0,'/tmp/claude-0/s/286834798707/scratchpad/film'); import json as J
n=sys.argv[1]; from shots import *
import shots; c=getattr(shots,n)(); s=studio(1600,900,1); c.build(); f=c.P['frame']; out=[]
def quad_(w,h,z): b=-H/2+z; return [(-w/2,-.005,b+h/2),(w/2,-.005,b+h/2),(w/2,-.005,b-h/2),(-w/2,-.005,b-h/2)]
for i in range(c.n):
    c.move(i/(c.n-1)); bpy.context.view_layer.update(); m=f.matrix_world; q=m@Vector((0,0,-H/2)); nrm=(m.to_3x3()@Vector((0,-1,0))); face=nrm.dot(CAMloc()-q) if False else nrm.dot(shots.CAM.location-q)
    out.append(dict(f=round(face/(shots.CAM.location-q).length,3),old=corners(f,quad_(5.6,1.74,.98)),new=corners(f,quad_(3.22,1.0,.985)),wide=corners(f,quad_(8.4,2.4,.98))))
J.dump(out,open(F+f'badge-{n.strip("_")}.json','w')); print('OK',n,len(out),[o['f'] for o in out][::8])
