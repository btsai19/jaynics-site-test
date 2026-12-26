# the studio, and the parts of a real slim TV (1 unit = 1 cm; the picture looks towards -y)
import sys; sys.path.insert(0,'/tmp/claude-0/s/286834798707/scratchpad/blend/work')
from lib import *
import bmesh
F=S+'film/'; PIC=S+'pano/cut/'
def studio(w,h,spp,exposure=0,floor=True,look='None',vt='Khronos PBR Neutral',thr=.04):
    s=reset(w,h,spp,exposure,look='None'); s.view_settings.view_transform=vt; s.cycles.adaptive_threshold=thr; s.render.use_persistent_data=True; s.cycles.sample_clamp_indirect=4; s.cycles.max_bounces=6
    # white room for the camera, a studio with bright and dark areas for the reflections
    w_=s.world; t=w_.node_tree; t.nodes.clear(); N=t.nodes.new; o=N('ShaderNodeOutputWorld'); lp=N('ShaderNodeLightPath'); a=N('ShaderNodeBackground'); a.inputs[0].default_value=(1,1,1,1); a.inputs[1].default_value=1.5
    e=N('ShaderNodeTexEnvironment'); e.image=D.images.load(PH+'hdri/studio_small_09.hdr'); m=N('ShaderNodeMapping'); m.inputs['Rotation'].default_value[2]=math.radians(200); c=N('ShaderNodeTexCoord'); h=N('ShaderNodeHueSaturation'); h.inputs['Saturation'].default_value=0; t.links.new(c.outputs['Generated'],m.inputs[0]); t.links.new(m.outputs[0],e.inputs[0]); t.links.new(e.outputs[0],h.inputs['Color']); b=N('ShaderNodeBackground'); t.links.new(h.outputs[0],b.inputs[0]); b.inputs[1].default_value=.75
    x=N('ShaderNodeMixShader'); t.links.new(lp.outputs['Is Camera Ray'],x.inputs[0]); t.links.new(b.outputs[0],x.inputs[1]); t.links.new(a.outputs[0],x.inputs[2]); t.links.new(x.outputs[0],o.inputs[0])
    if floor:
        m=plain((.92,.92,.92),.22,name='floor'); bs=next(q for q in m.node_tree.nodes if q.type=='BSDF_PRINCIPLED'); bs.inputs['Specular IOR Level'].default_value=.35
        ft=m.node_tree; fl=ft.nodes.new('ShaderNodeLightPath'); fx=ft.nodes.new('ShaderNodeMixShader'); fd=ft.nodes.new('ShaderNodeBsdfDiffuse'); fd.inputs[0].default_value=(.075,.075,.077,1); fo=next(q for q in ft.nodes if q.type=='OUTPUT_MATERIAL'); ft.links.new(fl.outputs['Is Camera Ray'],fx.inputs[0]); ft.links.new(fd.outputs[0],fx.inputs[1]); ft.links.new(bs.outputs[0],fx.inputs[2]); ft.links.new(fx.outputs[0],fo.inputs[0])  # looks white, but does not wash out the products
        bpy.ops.mesh.primitive_plane_add(size=60000,location=(0,0,0)); f=bpy.context.object; f.name='floor'; f.data.materials.append(m)
        l=sun((0,0,0),5.6,(1,1,1),70); col=D.collections.new('onlyfloor'); col.objects.link(f); l.light_linking.receiver_collection=col   # keeps the floor pure white except in the soft shadow
    return s
def mat(name,color,rough=.5,metal=0,spec=.5,coat=0,noise_=0,ns=4,bump=0,trans=0,alpha=1,emit_=0):
    if name in D.materials: return D.materials[name]
    m=plain(color,rough,metal,name); t=m.node_tree; b=next(q for q in t.nodes if q.type=='BSDF_PRINCIPLED'); b.inputs['Specular IOR Level'].default_value=spec; b.inputs['Coat Weight'].default_value=coat; b.inputs['Coat Roughness'].default_value=.06; b.inputs['Transmission Weight'].default_value=trans; b.inputs['Alpha'].default_value=alpha
    if emit_: b.inputs['Emission Color'].default_value=(1,1,1,1); b.inputs['Emission Strength'].default_value=emit_
    if bump:
        c=t.nodes.new('ShaderNodeTexCoord'); n=t.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=ns; n.inputs['Detail'].default_value=3; t.links.new(c.outputs['Object'],n.inputs['Vector']); q=t.nodes.new('ShaderNodeBump'); q.inputs['Distance'].default_value=bump; t.links.new(n.outputs[0],q.inputs['Height']); t.links.new(q.outputs[0],b.inputs['Normal'])
    return m
def image(name,path,strength=1,rough=.18,alpha=False,base=False,spec=.5):
    m=D.materials.new(name); m.use_nodes=True; t=m.node_tree; b=next(q for q in t.nodes if q.type=='BSDF_PRINCIPLED'); i=t.nodes.new('ShaderNodeTexImage'); i.image=D.images.load(path,check_existing=True); i.extension='EXTEND'; b.inputs['Roughness'].default_value=rough; b.inputs['Specular IOR Level'].default_value=spec
    if base: t.links.new(i.outputs[0],b.inputs['Base Color'])
    else: b.inputs['Base Color'].default_value=(.004,.004,.005,1); t.links.new(i.outputs[0],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=strength
    if alpha: t.links.new(i.outputs[1],b.inputs['Alpha'])
    return m
def link(o,parent=None):
    if o.name not in bpy.context.scene.collection.all_objects: bpy.context.scene.collection.objects.link(o)
    if parent: o.parent=parent
    return o
def rbox(w,d,h,loc=(0,0,0),r=.3,seg=4,m=None,parent=None,rot=(0,0,0),r2=None):
    """box w (x) × d (y) × h (z), edges rounded"""
    bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1); 
    for v in bm.verts: v.co=Vector((v.co.x*w,v.co.y*d,v.co.z*h))
    if r2: bmesh.ops.bevel(bm,geom=[e for e in bm.edges if abs(e.verts[0].co.y-e.verts[1].co.y)>d*.5],offset=r2,segments=8,profile=.5,affect='EDGES')
    if r: bmesh.ops.bevel(bm,geom=[e for e in bm.edges if e.calc_face_angle(0)>.6],offset=min(r,w*.49,d*.49,h*.49),segments=seg,profile=.6,affect='EDGES')
    me=D.meshes.new('b'); bm.to_mesh(me); bm.free()
    for p in me.polygons: p.use_smooth=True
    o=D.objects.new('b',me); o.location=loc; o.rotation_euler=[math.radians(a) for a in rot]; me.materials.append(m or mat('blk',(.02,.02,.02))); link(o,parent)
    n=o.modifiers.new('n','WEIGHTED_NORMAL') if len(me.polygons)<4000 else None; return o
def frame(w,h,t,d,loc,m,parent,r=.06,tb=None):
    """thin picture frame: t wide, d deep, tb wide at the bottom"""
    tb=tb or t; out=[]
    for a in ((w,d,t,0,h/2-t/2),(w,d,tb,0,-h/2+tb/2),(t,d,h-t-tb,-w/2+t/2,(tb-t)/2),(t,d,h-t-tb,w/2-t/2,(tb-t)/2)): out.append(rbox(a[0],a[1],a[2],(loc[0]+a[3],loc[1],loc[2]+a[4]),r,2,m,parent))
    return out
def quad(w,h,loc,m,parent=None,back=False,rot=None):
    me=D.meshes.new('q'); me.from_pydata([(-w/2,0,-h/2),(w/2,0,-h/2),(w/2,0,h/2),(-w/2,0,h/2)],[],[(0,1,2,3)] if not back else [(3,2,1,0)]); u=me.uv_layers.new(name='UVMap'); uv=[(0,0),(1,0),(1,1),(0,1)] if not back else [(0,1),(1,1),(1,0),(0,0)]
    for i,x in enumerate(uv): u.data[i].uv=x
    me.materials.append(m); o=D.objects.new('q',me); o.location=loc; 
    if rot: o.rotation_euler=[math.radians(a) for a in rot]
    return link(o,parent)
def cyl(r,h,loc,m,parent=None,rot=(0,0,0),n=32,bev=0):
    bm=bmesh.new(); bmesh.ops.create_cone(bm,cap_ends=True,segments=n,radius1=r,radius2=r,depth=h)
    if bev: bmesh.ops.bevel(bm,geom=[e for e in bm.edges if e.calc_face_angle(0)>1],offset=bev,segments=2,affect='EDGES')
    me=D.meshes.new('c'); bm.to_mesh(me); bm.free()
    for p in me.polygons: p.use_smooth=len(p.vertices)<=4
    me.materials.append(m); o=D.objects.new('c',me); o.location=loc; o.rotation_euler=[math.radians(a) for a in rot]; return link(o,parent)
def empty(name,parent=None): o=D.objects.new(name,None); return link(o,parent)
def bar(points,widths,thick,m,parent):
    """a tapering flat metal arm through the points"""
    bm=bmesh.new(); rings=[]
    P=[Vector(p) for p in points]
    for i,p in enumerate(P):
        d=(P[min(i+1,len(P)-1)]-P[max(i-1,0)]).normalized(); s=d.cross(Vector((0,0,1))).normalized(); u=s.cross(d).normalized(); w=widths[i]/2; t=thick/2
        rings.append([bm.verts.new(p+s*a*w+u*b*t) for a,b in ((-1,-1),(1,-1),(1,1),(-1,1))])
    for a,b in zip(rings,rings[1:]):
        for k in range(4): bm.faces.new((a[k],a[(k+1)%4],b[(k+1)%4],b[k]))
    bm.faces.new(rings[0][::-1]); bm.faces.new(rings[-1]); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bmesh.ops.bevel(bm,geom=[e for e in bm.edges if e.calc_face_angle(0)>.9],offset=thick*.28,segments=3,affect='EDGES')
    me=D.meshes.new('l'); bm.to_mesh(me); bm.free()
    for p in me.polygons: p.use_smooth=True
    me.materials.append(m); o=D.objects.new('l',me); o.modifiers.new('n','WEIGHTED_NORMAL'); return link(o,parent)
W,H=123.4,70.8; BZ=.75; CH=1.55; LIFT=8.6
def tv(pic='dawn',inside=False,strength=1.0,parent=None):
    """returns {part name: empty}; all parts sit at y=0 when closed (front glass at y=0)"""
    root=empty('tv',parent); root.location=(0,0,LIFT+H/2); P={k:empty(k,root) for k in 'frame panel prism diffuser leds tray boards sound back legs'.split()}
    alu=mat('alu',(.055,.055,.060),.26,1); blk=mat('satin',(.013,.013,.014),.36,0,.5,bump=.004,ns=9); glassy=mat('border',(.004,.004,.005),.10,0,.5); backm=mat('backp',(.020,.020,.022),.52,0,.45,bump=.012,ns=14); leg=mat('legm',(.016,.016,.017),.30,.6)
    # outer frame: thin dark metal with a polished front edge
    f=P['frame']; frame(W,H,.42,1.5,(0,.72,0),alu,f,.09,.55); frame(W-.8,H-.8,BZ-.42,.2,(0,.12,0),glassy,f,.03,CH-.5)
    quad(5.6,1.74,(0,-.005,-H/2+.98),image('mono',F+'logo-mono.png',.55,.3,True),f)
    # picture
    p=P['panel']; sw,sh=W-2*BZ,H-BZ-CH; cz=(CH-BZ)/2; quad(sw,sh,(0,.10,cz),image('pic',PIC+pic+'.png',strength,.14,spec=.22),p); rbox(sw+.6,.18,sh+.6,(0,.24,cz),.05,1,glassy,p); P['size']=(sw,sh,cz)
    # back cover: flat upper part, deeper box below, like the photos
    b=P['back']; rbox(W-.9,1.0,H-.9,(0,1.55,0),.4,4,backm,b); rbox(W-13,4.6,H*.44,(0,3.9,-H*.245),1.7,6,backm,b,r2=3.2)
    vent=mat('vent',(.004,.004,.004),.7); 
    for i in range(2):
        for x in range(46): rbox(.5,.2,2.6,(-34+x*1.5,6.22,-3.2-i*3.6),.0,1,vent,b)
    for z in (6,14,22): rbox(W-34,.35,.9,(0,2.1,z),.15,2,backm,b)
    for x in (-10,10):
        for z in (-2,-22): cyl(.75,.3,(x,6.2,z),mat('screw',(.30,.30,.31),.3,1),b,(90,0,0))
    rbox(5.6,.12,3.6,(0,6.24,-12),.05,1,mat('label',(.55,.55,.55),.5),b)
    # legs
    g=P['legs']
    for s in (-1,1):
        x=s*(W/2-15); z0=-H/2+.1; rbox(5.5,2.6,.9,(x,1.7,z0-.3),.3,3,leg,g)
        for y in (-13.5,14.5): bar([(x,1.7,z0-.35),(x+s*2.6,1.7+(y-1.7)*.30,z0-1.9),(x+s*8.8,y*.97,-H/2-LIFT+.7),(x+s*9.3,y*1.03,-H/2-LIFT+.35)],[3.0,2.5,1.75,1.6],.75,leg,g)
    if inside: insides(P,sw,sh,cz)
    return root,P

def pcbtex(path,w,h,seed,base=(14,58,38)):
    """tracks and pads of a circuit board, drawn once"""
    import subprocess
    if not os.path.exists(path): subprocess.run([S+'venv/bin/python','-I',F+'pcb.py',path,str(w),str(h),str(seed),*map(str,base)],check=True)
    return path
def insides(P,sw,sh,cz):
    # films: a prism sheet that shimmers, and a milky diffuser
    pr=mat('prism',(.86,.90,.96),.18,0,.6,alpha=.62); b=next(q for q in pr.node_tree.nodes if q.type=='BSDF_PRINCIPLED'); b.inputs['Thin Film Thickness'].default_value=420; b.inputs['Thin Film IOR'].default_value=1.6; b.inputs['Metallic'].default_value=.35
    rbox(sw,.10,sh,(0,.50,cz),.04,1,pr,P['prism'])
    df=mat('diff',(.93,.93,.93),.55,0,.3,emit_=.10); rbox(sw,.28,sh,(0,.72,cz),.08,1,df,P['diffuser'])
    # LED bars in a white tray
    L=P['leds']; white=mat('refl',(.86,.86,.87),.5); rbox(sw,.10,sh,(0,1.02,cz),.04,1,white,L); 
    for e in ((sw,1.6,0,sh/2),(sw,1.6,0,-sh/2)): rbox(e[0],e[1],.12,(e[2],.35,cz+e[3]),.03,1,white,L)
    for e in (-sw/2,sw/2): rbox(.12,1.6,sh,(e,.35,cz),.03,1,white,L)
    al=mat('ledbar',(.80,.81,.82),.4,.0); lens=mat('lens',(.95,.96,1),.08,0,.6,coat=1,emit_=5.5); ring=mat('ring',(.55,.56,.58),.35,.2); base=None
    for j in range(6):
        z=cz-sh/2+sh*(j+.5)/6; rbox(sw-6,.12,1.5,(0,.92,z),.04,1,al,L)
        for i in range(11):
            x=-sw/2+sw*(i+.5)/11
            if base is None:
                bm=bmesh.new(); bmesh.ops.create_uvsphere(bm,u_segments=24,v_segments=12,radius=.85); bmesh.ops.transform(bm,matrix=Matrix.Diagonal((1,.5,1,1)),verts=bm.verts); base=D.meshes.new('lens'); bm.to_mesh(base); bm.free(); base.materials.append(lens)
                for q in base.polygons: q.use_smooth=True
                rg=cyl(1.05,.10,(0,0,0),ring).data
            o=D.objects.new('lens',base); o.location=(x,.78,z); link(o,L); o=D.objects.new('ring',rg); o.location=(x,.84,z); o.rotation_euler=(math.pi/2,0,0); link(o,L)
    # steel tray with pressed ribs
    T=P['tray']; st=mat('steel',(.52,.53,.55),.34,1,bump=.01,ns=20); rbox(sw+.4,.22,sh+.4,(0,1.25,cz),.08,2,st,T); 
    for z in (-24,-8,8,24): rbox(sw-16,.7,2.2,(0,1.45,cz+z),.33,4,st,T)
    for x in (-34,34): rbox(3.2,.8,sh-8,(x,1.5,cz),.36,4,st,T)
    for x in (-10,10):
        for z in (-2,-22): cyl(1.1,2.2,(x,2.3,z),st,T,(90,0,0),24,.12)
    # boards, seen from behind (+y)
    B=P['boards']; dark=mat('chip',(.018,.018,.020),.42,0,.5); alu=mat('heats',(.62,.63,.65),.3,1); gold=mat('gold',(.80,.58,.24),.3,1); tin=mat('tin',(.70,.70,.71),.28,1); wt=mat('conn',(.80,.79,.74),.5); 
    def board(w,h,x,z,seed,col,y=3.2):
        g=empty('bd',B); g.location=(x,y,z); m=image('pcb%d'%seed,pcbtex(F+'pcb%d.png'%seed,int(w*50),int(h*50),seed,col),1,.38,base=True); rbox(w,.16,h,(0,-.09,0),.03,1,mat('edge%d'%seed,tuple(c/255*.8 for c in col),.5),g); quad(w-.1,h-.1,(0,.0,0),m,g,back=True)
        for sx in (-1,1):
            for sz in (-1,1): cyl(.32,.12,(sx*(w/2-.7),.05,sz*(h/2-.7)),tin,g,(90,0,0),20,.03)
        return g
    def comp(g,w,h,d,x,z,m,r=.05): return rbox(w,d,h,(x,d/2,z),r,2,m,g)
    a=board(24,17,-20,-14,1,(12,52,36))           # main board
    comp(a,3.4,3.4,.22,-1,1.5,dark)
    for i in range(9): comp(a,.16,3.6,1.5,-2.6+i*.4,1.5,alu,.03)
    for i,(x,z) in enumerate(((3.6,3.8),(3.6,1.8),(3.6,-.2),(6.2,3.8),(6.2,1.8))): comp(a,1.4,1.0,.13,x,z,dark,.02)
    comp(a,1.8,1.8,.16,-7,-2,dark); comp(a,1.2,1.2,.16,-7.5,3,dark); comp(a,3.4,4.2,.42,8.2,-4.0,tin,.06)
    for i in range(3): comp(a,1.55,1.3,.62,-9.4+i*2.3,-7.7,tin,.05); 
    for i in range(2): comp(a,.75,1.6,1.4,-1.6+i*1.2,-7.6,tin,.05)
    comp(a,1.6,1.9,1.35,1.9,-7.4,tin,.06); cyl(.5,1.7,(4.2,.55,-7.6),gold,a,(0,0,0),20,.05); cyl(.42,1.7,(6,.55,-7.6),dark,a,(0,0,0),20,.05); comp(a,2.6,.6,.35,-6,7.4,wt); comp(a,4.2,.5,.3,1.5,7.6,wt)
    random.seed(3)
    for i in range(70): comp(a,random.choice((.16,.2,.3)),random.choice((.1,.16)),.09,random.uniform(-11,11),random.uniform(-5.5,6.8),random.choice((dark,wt,tin)),.0)
    for x,z in ((-10,6),(-4.3,5.4),(9.8,1.5),(9.8,6)): cyl(.36,.9,(x,.45,z),tin,a,(90,0,0),24,.05)
    p=board(22,16,16,-14.5,2,(150,112,58))        # power supply
    comp(p,4.4,3.6,2.3,-2,1,mat('ferr',(.05,.05,.055),.6),.12); comp(p,3.0,3.7,2.0,-2,1,mat('tape',(.62,.45,.05),.35),.1); comp(p,3.0,2.6,1.9,4.2,2.6,mat('ferr',(.05,.05,.055),.6),.1); comp(p,1.9,2.7,1.7,4.2,2.6,mat('tape',(.62,.45,.05),.35),.1)
    for x,z,r,h in ((-8,3,1.05,3.0),(-8,.2,1.05,3.0),(8.4,-1,.6,2),(8.4,-2.8,.6,2),(8.4,-4.6,.6,2),(1.4,-5,.5,1.6)): cyl(r,h,(x,h/2,z),mat('cap',(.015,.017,.03),.35),p,(90,0,0),32,.12); cyl(r*.86,.05,(x,h+.01,z),tin,p,(90,0,0),32)
    comp(p,.4,6,2.4,1.4,1.5,alu,.05); comp(p,.4,5,2.4,-5.4,1.5,alu,.05); comp(p,2.4,1.6,1.4,-8.5,-6.2,wt,.1); comp(p,1.7,1.0,1.2,-5.2,-6.2,mat('xcap',(.55,.42,.06),.5),.1); comp(p,3.2,.7,.6,7.5,6.6,wt,.05)
    for i in range(26): comp(p,random.choice((.2,.3,.45)),random.choice((.12,.2)),.14,random.uniform(-10,10),random.uniform(-7,7),random.choice((dark,wt,tin)),.0)
    rib=mat('cable',(.72,.72,.70),.45); 
    rbox(4.0,.06,18,(-18.5,2.9,3.6),.02,1,rib,B); w=mat('wire',(.02,.02,.02),.5)
    for i in range(6): bar([(-8,3.9,-7+i*.25),(-3,4.3,-6.4+i*.28),(4,4.0,-7.4+i*.25)],[.2]*3,.2,mat('w%d'%i,[(.5,.02,.02),(.02,.02,.02),(.6,.5,.05),(.6,.6,.6),(.02,.02,.02),(.5,.02,.02)][i],.45),B)
    # speakers
    Q=P['sound']
    for s_ in (-1,1):
        rbox(17,3.0,4.4,(s_*44,3.2,-sh/2+4),.5,4,mat('spk',(.016,.016,.017),.42,0,.5,bump=.006,ns=12),Q)
        for k in (-4,2): cyl(1.75,.3,(s_*44+k,4.72,-sh/2+4),mat('rubber',(.01,.01,.01),.65),Q,(90,0,0),40,.1); cyl(1.05,.42,(s_*44+k,4.78,-sh/2+4),mat('cone',(.10,.10,.11),.3,.5),Q,(90,0,0),40,.12)
