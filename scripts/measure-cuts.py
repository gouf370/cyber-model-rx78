"""Read cut-line glints and ink centres on the original adhesive sheet.
python3 scripts/measure-cuts.py /path/to/references > docs/cut-samples.json
Needs Pillow, NumPy, SciPy. Source IDs in precision-evidence.json.
Units: rectified photo samples, right & down positive. Camera, registration
and JPEG errors are larger than the rounding digits below.
"""
import numpy as np
from scipy.ndimage import map_coordinates,gaussian_filter1d
from PIL import Image
from scipy.signal import find_peaks
from pathlib import Path
import sys, json

folder=Path(sys.argv[1])
dest=np.array([[0,0],[772,0],[772,608],[0,608]],float)
sources={'zv20':[[138.76,33.2],[910.49,40.56],[903.87,648.36],[133.16,639.19]],
         'gun13':[[108.54,319.39],[711.47,310.78],[730.33,763.94],[108.36,782.02]]}
def sensor(file):
    lhs=[]
    for (x,y),(u,v) in zip(dest,sources[file]):
       lhs.extend([[x,y,1,0,0,0,-x*u,-y*u],[0,0,0,x,y,1,-x*v,-y*v]])
    coeff=np.linalg.solve(lhs,np.array(sources[file]).ravel())
    image=np.asarray(Image.open(folder/(file+'.jpg')),float).mean(axis=2)
    return coeff,image
def values(d,x,y):
    (a,b,c,e,f,g,h,i),im=d
    q=1+h*x+i*y
    return map_coordinates(im,[(e*x+f*y+g)/q,(a*x+b*y+c)/q],order=1)
crops=[(43,113,80,548),(141,212,42,552),(230,308,79,546),(330,419,43,514),(447,533,36,511),(559,636,45,508),(658,734,47,465)]
def profile(d,crop,swap=False,delta=.25):
    a,b,c,e=crop
    x,y=np.meshgrid(np.arange(a,b,delta if not swap else 1),np.arange(c,e,1 if not swap else delta))
    m=values(d,x,y)
    if swap:m=m.T
    high=m-gaussian_filter1d(m,1.56/delta,axis=1)
    light=high.clip(-2,9).mean(axis=0)
    return (y[:,0] if swap else x[0]),light

edges=[(50.75,106.5),(151.5,201.8),(241.3,297.2),(342.2,409.5),(460.2,527.5),(572.5,623),(668.2,724)]
def sideLine(d,col,l,r):
 a=4 if col in (3,4) else 6
 ys,v=profile(d,[l+1,l+1+a,36,570],True)
 _,g=profile(d,[r-1-a,r-1,36,570],True)
 return ys,v+g

# x0, width(mm), y0, repeat / spacing in mm.
cuts=[
   [50.75,5,83,'あ',3,3.5],
   [50.75,5,409,'う',4,3],
   [50.75,5,246,'い',3,3.5],
   [151.5,4.5,49,'え',4,3],
   [151.5,4.5,184,'お',6,3],
   [151.5,4.5,387,'か',5,3],
   [241.25,5,83,'き',5,3.5],
   [241.25,5,336,'く',5,3.5],
   [342.25,6,49,'け',2,3],
   [342.25,6,117,'こ',2,3.4],
   [342.25,6,194,'さ',2,3],
   [342.25,6,306,'し',3,3],
   [342.25,6,407,'す',3,3],
   [460.25,6,49,'せ',3,3],
   [460.25,6,150.5,'そ',3,3],
   [460.25,6,298,'た',2,3],
   [460.25,6,365,'ち',2,3],
   [460.25,6,433,'つ',2,3],
   [572.5,4.5,49,'て',2,4],
   [572.5,4.5,140,'と',2,4],
   [572.5,4.5,230,'な',2,4],
   [572.5,4.5,320,'に',2,3.5],
   [572.5,4.5,399,'ぬ',2,4.4],
   [668.25,5,49,'ね',1,6],
   [668.25,5,117,'の',1,3.8],
   [668.25,5,202,'は',3,3.8],
   [668.25,5,379,'ひ',1,3.6],
   [668.25,5,420,'ふ',1,3.6]]
def tr(d,u,v):
   (a,b,c,e,f,g,h,i),im=d
   m=np.array([[a,b,c],[e,f,g],[h,i,1]])
   t=np.linalg.inv(m)
   X,Y=np.meshgrid(u,v)
   q=t[2,0]*X+t[2,1]*Y+t[2,2]
   return ((t[0,0]*X+t[0,1]*Y+t[0,2])/q,(t[1,0]*X+t[1,1]*Y+t[1,2])/q)
def see(file):
 d=sensor(file)
 im=np.asarray(Image.open(folder/(file+'.jpg')),float)
 h,w=im.shape[:2];x,y=tr(d,np.arange(w),np.arange(h))
 r,g,b=im.transpose(2,0,1);l=(r+g+b)/3
 result={}
 for X,W,Y,id,n,H in cuts:
    width=W*11.20;height=H*11.23; Q=[]
    for k in range(n):
       x0,y0=X+width*.5,Y+height*(k+.5)
       mask=(np.abs(x-x0)<width*.5-3.5)&(np.abs(y-y0)<height*.5-3.5)
       base=np.median(l[mask])
       dark=base-18;white=base+11
       gold=(r-b>32)&(g-b>24)
       red=(r-g>34)&(r-b>32)
       if id in 'かけさすたつとのは':z=l>white
       elif id in 'おに':z=red
       elif id in 'なぬうこ':z=gold|(l>white)
       else:z=l<dark
       good=mask&z
       if not np.any(good):continue
       xx,yy=x[good]-x0,y[good]-y0
       Q.append([max(xx)-min(xx)+1,max(yy)-min(yy)+1,(max(xx)+min(xx))/2,(max(yy)+min(yy))/2])
    if Q:
        result[id]=dict(count=len(Q),widthHeightDxDy=np.round(np.median(Q,axis=0),3).tolist(),
                         scatterXY=np.round(np.std(Q,axis=0)[2:],3).tolist())
 return result

def glints(d,j,crop):
    l,r=edges[j]
    x,brightness=profile(d,crop)
    peaks=find_peaks(brightness,distance=9,prominence=.04)[0]
    xp=sorted(peaks,key=lambda i:-brightness[i])[:7]
    y,light=sideLine(d,j,l,r)
    yp=find_peaks(light,distance=70,prominence=.47)[0]
    return dict(rectifiedSearch=crop,vertical=[[round(float(x[i]),2),round(float(brightness[i]),3)] for i in xp],
                horizontal=[[round(float(y[i]),2),round(float(light[i]),3)] for i in yp if light[i]>.81])

report={}
for file,points in sources.items():
    sampler=sensor(file)
    report[file]=dict(corners=points,glints=[glints(sampler,j,c) for j,c in enumerate(crops)],ink=see(file))
print(json.dumps(dict(target=dest.tolist(),pitchXY=[11.20,11.23],data=report,
      notes="Unfiltered ink detections. Very pale ink, especially white on gun13, can disappear into the backing. Do not interpret partial detections as artwork size."),ensure_ascii=False,indent=1))
