"""Measure the actual sprite atlas, not the original paper template. Requires Pillow and numpy."""
from pathlib import Path
import json,re
import numpy as np
from PIL import Image
root=Path(__file__).resolve().parents[1]/'assets/personnages'
s=(root/'manifest.js').read_text()
D=json.loads(re.search(r'USV_SPRITES=(\{.*?\});',s).group(1))
B=json.loads(re.search(r'USV_BODIES=(\{.*?\});',s).group(1))
images={}
def sprite(k):
 f,px,py,w,h,x,y,r,b,aw,ah=D[k]
 if f not in images: images[f]=Image.open(root/f).convert('RGBA')
 p=images[f].crop((px,py,px+w,py+h)).resize((r-x,b-y),Image.Resampling.BILINEAR)
 c=Image.new('RGBA',(1024,1536));c.alpha_composite(p,(x,y));return np.array(c)
def runs(row):
 idx=np.where(np.diff(np.r_[False,row,False]))[0]
 return [(int(l),int(r)) for l,r in zip(idx[::2],idx[1::2]) if r-l>=3]
def close(row,n=6):
 r=row.copy()
 for l,h in runs(~row):
  if l>0 and h<len(row) and h-l<=n:r[l:h]=True
 return r
def bounds(row,default=(512,512)):
 z=np.flatnonzero(row);return (int(z[0]),int(z[-1]+1)) if len(z) else default
def medrow(mask,y):
 y=int(np.clip(y,2,1533));return mask[y-2:y+3].sum(0)>=2
def center_run(row,c=512):
 rs=runs(row)
 if not rs:return (c,c)
 return min(rs,key=lambda z:0 if z[0]<=c<=z[1] else min(abs(z[0]-c),abs(z[1]-c)))
def limits(k):
 im=sprite(k);alpha=im[:,:,3]>85;rgb=im[:,:,:3].astype(int);lum=rgb.mean(axis=2)
 gray=(rgb.max(axis=2)-rgb.min(axis=2)<19)&alpha
 b=B[k];t=b['top'];hw=b['head'];h=1478-t
 age=k.split('-')[0] if k.startswith('A') else 'B'
 r0=max(t+int(hw*.78),t+100);r1=min(1470,t+int(hw*1.35))
 chin=min(range(r0,r1),key=lambda y:lum[y,502:523].mean()) if r1>r0 else t+hw
 chin=int(np.clip(chin,t+hw*.83,t+hw*1.35))
 # rear has no face/chin line; the same relative top and width anchor is sufficient
 if 'dos' in k or k in ('B2','B4'):chin=round(t+hw*1.18)
 sh=next((y for y in range(chin+8,min(chin+140,1470)) if bounds(alpha[y])[1]-bounds(alpha[y])[0]>hw*(1.12 if age in ("A1","A2") else 1.27)),chin+40)-10
 # find horizontal tank/short waistband in a narrow age-specific range
 f={'B':.445,'A0':.65,'A1':.535,'A2':.527,'A3':.465,'A4':.46,'A5':.485,'A6':.46}[age]
 if age=='B' and ('-M5' in k or '-M6' in k or k=='F1'):f=.485
 guess=round(t+h*f);w=max(20,round(h*.039));lo=max(sh+70,guess-w);hi=min(guess+w,1440)
 waist=min(range(lo,hi),key=lambda y:lum[y,452:572].mean()+abs(y-guess)*.10) if hi>lo else guess
 crotch=next((y for y in range(waist+40,min(waist+round(h*.23),1420)) if not alpha[y,510:515].any()),waist+round(h*.105))
 ankle=1380
 # find shoe top from sustained neutral-color pixels on the legs
 for y in range(1338,1401):
  rr=alpha[y]; valid=rr.copy();valid[475:549]=False
  if valid.sum()>30 and (gray[y]&valid).sum()/valid.sum()>.75: ankle=y+5;break
 # alpha silhouette and central garment profiles, sampled in absolute coordinates
 profile=[]
 for y in range(0,1536,12):
  ar=medrow(alpha,y);g=close(medrow(gray,y),8)
  full=bounds(ar)
  cr=center_run(g)
  if cr[1]-cr[0]<30 or not (cr[0]<540 and cr[1]>484): cr=center_run(ar)
  if cr[1]-cr[0]>b['width']*.85 and y>sh+70:
   # fallback when the arms touch the torso at the waist
   cr=(max(cr[0],round(512-b['width']*.34)),min(cr[1],round(512+b['width']*.34)))
  if waist-24<y<crotch+15:
   gc=g.copy();gc[:max(0,round(512-b['width']*.38))]=False;gc[min(1024,round(512+b['width']*.38)):]=False
   gr=bounds(gc)
   if gr[1]-gr[0]>35:cr=gr
  if y<crotch-6: left=(cr[0],512);right=(512,cr[1])
  else:
   rs=runs(ar);l=[z for z in rs if z[0]<512 and z[1]<=522];r=[z for z in rs if z[1]>512 and z[0]>=502]
   left=max(l,key=lambda z:z[1],default=(cr[0],512))
   right=min(r,key=lambda z:z[0],default=(512,cr[1]))
   if y<crotch+25 and cr[0]<512<cr[1]:
    if left[1]-left[0]<10:left=(cr[0],512)
    if right[1]-right[0]<10:right=(512,cr[1])
  profile.append([*full,*cr,*left,*right])
 return [t,chin,sh,waist,crotch,ankle,hw,profile]
out={'body':{k:limits(k) for k in B if k in D},'piece':{}}
for k,a in D.items():
 if not re.match(r'^[HP][1-8]-[SML]-(homme|femme)(-dos)?$',k):continue
 im=sprite(k);mask=im[:,:,3]>85
 x,y,r,b=a[5:9]
 data=[]
 for yy in range(y,b+12,12):
  row=medrow(mask,min(yy,b-2));left=row.copy();left[512:]=False;right=row.copy();right[:512]=False
  data.append([*bounds(row),*bounds(left),*bounds(right)])
 crotch=next((yy for yy in range(y+30,b-10) if not mask[yy,511:514].any()),min(b-10,y+118))
 out['piece'][k]=[y,b,crotch,data]
(root/'ajustements.js').write_text('window.USV_FIT='+json.dumps(out,separators=(',',':'))+';\n')
print('Measured',len(out['body']),'bodies and',len(out['piece']),'garments')
for k in ['B1','B3','B1-M6','B3-M6','A1-garcon-moyenne-face','A2-fille-moyenne-face','A3-fille-moyenne-face','A5-femme-moyenne-face','A6-homme-moyenne-face']:print(k,out['body'][k][:-1])
