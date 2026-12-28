import json
S='/tmp/claude-0/s/058074136069/scratchpad/ac/'
V=[.150,.042,.93]; PL=[.80,.78,.88]
fen=[196,14,118,140]; aff=[14,166,300,44]
def plaque(out,k,ech,fils):
    x,y,w,h=fen; a,b,c,d=aff
    return dict(w=328,h=224,k=k,ech=ech,fils=fils,out=S+out,marge=6,dist=7,ciel=[.16,.11,.34],ciel_f=.75,pieces=[
     dict(nom='fond',mat='verre',col=[.0045,.0035,.013],rug=.16,formes=[[2,2,324,220,26]],ep=.01,bis=.004,z=-.075),
     dict(nom='plaque',mat='metal',col=V,rug=.30,force=.15,brosse=[2.4,360],ep=.05,bis=.018,formes=[[0,0,328,224,28],[x-3,y-3,w+6,h+6,20],[a,b,c,d,14]]),
     dict(nom='cercle',mat='metal',col=PL,rug=.22,force=.04,brosse=[8,8],ep=.03,bis=.012,z=.018,formes=[[x-3,y-3,w+6,h+6,20],[x,y,w,h,17]])],
     lampes=[[-3.0,3.4,3.0,4.4,1.5,330,[1,.98,1]],[-.6,3.6,4.4,1.1,5,150,[.86,.80,1]],[3.6,.2,2.2,.6,4.6,75,[.62,.72,1]],[.4,-4.4,2.6,6,.7,95,[.62,.46,1]]])
def rond(out,k,ech,fils):
    return dict(w=60,h=60,k=k,ech=ech,fils=fils,out=S+out,marge=4,dist=3,ciel=[.16,.11,.34],ciel_f=.75,pieces=[
     dict(nom='disque',mat='metal',col=V,rug=.30,force=.015,brosse=[6,6],aniso=.8,ep=.03,bis=.010,z=-.01,formes=[[3,3,54,54,27]]),
     dict(nom='bague',mat='metal',col=PL,rug=.2,force=.0,brosse=[8,8],ep=.045,bis=.014,formes=[[0,0,60,60,30],[3.6,3.6,52.8,52.8,26.4]])],
     lampes=[[-1.4,1.5,1.6,2.2,1.3,80,[1,.98,1]],[1.5,.6,1.5,.9,1.8,34,[.62,.72,1]],[.2,-1.8,1.3,2.4,.4,14,[.62,.46,1]]])
json.dump(plaque('p1.png',2,40,2),open(S+'p1.json','w')); json.dump(rond('rond.png',5,110,2),open(S+'r1.json','w'))
json.dump(plaque('plaque.png',4,110,4),open(S+'plaque.json','w'))
