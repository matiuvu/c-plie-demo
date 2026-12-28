from PIL import Image
import os
S='/tmp/claude-0/s/058074136069/scratchpad/ac/'
for a,b in ((('plaque.png','p1.png'),'plaque'),(('rond.png','r1.png'),'rond')):
    f=next(S+x for x in a if os.path.exists(S+x)); i=Image.open(f); i.save(S+f'page/i/{b}.webp','WEBP',quality=92,method=5); print(f[-10:],i.size)
