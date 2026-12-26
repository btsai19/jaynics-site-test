# single products on a transparent ground, as they float around the TV on the front page
import sys; sys.path.insert(0,'/tmp/claude-0/s/286834798707/scratchpad/film'); from line import *
px,spp,out=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]; want=sys.argv[4:]
#      id : name, rotation (x,y,z), brightness of the soft light
V={'watch':('92',(-12,8,24),.5),'tablet':('133',(-8,10,34),.8),'robot':('85',(52,-8,-26),.75),'lamp':('84',(12,-10,0),1.0),'mixer':('83',(10,12,-18),1.0),'air':('98',(14,-8,26),.9),'cube':('132',(18,14,28),1.1),'steel':('89',(-10,-10,-22),.45)}
for n in want or V:
    i,r,k=V[n]; s=studio(px,px,spp,floor=False,thr=.05); s.render.film_transparent=True; a,o=product(i,(0,0,0),r); 
    if n=='tablet': swap(o,F+'tablet.png',1.05)
    bpy.context.view_layer.update(); P=[q.matrix_world@Vector(c) for q in o if q.type=='MESH' for c in q.bound_box]; lo=Vector([min(p[j] for p in P) for j in range(3)]); hi=Vector([max(p[j] for p in P) for j in range(3)]); c=(lo+hi)/2; size=max((hi-lo).x,(hi-lo).z); s0=size/25
    soft(k,tuple(c),s0); area((-10*s0+c.x,-70*s0+c.y,10*s0+c.z),tuple(c),60*s0,.9e4*s0*s0*k).visible_glossy=False
    d=size*3.6; cam=camera((c.x,c.y-d,c.z),tuple(c),36*d/(size*1.12)); s.render.threads=2; s.render.image_settings.file_format='PNG'; s.render.image_settings.color_mode='RGBA'; s.render.filepath=f'{out}/{n}.png'; bpy.ops.render.render(write_still=True); print('OK',n,tuple(round(x,1) for x in hi-lo),flush=True)
