import cv2,json,numpy as np
S='/tmp/claude-0/s/058074136069/scratchpad/'; E=json.load(open(S+'of/prototype/src/exemples.json')); W,H=1000,1414
for n in ['saisie','amende','caf','impots','recouv']:
    im=cv2.imread(S+f'of/demo/{n}.webp'); h,w=im.shape[:2]; q=np.float32([[x*w/100,y*h/100] for x,y in E[n]['q']])
    M=cv2.getPerspectiveTransform(q,np.float32([[0,0],[W,0],[W,H],[0,H]])); p=cv2.warpPerspective(im,M,(W,H),flags=cv2.INTER_CUBIC).astype(np.float32)
    s=cv2.resize(p,(200,283),interpolation=cv2.INTER_AREA); s=cv2.dilate(s,np.ones((25,25))); s=cv2.GaussianBlur(s,(0,0),14); s=cv2.resize(s,(W,H),interpolation=cv2.INTER_CUBIC)
    s=s/np.percentile(s,97)*np.float32([250,252,254])/255; g=np.random.default_rng(3).normal(0,1,(H,W,1)).astype(np.float32); g=cv2.GaussianBlur(g,(0,0),.8)[...,None]*.012
    t=cv2.resize(cv2.imread(n+'-net.png'),(W,H),interpolation=cv2.INTER_AREA).astype(np.float32)
    o=np.clip(t*np.clip(s,.72,1)*(1+g),0,255).astype(np.uint8); cv2.imwrite(n+'.webp',o,[cv2.IMWRITE_WEBP_QUALITY,82])
    # la table, sans la feuille : ses propres couleurs, tres floues
    m=np.zeros((h,w),np.uint8); cv2.fillConvexPoly(m,q.astype(np.int32),255); m=cv2.dilate(m,np.ones((70,70))); b=cv2.inpaint(cv2.resize(im,(150,200)),cv2.resize(m,(150,200)),9,cv2.INPAINT_TELEA); b=cv2.GaussianBlur(b,(0,0),12)
    cv2.imwrite(n+'-t.webp',cv2.resize(b,(90,184)),[cv2.IMWRITE_WEBP_QUALITY,90]); print(n,b.mean((0,1))[::-1].round())
