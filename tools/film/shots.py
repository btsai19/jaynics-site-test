# every shot: build() makes the scene, move(u) sets it for a moment 0..1; frames are drawn one by one
import sys,time,json; sys.path.insert(0,'/tmp/claude-0/s/286834798707/scratchpad/film'); from line import *
from bpy_extras.object_utils import world_to_camera_view as w2c
def ss(a,b,x): x=min(1,max(0,(x-a)/(b-a))); return x*x*(3-2*x)
def track(K,u):
    """smooth path through key values (monotone cubic, so it never swings past a key)"""
    n=len(K); 
    if u<=K[0][0]: return list(K[0][1:])
    if u>=K[-1][0]: return list(K[-1][1:])
    i=max(j for j in range(n-1) if K[j][0]<=u); out=[]
    def sl(j,c): return (K[j+1][c]-K[j][c])/(K[j+1][0]-K[j][0])
    def tan(j,c):
        if j in(0,n-1): return 0
        a,b=sl(j-1,c),sl(j,c); return 0 if a*b<=0 else 2*a*b/(a+b)
    h=K[i+1][0]-K[i][0]; t=(u-K[i][0])/h
    for c in range(1,len(K[0])): out.append(K[i][c]*(2*t**3-3*t*t+1)+h*tan(i,c)*(t**3-2*t*t+t)+K[i+1][c]*(3*t*t-2*t**3)+h*tan(i+1,c)*(t**3-t*t))
    return out
CAM=None
def cam(x,y,z,yaw,pitch,dist,lens=50,sx=0,sy=0,f=None,focus=None):
    global CAM
    if CAM is None: CAM=camera((0,-10,0),(0,0,0),50); CAM.rotation_mode='XYZ'
    a,b=math.radians(yaw),math.radians(pitch); T=Vector((x,y,z)); p=T+Vector((math.sin(a)*math.cos(b),-math.cos(a)*math.cos(b),math.sin(b)))*dist; CAM.location=p; CAM.rotation_euler=(T-p).to_track_quat('-Z','Y').to_euler(); c=CAM.data; c.lens=lens; c.shift_x=sx; c.shift_y=sy
    c.dof.use_dof=bool(f)
    if f: c.dof.aperture_fstop=f*.01; c.dof.focus_distance=(Vector(focus)-p).length if focus else dist
def corners(ob,pts):
    bpy.context.view_layer.update(); s=bpy.context.scene; o=[]
    for p in pts: q=w2c(s,CAM,ob.matrix_world@Vector(p)); o+= [round(q.x,5),round(1-q.y,5)]
    return o
SHOT={}
# 1 ── straight into the picture
class dive:
    n=24
    def build(s): s.r,s.P=tv('dawn'); product('103',(0,-26,0),(0,0,0),1); lights()
    def move(s,u):
        d=track([(0,292),(1,124)],u**.85)[0]; sw,sh,cz=s.P['size']; z=LIFT+H/2+cz; k=1-ss(.2,1,u); cam(0,0,z,0,0,d,42,0,.062*k)
        return dict(q=corners(s.P['panel'],[(-sw/2,.1,cz+sh/2),(sw/2,.1,cz+sh/2),(sw/2,.1,cz-sh/2),(-sw/2,.1,cz-sh/2)]))
# 2 ── out again, all the way round, and the TV comes apart
class open_:
    n=110
    def build(s): s.r,s.P=tv('dawn',True); lights(); area((-60,240,150),(0,0,40),90,1.0e5); s.z=LIFT+H/2; s.B0={k:s.P[k].location.copy() for k in s.P if k!='size'}
    Y={'frame':-66,'panel':-46,'prism':-22,'diffuser':-6,'leds':14,'tray':40,'boards':58,'sound':58,'back':96,'legs':40}
    def move(s,u):
        e=ss(.13,.27,u)*(1-ss(.86,.965,u)); g=ss(.27,.40,u)*(1-ss(.46,.56,u)); up=ss(.47,.62,u)*(1-ss(.84,.93,u))
        for k,y in s.Y.items(): s.P[k].location=(0,y*e+(-40*g if k in('frame','panel','prism','diffuser') else 0)+(30*up if k=='back' else 0),(95*up if k=='back' else 0))
        for k in ('boards','sound'): s.P[k].location.y+=26*up
        s.P['back'].rotation_euler.x=math.radians(-28*up)
        #      u    x   y   z  yaw pitch dist lens
        K=[(.00, 0, 0,43.6,  0, 0, 124,42),(.07, 0, 0,43.6,  -4, 1, 235,42),(.14, 0, 0,42,-30, 7,330,46),(.26, 0, 4,42,-46,11,450,50),
           (.325,-14,-46,46,-34, 9,265,50),(.355,-12,-46,46,-37, 9,262,50),(.415,-26,-4,46,-54, 8,215,50),(.445,-24,-2,46,-57, 8,212,50),
           (.52, 0, 14,44,-92, 9,430,50),(.60,-6, 70,38,-150,11,300,50),(.645,-20,85,30,-190,10,118,55),(.675,-20,85,30,-193,10,114,55),
           (.715,-22,86,24,-176,-3,78,60),(.745,-21,86,24,-172,-3,76,60),(.785,-46,86,18,-203,12,96,55),(.815,-45,86,18,-207,12,94,55),(.875,0,20,42,-275,10,400,50),(.95,0,0,20,-345,3,210,55),(1.0,0,0,10.4,-352,1.5,72,70)]
        v=track(K,u); cam(*v,sy=-.075*ss(.05,.2,u)-(-.03)*ss(.93,1,u)); sw,sh,cz=s.P['size']; Q=[(-sw/2,.1,cz+sh/2),(sw/2,.1,cz+sh/2),(sw/2,.1,cz-sh/2),(-sw/2,.1,cz-sh/2)]
        return dict(q=corners(s.P['panel'],Q)) if u<.45 or u>.88 else {}
# 3 ── the rest of the range
class tab:
    n=20
    def build(s): s.a,o=product('133',(0,0,0),(-14,0,24)); swap(o,F+'tablet.png',1.05); s.b,o=product('133',(15,17,0),(-14,0,204)); area((-70,20,70),(0,0,8),60,2.0e4).visible_glossy=False; area((66,-6,34),(0,0,8),14,1.5e4,size_y=60).visible_glossy=False; area((0,64,60),(0,0,8),50,2.0e4).visible_glossy=False; area((-20,-90,90),(0,0,8),60,1.1e4).visible_glossy=False; next(q for q in bpy.context.scene.world.node_tree.nodes if q.type=='MAPPING').inputs['Rotation'].default_value[2]=math.radians(320)  # turned so that no studio lamp shows in the glass
    def move(s,u): v=track([(0,5,2,8,-36,8,100,58),(1,8.5,2,8,12,11,94,58)],u); cam(*v,sx=.13,f=7,focus=(0,-1,9)); return {}
class wat:
    n=20
    def build(s): product('92',(0,0,0),(0,0,16)); product('89',(4.9,3.4,0),(0,0,-20)); product('131',(-4.0,3.4,0),(0,0,26)); soft(.62,(0,0,3),.28); area((-14,-26,22),(0,0,3),14,500)
    def move(s,u): v=track([(0,1.6,0,3.1,34,13,36,70),(1,1.4,0,3.1,-12,7,32,70)],u); cam(*v,sx=.13,f=5,focus=(0,-1.2,3.6)); return {}
class aud:
    n=20
    def build(s): product('104',(0,0,0),(0,0,-24)); product('84',(44,-14,0),(0,0,0)); product('132',(22,-34,0),(0,0,20)); product('132-2',(30,-32,0),(0,0,-24)); product('132-3',(26,-26,0),(0,0,8)); soft(1,(0,0,10),1.7)
    def move(s,u): v=track([(0,0,-4,10,-46,8,168,50),(1,5,-4,11,2,13,196,50)],u); cam(*v,sx=.13); return {}
class hom:
    n=20
    def build(s): product('98',(-24,6,0),(0,0,20)); product('83',(2,4,0),(0,0,-10)); product('97',(24,12,0),(0,0,-16)); s.v,o=product('85',(26,-18,0),(0,0,-24)); soft(1,(0,0,10),1.5)
    def move(s,u): x=70-62*ss(0,.95,u); s.v.location=(x,-26+4*math.sin(u*3),0); s.v.rotation_euler=(0,0,math.radians(-70+34*u)); v=track([(0,0,0,12,26,18,172,50),(1,4,0,11,-10,12,150,50)],u); cam(*v,sx=.13); return {}
# 4 ── an order: the TV, its logo, its carton, the line, the check, the load
def cardboard():
    if 'card' in D.materials: return D.materials['card']
    m=plain((.50,.335,.19),.86,0,'card'); t=m.node_tree; b=next(q for q in t.nodes if q.type=='BSDF_PRINCIPLED'); b.inputs['Specular IOR Level'].default_value=.25; c=t.nodes.new('ShaderNodeTexCoord'); mp=t.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(1.2,1.2,.16); t.links.new(c.outputs['Object'],mp.inputs[0]); n=t.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=2.2; n.inputs['Detail'].default_value=8; t.links.new(mp.outputs[0],n.inputs['Vector']); r=t.nodes.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position=.3; r.color_ramp.elements[0].color=(.44,.285,.155,1); r.color_ramp.elements[1].position=.75; r.color_ramp.elements[1].color=(.56,.385,.225,1); t.links.new(n.outputs[0],r.inputs[0]); t.links.new(r.outputs[0],b.inputs['Base Color'])
    w=t.nodes.new('ShaderNodeTexWave'); w.inputs['Scale'].default_value=.9; w.bands_direction='X'; t.links.new(c.outputs['Object'],w.inputs['Vector']); bp=t.nodes.new('ShaderNodeBump'); bp.inputs['Distance'].default_value=.035; bp.inputs['Strength'].default_value=.35; t.links.new(w.outputs[0],bp.inputs['Height']); t.links.new(bp.outputs[0],b.inputs['Normal']); return m
CWc,CHc,CDc=138,86,17
def carton(loc=(0,0,0),rot=0,open_=False,parent=None):
    r=empty('ct',parent); r.location=loc; r.rotation_euler[2]=math.radians(rot); c=cardboard(); pr=D.materials.get('print') or image('print',F+('print0.png' if open_ else 'print.png'),1,.8,True,True,.2); sd=D.materials.get('side') or image('side',F+'side.png',1,.8,True,True,.2); tp=mat('tape2',(.60,.44,.26),.22,0,.6,coat=.5)
    if open_:
        for y in (-CDc/2,CDc/2): rbox(CWc,.5,CHc,(0,y,CHc/2),.12,1,c,r)
        for x in (-CWc/2,CWc/2): rbox(.5,CDc,CHc,(x,0,CHc/2),.12,1,c,r)
        fl=[]
        for y in (-1,1): p=empty('fl',r); p.location=(0,y*CDc/2,CHc); rbox(CWc,.45,CDc/2,(0,0,CDc/4),.1,1,c,p); fl.append((p,'x',-y))
        for x in (-1,1): p=empty('fl',r); p.location=(x*CWc/2,0,CHc-.4); rbox(.45,CDc,CDc*.9,(0,0,CDc*.45),.1,1,c,p); fl.append((p,'y',x))
        tape=rbox(CWc+.3,5.2,.06,(0,0,CHc+.35),.02,1,tp,r); r2=[fl,tape]
    else:
        if 'cube' not in SRC: SRC['cube']=rbox(CWc,CDc,CHc,(0,0,0),.7,3,c).data; SRC['cube'].use_fake_user=True; D.objects.remove(bpy.context.scene.collection.objects[-1]) if 0 else None
        o=D.objects.new('cb',SRC['cube']); o.location=(0,0,CHc/2); link(o,r); rbox(CWc+.12,5.2,.1,(0,0,CHc+.02),.03,1,tp,r); r2=None
        for x in (-1,1): rbox(.1,5.2,9,(x*(CWc/2+.02),0,CHc-4.5),.03,1,tp,r)
    quad(CWc-4,CHc-4,(0,-CDc/2-(.32 if open_ else .06),CHc/2),pr,r); q=quad(CDc-1,CHc-4,(CWc/2+(.32 if open_ else .06),0,CHc/2),sd,r,rot=(0,0,90)); return r,r2
class brand:
    n=23
    def build(s): s.r,s.P=tv('bay2'); lights(); area((-20,-120,20),(0,0,10),30,1.4e4)
    def move(s,u): v=track([(0,0,0,43,28,6,390,50),(.42,0,0,42,10,5,360,50),(1,.6,0,11.6,-16,5,46,60)],u); cam(*v,sy=.055*(1-ss(.5,1,u))+.05*ss(.5,1,u)); sw,sh,cz=s.P['size']; return dict(q=corners(s.P['panel'],[(-sw/2,.1,cz+sh/2),(sw/2,.1,cz+sh/2),(sw/2,.1,cz-sh/2),(-sw/2,.1,cz-sh/2)]))
class pack:
    n=25
    def build(s):
        s.r,s.P=tv('bay2'); s.P['legs'].hide_render=True
        for o in s.P['legs'].children: o.hide_render=True
        s.c,(s.f,s.t)=carton(open_=True); lights(); s.r.location=(0,-1.5,0)
    def move(s,u):
        k=ss(0,.52,u); s.r.location=(0,-2.4,CHc+52-(CHc+52-CHc/2)*k); f=ss(.52,.80,u); g=ss(.56,.86,u)
        for p,ax,d in s.f:
            a=math.radians(-125+215*(f if ax=='y' else g)); 
            if ax=='x': p.rotation_euler=(a*-d*-1 if d>0 else a*-d*-1,0,0)
            else: p.rotation_euler=(0,a*-d,0)
        w=ss(.82,.97,u); s.t.scale=(max(.001,w),1,1); s.t.location.x=-CWc/2*(1-w); s.t.hide_render=w<.01
        v=track([(0,0,0,92,-30,9,600,50),(.5,0,0,58,-22,13,560,50),(1,0,0,45,16,9,430,50)],u); cam(*v,sy=.06); y=-CDc/2-.4; return dict(q=corners(s.c,[(-(CWc-4)/2,y,CHc-2),((CWc-4)/2,y,CHc-2),((CWc-4)/2,y,2),(-(CWc-4)/2,y,2)]))
class line:
    n=22
    def build(s):
        s.c=[carton((0,0,0),-52)[0] for i in range(11)]; steel=mat('rail',(.50,.51,.53),.32,1); rub=mat('roll',(.66,.67,.69),.25,1); red=mat('gate',(.80,.006,.016),.28,0,.5,coat=.6); g=empty('g')
        for i in range(95): cyl(2.6,96,(0,-620+i*13,57),rub,g,(0,90,0),20,.2)
        for x in (-50,50): rbox(4,1240,10,(x,0,56),.6,2,steel,g); [rbox(5,5,52,(x,-560+i*150,26),.5,2,steel,g) for i in range(9)]
        for x in (-78,78): rbox(9,14,190,(x,0,95),1.6,4,red,g)
        rbox(165,14,9,(0,0,192),1.6,4,red,g); m=emit('las',(1,.05,.05),9); s.l=rbox(146,.5,.7,(0,0,150),.1,1,m,g); 
        for x in (-1,1): rbox(1.4,6,120,(x*72.4,0,112),.5,2,mat('sens',(.01,.01,.012),.1,0,.6,coat=1),g)
        sc=3.0; area((-560,-420,560),(0,0,90),300,1.9e6); area((420,-300,260),(0,0,90),130,6.0e5,size_y=420); area((0,560,420),(0,0,90),340,1.0e6); area((-100,-760,300),(0,-200,90),200,6e5)
    def move(s,u):
        for i,c in enumerate(s.c): c.location=(0,-560+i*118-200*u,60.2)
        s.l.location.z=80+66*(.5+.5*math.sin(u*9)); v=track([(0,0,-60,96,-62,13,760,50),(.5,0,-10,100,-50,12,680,50),(1,0,0,104,-30,10,620,50)],u); cam(*v,sy=.05); return {}
class load:
    n=22
    def build(s):
        s.L=[]; w=mat('wood',(.55,.40,.24),.75,0,.3,bump=.05,ns=2); random.seed(4)
        for p in range(3):
            g=empty('p'); g.location=((p-1)*176,0,0)
            for y in (-46,0,46): rbox(150,9,9,(0,y,6.5),.4,1,w,g)
            for i in range(9): rbox(14,104,2.2,(-66+i*16.5,0,12.2),.3,1,w,g)
            for lay in range(2):
                for j in range(5): s.L.append((carton((0,-39+j*19.5,13.5+lay*(CHc+.4)),random.uniform(-.5,.5),False,g)[0],p,lay,j,13.5+lay*(CHc+.4)))
        area((-560,-420,560),(0,0,90),300,1.9e6); area((420,-300,260),(0,0,90),130,6.0e5,size_y=420); area((0,560,420),(0,0,90),340,1.0e6); area((-100,-760,300),(0,-200,90),200,6e5)
    def move(s,u):
        for i,(c,p,lay,j,z) in enumerate(s.L): k=ss(0,1,(u-.02-.028*(lay*15+p*3+j*.9)*.9)/.26); c.location.z=z+(1-k)*330; 
        for i,(c,p,lay,j,z) in enumerate(s.L):
            for o in [c,*c.children]: o.hide_render=c.location.z>z+329
        v=track([(0,0,0,92,-34,12,800,46),(1,0,0,88,-14,9,820,46)],u); cam(*v,sy=.05); return {}
if __name__=='__main__':
    n,w,h,spp,th,step,off=sys.argv[1],*map(int,sys.argv[2:8]); out=sys.argv[8]; c=globals()[n](); s=studio(w,h,spp,thr=.06 if spp>12 else .15); s.render.threads=th; c.build(); [setattr(o,'hide_render',True) for o in D.objects if o.type=='MESH' and o.parent is None and max(o.dimensions)<3 and o.location.length<.01]; os.makedirs(out,exist_ok=True); s.render.image_settings.file_format='PNG'; s.render.image_settings.compression=30
    N=c.n; J=range(off,N,step) if len(sys.argv)<10 else [int(x) for x in sys.argv[9].split(',')]
    for i in J:
        f=f'{out}/{n.strip("_")}-{i:03d}'; 
        if os.path.exists(f+'.png'): continue
        t=time.time(); m=c.move(i/(N-1)); json.dump(m,open(f+'.json','w')); s.render.filepath=f+'.t.png'; bpy.ops.render.render(write_still=True); os.rename(f+'.t.png',f+'.png'); print('OK',n,i,round(time.time()-t,1),flush=True)
