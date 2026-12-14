import sys
from PIL import Image
import numpy as np
EYE_DX,EYE_Y=22,183
def pupils(d,bb):
  x0,y0,x1,y1=bb;h=y1-y0
  ya,yb=y0+int(h*.12),y0+int(h*.5)
  dark=(255-d[...,:3].mean(-1))*(d[...,3]/255.)
  P=[]
  for xa,xb in ((x0,(x0+x1)//2),((x0+x1)//2,x1)):
    sub=dark[ya:yb,xa:xb];thr=np.percentile(sub,99.3);ys,xs=np.where(sub>=thr)
    P.append((xs.mean()+xa,ys.mean()+ya))
  return P
def fit(path):
  v=Image.open(path).convert('RGBA');d=np.array(v).astype(float)
  if d[...,3].min()==255: d[...,3]=np.clip((255-d[...,:3].mean(-1))*3,0,255)
  v=Image.fromarray(d.astype('uint8'));a=d[...,3];ys,xs=np.where(a>60);bb=(xs.min(),ys.min(),xs.max(),ys.max())
  (lx,ly),(rx,ry)=pupils(d,bb);s=(2*EYE_DX)/(rx-lx);cx,cy=(lx+rx)/2,(ly+ry)/2
  W,H=v.size;v2=v.resize((round(W*s),round(H*s)),Image.LANCZOS)
  L=Image.new('RGBA',(W,H),(0,0,0,0));L.alpha_composite(v2,(0,0)) if False else None
  off=(round(512-cx*s),round(EYE_Y-cy*s))
  L.paste(v2,off,v2);return L,(bb,round(s,3))
if __name__=='__main__':
  base=sys.argv[1];outs=[]
  for p in sys.argv[2:]:
    L,info=fit(p);print(p,info)
    b=Image.open(base).convert('RGBA');o=Image.new('RGBA',b.size,(233,226,212,255));o.alpha_composite(b);o.alpha_composite(L)
    outs.append(o.crop((382,80,642,330)).resize((390,375)))
  W=Image.new('RGBA',(390*len(outs),375));[W.alpha_composite(o,(i*390,0)) for i,o in enumerate(outs)];W.save('kit/test_faces.png')
