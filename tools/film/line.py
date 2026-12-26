from kit import *
def lineup0():
    r,P=tv('dawn')
    product('98',(-112,8,0),(0,0,24),1.75); product('104',(0,0,0),(0,0,0),1)if 0 else None
    product('133',(83,-22,0),(-12,0,-16),2.1); product('92',(58,-34,2),(-6,0,14),6.0); product('85',(8,-44,0),(0,0,20),1.05)
    product('132',(-66,-36,0),(0,0,18),1.9); product('132-1',(-50,-42,0),(0,0,-12),1.9); product('132-3',(-58,-26,0),(0,0,30),1.9); product('83',(116,6,0),(0,0,-16),1.75)
    product('84',(-86,-20,0),(0,0,12),1.35)
    return r,P
def lights():
    area((-190,-150,210),(0,0,40),120,2.0e5); area((230,-40,120),(0,0,40),60,1.2e5,size_y=190); area((0,190,190),(0,0,50),140,1.2e5)
def hero():
    r,P=tv('dawn'); product('104',(0,-30,0),(0,0,0),1); return r,P
def swap(ob,path,k=1.0):
    """another picture on a product's screen"""
    for o in ob:
        if o.type!='MESH': continue
        for m in o.data.materials:
            if m and m.name.split('.')[0]=='screen':
                for n in m.node_tree.nodes:
                    if n.type=='TEX_IMAGE': n.image=flipped(path)
                    if n.type=='BSDF_PRINCIPLED': n.inputs['Emission Strength'].default_value=k
def soft(k=1,c=(0,0,8),s=1):
    """one big soft light from the left, a bright strip on the right, light from behind: s = size of the subject in cm / 25"""
    area((-60*s,-46*s,64*s),(c[0],c[1],c[2]),44*s,2.6e4*s*s*k); area((66*s,-6*s,34*s),c,14*s,1.5e4*s*s*k,size_y=60*s); area((0,64*s,60*s),c,50*s,2.0e4*s*s*k)
def flipped(path):
    p=path[:-4]+'-f.png'
    if not os.path.exists(p):
        import subprocess; subprocess.run([S+'venv/bin/python','-I','-c',"import sys;from PIL import Image,ImageOps;ImageOps.flip(Image.open(sys.argv[1])).save(sys.argv[2])",path,p],check=True)
    return D.images.load(p,check_existing=True)
