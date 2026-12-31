"""Original motor pool and cooling plant artwork. blender -b -P tools/freight.py"""
import bpy, bmesh, math, struct, json, gzip, pathlib
from mathutils import Matrix, Vector
from math import sin, cos, pi
bpy.ops.wm.read_factory_settings(use_empty=True)
doc=dict(asset=dict(version="2.0",generator="MW4 Freight / Blender "+bpy.app.version_string),
         scenes=[dict(nodes=[])],scene=0,nodes=[],meshes=[],accessors=[],bufferViews=[],buffers=[])
data=bytearray()
def accessor(values,fmt,kind,code):
    flat=[v for row in values for v in row]
    offset=len(data)
    data.extend(struct.pack('<'+str(len(flat))+fmt,*flat))
    doc['bufferViews'].append(dict(buffer=0,byteOffset=offset,byteLength=len(data)-offset))
    data.extend(b'\0'*(-len(data)%4))
    x=dict(bufferView=len(doc['bufferViews'])-1,componentType=code,count=len(values),type=kind)
    if fmt=='B':x.update(normalized=True)
    if fmt=='f':x.update(min=list(map(min,zip(*values))),max=list(map(max,zip(*values))))
    doc['accessors'].append(x)
    return len(doc['accessors'])-1
def export(name):
    # Weld vertices sharing the same hard edge and paint. Z up to Y up.
    pos,nor,tint,tri=[],[],[],[]
    lookup={}
    for mesh,c in pieces:
        mesh.calc_loop_triangles()
        for face in mesh.loop_triangles:
            for i in face.vertices:
                v=mesh.vertices[i].co
                n=face.normal
                p=(round(v.x,5),round(v.z,5),round(-v.y,5))
                q=(round(n.x,5),round(n.z,5),round(-n.y,5))
                k=(p,q,c)
                if k not in lookup:
                    lookup[k]=len(pos)
                    pos.append(p);nor.append(q)
                    tint.append(tuple(max(1,round(255*((int(c[j:j+2],16)/255+.055)/1.055)**2.4)) for j in (0,2,4)))
                tri.append([lookup[k]])
    assert len(pos)<65535
    attrs=dict(POSITION=accessor(pos,'f','VEC3',5126),NORMAL=accessor(nor,'f','VEC3',5126),COLOR_0=accessor(tint,'B','VEC3',5121))
    primitive=dict(attributes=attrs,indices=accessor(tri,'H','SCALAR',5123))
    doc['meshes'].append(dict(name=name,primitives=[primitive]))
    doc['nodes'].append(dict(name=name,mesh=len(doc['meshes'])-1))
    if high:doc['scenes'][0]['nodes'].append(len(doc['nodes'])-1)
    print(name,len(pos),len(tri)//3)
    pieces.clear()
def part(c,x,y,z,w,d,h,bevel=0,rot=0,sides=0):
    bm=bmesh.new()
    if sides:bmesh.ops.create_cone(bm,cap_ends=True,segments=sides,radius1=w/2,radius2=w/2,depth=h)
    else:
        bmesh.ops.create_cube(bm,size=1)
        bmesh.ops.scale(bm,vec=Vector((w,d,h)),verts=bm.verts[:])
    if high and bevel:
        bmesh.ops.bevel(bm,geom=bm.edges[:],offset=min(bevel,.46*min(w,d,h)),segments=1,affect='EDGES',clamp_overlap=True)
    orient=rot if isinstance(rot,Matrix) else Matrix.Rotation(rot,4,'X')
    bm.transform(Matrix.Translation((x,y,z))@orient)
    me=bpy.data.meshes.new('Freight')
    bm.to_mesh(me);bm.free();me.update()
    ob=bpy.data.objects.new('Panel',me)
    bpy.context.collection.objects.link(ob)
    pieces.append((me,c))
def rod(c,p,q,r,sides=6):
    a,b=Vector(p),Vector(q)
    axis=b-a
    part(c,*((a+b)*.5),r*2,r*2,axis.length,0,axis.to_track_quat('Z','Y').to_matrix().to_4x4(),sides)
rubber='252721';olive='72765c';edge='474c3e';light='959783';glass='2b4247';metal='818675';yellow='e7cc85'
pieces=[]
for high in (True,False):
    part(edge,0,0,.8,1.93,6.17,.36,.055)
    part(olive,0,-1.94,1.63,2.38,1.95,1.63,.16)
    part(olive,0,-1.92,2.52,2.34,1.94,.23,.08)
    part(edge,0,-1.94,2.67,2.42,2.04,.092,.04)
    part(rubber,0,-2.91,1.27,1.39,.16,.79,.06)
    part(edge,0,-3.12,.8,2.52,.28,.26,.052)
    part(light,0,-3.27,.81,.51,.02,.14)
    for k in range(8 if high else 4):
        part(olive,0,-3,1.01+k*(.082 if high else .165),1.37,.05,.045)
    for s in (-1,1):
        part(glass,s*.555,-2.924,2.06,1.025,.095,.762,.046,-.057)
        part(glass,s*1.185,-2.14,2.064,.05,1.27,.76,.024)
        part(olive,s*.962,-2.96,1.27,.5,.3,.58,.067)
        rod(rubber,(s*.97,-3.1,1.26),(s*.97,-3.15,1.26),.176,12)
        rod(yellow,(s*.97,-3.155,1.26),(s*.97,-3.16,1.26),.136,12)
        part('a86628',s*1.076,-3.112,1.54,.17,.038,.07)
        rod(edge,(s*1.16,-2.74,2.3),(s*1.48,-2.67,2.45),.028)
        part(edge,s*1.47,-2.64,2.2,.22,.13,.49,.045)
        if high:
            rod(rubber,(s*.88,-3,1.68),(s*.34,-3,1.91),.018)
            rod(rubber,(s*.15,-3,1.92),(s*.62,-3,1.89),.018)
            for j in range(3):part(edge,s*.97,-3.174,1.16+j*.10,.33,.026,.023)
            for j in range(3):part(olive,s*1.215,-1.36,.54+.17*j,.18,.76,.068,.012)
            for j in range(4):part(edge,s*1.22,.17+j*.797,1.59,.055,.076,.82)
        for y in (-2.1,1.16,2.51):
            for x,r,l,c in [(1.015,.56,.425,rubber),(1.235,.328,.05,olive),(1.27,.205,.067,edge),(1.31,.11,.04,metal)][:4 if high else 2]:
                rod(c,(s*(x-l*.5),y,.569),(s*(x+l*.5),y,.569),r,20 if high else 10)
            if high:
                for j in range(8):
                    a=j*pi/4
                    rod(rubber,(s*1.26,y+.262*cos(a),.569+.262*sin(a)),(s*1.28,y+.262*cos(a),.569+.262*sin(a)),.03)
    part(olive,0,1.13,1.56,2.37,4.04,.77,.055)
    part('858169',0,1.13,2.29,2.39,4.03,1.43,.38)
    for j in range(6 if high else 3):
        y=-.81+j*(.76 if high else 1.9)
        pts=[(-1.2,1.9),(-1.19,2.65),(-.82,3.02),(.82,3.02),(1.19,2.65),(1.2,1.9)]
        for a,b in zip(pts,pts[1:]):rod(edge,(a[0],y,a[1]),(b[0],y,b[1]),.026)
    export('transport'+str(int(high)))
    part(edge,0,0,.12,2.54,1.4,.22,.036)
    part(metal,0,0,.82,2.3,1.27,1.24,.057)
    part(light,0,0,1.45,2.43,1.31,.091,.026)
    for s in (-1,1):
        x=.562*s
        rod(rubber,(x,-.63,.83),(x,-.69,.83),.49,24 if high else 10)
        rod(metal,(x,-.68,.83),(x,-.79,.83),.112,12)
        if high:
            for j in range(10):
                a=j*pi/5
                part(edge,x+sin(a)*.31,-.7,.83+cos(a)*.31,.123,.027,.283,.01,Matrix.Rotation(a+.16,4,'Y'))
            for j in range(-6,7):part(light,x,-.756,.83+.077*j,2*math.sqrt(.25-(j*.077)**2),.025,.017)
        for j in range(5):part(edge,s*1.16,0,.55+j*.148,.048,1.03,.066)
    export('cooler'+str(int(high)))
doc['buffers'].append(dict(byteLength=len(data)))
js=json.dumps(doc,separators=(',',':')).encode()
js+=b' '*(-len(js)%4)
glb=struct.pack('<4s4I',b'glTF',2,len(js)+len(data)+28,len(js),0x4e4f534a)+js+struct.pack('<II',len(data),0x004e4942)+data
pathlib.Path('assets/freight.glb.gz').write_bytes(gzip.compress(glb,compresslevel=9,mtime=0))
