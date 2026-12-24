"""Film de l'écran d'arrivée : la lettre entre, se plie en trois, est validée, s'envole (boucle de 5 s, 880 × 880).
   python film.py <images de pli.py film:73> <fond.png> <sortie> [<image>…]     fond.png = capture 880 × 880 du violet de l'écran d'arrivée (.wl-i)
   puis : ffmpeg -framerate 30 -i <sortie>/%03d.png -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -profile:v high -preset veryslow -crf 24 -movflags +faststart -an assets/arrivee.mp4
          ffmpeg -framerate 30 -i <sortie>/%03d.png -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libvpx-vp9 -b:v 0 -crf 36 -an assets/arrivee.webm
   image fixe (économie d'animations) : <sortie>/118.png → assets/arrivee.webp"""
import numpy as np, glob, os, subprocess, sys
from PIL import Image, ImageFilter
from concurrent.futures import ProcessPoolExecutor
SRC,FOND,OUT=sys.argv[1:4]; N=880; CX,CY=440,497; FPS=30
F=sorted(glob.glob(SRC+'/*.png')); BG=np.asarray(Image.open(FOND).convert('RGB').resize((N,N),Image.LANCZOS)).astype(np.float32)/255
def grade(im): # papier plus clair, ombres teintées de violet (la lumière du fond), encre et couleurs gardées
    a=np.asarray(im).astype(np.float32)/255; rgb=a[...,:3]; al=a[...,3:]; mx=rgb.max(-1,keepdims=True); mn=rgb.min(-1,keepdims=True); L=(rgb*[.3,.59,.11]).sum(-1); sat=(mx-mn)/np.maximum(mx,1e-3); w=np.clip(1-(sat-.13)*3.2,0,1)
    g=Image.fromarray((np.clip(L,0,1)*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.MinFilter(9)).filter(ImageFilter.GaussianBlur(.8)); P=np.asarray(g).astype(np.float32)[...,None]/255
    ink=np.clip(L[...,None]/np.maximum(P,.02),0,1)**1.55; L2=np.clip(1-(1-np.clip(P*1.06,0,1))*.8,0,1); t=np.clip((L2-.18)/.80,0,1)**.85; tint=np.array([.50,.44,.80])*(1-t)+np.array([1,.997,.99])*t
    out=tint*(np.array([.13,.10,.24])*(1-ink)+ink); vif=rgb*1.06; vert=(rgb[...,1:2]>rgb[...,:1]*1.35)&(sat>.3); vif=np.where(vert,rgb*np.array([.55,1.16,1.12]),vif); k=np.clip((rgb[...,:1]-rgb[...,1:2]-.05)/.34,0,1); out=vif*(1-w)+out*w; out=out*(1-k)+np.array([.80,.12,.19])*k; return np.concatenate([np.clip(out,0,1),al],-1)
def eo(t): return 1-(1-t)**4
def eio(t): return t*t*t*(t*(6*t-15)+10)
IN,FO,HO,OU,PA=21,len(F),36,14,5; TOT=PA+IN+FO+HO+OU
def pose(i):
    k=i-PA
    if k<0: return None
    if k<IN: t=eo((k+1)/IN); return (0,0,560*(1-t),-11*(1-t),1)
    k-=IN
    if k<FO: return (k,0,0,0,1)
    k-=FO; b=lambda x:-7*np.sin(x/HO*np.pi)
    if k<HO: return (FO-1,0,b(k),0,1)
    k-=HO; t=((k+1)/OU)**2.4; return (FO-1,0,-760*t,5*t,1)
def one(i):
    p=pose(i); out=BG.copy()
    if p:
        f,dx,dy,rot,sc=p; g=grade(Image.open(F[f]).convert('RGBA')); g[...,:3]*=g[...,3:]; pad=np.zeros((N+800,N+800,4),np.float32); y0,x0=400+CY-310,400+CX-310; pad[y0:y0+620,x0:x0+620]=g
        ch=[Image.fromarray(pad[...,c],'F') for c in range(4)]; cx,cy=400+CX,400+CY; a=np.deg2rad(rot); ca,sa=np.cos(a),np.sin(a); T=(ca,sa,cx-ca*(cx+dx)-sa*(cy+dy),-sa,ca,cy+sa*(cx+dx)-ca*(cy+dy))
        if rot or dy or dx: ch=[c.transform(c.size,Image.AFFINE,T,Image.BICUBIC) for c in ch]
        A=np.clip(np.asarray(ch[3]),0,1); q=np.stack([np.asarray(c) for c in ch[:3]],-1)[400:400+N,400:400+N]; al=A[400:400+N,400:400+N,None]
        for blur,oy,op in ((34,44,.34),(9,10,.20)):
            s=Image.fromarray((A*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(blur)); s=np.asarray(s).astype(np.float32)/255; s=np.roll(s,oy,0)[400:400+N,400:400+N,None]*op; out=out*(1-s)+np.array([.07,.0,.30])*s
        out=out*(1-al)+q
    r=np.random.default_rng(7).random((N,N,1),dtype=np.float32)-.5; Image.fromarray((np.clip(out*255+r*.9+.5,0,255)).astype(np.uint8)).save(f'{OUT}/{i:03d}.png',compress_level=1); return i
if __name__=='__main__':
    os.makedirs(OUT,exist_ok=True)
    if len(sys.argv)>4: [one(int(x)) for x in sys.argv[4:]]; sys.exit()
    [os.remove(x) for x in glob.glob(OUT+'/*.png')]
    with ProcessPoolExecutor(4) as ex: list(ex.map(one,range(TOT),chunksize=6))
    print(TOT,'images',TOT/FPS,'s')
