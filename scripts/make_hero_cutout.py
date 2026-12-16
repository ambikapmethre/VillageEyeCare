"""Hero cut-out of doctor and patient (client photo keratoconus.jpg) on a transparent
background. Needs numpy. Run: python scripts/make_hero_cutout.py"""
import numpy as np
from PIL import Image, ImageFilter, ImageDraw
im=Image.open('assets-src/drive/keratoconus.jpg').convert('RGB')
w,h=im.size
W=3200; H=int(W*(h*.94)/w); s=W/1300; h13=int(H/s)
im=im.crop((0,int(h*.06),w,h)).resize((W,H),Image.LANCZOS)
a=np.asarray(im).astype(np.float32)/255
wt=np.array([.3,.59,.11],np.float32); L=a@wt; sat=a.max(2)-a.min(2)
def poly(pts,blur=1.0):
    c=Image.new('L',(2600,h13*2),0); ImageDraw.Draw(c).polygon([(x*2,y*2) for x,y in pts],fill=255)
    return np.asarray(c.filter(ImageFilter.GaussianBlur(blur*2)).resize((W,H),Image.BICUBIC)).astype(np.float32)/255
wall=np.clip((L-.46)/.2,0,1)*np.clip((.19-sat)/.07,0,1)
xs=np.linspace(0,1300,W,dtype=np.float32)[None,:]
wall=wall*np.where(xs>556,1-np.clip((L-.785)/.04,0,1),1)
hard=Image.fromarray(((wall>.55)*255).astype('uint8')).resize((1300,h13),Image.BILINEAR).point(lambda v:255 if v>150 else 0)
d=ImageDraw.Draw(hard); cable=[(836,0),(864,0),(846,112),(836,158),(818,158),(826,118),(831,100)]
d.polygon(cable,fill=255); d.rectangle((0,0,400,14),fill=255)
ImageDraw.floodfill(hard,(20,60),128)
for x,y in ((948,232),(735,180),(760,165)):
    if hard.getpixel((x,y))==255: ImageDraw.floodfill(hard,(x,y),128)
comp=hard.point(lambda v:255 if v==128 else 0).filter(ImageFilter.MaxFilter(7)).filter(ImageFilter.GaussianBlur(1)).resize((W,H),Image.BICUBIC)
k=np.asarray(comp).astype(np.float32)/255*np.clip(wall*1.3,0,1)
# wall seen between the doctor's chin, arm and the instrument (in shade)
under=poly([(425,452),(470,440),(520,430),(560,335),(590,345),(597,375),(596,470),(606,510),(640,545),(700,575),(672,588),(600,600),(566,632),(468,657),(462,640),(535,590),(545,545),(560,520),(500,490),(470,500),(432,542)],.8)
kb=np.clip((L-.36)/.14,0,1)*np.clip((.17-sat)/.05,0,1)*under
k=np.maximum(k,kb)
for p in ([(834,0),(864,0),(846,112),(840,159),(816,160),(825,117),(828,100)],[(0,0),(42,0),(42,735),(0,735)],[(0,0),(400,0),(400,12),(0,12)],[(0,730),(50,775),(46,820),(0,820)],
          [(921,232),(921,150),(990,84),(1075,84),(1075,172),(1046,173),(1020,177),(1000,185),(984,197),(971,214),(960,238),(955,262),(953,282),(946,276),(940,256),(932,240)]):
    k=np.maximum(k,poly(p,.8))
k=np.maximum(k,np.clip((L-.40)/.14,0,1)*np.clip((.13-sat)/.04,0,1)*(1-np.clip((L-.785)/.04,0,1))*poly([(566,342),(606,359),(630,370),(600,386),(596,425),(586,405)],.8))
keep=[[(574,268),(612,262),(623,266),(630,272),(650,269),(660,274),(667,285),(672,296),(684,298),(722,293),(738,320),(738,345),(700,373),(645,372),(606,357),(584,351),(562,328)],
 [(716,205),(722,203),(734,206),(748,216),(778,221),(880,224),(898,223),(902,226),(901,255),(780,252),(730,245),(716,233)],
 [(699,215),(718,213),(725,222),(720,232),(702,231)],
 [(729,212),(741,221),(751,208),(778,168),(800,141),(811,121),(825,114),(824,100),(782,99),(781,118),(808,121),(792,140),(768,164),(739,196)],
 [(671,168),(679,170),(681,199),(740,199),(738,204),(676,204),(672,197)]]
for p in keep: k=k*(1-poly(p,.45))
A=1-np.clip(k,0,1)
A=np.clip((A-.06)/.88,0,1)
# take the wall colour out of the soft hair edges
wallc=np.array([.76,.745,.71],np.float32); al=np.clip(A,.12,1)[...,None]
f=np.clip((a-(1-al)*wallc)/al,0,1); edge=((A>.02)&(A<.98))[...,None]; f=np.where(edge,np.minimum(f,a),a)
b=1-(1-f)**1.12
lum=(b@wt)[...,None]; blue=np.clip((b[...,2]-np.maximum(b[...,0],b[...,1]*.98))/.06,0,1)[...,None]
b=b*(1-.72*blue)+(lum*np.array([1.02,1,.99]))*.72*blue
rgba=np.dstack([np.clip(b,0,1),A]); out=Image.fromarray((rgba*255+.5).astype('uint8'),'RGBA').crop((0,0,int(1062*s),int(772*s)))
for width in (2600, 1300):
    out.resize((width, round(width * out.height / out.width)), Image.LANCZOS).save(
        f"public/images/hero/doctor-patient-{width}.webp", quality=84, alpha_quality=92, method=6)
