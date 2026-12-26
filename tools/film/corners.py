import sys; sys.path.insert(0,'/tmp/claude-0/s/286834798707/scratchpad/film'); import json as J
n=sys.argv[1]; from shots import *
import shots; c=getattr(shots,n)(); s=studio(1600,900,1); c.build()
for i in range(c.n): m=c.move(i/(c.n-1)); J.dump(m,open(F+f'hi/{n.strip("_")}-{i:03d}.json','w'))
print('OK',n,c.n)
