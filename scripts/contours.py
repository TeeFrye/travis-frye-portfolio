"""Draws the contour lines behind the dark green bands.

Edit the hills, then run from the repo root: python3 scripts/contours.py
"""
import math
W,H,s=1600,560,16
hills=[(1270,250,330,170,1.0),(760,420,300,150,.62),(250,120,330,180,.8),(1010,60,220,110,-.45),(480,330,180,120,-.3)]
def f(x,y): return sum(a*math.exp(-((x-cx)/rx)**2-((y-cy)/ry)**2) for cx,cy,rx,ry,a in hills)+.0001*x
out=[]
for k in range(-5,17):
    L=k*.07+.013; seg={}
    def add(p,q): seg.setdefault(p,[]).append(q); seg.setdefault(q,[]).append(p)
    for j in range(H//s):
        for i in range(W//s):
            c=[(i*s,j*s),((i+1)*s,j*s),((i+1)*s,(j+1)*s),(i*s,(j+1)*s)]
            v=[f(*p)-L for p in c]; pts=[]
            for a,b in((0,1),(1,2),(2,3),(3,0)):
                if (v[a]>0)!=(v[b]>0):
                    t=v[a]/(v[a]-v[b]); pts.append((round(c[a][0]+t*(c[b][0]-c[a][0]),0),round(c[a][1]+t*(c[b][1]-c[a][1]),0)))
            for n in range(0,len(pts)-1,2): add(pts[n],pts[n+1])
    d=""
    while seg:
        st=next((p for p in seg if len(seg[p])==1),next(iter(seg))); line=[st]; cur=st
        while seg.get(cur):
            n=seg[cur].pop(); seg[n].remove(cur)
            if not seg[cur]: del seg[cur]
            line.append(n); cur=n
        seg.pop(cur,None)
        if len(line)>5:
            keep=line
            d+="M"+"L".join(f"{x:g} {y:g}" for x,y in keep)
    if d: out.append("<path d=\""+d+"\""+(" class=\"m\"" if k%4==0 else "")+"/>")
open("public/images/contours.svg","w").write(
    f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#000" stroke-width="1.2" stroke-linejoin="round"><style>.m{{stroke-width:2.4}}</style>'+"".join(out)+"</svg>")
