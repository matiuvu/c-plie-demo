# Essai gardé : la face du bouton de la glissière « Débloquer ma solution » en aluminium tourné. L'appli porte maintenant le médaillon au logo (40-marque.js).
# Chaque sillon renvoie la lumière sur le côté, d'où les reflets en éventail : on les calcule, on ne les dessine pas.
#   python3 brand/glissiere/disque.py disque.webp        (numpy et Pillow ; un 2e nom de fichier donne un aperçu agrandi)
import sys, numpy as np
from PIL import Image
N=768; y,x=np.mgrid[0:N,0:N]; X=(x+.5)/N*2-1; Y=(y+.5)/N*2-1; R=np.hypot(X,Y); T=np.arctan2(Y,X)
g=np.random.default_rng(11)
def sillons(k,a):  # un hasard par rayon : la trace de l'outil
    v=g.normal(size=4000); w=np.hanning(k); v=np.convolve(v,w/np.sqrt((w**2).sum()),'same'); return a*np.interp(R*3200,np.arange(4000),v)
dev=sillons(9,.030)+sillons(70,.045)                      # chaque sillon penche un peu
lum=np.zeros_like(R)
for ang,force,larg in ((-118,1.0,.30),(-28,.42,.17),(18,.30,.13),(-72,.34,.16)):   # quatre lumières, comme en studio
    a=np.deg2rad(ang); d=(T-a+dev+np.pi/2)%np.pi-np.pi/2       # un sillon brille des deux côtés
    l=larg*(1+.9*np.exp(-(R/.22)**2)); lum+=force*np.exp(-(d/l)**2)
lum=lum/lum.max(); grain=sillons(5,.010)+sillons(28,.007)
v=.735+.255*lum**.8+grain*(.5+lum)
v+=.075*np.exp(-(R/.34)**2)-.05*np.clip((R-.86)/.14,0,1)**2      # le centre légèrement creusé, le bord qui tombe
v=np.clip(v,0,1); c=np.dstack([v*252+1,v*251+1,v*253+3*(1-v)*4]).clip(0,255)
m=np.clip((1-R)*N/2+.5,0,1)*255
im=Image.fromarray(np.dstack([c,m]).astype('uint8'),'RGBA').resize((192,192),Image.LANCZOS)
im.save(sys.argv[1],quality=86,method=6)
import os; print(os.path.getsize(sys.argv[1]))
if len(sys.argv)>2:
    F=Image.new('RGB',(800,420),(60,50,170)); b=Image.fromarray(np.dstack([c,m]).astype('uint8'),'RGBA').resize((380,380),Image.LANCZOS); F.paste(b,(10,20),b); s=im.resize((144,144),Image.LANCZOS); F.paste(s,(440,140),s); F.save(sys.argv[2])
