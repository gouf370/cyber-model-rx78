"""Read-only print checks. Populates a report, without embedding any reference images.
   python3 scripts/measure-ink.py /path/to/local/references > artifacts/probes.json
   Needs Pillow. Coordinates in original (unrotated) files, right and bottom excluded.
"""
from PIL import Image
import json
from pathlib import Path
import sys
import math

def areas(pixels, eight=False, minimum=2, collect=None):
    pixels=set(pixels)
    steps=[(-1,0),(1,0),(0,-1),(0,1)]+([(-1,-1),(-1,1),(1,-1),(1,1)] if eight else [])
    result=[]
    while pixels:
        q=[pixels.pop()]
        for x,y in q:
            for i,j in steps:
                loc=x+i,y+j
                if loc in pixels:
                    pixels.remove(loc)
                    q.append(loc)
        if len(q)>=minimum:
            if collect is not None:collect.append(q)
            x,y=zip(*q)
            result.append([min(x),min(y),max(x)+1,max(y)+1,len(q)])
    return sorted(result)

def project(points,angle,slant):
    """Orthogonal readings of unresampled source pixels. Positive angle goes
    clockwise from the horizontal. 'body' subtracts the italic offset only."""
    c,s=math.cos(math.radians(angle)),math.sin(math.radians(angle))
    u,v=zip(*[(x*c+y*s,-x*s+y*c) for x,y in points])
    x=[a+b*slant for a,b in zip(u,v)]
    return [min(u),max(u)+1,min(v),max(v)+1,min(x),max(x)+1]

def sample(file,box,kind,threshold,minimum,axis=None):
    im=Image.open(file).convert('RGBA')
    l,t,r,b=box
    assert 0<=l<r<=im.width and 0<=t<b<=im.height
    mask=set()
    for y in range(t,b):
        for x in range(l,r):
            R,G,B,A=im.getpixel((x,y))
            yes={'dark':max(R,G)<=threshold,'pale':min(R,G,B)>=threshold,
                 'yellow':min(R,G)-B>=threshold, 'red':R-max(G,B)>=threshold,
                 'alpha':A>=threshold}[kind]
            if A>0 and yes:mask.add((x,y))
    if not mask:return None
    cols,rows=zip(*mask)
    bounds=[min(cols),min(rows),max(cols)+1,max(rows)+1]
    regions=[]
    comp=areas(mask,False,minimum,regions)
    holes=areas(((x,y) for y in range(t,b) for x in range(l,r) if (x,y) not in mask),True,minimum)
    holes=[a for a in holes if a[0]>l and a[1]>t and a[2]<r and a[3]<b]
    result=dict(threshold=threshold,bounds=bounds,size=[bounds[2]-bounds[0],bounds[3]-bounds[1]],
       edge=any(x==y for x,y in zip(bounds,box)),hits=len(mask),components=len(comp),holes=len(holes),
       shapes=comp,hollows=holes)
    if axis:
        projected=[project(p,*axis) for p in regions]
        def pair(x):return [round(a,3) for a in x]
        def normalize(p):
            return pair([p[i]-offset for i,offset in enumerate((base[0],base[0],base[2],base[2],base[4],base[4]))])
        base=project([p for r in regions for p in r],*axis)
        result['projection']=dict(clockwise=axis[0],slant=axis[1],
            extent=pair([base[1]-base[0],base[3]-base[2],base[5]-base[4]]),
            regions=[normalize(r) for r in sorted(projected)])
    return result

photos=[
 ('え rear','pto11',[1718,173,1771,193],'dark',[144,151],3,(4.65,0)),
 ('お forearm','pto16',[1843,214,1879,272],'red',[57,63],3,(-67.63,0)),
 ('か shoulder','pto16',[1236,59,1300,80],'pale',[181,189],3,(5.73,0)),
 ('あ elbow','pto11',[322,458,392,505],'dark',[126,154],3,(10.35,0)),
 ('き leg','pto9',[624,1167,707,1216],'dark',[113,126],3,(-5.2,0)),
 ('L side','pto13',[1663,209,1813,351],'pale',[119,144],3,(-1.36,0)),
 ('L text','pto13',[1723,316,1806,345],'pale',[131,144],3,(-1.36,0)),
 # On K the white backing flares near the lower left. Isolate the title.
 ('K title','zv22',[166,597,201,605],'pale',[220,222],3),
 ('L original','zv22',[286,557,380,622],'pale',[219,220],6),
 ('え original','zv20',[281,95,337,112],'dark',[179,192],2),
 ('お original','zv20',[281,259,337,279],'red',[37,59],2),
 ('A','am9',[230,578,868,738],'pale',[145,169],36),
 ('B','sg3',[217,109,289,128],'dark',[143,153],3),
 ('B second','pc24',[621,116,694,136],'dark',[156,172],3),
 ('B shoulder','am16',[765,371,932,413],'dark',[79,87],8,(-2.85,.174)),
 ('I line 1','d_08',[116,201,198,215],'dark',[108,130],2),
 ('I line 2','d_08',[111,214,198,227],'dark',[108,130],2),
 ('I footer','d_08',[121,229,188,240],'dark',[108,130],2),
 ('I whole','sg3',[216,206,271,233],'dark',[140,152],2),
 ('H','am16',[817,411,917,451],'dark',[98,111],4),
 ('102','am16',[850,426,917,451],'dark',[98,111],4),
 ('WHITE BASE','am16',[850,413,917,426],'dark',[98,111],4),
 ('H emblem','am16',[815,410,850,450],'dark',[98,111],4),
 ('H rear','dp9',[500,239,571,275],'dark',[110,134],3),
 ('F legend','dp19',[232,172,427,278],'pale',[178,192],14,(25.37,.172)),
 ('F block','dp19',[429,266,509,317],'pale',[178,192],14,(25.37,.172)),
 ('G','sg3',[343,154,440,175],'dark',[137,147],3),
 ('O','am16',[605,523,656,545],'pale',[140,169],2),
 ('A original','gun13',[968,349,1096,378],'pale',[189,191],6),
 ('G original','gun13',[1204,471,1387,509],'dark',[126,131],5),
 ('J original','gun13',[1216,522,1395,617],'pale',[186,188],5),
 ('lens pair','rw35',[236,341,402,373],'yellow',[58,74],20),
 # Two independently photographed backing sheets, and the die-cut foil.
 ('B2','zv22',[429,158,635,212],'dark',[137,151],5,(-.09,.174)),
 ('B3','zv22',[648,158,860,212],'dark',[137,151],5,(-.09,.174)),
 ('G sheet','zv22',[575,288,852,346],'dark',[137,151],5),
 ('G strip','zv22',[612,317,815,347],'dark',[137,151],5),
 ('H sheet','zv22',[351,358,474,419],'dark',[159,166],5),
 ('102 sheet','zv22',[256,384,334,419],'dark',[159,166],3),
 ('WHITE BASE sheet','zv22',[256,366,333,384],'dark',[159,166],3),
 ('I sheet','zv22',[214,439,360,512],'dark',[151,159],5),
 ('I line 1 sheet','zv22',[214,436,359,465],'dark',[151,159],3),
 ('I line 2 sheet','zv22',[214,464,360,489],'dark',[151,159],3),
 ('I footer sheet','zv22',[215,489,361,511],'dark',[151,159],3),
 ('gold','zv21',[246,311,487,364],'yellow',[88,107],12),
 ('あ','zv20',[192,124,242,157],'dark',[188,197],2),
 ('う','zv20',[188,448,237,477],'yellow',[29,38],2),
 ('き','zv20',[380,124,428,158],'dark',[188,197],2),
 ('く','zv20',[380,376,428,412],'dark',[188,197],2),
 ('こ arrow','zv20',[485,162,541,190],'yellow',[29,38],2),
 ('し','zv20',[481,349,538,376],'dark',[188,197],2),
 ('せ','zv20',[597,96,660,117],'dark',[188,197],2),
 ('そ','zv20',[596,195,660,219],'dark',[188,197],2),
 ('ち','zv20',[595,410,657,442],'dark',[188,197],2),
 ('て','zv20',[712,98,754,130],'dark',[188,197],2),
 ('な','zv20',[717,273,750,304],'yellow',[29,38],2),
 ('に','zv20',[712,364,751,395],'red',[31,46],2),
 ('ぬ','zv20',[714,441,752,469],'yellow',[29,38],2),
 ('ね','zv20',[811,99,851,153],'dark',[188,197],2),
 # Same-kit photographs. Compare the high-contrast envelopes, not photographic
 # grain, replacement optical film or paint on adjacent plastic.
 ('O face','pto10',[690,756,771,788],'pale',[179,193],3,(6.217,.195)),
 ('O face front','pto14',[1545,1288,1636,1322],'pale',[184,200],3,(-3.258,.2)),
 ('I footer macro','pto14',[190,1256,500,1310],'dark',[150,161],5,(-4.84,0)),
 ('の mounted','pto17',[589,682,668,728],'pale',[100,121],4),
 ('の printed rows','pto17',[603,692,654,718],'pale',[107,124],3),
 ('の original','zv20',[810,163,854,194],'pale',[221,224],2),
 ('ぬ mounted','pto17',[602,1077,644,1108],'yellow',[48,57],3),
 ('ぬ stroke 1','zv20',[719,449,742,455],'yellow',[28,44],2),
 ('ぬ stroke 2','zv20',[719,455,742,461],'yellow',[28,44],2),
 ('ぬ stroke 3','zv20',[719,461,742,467],'yellow',[28,44],2),
 ('な mounted','pto17',[657,1073,697,1109],'yellow',[24,32],3),
 ('E macro','pto33',[760,666,900,710],'pale',[174,201],4,(-2.2,.18)),
 ('F macro','pto32',[1182,220,1405,313],'pale',[178,204],8,(-15.61,.17)),
 *[(name,'pto13',box,'pale',[92,109],8,(-2.33,0)) for name,box in [
    ('PULL HANDLE',[403,451,589,485]),('TO JETTISON',[410,487,585,517]),
    ('CANOPIES',[421,518,567,552]),('window',[445,557,556,610])]],
 ('RESCUE arrow','pto13',[596,446,819,587],'yellow',[48,61],7,(-26.57,0)),
 # Centre figure in the three-head picture. These dark apertures through
 # the plastic are geometry controls, not extra ink or markings.
 *[(side+str(i+1),'sg23',[x-14,t,x+14,b],'dark',[111,122],10) for side,x,bands in [
    ('D20-',537,[(241,262),(262,284),(284,304),(305,331),(331,357)]),
    ('D19-',746,[(237,259),(259,280),(281,302),(302,327),(327,354)])]
    for i,(t,b) in enumerate(bands)],
]
def measure(folder,probes):
    for name,source,box,kind,levels,minimum,*axis in probes:
        f=folder/(source if '.' in source else source+'.jpg')
        if not f.exists():continue
        yield dict(name=name,source=source,box=box,mask=kind,minimum=minimum,
           samples=[sample(f,box,kind,k,minimum,*axis) for k in levels])
if __name__=='__main__':
    print(json.dumps(list(measure(Path(sys.argv[1]),photos)),ensure_ascii=False,indent=1))
