"""Estimate the envelope of unreadable groups on the supplied markings.
Uses Pillow. No Tesseract, fonts, random strokes or reference images shipped.
python3 scripts/microprint.py /path/to/references > src/geometry/density.js
Coordinates refer to the images in docs/precision-evidence.json.
"""
from math import sin, cos, radians, floor, ceil
from statistics import median
from pathlib import Path
import json
import sys
from PIL import Image

def scan(source, channel, origin, degrees):
    im=Image.open(Path(sys.argv[1])/(source+'.jpg')).convert('RGB')
    c,s=cos(radians(degrees)),sin(radians(degrees))
    def ink(x,y):
        r,g,b=im.getpixel((x,y))
        if channel=='pale':return min(r,g,b)
        if channel=='red':return r-max(b,g)
        if channel=='gold':return min(r,g)-b
        return 255-max(r,g)
    def sample(u,v):
        a=origin[0]+u*c-v*s
        b=origin[1]+u*s+v*c
        x,y=floor(a),floor(b)
        left=ink(x,y)*(1-b+y)+ink(x,y+1)*(b-y)
        right=ink(x+1,y)*(1-b+y)+ink(x+1,y+1)*(b-y)
        return left*(1-a+x)+right*(a-x)
    return sample

# Each entry is a measured horizontal span with its row centre and
# effective height, in photo pixels. Repeated marks use a joint profile
# registered separately to the two edges of every word group.
def envelopes(exposures, n=None):
    n=n or round(median(r-l for _,l,r,_,_,_ in exposures))
    sides=[]
    for sign in [-1,1]:
        combined=[0]*n
        for get,l,r,y,h,floor_ink in exposures:
            values=[]
            for i in range(n):
                x=l+(r-l)*(i+.5)/n
                samples=[get(x,y+h*v*sign)-floor_ink for v in (0,.12,.24,.36,.48)]
                values.append(sum(max(u,0) for u in samples))
            # Static lighting and paper gradients are not part of the ink.
            base=median(values)
            assert base>0,(l,r,y,floor_ink,values)
            for i,u in enumerate(values):
                near=median(values[max(0,i-6):i+7])
                combined[i]+=(u/(.66*base+.34*near)-1)/len(exposures)
        # Bounded, 10-level edge offsets. No inference of individual letters.
        sides.append(''.join(str(max(0,min(9,round(5+25*t)))) for t in combined))
    return sides
def one(get,row,spans,height,base):
    return [envelopes([(get,a,b,row,height,base)]) for a,b in spans]

# Upper and lower copy on I, on the right shoulder (gudam_n_GFighter_021).
i=scan('pto14','dark',(360.5,1278),-5.16)
I=one(i,-5.52,[(-57.5,24.6),(26.4,58.2)],5.43,63)
I+=one(i,5.12,[(-105,-69),(-66,-23.5),(-20.4,80.3),(83.4,104)],5.35,63)

# Three lines immediately below DANGER in the left breast close-up.
l=scan('pto13','pale',(1765.5,330.5),-1.36)
L=one(l,-10.48,[(-33.4,-15.5),(-12.55,-.32),(2.27,15.68),(18.37,32.55)],5.8,76)
L+=one(l,-1.38,[(-40.9,-27.82),(-24.79,-3.33),(-.91,23.61),(26.15,37.22)],5.9,76)
L+=one(l,7.52,[(-35.07,-8.43),(-5.09,2.9),(5.14,12.87),(15.99,30.32)],5.7,76)

# Kana 01 and 02. Keep the last line continuous, including the two
# lighter spots where the higher threshold nearly breaks the trace.
a=scan('pto11','dark',(357,481.5),10.35)
elbow=one(a,7.9,[(-24.4,-5.98),(-3.91,10.04)],3.98,66)
elbow+=one(a,15.13,[(-24.2,19.37)],3.85,66)

fore=scan('pto16','red',(1861,243),-67.63)
white=scan('pto16','pale',(1268,69.5),5.73)
grey=scan('pto11','dark',(1744.5,183),4.65)
dual=[envelopes([(fore,*f,-6.05 if j<2 else 1.41,3.67,4),
                 (grey,*g,-2.52 if j<2 else 4.65,3.05,52),
                 (white,*w,-2.09 if j<2 else 4.16,3.41,133)])
      for j,(f,g,w) in enumerate([
          ((-18.2,11.25),(-17.41,7.56),(-25.22,6.83)),
          ((13.37,21.82),(11,16.89),(9.38,20.74)),
          ((-21.14,-11.67),(-20.52,-11.97),(-26.08,-17.93)),
          ((-9.67,17.16),(-9.72,14.17),(-15.85,14.73)),
          ((19.01,23.75),(16.64,20.51),(16.66,23.47))])]

# Letter G dry transfer on the original sheet. These lines are faint,
# so the spacing is approximate even after common-axis registration.
g=scan('zv22','dark',(0,0),0)
G=one(g,320,[(691,726.77),(728.62,742.45)],2.48,67)
G+=one(g,324.55,[(670.26,685.95),(687.76,752.31),(754.23,763.42)],2.42,67)
G+=one(g,332.56,[(648.01,683.85),(685.93,698.97),(700.84,716.91),(718.51,782.6),(784.22,794.76)],2.56,69)

# Thin strokes on the 28-label sheet. Work in the source image (not
# a sharpened enlargement). Combine copies only where breaks recur.
# The span sequence is left, right, left, right ... in the reader's
# direction even for a left/right pair of symbols.
mount={}
rows={}
def track(name,records):
    n=len(records[0][3])
    assert n%2==0 and all(len(t[3])==n for t in records)
    assert all(all(a<b for a,b in zip(t[3],t[3][1:])) for t in records)
    spans=[round(100*median((p[k]-p[0])/(p[-1]-p[0]) for _,_,_,p,_ in records),3)
           for k in range(n)]
    mount[name]=[spans[k:k+2] for k in range(0,n,2)]
    rows[name]=[envelopes([(sensor,p[k],p[k+1],y,h,base)
                           for sensor,y,h,p,base in records]) for k in range(0,n,2)]

dark=scan('zv20','dark',(0,0),0)
light=scan('zv20','pale',(0,0),0)
red=scan('zv20','red',(0,0),0)
gold=scan('zv20','gold',(0,0),0)
leg=scan('pto9','dark',(665,1191),-5.2)
pack=scan('pto17','pale',(0,0),0)

# The repeated diamond warning has a single faint yellow line. The
# photograph does not resolve any consistent word gaps along it.
track('warning',[(gold,y,2.81,[x,x+27.4],4) for x,y in
                 [(198.16,466.63),(197.87,500.04),(197.07,567.27)]])
track('bracket',[(leg,-.02,3.68,[-18.11,2.53,5.32,20.53],81),
   (dark,143.85,2.13,[393.44,405.53,407.38,415.94],39),
   (dark,183.02,2.12,[393.1,405.15,406.97,415.51],39),
   (dark,390.81,2.17,[391.35,403.22,405.15,413.75],39)])

def add(name,detector,h,base,*batch):
    track(name,[(detector,y,h,p,base) for y,p in batch])
add('edgeTop',light,2.62,212,(104.78,[501.25,514.93,517.06,531.69]),
    (138.31,[501.18,514.52,516.89,531.36]),(248.9,[490.42,509.62,511.6,520.59]),
    (282.67,[490.06,509.1,511.17,520.2]))
add('edgeBase',light,2.59,212,(108.63,[505.29,534.98]),(142.39,[504.94,534.65]),
    (252.92,[487.39,516.61]),(286.48,[487,516.24]))

# Two registered lines shared by grey and white CAUTION, below the title.
# On all three darker copies the strongest gaps are near x=518 and 507.
add('cautionUpper',dark,2.46,34,(362.61,[487.52,517.39,518.89,531.12]),
   (396.12,[487.08,517.02,518.48,530.71]),(429.94,[486.72,516.71,518.09,530.39]))
add('cautionLower',dark,2.37,34,(366.41,[492.64,506.23,507.91,524.12]),
   (400.06,[492.29,505.82,507.48,523.74]),(433.85,[491.89,505.41,507.08,523.37]))
add('stepLong',light,2.36,211,(356.05,[605.25,634.68,636.41,648.38]),
   (389.87,[605.12,634.27,636.27,648.24]))
add('stepShort',light,2.41,211,(360.01,[611.82,625.11,626.64,642.89]),
   (393.87,[611.72,625.02,626.57,642.7]))
add('ringLong',dark,2.4,38,(106.98,[601.89,609.76,611.61,615.38,617.35,629.06,631.38,639.76]),
   (140.87,[601.41,609.31,611.29,614.96,616.95,628.74,631.07,639.43]),
   (208.6,[613.69,621.92,623.69,627.35,629.71,641.17,643.19,650.89]),
   (242.29,[613.38,621.65,623.4,627.1,629.42,641,642.92,650.76]))
add('ringShort',dark,2.31,36,(110.77,[603.88,611.57,613.98,623.75,625.71,635.87]),
   (144.53,[603.64,611.2,613.74,623.48,625.42,635.48]),
   (212.07,[616.13,623.76,626.14,635.8,637.74,647.91]),
   (245.91,[615.91,623.53,625.81,635.46,637.41,647.6]))
add('window',dark,2.65,36,(427.54,[624.04,643.73,645.21,649.65]),(461.37,[623.74,643.34,644.76,649.31]))
add('whiteLong',light,2.42,211,(487.24,[603.35,611.63,613.32,631.26,633.08,634.62,636.49,647.52]),
   (520.91,[603.08,611.37,613.1,630.28,631.64,634.36,635.94,647.1]))
add('whiteShort',light,2.49,211,(491.19,[608.38,633.37,634.72,642.71]),(524.82,[608.04,633.07,634.43,642.4]))

# Rear skirt and backpack. Use the mounted example for the small
# divider on row three of the plate. Its right column aligns to the right.
add('groundLong',light,2.4,209,(300.32,[716.94,723.9,725.16,731.22,733.26,746.39]),
    (345.39,[716.38,723.55,724.82,730.68,732.87,745.87]))
add('groundShort',pack,4.6,36,(1116.12,[669.38,684.64]))
add('redLong',red,2.93,6,(384.04,[719.52,730.2,732.46,742.66]),(423.28,[719.1,729.74,732.02,742.31]))
add('redShort',red,2.7,6,(387.62,[723.39,733.19,735.56,739.14]),(426.83,[723.01,732.84,735.27,738.8]))
add('rearFirst',pack,4.3,38,(1111.52,[605.99,637.51]))
add('rearMiddle',pack,4.35,32,(1117.9,[599.24,605.61,607.29,613.9,619.05,644.46]))
add('rearLast',pack,4.21,32,(1123.08,[607.41,623.58,626.42,635.84]))
add('links',dark,2.04,39,(141.58,[815.83,829.03,830.75,846.66]))
for i,(y,p) in enumerate([
 (695.21,[604.53,623.6,643.36,652.03]),(701.69,[604.49,621.48,640.13,651.94]),
 (708.57,[604.53,617.47,619.18,625.29,643.45,651.98]),(715.04,[604.42,627.71,637.86,652.04])]):
    add('plate'+str(i),pack,3.55,55,(y,p))
add('shoulderLong',light,2.96,210,(270.42,[812.43,815.81,817.72,827.53,829.84,842.53,844.77,848.57]),
   (313.17,[812.05,815.34,817.14,826.6,829.45,841.77,844.29,848.06]),
   (356.05,[811.56,815.06,816.89,825.64,828.66,841.38,843.96,847.57]))
add('shoulderShort',light,2.69,210,(274.42,[816.3,824.49,826.73,834.52,838.42,844.28]),
   (317.19,[815.9,823.67,826.08,834.68,837.64,843.79]),(359.95,[815.4,823.01,825.49,834.19,837.2,843.43]))
for i,(x1,x2,y1,y2,width,h) in enumerate([
   (833.83,819.66,433.27,474.73,8.28,3.14),(832.08,821.57,438.21,479.99,7.16,2.66),
   (830.61,820.23,442.25,483.95,10.09,2.67),(828.49,818.97,446.16,487.87,12.81,2.66)]):
    add('hook'+str(i),dark,h,41,(y1,[x1,x1+width]),(y2,[x2,x2+width]))

# The white warning beside X4 is on the transfer sheet, not the adhesive.
napalm=scan('zv22','pale',(0,0),0)
add('podTitle',napalm,2.59,202,(243.22,[395.3,407.41]))
add('podLong',napalm,2.75,195,(252.37,[369.04,383.07,384.77,419.42,421.04,434.48]))
add('podShort',napalm,2.75,194,(257.05,[372.96,376.01,377.87,418.67,420.15,429.21]))

# Estimate average optical density in the shoulder and forearm lettering.
# The reference dark levels are taken locally from solid strokes of GUNDAM
# and the arrow respectively. This is an edge / area diagnostic only; JPEG
# blur and the choice of local black & white points affect the estimates.
def tone(sample,x_ranges,y,h,bg,ink):
    across=[]
    for a,b in x_ranges:
        n=ceil((b-a)*3)
        for k in range(n):
            x=a+(b-a)*(k+.5)/n
            values=[sample(x,y+h*(j/32-.828125)) for j in range(54)]
            across.append(sum(v-bg for v in values)/(32*(ink-bg)))
    return dict(groups=x_ranges,row=y,height=h,background=bg,fullInk=ink,
        fraction=round(sum(across)/len(across),4))
if '--tone' in sys.argv:
    result=[dict(source='pto14',id='I',origin=[360.5,1278],angle=-5.16,rows=[
       tone(i,[[-57.5,24.6],[26.4,58.2]],-5.52,5.43,66,136),
       tone(i,[[-105,-69],[-66,-23.5],[-20.4,80.3],[83.4,104]],5.12,5.35,68,136)]),
       dict(source='pto11',id='あ',origin=[357,481.5],angle=10.35,rows=[
       tone(a,[[-24.4,-5.98],[-3.91,10.04]],7.9,3.98,62,172),
       tone(a,[[-24.2,19.37]],15.13,3.85,60,172)])]
    print(json.dumps(result,ensure_ascii=False,indent=1))
    sys.exit()

print('// Column profiles from scripts/microprint.py. Per group, top edge then bottom.')
print('export const density='+json.dumps(dict(I=I,KL=L,elbow=elbow,dual=dual,G=G,**rows),indent=1)+';')

print('export const intervals='+json.dumps(mount,separators=(',',':')).replace(']],',']],\n')+';')
