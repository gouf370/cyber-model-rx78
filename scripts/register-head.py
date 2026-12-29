"""Fit same-kit head details to seven photographs using finite camera distance.
 No photo pixels are embedded. Origin is at the page-10 head datum, Y up.
 Reflected instances share X distance from the medial plane. Measurements
 are manual landmarks on the photographs, order is machine right, left.
"""
import sys
import json
from pathlib import Path
import numpy as np
from scipy.optimize import least_squares

# yaw facing machine left, elevation, screen roll (cw),
# scale in px/mm, centre x/y, object distance in hundreds of mm.
photos={
 'kg3':[.85,-2.85,-1.4,16.88,355,265,3.8],
 'kg4':[41.7,-2.85,-.38,16.93,358,265,3.8],
 'kg5':[90,-.9,.7,17.03,363,269,3.8],
 'kg6':[180,1,.15,18.11,358,280,3.8],
 'sg23':[-.65,3.64,-1.37,12.83,642,265,5.5],
 'sg25':[-33,4,.31,13.21,589,288,5.5],
 'sg24':[-146,5,0,13,594,261,5.5]
}
# Landmark starts in assembly world mm, priors in mm, strength in photo px.
# Photographs include both the completed face and an isolated head with the
# chin touching a stand. Heights in mm before/after hgt are different.
groups=[
 ('vTip',[13.799,13.87,5.43],[.3,.59,1.5],1.85,
    [115,45,575,33],[140,63,486,29],[None,305,26],[618,31,137,22],[461,96,810,82],[469,119,779,118],[780,94,485,103]),
 ('gun',[4.866,4.89,6.668],[.32,.41,1.36],1.82,
    [267,179,437,180],[None,363,181],[None,265,186],None,[575,203,707,201],[579,233],None),
 ('camF',[0,8.764,8.536],[0,.36,.98],2.69,
    [351,108],[260,109],None,None,[641,147],[647,179],None),
 ('fTop',[0,10.917,9.123],[0,.62,.98],2.5,
    [353,73],[262,81],[250,82],None,[641,123],[650,154],None),
 ('fRise',[0,11.97,2.65],[0,.56,2.25],3.7,
    [353,72],None,[405,69],[357,45],[639,108],None,None),
 ('camR',[0,6.16,-9.63],[0,.76,1.3],2.16,
    None,None,None,[360,163],None,None,[523,188]),
 ('rLip',[0,4.587,-9.832],[0,1,1.3],2.4,
    None,None,[510,216],[360,204],None,None,[526,218]),
 ('keyTop',[0,7.254,11.01],[0,.62,1.2],2.05,
    [351,123],[246,130],[202,138],None,[642,163],[661,197],None),
 ('keyRidge',[0,3.46,13.396],[0,.67,1.52],2.22,
    [353,190],[211,195],[153,206],None,[644,220],[680,252],None),
 ('keyFoot',[0,1.617,12.554],[0,.7,1.48],1.9,
    [354,222],[225,229],[162,239],None,[645,244],[675,279],None),
 ('keySide',[2.15,3.434,11.971],[.25,.73,1.36],2.17,
    [313,190,392,188],[None,272,191],[None,197,203],None,[613,217,673,216],[639,248],None),
 ('visor',[0,.34,12.44],[0,.68,1.41],2.3,
    [352,240],None,[163,256],None,[643,258],None,None),
 ('arch',[5.68,1.349,8.93],[.44,.5,1.42],2.51,
    [248,236,457,236],[None,365,234],[None,255,240],None,[559,246,725,245],[562,277],None),
 ('cheek',[4.214,-1.613,8.764],[.24,.55,1.22],1.92,
    [283,292,422,291],[213,298,322,294],[None,218,301],None,[589,293,698,290],[605,326],None),
 ('step',[4.216,-7.567,8.53],[.2,.63,1.19],2.1,
    [281,401,423,401],[212,402,323,400],[None,231,408],None,[589,371,699,370],[598,410],None),
 ('maskTop',[0,-1.68,11.29],[0,.49,1.19],1.81,
    [353,281],[239,287],[188,297],None,[641,283],[664,318],None),
 ('slot1',[0,-2.743,11.423],[0,.4,1.25],1.73,
    [352,297],[240,303],[189,312],None,[642,297],[665,332],None),
 ('slot2',[0,-3.836,11.386],[0,.4,1.25],1.73,
    [352,317],[240,322],[190,331],None,[642,311],[665,347],None),
 ('maskFoot',[1.265,-7.514,10.194],[.28,.44,1.33],1.85,
    [323,391,378,391],[None,288,391],[None,222,397],None,[620,365,666,365],[626,403],None),
 ('chinTop',[0,-5.61,11.127],[0,.4,1.21],1.56,
    [352,346],[247,350],[204,360],None,[642,332],[661,369],None),
 ('chinNose',[0,-7.593,12.161],[0,.59,1.35],2.06,
    [352,377],[242,381],[188,391],None,[642,358],[665,395],None),
 ('chinFoot',[0,-8.964,9.51],[0,.6,1.59],2.28,
    [352,416],[266,417],[223,422],None,[641,385],[649,420],None),
 ('rod',[2.681,-8.04,6.506],[.28,1.37,2.36],1.98,
    [303,422,399,422],[237,420,308,420],[None,240,431],[425,441,328,441],None,None,None),
 ('vent1',[7.994,1.317,4.31],[.32,.5,1.1],1.72,
    [216,246,488,245],[None,420,244],[None,299,248],None,[538,251,746,249],[526,283],None),
 ('vent2',[8.098,-.226,4.33],[.32,.5,1.1],1.72,
    [215,273,489,272],[None,419,272],[None,296,275],None,[537,272,747,269],[525,305],None),
 ('vent3',[7.995,-1.923,5.37],[.32,.5,1.1],1.72,
    [216,302,488,300],[None,410,299],[None,283,302],None,[538,294,746,291],[531,327],None),
 ('vent4',[7.812,-3.71,5.25],[.32,.5,1.1],1.75,
    [219,332,485,331],[None,401,330],[None,276,335],None,[541,318,745,315],[536,352],None),
 ('vent5',[7.819,-5.641,4.83],[.32,.5,1.1],1.75,
    [219,366,485,365],[None,403,366],[None,279,369],None,[541,344,745,341],[534,379],None),
 ('slit',[8.85,-.773,-4.67],[.94,1.21,1.68],3.56,
    None,None,[None,466,299],[511,294,205,294],None,None,[626,283]),
 ('rearBase',[0,-8.042,-10.23],[0,1.32,1.47],3.81,
    None,None,[501,423],[360,429],None,None,[524,383]),
]

prior=np.array(list(photos.values()),dtype=float)
widths=np.array([[2.2,4.35,1.77,.42,18.8,12,1.63] for _ in photos])
widths[3,0]=.67
widths[0,0]=1
widths[4,0]=.8
widths[2,0]=1.65
widths[0,2]=.98
widths[5,0]=4
seed=np.array([r[1] for r in groups],float)
spread=np.array([r[2] for r in groups],float)
obs=[]
for i,(name,point,sd,px,*cols) in enumerate(groups):
 for j,pair in enumerate(cols):
    if pair is None:continue
    if pair[0] is None:qp=[(1,pair[1:])]
    elif len(pair)==2:qp=[(-1,pair)]
    else:qp=[(-1,pair[:2]),(1,pair[2:])]
    for sign,(x,y) in qp:
        obs.append((i,j,sign,x,y,px))
obs=np.array(obs)
I,J=obs[:,:2].T.astype(int);signs=obs[:,2]
def decode(v):
 cams=v[:prior.size].reshape(prior.shape)
 points=seed.copy()
 points[spread>0]=v[prior.size:]
 return cams,points
def project(cams,point):
 yaw,pit,roll,scale,dx,dy,df=cams.T
 a,b,c=np.deg2rad([yaw,pit,roll])
 x,y,z=point.T
 u=np.cos(a)*x-np.sin(a)*z
 d=np.sin(a)*x+np.cos(a)*z
 w=np.cos(b)*y-np.sin(b)*d
 k=np.sin(b)*y+np.cos(b)*d
 m=scale/(1-k/(df*100))
 return np.array([dx+m*(np.cos(c)*u+np.sin(c)*w),dy+m*(np.sin(c)*u-np.cos(c)*w)]).T
def calc(cams,points):
 world=points[I].copy()
 world[:,0]*=signs
 return project(cams[J],world)-obs[:,3:5]
def err(v):
 cams,points=decode(v)
 dev=calc(cams,points)/obs[:,5:]
 constraints=[]
 constraints += [(points[0,0]-13.759)/.233]
 # The measured vent spacing fixes transverse scale. The width datum
 # comes from the actual runner and the independent foil photographs.
 constraints += [(points[-7:-2,0].mean()-7.945)/.068]
 return np.r_[dev.ravel(),((points-seed)[spread>0]/spread[spread>0])*.79,((cams-prior)/widths).ravel(),constraints]
v=np.r_[prior.ravel(),seed[spread>0]]
res=least_squares(err,v,loss='soft_l1',xtol=2e-8,max_nfev=120)
cams,p=decode(res.x)
error=calc(cams,p)
if not res.success:
 raise RuntimeError(res.message)

# Only landmarks are adjusted by the fit. The mesh does not move in this
# optimization. These residuals describe the registration, not model accuracy.
norms=np.linalg.norm(error,axis=1)
report={
 "description":"同版照片的手标点与相机拟合。残差是标点的重投影误差，不能代表模型的实体精度。",
 "sources":"docs/precision-evidence.json",
 "format":["yaw","pitch","clockwise roll","pixels/mm","cx","cy","distance mm"],
 "cameras":{key:np.round(row*[1,1,1,1,1,1,100],4).tolist() for key,row in zip(photos,cams)},
 "features":{g[0]:xyz.round(4).tolist() for g,xyz in zip(groups,p)},
 "rays":len(obs),
 "medianPx":round(float(np.median(norms)),3),
 "perView":{key:{"rays":int(sum(J==j)),"medianPx":round(float(np.median(norms[J==j])),3)}
            for j,key in enumerate(photos)},
 "observations":[[groups[i][0],list(photos)[j],int(sign),x,y,round(float(d),3)]
                 for i,j,sign,(x,y),d in zip(I,J,signs,obs[:,3:5],norms)]
}
name=Path(sys.argv[1] if len(sys.argv)>1 else 'artifacts/head-cameras.json')
name.parent.mkdir(parents=True,exist_ok=True)
name.write_text(json.dumps(report,ensure_ascii=False,indent=1)+'\n',encoding='utf-8')
print(name,len(groups),'landmarks',len(obs),'readings on',len(cams),'pictures')
print('registration median in pixels',report['medianPx'])
