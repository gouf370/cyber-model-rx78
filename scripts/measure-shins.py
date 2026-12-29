"""Manual readings on zv14.jpg. Run at the project root.
Outputs a size check, not an assertion about the manufactured parts.
The crop enlargement and mm units cancel in every distance ratio.
"""
import json
from statistics import mean
from pathlib import Path

# Three-times enlargement of the area 181x231+497+333, Y down.
# The two J10 pieces point to the bottom knee pivot at the bottom.
marks = [123, 219, 315, 411, 506, 602]  # grid centres, 10 mm apart
mm = 10 * (len(marks)-1)/(marks[-1]-marks[0])
readings = [[521,411,340], [521,412,339]]
model_y = [-4.07, -15.446, -22.936]
def distances(y):
    return [abs(y[1]-y[0]), abs(y[2]-y[0]), abs(y[2]-y[1])]
def neat(xs):
    return [round(x, 3) for x in xs]
estimates = [neat(d*mm for d in distances(row)) for row in readings]
fit = neat(mean(col) for col in zip(*estimates))
model = neat(distances(model_y))
assert abs(fit[2]-model[2]) < .10

# The endpoints of these short items lie at different heights over
# the cutting mat. Readings include the apparent width of the joint.
def link(crop, axis, origin, target, grid, adopted):
    return dict(crop=crop, axis=axis, fromPx=origin, toPx=target,
        grid10mm=grid, estimatedMM=round(abs(target-origin)*10/grid,3),
        adoptedMM=adopted)
report = dict(source='zv14', px=[1000,675], gridMM=10, gridTicks=marks,
   J10=dict(crop='181x231+497+333 at 3x', sideCentresX=[180,373],
            pivotAndStudsY=readings, pxPerMM=round(1/mm,3),
            order=['pivot to first stud','pivot to second stud','stud pitch'],
            measurementsMM=estimates, averageMM=fit, modelY=model_y,
            adoptedMM=model, adoptedMinusReadingsMM=neat(a-b for a,b in zip(model,fit))),
   J1=link('174x101+652+70 fitted to 418x228','Y',112,22,75,11.534),
   J2=link('154x104+807+127 fitted to 511x349','X',158,297,108,12.473),
   J8=link('71x128+736+320 rotated 180 degrees, fitted to 310x604','Y',106,286,140,21.319-8.305),
   caveat='Manual grid readings. J1 and J2 use the assembled stroke envelope. Depth, wall sections and free travel remain estimates.')
Path('docs/shin-samples.json').write_text(json.dumps(report,indent=1)+'\n')
print(fit,model)
