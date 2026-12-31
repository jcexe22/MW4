"""Bake a seamless packed height field for mineral, painted and wet surfaces."""
import numpy as np
from scipy.ndimage import gaussian_filter
from PIL import Image, ImageDraw
rng=np.random.default_rng(181)
n=512
def noise(s):
 a=gaussian_filter(rng.normal(size=(n,n)),s,mode='wrap')
 return a/a.std()
def scores(count,scale):
 tile=Image.new('L',(n*3,n*3));p=ImageDraw.Draw(tile)
 for _ in range(count):
  x,y=rng.random(2)*n;ex,ey=rng.normal(0,1,2)
  for j in range(rng.integers(2,scale)):
   px,py=x,y
   x+=ex*4+rng.normal()*.7;y+=ey*(4 if scale>10 else .7)+rng.normal()*.7
   for i in (0,n,2*n):
    for k in (0,n,2*n):p.line((px+i,py+k,x+i,y+k),fill=180,width=1+j%8//7)
 return np.array(tile,dtype=float)[n:n*2,n:n*2]/255
cuts=scores(24,46)
stone=.53+.063*noise(.6)+.04*noise(2)+.056*noise(8)+.036*noise(22)-.55*gaussian_filter(cuts,.68,mode='wrap')
paint=.62+.05*noise(.32)+.12*noise(6)-.42*scores(162,9)
pits=.58+.082*noise(.48)+.08*noise(1.24)+.085*noise(3.2)+.12*noise(13)+.115*noise(44)
Image.fromarray(np.round(np.stack([stone,paint,pits],axis=2).clip(0,1)*255).astype('uint8')).save('patina.png')
