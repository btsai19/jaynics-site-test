import sys,time; sys.path.insert(0,'/tmp/claude-0/s/286834798707/scratchpad/film'); from shots import *
import shots
n,w,h,spp,th=sys.argv[1],*map(int,sys.argv[2:6])
if n=='cut': # the TV straight from the front, no legs, nothing behind it
    s=studio(w,h,spp,floor=False); s.render.threads=th; s.render.film_transparent=True; r,P=tv('dawn'); 
    for o in P['legs'].children: o.hide_render=True
    lights(); cam(0,0,LIFT+H/2,0,0,4000,50); c=shots.CAM.data; c.type='ORTHO'; c.ortho_scale=W*1.0; s.render.image_settings.color_mode='RGBA'
    s.render.filepath=F+'out/cut.png'; s.render.resolution_y=round(w*H/W); bpy.ops.render.render(write_still=True); print('OK'); sys.exit()
s=studio(w,h,spp,floor=False,thr=.03); s.render.threads=th; s.cycles.diffuse_bounces=4; s.view_settings.exposure=.38
world(color=(.92,.96,1),strength=.55)
wall=pbr('white_plaster_02',.006,dark=1.0,sat=0,bump=.25); wall2=plain((.86,.855,.845),.9,name='wall2'); 
nt=wall2.node_tree; b=next(q for q in nt.nodes if q.type=='BSDF_PRINCIPLED'); tc=nt.nodes.new('ShaderNodeTexCoord'); no=nt.nodes.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value=.35; no.inputs['Detail'].default_value=6; nt.links.new(tc.outputs['Object'],no.inputs['Vector']); bp=nt.nodes.new('ShaderNodeBump'); bp.inputs['Distance'].default_value=.12; nt.links.new(no.outputs[0],bp.inputs['Height']); nt.links.new(bp.outputs[0],b.inputs['Normal'])
rbox(1600,10,420,(0,5,210),0,1,wall2); fl=pbr('herringbone_parquet',1/150,dark=1.35,sat=.72,rough=.9,bump=.5,tint=(1,.95,.88)); grid(1600,4,lambda x,y:0,fl,1/1,loc=(0,-800,0)); rbox(1600,1.6,8,(0,-.8,4),.3,2,plain((.90,.90,.89),.5,name='skirt'))
# sideboard: oak body, white doors
oak=pbr('oak_veneer_01',1/90,dark=1.15,sat=.8,bump=.3); wh=mat('door',(.84,.835,.82),.42,0,.4)
def uvbox(w,d,h,loc,m,r=.4):
    o=rbox(w,d,h,loc,r,2,m); u=o.data.uv_layers.new(name='UVMap')
    for p in o.data.polygons:
        a=max(range(3),key=lambda i:abs(p.normal[i]))
        for li in p.loop_indices: v=o.data.vertices[o.data.loops[li].vertex_index].co; u.data[li].uv=(v.x,v.z) if a==1 else (v.x,v.y) if a==2 else (v.y,v.z)
    return o
SY=-24; uvbox(212,44,3,(0,SY,52.5),oak); uvbox(212,44,2.4,(0,SY,17.2),oak); [uvbox(3,44,33,(x,SY,34.7),oak) for x in (-104.5,104.5)]; rbox(206,38,32,(0,SY+3,34.7),.1,1,mat('in',(.05,.045,.04),.8))
for i in range(4): rbox(51,1.8,31.4,(-77.3+i*51.55,SY-21.4,34.7),.35,3,wh)
blk=mat('leg2',(.02,.02,.02),.4)
for x in (-92,92):
    for y in (SY-15,SY+15): cyl(1.3,16,(x,y,8),blk)
r,o=product('103',(0,SY-6,54.1),(0,0,0),1); product('98',(150,-26,0),(0,0,-22),1.0) if 0 else None
rock('ceramic_vase_03',34,(-84,SY,54),(0,0,20)); rock('book_encyclopedia_set_01',26,(80,SY,54),(0,0,0)); product('98',(94,SY-2,54),(0,0,-24),1) if 0 else None
rock('potted_plant_04',112,(-176,-52,0),(0,0,40)); rock('modern_arm_chair_01',84,(186,-96,0),(0,0,-128)); 
g=plain((.62,.60,.57),.95,name='rug'); o=rbox(300,170,1.2,(30,-190,.6),.5,2,g)
# daylight from a window on the left, with the shadow of its bars
sun((58,0,-58),2.3,(1,.94,.86),1.2); bl=mat('mask',(.1,.1,.1),1)
def win(x):
    # wall with openings, out of the picture on the left
    for a in ((900,2,60,0,330),): pass
X=-330
for y0,y1,z0,z1 in ((-900,-420,0,420),(-140,40,0,420),(-420,-140,0,40),(-420,-140,300,420),(-284,-276,40,300),(-420,-140,166,174)): o=rbox(4,y1-y0,z1-z0,(X,(y0+y1)/2,(z0+z1)/2),0,1,wall2); o.visible_camera=False
area((-320,-280,170),(0,-60,120),270,1.25e5,(.93,.97,1),size_y=250); area((120,-620,330),(0,0,110),420,1.5e5,(1,.99,.97)).visible_glossy=False
camx=0; cam(camx,0,124,0,0,640,46); c=shots.CAM; c.location=(0,-640,124); c.rotation_euler=(math.pi/2,0,0); c.data.shift_y=-.035
t=time.time(); s.render.filepath=F+'out/room.png'; bpy.ops.render.render(write_still=True); q=w2c(s,c,Vector((0,-2,135))); q2=w2c(s,c,Vector((100,-2,135))); print('OK room',round(time.time()-t),'centre',round(q.x,4),round(1-q.y,4),'100cm =',round(q2.x-q.x,5),'of the width')
