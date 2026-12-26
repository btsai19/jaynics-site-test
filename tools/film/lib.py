import bpy, math, os, random
from mathutils import Vector, Matrix, Euler, noise
S='/tmp/claude-0/s/286834798707/scratchpad/'; PH=S+'ph/'; D=bpy.data
def reset(w,h,spp=64,exposure=0,look='AgX - Medium High Contrast'):
    bpy.ops.wm.read_factory_settings(use_empty=True); s=bpy.context.scene; s.render.engine='CYCLES'; c=s.cycles; c.device='CPU'; c.samples=spp; c.use_adaptive_sampling=True; c.adaptive_threshold=.05; c.use_denoising=True
    try: c.denoiser='OPENIMAGEDENOISE'
    except Exception as e: print(e)
    c.max_bounces=7; c.diffuse_bounces=3; c.glossy_bounces=4; c.transmission_bounces=6; c.volume_bounces=0; c.transparent_max_bounces=10; c.sample_clamp_indirect=6; c.caustics_reflective=False; c.caustics_refractive=False
    s.render.resolution_x=w; s.render.resolution_y=h; s.render.resolution_percentage=100; s.view_settings.view_transform='AgX'
    try: s.view_settings.look=look
    except Exception as e: print('look',e)
    s.view_settings.exposure=exposure; s.world=D.worlds.new('w'); s.world.use_nodes=True; s.render.threads_mode='FIXED'; s.render.threads=4; return s
def active(objs):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active=objs[0]
def gltf(path):
    old=set(D.objects); bpy.ops.import_scene.gltf(filepath=path); return [o for o in D.objects if o not in old]
SRC={}
def rock(name,size,loc=(0,0,0),rot=(0,0,0),part=None,sink=0,tint=None,scale=(1,1,1)):
    """a downloaded rock, scaled so that its longest side is `size`, standing on loc"""
    if name not in SRC:
        ob=gltf(PH+f'mod/{name}/{name}.gltf'); ms=[o for o in ob if o.type=='MESH']
        for o in ms: m=o.matrix_world.copy(); o.parent=None; o.matrix_world=m
        for o in ob:
            if o.type!='MESH': D.objects.remove(o)
        for o in ms:
            o.data.transform(o.matrix_world); o.matrix_world=Matrix(); o.hide_render=True; o.hide_viewport=True
        SRC[name]=ms
    ms=SRC[name]; ms=[ms[part%len(ms)]] if part is not None else ms; out=[]
    vs=[v.co for o in ms for v in o.data.vertices]; lo=Vector([min(v[i] for v in vs) for i in range(3)]); hi=Vector([max(v[i] for v in vs) for i in range(3)]); k=size/max(hi-lo); c=(lo+hi)/2; c.z=lo.z+(hi.z-lo.z)*sink
    for o in ms:
        n=o.copy(); n.data=o.data; bpy.context.scene.collection.objects.link(n); n.hide_render=False; n.hide_viewport=False; n.matrix_world=Matrix.Translation(loc)@Euler([math.radians(a) for a in rot]).to_matrix().to_4x4()@Matrix.Diagonal((k*scale[0],k*scale[1],k*scale[2],1))@Matrix.Translation(-c); out.append(n)
        if tint: n.data=o.data.copy(); n.data.materials.clear(); n.data.materials.append(tinted(o.data.materials[0],*tint))
    return out
def tinted(m,dark=1,sat=1,rough=None,tint=None,spec=None):
    k=f'{m.name}|{dark}|{sat}|{rough}|{tint}'
    if k in D.materials: return D.materials[k]
    n=m.copy(); n.name=k; t=n.node_tree; b=next(x for x in t.nodes if x.type=='BSDF_PRINCIPLED'); i=b.inputs['Base Color']
    h=t.nodes.new('ShaderNodeHueSaturation'); h.inputs['Saturation'].default_value=sat; h.inputs['Value'].default_value=dark
    if i.links: t.links.new(i.links[0].from_socket,h.inputs['Color'])
    out=h.outputs['Color']
    if tint: x=t.nodes.new('ShaderNodeMix'); x.data_type='RGBA'; x.blend_type='MULTIPLY'; x.inputs[0].default_value=1; t.links.new(out,x.inputs[6]); x.inputs[7].default_value=(*tint,1); out=x.outputs[2]
    t.links.new(out,i)
    if rough is not None:
        r=b.inputs['Roughness']
        if r.links: q=t.nodes.new('ShaderNodeMath'); q.operation='MULTIPLY'; q.inputs[1].default_value=rough; t.links.new(r.links[0].from_socket,q.inputs[0]); t.links.new(q.outputs[0],r)
        else: r.default_value*=rough
    return n
def world(path=None,strength=1,rot=0,color=None,sat=1,cam_strength=None):
    w=bpy.context.scene.world; t=w.node_tree; t.nodes.clear(); o=t.nodes.new('ShaderNodeOutputWorld'); b=t.nodes.new('ShaderNodeBackground'); b.inputs[1].default_value=strength
    if path:
        e=t.nodes.new('ShaderNodeTexEnvironment'); e.image=D.images.load(PH+f'hdri/{path}.hdr'); m=t.nodes.new('ShaderNodeMapping'); m.inputs['Rotation'].default_value[2]=math.radians(rot); c=t.nodes.new('ShaderNodeTexCoord'); h=t.nodes.new('ShaderNodeHueSaturation'); h.inputs['Saturation'].default_value=sat
        t.links.new(c.outputs['Generated'],m.inputs[0]); t.links.new(m.outputs[0],e.inputs[0]); t.links.new(e.outputs[0],h.inputs['Color']); t.links.new(h.outputs[0],b.inputs[0])
        if color: x=t.nodes.new('ShaderNodeMix'); x.data_type='RGBA'; x.blend_type='MULTIPLY'; x.inputs[0].default_value=1; t.links.new(h.outputs[0],x.inputs[6]); x.inputs[7].default_value=(*color,1); t.links.new(x.outputs[2],b.inputs[0])
    else: b.inputs[0].default_value=(*(color or (0,0,0)),1)
    if cam_strength is not None:
        b2=t.nodes.new('ShaderNodeBackground'); b2.inputs[1].default_value=cam_strength
        if b.inputs[0].links: t.links.new(b.inputs[0].links[0].from_socket,b2.inputs[0])
        else: b2.inputs[0].default_value=b.inputs[0].default_value
        l=t.nodes.new('ShaderNodeLightPath'); mx=t.nodes.new('ShaderNodeMixShader'); t.links.new(l.outputs['Is Camera Ray'],mx.inputs[0]); t.links.new(b.outputs[0],mx.inputs[1]); t.links.new(b2.outputs[0],mx.inputs[2]); t.links.new(mx.outputs[0],o.inputs[0])
    else: t.links.new(b.outputs[0],o.inputs[0])
def area(loc,target,size,power,color=(1,1,1),size_y=None,spread=None,cam=False):
    l=D.lights.new('a','AREA'); l.energy=power; l.color=color; l.size=size; l.shape='RECTANGLE' if size_y else 'SQUARE'
    if size_y: l.size_y=size_y
    if spread: l.spread=math.radians(spread)
    o=D.objects.new('a',l); bpy.context.scene.collection.objects.link(o); o.location=loc; o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); o.visible_camera=cam; return o
def point(loc,power,color=(1,1,1),r=.5):
    l=D.lights.new('p','POINT'); l.energy=power; l.color=color; l.shadow_soft_size=r; o=D.objects.new('p',l); bpy.context.scene.collection.objects.link(o); o.location=loc; return o
def sun(rot,power,color=(1,1,1),angle=.6):
    l=D.lights.new('s','SUN'); l.energy=power; l.color=color; l.angle=math.radians(angle); o=D.objects.new('s',l); bpy.context.scene.collection.objects.link(o); o.rotation_euler=[math.radians(a) for a in rot]; return o
def camera(loc,target,lens=50,f=None,focus=None,roll=0,shift=(0,0),clip=100000):
    c=D.cameras.new('c'); c.lens=lens; c.clip_start=.1; c.clip_end=clip; c.shift_x,c.shift_y=shift; o=D.objects.new('c',c); bpy.context.scene.collection.objects.link(o); o.location=loc; o.rotation_euler=((Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_matrix().to_4x4()@Matrix.Rotation(math.radians(roll),4,'Z')).to_euler()
    if f: c.dof.use_dof=True; c.dof.aperture_fstop=f*.01; c.dof.focus_distance=(Vector(focus or target)-Vector(loc)).length
    bpy.context.scene.camera=o; return o
PIC={}
def product(name,loc=(0,0,0),rot=(0,0,0),k=1,screen=1.0):
    ob=gltf(S+f'glb/{name}.glb'); root=D.objects.new('P',None); bpy.context.scene.collection.objects.link(root)
    for o in ob:
        if o.parent is None: o.parent=root
    root.location=loc; root.rotation_euler=[math.radians(a) for a in rot]; root.scale=(k,k,k); bpy.context.view_layer.update()
    for o in ob:
        if o.type!='MESH': continue
        for m in o.data.materials:
            if not m: continue
            b=next((x for x in m.node_tree.nodes if x.type=='BSDF_PRINCIPLED'),None); q=m.name.split('.')[0]
            if not b: continue
            if q=='screen':
                b.inputs['Emission Strength'].default_value=screen
                if name in PIC:
                    for t in m.node_tree.nodes:
                        if t.type=='TEX_IMAGE': t.image=D.images.load(S+'art2/'+PIC[name]+'.png')
            if q=='glass':
                b.inputs['Alpha'].default_value=1; b.inputs['Transmission Weight'].default_value=1; b.inputs['Roughness'].default_value=.02; b.inputs['IOR'].default_value=1.12; b.inputs['Base Color'].default_value=(.96,.97,.98,1)
                for l in list(b.inputs['Alpha'].links): m.node_tree.links.remove(l)
    root['obs']=len(ob); return root,ob
def bounds(ob):
    vs=[o.matrix_world@Vector(c) for o in ob if o.type=='MESH' for c in o.bound_box]; return Vector([min(v[i] for v in vs) for i in range(3)]),Vector([max(v[i] for v in vs) for i in range(3)])
def pbr(name,scale=1,dark=1,sat=1,rough=1,bump=1,tint=None,rot=0):
    m=D.materials.new(name); m.use_nodes=True; t=m.node_tree; b=next(x for x in t.nodes if x.type=='BSDF_PRINCIPLED'); c=t.nodes.new('ShaderNodeTexCoord'); mp=t.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(scale,)*3; mp.inputs['Rotation'].default_value[2]=math.radians(rot); t.links.new(c.outputs['UV'],mp.inputs[0])
    def im(k,nc):
        n=t.nodes.new('ShaderNodeTexImage'); n.image=D.images.load(PH+f'tex/{name}_{k}.jpg',check_existing=True); n.image.colorspace_settings.name='Non-Color' if nc else 'sRGB'; t.links.new(mp.outputs[0],n.inputs[0]); return n
    d=im('diff',0); h=t.nodes.new('ShaderNodeHueSaturation'); h.inputs['Saturation'].default_value=sat; h.inputs['Value'].default_value=dark; t.links.new(d.outputs[0],h.inputs['Color']); out=h.outputs[0]
    if tint: x=t.nodes.new('ShaderNodeMix'); x.data_type='RGBA'; x.blend_type='MULTIPLY'; x.inputs[0].default_value=1; t.links.new(out,x.inputs[6]); x.inputs[7].default_value=(*tint,1); out=x.outputs[2]
    t.links.new(out,b.inputs['Base Color']); r=im('rough',1); q=t.nodes.new('ShaderNodeMath'); q.operation='MULTIPLY'; q.inputs[1].default_value=rough; t.links.new(r.outputs[0],q.inputs[0]); t.links.new(q.outputs[0],b.inputs['Roughness'])
    n=im('nor_gl',1); nm=t.nodes.new('ShaderNodeNormalMap'); nm.inputs['Strength'].default_value=bump; t.links.new(n.outputs[0],nm.inputs['Color']); t.links.new(nm.outputs[0],b.inputs['Normal']); return m
def grid(size,n,fn,mat,uv=1.0,loc=(0,0,0)):
    """a ground sheet; fn(x,y) gives the height, uv = picture repeats per unit"""
    vs=[]; fs=[]; sx,sy=size if isinstance(size,tuple) else (size,size); nx=n; ny=max(2,int(n*sy/sx))
    for j in range(ny+1):
        for i in range(nx+1): x=(i/nx-.5)*sx; y=(j/ny-.5)*sy; vs.append((x,y,fn(x+loc[0],y+loc[1])))
    for j in range(ny):
        for i in range(nx): a=j*(nx+1)+i; fs.append((a,a+1,a+nx+2,a+nx+1))
    me=D.meshes.new('g'); me.from_pydata(vs,[],fs); u=me.uv_layers.new(name='UVMap')
    for l in me.loops: v=me.vertices[l.vertex_index].co; u.data[l.index].uv=((v.x+loc[0])*uv,(v.y+loc[1])*uv)
    for p in me.polygons: p.use_smooth=True
    me.materials.append(mat); o=D.objects.new('g',me); bpy.context.scene.collection.objects.link(o); o.location=loc; return o
def fbm(x,y,s=1,o=5,seed=0): return noise.fractal(Vector((x*s,y*s,seed*7.31)),1.0,2.0,o)
def emit(name,color,k):
    m=D.materials.new(name); m.use_nodes=True; b=next(x for x in m.node_tree.nodes if x.type=='BSDF_PRINCIPLED'); b.inputs['Base Color'].default_value=(0,0,0,1); b.inputs['Emission Color'].default_value=(*color,1); b.inputs['Emission Strength'].default_value=k; return m
def fog(size,loc,density,color=(1,1,1),aniso=.3):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc); o=bpy.context.object; o.scale=size; m=D.materials.new('fog'); m.use_nodes=True; t=m.node_tree; t.nodes.clear(); out=t.nodes.new('ShaderNodeOutputMaterial'); v=t.nodes.new('ShaderNodeVolumePrincipled'); v.inputs['Density'].default_value=density; v.inputs['Color'].default_value=(*color,1); v.inputs['Anisotropy'].default_value=aniso; t.links.new(v.outputs[0],out.inputs['Volume']); o.data.materials.append(m); return o
def fogcolor(color,near,far,power=1.0):
    """cheap haze: mixes everything towards one colour with distance, done after rendering from the depth pass"""
    bpy.context.scene['haze']=[*color,near,far,power]
def render(out,depth=True):
    s=bpy.context.scene; s.view_layers[0].use_pass_z=True; s.render.image_settings.file_format='OPEN_EXR_MULTILAYER' if False else 'PNG'
    s.render.filepath=out+'.png'; s.render.use_compositing=False; s.render.film_transparent=False
    bpy.ops.render.render(write_still=True)
def aim(ob,face):
    pass

def top(x,y,z=500):
    d=bpy.context.evaluated_depsgraph_get(); h=bpy.context.scene.ray_cast(d,(x,y,z),(0,0,-1)); return h[1].z if h[0] else 0
def rest(x,y,w,d,q=.7,n=7):
    """height at which something with a w × d foot would sit on what is already there"""
    L=sorted(top(x+(i/(n-1)-.5)*w,y+(j/(n-1)-.5)*d) for i in range(n) for j in range(n)); return L[int(q*(len(L)-1))]
def lava(name='lava',scale=.09,hot=(1,.16,.015),k=14,width=.055,crust=.012):
    """cooled black crust with glowing cracks"""
    m=D.materials.new(name); m.use_nodes=True; t=m.node_tree; N=t.nodes.new; b=next(x for x in t.nodes if x.type=='BSDF_PRINCIPLED'); c=N('ShaderNodeTexCoord'); w=N('ShaderNodeTexNoise'); w.inputs['Scale'].default_value=scale*2.2; w.inputs['Detail'].default_value=6; t.links.new(c.outputs['Object'],w.inputs['Vector'])
    a=N('ShaderNodeVectorMath'); a.operation='MULTIPLY_ADD'; a.inputs[1].default_value=(6/scale*.1,)*3; t.links.new(w.outputs['Color'],a.inputs[0]); t.links.new(c.outputs['Object'],a.inputs[2])
    v=N('ShaderNodeTexVoronoi'); v.feature='DISTANCE_TO_EDGE'; v.inputs['Scale'].default_value=scale; t.links.new(a.outputs[0],v.inputs['Vector'])
    r=N('ShaderNodeValToRGB'); e=r.color_ramp.elements; e[0].position=0; e[0].color=(1,.55,.12,1); e[1].position=width*2.4; e[1].color=(0,0,0,1); x=e.new(width*.45); x.color=(*hot,1); x=e.new(width); x.color=(.25,.012,.0,1); t.links.new(v.outputs['Distance'],r.inputs[0]); t.links.new(r.outputs[0],b.inputs['Emission Color'])
    n2=N('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value=scale*.45; t.links.new(c.outputs['Object'],n2.inputs['Vector']); mr=N('ShaderNodeMapRange'); mr.inputs[1].default_value=.38; mr.inputs[2].default_value=.62; mr.inputs[4].default_value=k; t.links.new(n2.outputs[0],mr.inputs[0]); t.links.new(mr.outputs[0],b.inputs['Emission Strength'])
    n3=N('ShaderNodeTexNoise'); n3.inputs['Scale'].default_value=scale*14; n3.inputs['Detail'].default_value=8; t.links.new(c.outputs['Object'],n3.inputs['Vector']); bp=N('ShaderNodeBump'); bp.inputs['Distance'].default_value=.6/scale*.1; t.links.new(n3.outputs[0],bp.inputs['Height']); t.links.new(bp.outputs[0],b.inputs['Normal']); b.inputs['Base Color'].default_value=(crust,crust,crust*1.05,1); b.inputs['Roughness'].default_value=.55; return m
def embers(n,box,r,k=30,seed=3,color=(1,.22,.03)):
    random.seed(seed); m=emit('ember',color,k); bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1,radius=1,location=(0,0,-9999)); b=bpy.context.object; b.data.materials.append(m)
    for i in range(n):
        o=b.copy(); bpy.context.scene.collection.objects.link(o); q=r*(.35+random.random()**3*1.6); o.location=[random.uniform(*box[j]) for j in range(3)]; o.scale=(q,q,q*random.uniform(1,2.4)); o.rotation_euler=[random.random()*3 for _ in range(3)]

def streams(name='streams',k=9,n=5,thin=.016,reach=420,crust=.012):
    """black mountainside with a few rivers of lava running down from the top"""
    m=D.materials.new(name); m.use_nodes=True; t=m.node_tree; N=t.nodes.new; L=t.links.new; b=next(x for x in t.nodes if x.type=='BSDF_PRINCIPLED'); c=N('ShaderNodeTexCoord'); q=N('ShaderNodeSeparateXYZ'); L(c.outputs['Object'],q.inputs[0])
    def math2(op,a,bb=None):
        x=N('ShaderNodeMath'); x.operation=op
        for i,v in enumerate((a,bb)):
            if v is None: continue
            if isinstance(v,(int,float)): x.inputs[i].default_value=v
            else: L(v,x.inputs[i])
        return x.outputs[0]
    an=math2('ARCTAN2',q.outputs[0],q.outputs[1]); xy=N('ShaderNodeCombineXYZ'); L(q.outputs[0],xy.inputs[0]); L(q.outputs[1],xy.inputs[1]); ln=N('ShaderNodeVectorMath'); ln.operation='LENGTH'; L(xy.outputs[0],ln.inputs[0]); d=ln.outputs['Value']
    v=N('ShaderNodeCombineXYZ'); L(math2('MULTIPLY',an,n),v.inputs[0]); L(math2('MULTIPLY',d,.012),v.inputs[1]); f=N('ShaderNodeTexNoise'); f.inputs['Scale'].default_value=1.0; f.inputs['Detail'].default_value=4; f.inputs['Roughness'].default_value=.6; L(v.outputs[0],f.inputs['Vector'])
    w=math2('ABSOLUTE',math2('SUBTRACT',f.outputs[0],.5)); g=N('ShaderNodeMapRange'); g.inputs[1].default_value=thin; g.inputs[2].default_value=0; L(w,g.inputs[0]); fade=N('ShaderNodeMapRange'); fade.inputs[1].default_value=reach; fade.inputs[2].default_value=reach*.15; L(d,fade.inputs[0])
    e=math2('MULTIPLY',math2('POWER',g.outputs[0],1.6),fade.outputs[0]); b.inputs['Emission Color'].default_value=(1,.17,.018,1); L(math2('MULTIPLY',e,k),b.inputs['Emission Strength'])
    n3=N('ShaderNodeTexNoise'); n3.inputs['Scale'].default_value=.06; n3.inputs['Detail'].default_value=10; L(c.outputs['Object'],n3.inputs['Vector']); bp=N('ShaderNodeBump'); bp.inputs['Distance'].default_value=9; L(n3.outputs[0],bp.inputs['Height']); L(bp.outputs[0],b.inputs['Normal']); b.inputs['Base Color'].default_value=(crust*1.6,crust*1.3,crust*1.3,1); b.inputs['Roughness'].default_value=.8; return m

def water(z=0,size=4000,color=(.006,.012,.016),rough=.02,wave=.06,scale=.25,loc=(0,0),stretch=(1,2.4,1),calm=None):
    m=D.materials.new('water'); m.use_nodes=True; t=m.node_tree; N=t.nodes.new; b=next(x for x in t.nodes if x.type=='BSDF_PRINCIPLED'); b.inputs['Base Color'].default_value=(*color,1); b.inputs['Roughness'].default_value=rough; b.inputs['IOR'].default_value=1.33; b.inputs['Specular IOR Level'].default_value=.9
    c=N('ShaderNodeTexCoord'); mp=N('ShaderNodeMapping'); mp.inputs['Scale'].default_value=stretch; t.links.new(c.outputs['Object'],mp.inputs[0]); n=N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=scale; n.inputs['Detail'].default_value=5; n.inputs['Distortion'].default_value=.6; t.links.new(mp.outputs[0],n.inputs['Vector']); bp=N('ShaderNodeBump'); bp.inputs['Distance'].default_value=wave; bp.inputs['Strength'].default_value=1; t.links.new(n.outputs[0],bp.inputs['Height']); t.links.new(bp.outputs[0],b.inputs['Normal'])
    bpy.ops.mesh.primitive_plane_add(size=size,location=(*loc,z)); o=bpy.context.object; o.data.materials.append(m); return o
def peaks(size,loc,h,seed=1,n=220,scale=.0016,snow=.62,rock=(.055,.05,.05),white=(.8,.84,.9),flat=0,base=0):
    """a mountain range; snow lies where it is not too steep"""
    def f(x,y):
        v=noise.ridged_multi_fractal(Vector((x*scale,y*scale,seed*3.7)),1.0,2.1,7,1.0,2.0); e=min(1,max(0,1.15-abs(y-loc[1])/(size[1]*.5)*1.15)); return base+h*max(0,v*.52-.12-flat)*e
    m=D.materials.new('peak'); m.use_nodes=True; t=m.node_tree; N=t.nodes.new; b=next(x for x in t.nodes if x.type=='BSDF_PRINCIPLED'); g=N('ShaderNodeNewGeometry'); q=N('ShaderNodeSeparateXYZ'); t.links.new(g.outputs['Normal'],q.inputs[0]); c=N('ShaderNodeTexCoord'); no=N('ShaderNodeTexNoise'); no.inputs['Scale'].default_value=scale*22; no.inputs['Detail'].default_value=10; t.links.new(c.outputs['Object'],no.inputs['Vector'])
    a=N('ShaderNodeMath'); a.operation='MULTIPLY_ADD'; a.inputs[1].default_value=.55; t.links.new(no.outputs[0],a.inputs[0]); t.links.new(q.outputs[2],a.inputs[2]); r=N('ShaderNodeMapRange'); r.inputs[1].default_value=snow+.22; r.inputs[2].default_value=snow+.34; t.links.new(a.outputs[0],r.inputs[0]); x=N('ShaderNodeMix'); x.data_type='RGBA'; t.links.new(r.outputs[0],x.inputs[0]); x.inputs[6].default_value=(*rock,1); x.inputs[7].default_value=(*white,1); t.links.new(x.outputs[2],b.inputs['Base Color']); b.inputs['Roughness'].default_value=.8
    bp=N('ShaderNodeBump'); bp.inputs['Distance'].default_value=h*.03; t.links.new(no.outputs[0],bp.inputs['Height']); t.links.new(bp.outputs[0],b.inputs['Normal']); return grid(size,n,f,m,loc=(*loc,0))
def plain(color,rough=.6,metal=0,name='plain'):
    m=D.materials.new(name); m.use_nodes=True; b=next(x for x in m.node_tree.nodes if x.type=='BSDF_PRINCIPLED'); b.inputs['Base Color'].default_value=(*color,1); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal; return m
def backdrop(color,color2,k=1,y=400,z=0,w=1600,h=900,glow=(.5,.5),r=.55):
    """a glowing wall far behind: one colour in the middle, another at the edges"""
    m=D.materials.new('back'); m.use_nodes=True; t=m.node_tree; N=t.nodes.new; t.nodes.clear(); o=N('ShaderNodeOutputMaterial'); e=N('ShaderNodeEmission'); c=N('ShaderNodeTexCoord'); v=N('ShaderNodeVectorMath'); v.operation='DISTANCE'; v.inputs[1].default_value=(glow[0],glow[1],0); t.links.new(c.outputs['UV'],v.inputs[0]); rp=N('ShaderNodeValToRGB'); rp.color_ramp.interpolation='EASE'; rp.color_ramp.elements[0].color=(*color,1); rp.color_ramp.elements[1].color=(*color2,1); rp.color_ramp.elements[1].position=r; t.links.new(v.outputs['Value'],rp.inputs[0]); t.links.new(rp.outputs[0],e.inputs[0]); e.inputs[1].default_value=k; t.links.new(e.outputs[0],o.inputs[0])
    bpy.ops.mesh.primitive_plane_add(size=1,location=(0,y,z)); q=bpy.context.object; q.scale=(w,h,1); q.rotation_euler=(math.pi/2,0,0); q.data.materials.append(m); return q
def stars(n,seed=2,R=9000,r=5,k=6):
    random.seed(seed); vs=[]; fs=[]
    for i in range(n):
        a=random.uniform(-1.3,1.3); e=random.uniform(-.05,1.1); d=Vector((math.sin(a)*math.cos(e),math.cos(a)*math.cos(e),math.sin(e)))*R; q=r*(.25+random.random()**6*1.3); u=d.cross(Vector((0,0,1))).normalized()*q; w=u.cross(d).normalized()*q; b=len(vs); vs+= [d+u,d+w,d-u,d-w]; fs.append((b,b+1,b+2,b+3))
    me=D.meshes.new('st'); me.from_pydata(vs,[],fs); me.materials.append(emit('star',(1,.96,.9),k)); o=D.objects.new('st',me); bpy.context.scene.collection.objects.link(o); return o

def depth(out,focus):
    """how near each point is, for the moving-camera effect on the page: product = middle grey, nearer = lighter, far = black"""
    s=bpy.context.scene; m=D.materials.new('depth'); m.use_nodes=True; t=m.node_tree; t.nodes.clear(); o=t.nodes.new('ShaderNodeOutputMaterial'); e=t.nodes.new('ShaderNodeEmission'); c=t.nodes.new('ShaderNodeCameraData'); q=t.nodes.new('ShaderNodeMath'); q.operation='DIVIDE'; q.inputs[0].default_value=focus*.5; t.links.new(c.outputs['View Z Depth'],q.inputs[1]); t.links.new(q.outputs[0],e.inputs[0]); t.links.new(e.outputs[0],o.inputs[0])
    s.view_layers[0].material_override=m; s.world=D.worlds.new('b'); s.world.use_nodes=True; next(x for x in s.world.node_tree.nodes if x.type=='BACKGROUND').inputs[1].default_value=0; s.camera.data.dof.use_dof=False; s.cycles.samples=8; s.cycles.use_denoising=False; s.cycles.max_bounces=0; s.view_settings.view_transform='Raw'; s.view_settings.look='None'; s.view_settings.exposure=0; s.render.resolution_percentage=50
    for l in [x for x in D.objects if x.type=='LIGHT' or x.name.startswith('Icosphere')]: l.hide_render=True
    s.render.filepath=out+'-z.png'; bpy.ops.render.render(write_still=True)
